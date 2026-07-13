import { useEffect, useMemo, useState } from "react"
import { useRecoilValue } from "recoil"
import axios from "axios"
import { useIntl } from "react-intl"
import { useParams, useNavigate, useLocation } from "react-router"
import { useSnackbar } from "notistack"
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import EditIcon from "@mui/icons-material/Edit"
import CancelIcon from "@mui/icons-material/Cancel"
import { useIsMobile } from "@/hooks/useResponsive"
import type { MobileListItem, TableHeadCell, ToolbarAction } from "@/admin/types"
import { useInvalidateAdminQueries, useUserListQuery } from "@/admin/hooks/useAdminQueries"

import SingleTable from "../../common/tables/single/SingleTable"
import MListLayout from "../../layout/MListLayout"
import ConfirmDialog from "../../common/dialog/Confirm"
import { userState } from "../../../recoils/layout"
import { execute } from "../../../utils/Executor"
import { userFilter } from "../../../utils/FilterCondition"

interface AccountRow extends MobileListItem {
  userid?: string
  username?: string
  phone?: string
  sabun?: number | string
}

interface UserApiItem {
  userid: string
  username?: string
  phone?: string
  sabun?: number | string
}

export default function AccountList() {
  const isMobile = useIsMobile()
  const [alert, setAlert] = useState(false)
  const [reload, setReload] = useState(false)
  const [keyword, setKeyword] = useState("")
  const [mobileSelected, setMobileSelected] = useState<MobileListItem | null>(null)
  const { data: users = [] } = useUserListQuery()
  const { invalidateUsers } = useInvalidateAdminQueries()
  const loginUser = useRecoilValue(userState)
  const { id } = useParams()
  const [target, setTarget] = useState<string | number | null | undefined>(id)
  const navigate = useNavigate()
  const location = useLocation()
  const { enqueueSnackbar } = useSnackbar()
  const intl = useIntl()
  const isAdmin = loginUser?.isAdmin === "true"

  useEffect(() => {
    setTarget(id ?? null)
  }, [id])

  const list: AccountRow[] = useMemo(
    () =>
      (users as UserApiItem[]).map(u => ({
        id: u.userid ?? "",
        userid: u.userid,
        username: u.username,
        phone: u.phone,
        sabun: u.sabun,
        primary: u.username,
        secondary: u.phone,
        name: u.username,
      })),
    [users],
  )

  const setSelected = (selectedId: string | number | null) => {
    setTarget(selectedId)
    if (selectedId == null) {
      navigate("/admin/account")
    } else {
      navigate(`/admin/account/${selectedId}`)
    }
  }

  const handleDelete = async () => {
    const deleteId = isMobile ? mobileSelected?.id : target
    if (!deleteId) return

    await execute(async () => {
      await axios.delete(`/api/v1/admin/users/${deleteId}`)
      await invalidateUsers()
      enqueueSnackbar(intl.formatMessage({ id: "account.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate("/admin/account")
      }, 100)
    }, enqueueSnackbar)
  }

  const headCells: TableHeadCell[] = [
    {
      id: "userid",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "account.id" }),
    },
    {
      id: "username",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "account.name" }),
    },
    {
      id: "phone",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "account.phone" }),
    },
    {
      id: "sabun",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "account.sabun" }),
    },
  ]

  const onCancel = () => {
    navigate("/admin/account")
  }

  const onTooltips: ToolbarAction[] = [
    {
      title: "Edit",
      icon: <EditIcon />,
      click: () => {
        const editId = isMobile ? mobileSelected?.id : target
        if (editId) navigate(`/admin/account/${editId}/edit`)
      },
    },
    ...(isAdmin
      ? [
          {
            title: "Delete",
            icon: <DeleteIcon />,
            click: () => {
              setAlert(true)
            },
          } as ToolbarAction,
        ]
      : []),
    {
      title: "Cancel",
      icon: <CancelIcon />,
      click: () => {
        if (location.pathname.endsWith("/edit") || location.pathname.endsWith("/new")) {
          setReload(true)
        } else {
          onCancel()
        }
      },
    },
  ]

  const offTooltips: ToolbarAction[] = isAdmin
    ? [
        {
          title: "Add",
          icon: <AddIcon sx={isMobile ? { color: "white" } : undefined} />,
          click: () => {
            navigate("/admin/account/new")
          },
        },
      ]
    : []

  const rows = userFilter({ list, keyword })

  const dialogs = (
    <>
      <ConfirmDialog
        open={alert}
        setOpen={setAlert}
        handleOK={handleDelete}
        title={intl.formatMessage({ id: "common.delete" })}
        content={intl.formatMessage({ id: "common.delete.question" })}
      />
      <ConfirmDialog
        open={reload}
        setOpen={setReload}
        handleOK={onCancel}
        title={intl.formatMessage({ id: "common.reload" })}
        content={intl.formatMessage({ id: "common.reload.question" })}
      />
    </>
  )

  if (isMobile) {
    return (
      <>
        <MListLayout
          onTooltips={onTooltips}
          offTooltips={offTooltips}
          selected={mobileSelected}
          setSelected={setMobileSelected}
          list={rows as MobileListItem[]}
          navi
        />
        {dialogs}
      </>
    )
  }

  return (
    <>
      <SingleTable
        selected={target}
        setSelected={setSelected}
        headCells={headCells}
        rows={rows}
        onTooltips={onTooltips}
        offTooltips={offTooltips}
        showTooltip
        useSrch
        setKeyword={setKeyword}
      />
      {dialogs}
    </>
  )
}
