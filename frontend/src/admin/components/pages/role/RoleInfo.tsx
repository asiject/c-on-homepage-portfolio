import { useState, useMemo } from "react"
import axios from "axios"
import { useParams } from "react-router"
import { useSnackbar } from "notistack"
import { useIntl } from "react-intl"
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import { useIsMobile } from "@/hooks/useResponsive"
import type { CheckTableRow, MobileListItem, TableHeadCell, ToolbarAction } from "@/admin/types"
import {
  useInvalidateAdminQueries,
  useRoleUsersQuery,
  useUserListQuery,
} from "@/admin/hooks/useAdminQueries"

import CheckTable from "../../common/tables/check/CheckTable"
import MViewLayout from "../../layout/MViewLayout"
import UserListDiv from "../../common/org/UserListDiv"
import ConfirmDialog, { openConfirm } from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"

interface RoleUserRow extends CheckTableRow {
  username: string
  phone?: string
  sabun?: string | number
  primary?: string
  secondary?: string
}

interface RoleUserApiItem {
  user: {
    userid: string
    username: string
    phone?: string
    sabun?: string | number
  }
}

interface UserApiItem {
  userid: string
  username: string
  phone?: string
  sabun?: string | number
}

export default function RoleInfo() {
  const isMobile = useIsMobile()
  const { formatMessage } = useIntl()
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([])
  const [mobileSelected, setMobileSelected] = useState<MobileListItem[]>([])
  const [org, setOrg] = useState(false)
  const [alert, setAlert] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const params = useParams()
  const target = params?.id
  const [prevTarget, setPrevTarget] = useState(target)
  const { data: roleUsers = [] } = useRoleUsersQuery(target)
  const { data: users = [] } = useUserListQuery()
  const { invalidateRoles } = useInvalidateAdminQueries()

  // role 변경 시 선택 초기화 (effect 없이 렌더 중 조정)
  if (target !== prevTarget) {
    setPrevTarget(target)
    setSelectedIds([])
    setMobileSelected([])
  }

  const list: RoleUserRow[] = useMemo(
    () =>
      (roleUsers as RoleUserApiItem[])?.map(({ user }) => ({
        id: user.userid,
        username: user.username,
        phone: user.phone,
        sabun: user.sabun,
        primary: user.username,
        secondary: user.phone,
      })) ?? [],
    [roleUsers],
  )

  const userList: RoleUserRow[] = useMemo(
    () =>
      (users as UserApiItem[])?.map(u => ({
        id: u.userid,
        username: u.username,
        phone: u.phone,
        sabun: u.sabun,
        primary: u.username,
        secondary: u.phone,
      })) ?? [],
    [users],
  )

  const handleAdd = async (selectList: RoleUserRow[]) => {
    if (!target) return
    await execute(async () => {
      await axios.post(`/api/v1/admin/role/${target}`, {
        uids: selectList?.map(u => u.id),
      })
      await invalidateRoles()
      setOrg(false)
      setSelectedIds([])
      setMobileSelected([])
      enqueueSnackbar(formatMessage({ id: "account.add.snackbar" }))
    }, enqueueSnackbar)
  }

  const handleDelete = async () => {
    if (!target) return
    const idsToDelete = isMobile ? mobileSelected.map(u => u.id) : selectedIds

    await execute(async () => {
      await Promise.all(
        idsToDelete.map(value => axios.delete(`/api/v1/admin/role/${target}/${value}`)),
      )
      await invalidateRoles()
      setSelectedIds([])
      setMobileSelected([])
      enqueueSnackbar(formatMessage({ id: "account.delete.snackbar" }), {
        variant: "warning",
      })
    }, enqueueSnackbar)
  }

  const headCells: TableHeadCell[] = [
    {
      id: "username",
      disablePadding: false,
      label: formatMessage({ id: "account.name" }),
    },
    {
      id: "phone",
      disablePadding: false,
      label: formatMessage({ id: "account.phone" }),
    },
    {
      id: "sabun",
      disablePadding: false,
      label: formatMessage({ id: "account.sabun" }),
    },
  ]

  const onTooltips: ToolbarAction[] = [
    {
      title: "Delete",
      icon: <DeleteIcon />,
      click: () => {
        openConfirm(setAlert)
      },
    },
  ]

  const offTooltips: ToolbarAction[] = [
    ...(target
      ? [
          {
            title: "Add",
            icon: <AddIcon />,
            click: () => {
              setOrg(true)
            },
          } as ToolbarAction,
        ]
      : []),
  ]

  const dialogs = (
    <>
      <UserListDiv
        open={org}
        setOpen={setOrg}
        userList={userList}
        handleAdd={selected => handleAdd(selected as RoleUserRow[])}
        selectList={list}
      />
      <ConfirmDialog
        open={alert}
        setOpen={setAlert}
        handleOK={handleDelete}
        title={formatMessage({ id: "common.delete" })}
        content={formatMessage({ id: "common.delete.question" })}
      />
    </>
  )

  if (isMobile) {
    return (
      <>
        <MViewLayout
          onTooltips={onTooltips}
          offTooltips={offTooltips}
          selected={mobileSelected}
          setSelected={value =>
            setMobileSelected(Array.isArray(value) ? value : value ? [value] : [])
          }
          navi
          list={list}
        />
        {dialogs}
      </>
    )
  }

  return (
    <>
      <CheckTable
        selected={selectedIds}
        setSelected={setSelectedIds}
        headCells={headCells}
        rows={list}
        onTooltips={onTooltips}
        offTooltips={offTooltips}
        showTooltip
      />
      {dialogs}
    </>
  )
}
