import { useState } from "react"
import axios from "axios"
import { useSnackbar } from "notistack"
import { useParams, useNavigate } from "react-router"
import { useRecoilValue } from "recoil"
import { useIntl } from "react-intl"
import { Box } from "@mui/system"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import { useIsMobile } from "@/hooks/useResponsive"
import type { AdminUser, ToolbarAction } from "@/admin/types"
import { useInvalidateAdminQueries, useUserDetailQuery } from "@/admin/hooks/useAdminQueries"

import UserView from "./UserView"
import AccountEditToolbar from "./toolbar/AccountEditToolbar"
import MViewLayout from "../../layout/MViewLayout"
import ConfirmDialog, { openConfirm } from "../../common/dialog/Confirm"
import { userState } from "../../../recoils/layout"
import { execute } from "../../../utils/Executor"

const mobileInfoStyles = {
  "ul, li": {
    margin: 0,
    padding: 0,
  },
  ".right-info": {
    ".info-box": {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: "20px",
    },
    ".info-box li": {
      width: "100%",
      paddingLeft: "30px",
      height: "30px",
      display: "flex",
    },
    ".info-box .header": {
      width: "100px",
    },
    ".no_data": {
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  },
}

export default function AccountInfo() {
  const isMobile = useIsMobile()
  const intl = useIntl()
  const [alert, setAlert] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const params = useParams()
  const navigate = useNavigate()
  const userid = params?.id
  const { data: userData } = useUserDetailQuery(userid)
  const { invalidateUsers } = useInvalidateAdminQueries()
  const loginUser = useRecoilValue(userState)
  const isAdmin = loginUser?.isAdmin === "true"
  const user = (userData as AdminUser | undefined) ?? null

  const handleDelete = async () => {
    if (!userid) return

    await execute(async () => {
      await axios.delete(`/api/v1/admin/users/${userid}`)
      await invalidateUsers()
      enqueueSnackbar(intl.formatMessage({ id: "account.delete.snackbar" }), {
        variant: "warning",
      })
      if (isMobile) {
        navigate(-1)
      } else {
        setTimeout(() => {
          navigate("/admin/account")
        }, 100)
      }
    }, enqueueSnackbar)
  }

  const offTooltips: ToolbarAction[] = [
    ...(user
      ? [
          {
            title: "Edit",
            icon: <EditIcon />,
            click: () => {
              navigate(isMobile ? "./edit" : `/admin/account/${userid}/edit`)
            },
          } as ToolbarAction,
        ]
      : []),
    ...(isAdmin && user
      ? [
          {
            title: "Delete",
            icon: <DeleteIcon />,
            click: () => {
              openConfirm(setAlert)
            },
          } as ToolbarAction,
        ]
      : []),
  ]

  const content = (
    <>
      <UserView user={user} />
      <ConfirmDialog
        open={alert}
        setOpen={setAlert}
        handleOK={handleDelete}
        title={intl.formatMessage({ id: "common.delete" })}
        content={intl.formatMessage({ id: "common.delete.question" })}
      />
    </>
  )

  if (isMobile) {
    return (
      <MViewLayout offTooltips={offTooltips} noList>
        <Box sx={mobileInfoStyles}>
          <div className="right-info">{content}</div>
        </Box>
      </MViewLayout>
    )
  }

  return (
    <Box
      sx={{
        backgroundColor: "white",
        width: "100%",
        minHeight: 464,
        borderRadius: "4px",
        boxShadow:
          "0px 2px 1px -1px rgb(0 0 0 / 20%), 0px 1px 1px 0px rgb(0 0 0 / 14%), 0px 1px 3px 0px rgb(0 0 0 / 12%)",
      }}
    >
      <AccountEditToolbar
        selected={false}
        onTooltips={[]}
        offTooltips={offTooltips}
        title={intl.formatMessage({ id: "account.info" })}
      />
      {content}
    </Box>
  )
}
