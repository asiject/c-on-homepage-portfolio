import { useEffect, useState, useRef } from "react"
import { useParams, useNavigate, useLocation } from "react-router"
import { useIntl } from "react-intl"
import { useSnackbar } from "notistack"
import axios from "axios"
import CheckIcon from "@mui/icons-material/Check"
import CancelIcon from "@mui/icons-material/Cancel"
import { Box } from "@mui/system"
import { useIsMobile } from "@/hooks/useResponsive"
import type { AdminUser, ToolbarAction } from "@/admin/types"
import { useInvalidateAdminQueries, useUserDetailQuery } from "@/admin/hooks/useAdminQueries"

import UserEdit from "./UserEdit"
import AccountEditToolbar from "./toolbar/AccountEditToolbar"
import MViewLayout from "../../layout/MViewLayout"
import { execute } from "../../../utils/Executor"
import ConfirmDialog, { openConfirm } from "../../common/dialog/Confirm"

interface UserFormData {
  userid?: string
  loginid?: string
  username?: string
  phone?: string
  sabun?: number | string
  [key: string]: unknown
}

export default function AccountEdit() {
  const isMobile = useIsMobile()
  const [ready, setReady] = useState(false)
  const intl = useIntl()
  const submitRef = useRef<HTMLInputElement>(null)
  const params = useParams()
  const userid = params?.id
  const navigate = useNavigate()
  const location = useLocation()
  const [reload, setReload] = useState(false)
  const { data: userData, isFetched } = useUserDetailQuery(userid)
  const { invalidateUsers } = useInvalidateAdminQueries()
  const { enqueueSnackbar } = useSnackbar()

  const user = (userid ? (userData as AdminUser | undefined) ?? null : null)

  useEffect(() => {
    if (!userid) {
      setReady(true)
      return
    }
    if (isFetched) setReady(true)
  }, [userid, isFetched])

  const handleSubmit = async (formData: UserFormData) => {
    if (userid) {
      formData.userid = userid
      await execute(async () => {
        await axios.put(`/api/v1/admin/users/${userid}`, formData)
        await invalidateUsers()
        enqueueSnackbar(intl.formatMessage({ id: "account.edit.snackbar" }))
        setTimeout(() => {
          navigate(isMobile ? "/admin/account" : `/admin/account/${userid}`)
        }, 100)
      }, enqueueSnackbar)
    } else {
      await execute(async () => {
        const uresult = await axios.post("/api/v1/admin/users", formData)
        const insertId = uresult?.data?.insertId as string | number
        await invalidateUsers()
        enqueueSnackbar(intl.formatMessage({ id: "account.add.snackbar" }))
        setTimeout(() => {
          navigate(`/admin/account/${insertId}`)
        }, 100)
      }, enqueueSnackbar)
    }
  }

  const onCancel = () => {
    navigate("/admin/account")
  }

  const onTooltips: ToolbarAction[] = [
    {
      title: isMobile ? "Check" : "Save",
      icon: <CheckIcon />,
      click: () => {
        submitRef.current?.click()
      },
    },
  ]

  const desktopOnTooltips: ToolbarAction[] = [
    ...onTooltips,
    {
      title: "Cancel",
      icon: <CancelIcon />,
      click: () => {
        if (location.pathname.endsWith("/edit") || location.pathname.endsWith("/new")) {
          openConfirm(setReload)
        } else {
          onCancel()
        }
      },
    },
  ]

  const editForm =
    ready &&
    (userid ? user : true) && (
      <UserEdit user={user} submitRef={submitRef} onSubmit={handleSubmit} />
    )

  const reloadDialog = (
    <ConfirmDialog
      open={reload}
      setOpen={setReload}
      handleOK={onCancel}
      title={intl.formatMessage({ id: "common.reload" })}
      content={intl.formatMessage({ id: "common.reload.question" })}
    />
  )

  if (isMobile) {
    return (
      <>
        <MViewLayout offTooltips={onTooltips} noList>
          {editForm}
        </MViewLayout>
        {reloadDialog}
      </>
    )
  }

  return (
    <>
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
          selected
          onTooltips={desktopOnTooltips}
          offTooltips={[]}
          title={
            userid ? intl.formatMessage({ id: "account.edit" }) : intl.formatMessage({ id: "account.add" })
          }
        />
        {editForm}
      </Box>
      {reloadDialog}
    </>
  )
}
