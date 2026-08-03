import { useState, useMemo } from "react"
import { useNavigate, useParams } from "react-router"
import { useIntl } from "react-intl"
import { useSnackbar } from "notistack"
import axios from "axios"
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import { useIsMobile } from "../../../../hooks/useResponsive"
import type { MobileListItem, TableHeadCell, ToolbarAction } from "../../../types"
import { adminApi } from "../../../api/resources"
import { useInvalidateAdminQueries, useRoleListQuery } from "../../../hooks/useAdminQueries"

import AddRoleDiv from "./div/AddRoleDiv"
import ConfirmDialog, { openConfirm } from "../../common/dialog/Confirm"
import SingleTable from "../../common/tables/single/SingleTable"
import MListLayout from "../../layout/MListLayout"
import { execute } from "../../../utils/Executor"

interface RoleRow extends MobileListItem {
  roleid: string
  rolename?: string
}

interface RoleApiItem {
  roleid: string
  rolename?: string
}

export default function RoleList() {
  const isMobile = useIsMobile()
  const [mobileSelected, setMobileSelected] = useState<MobileListItem | null>(null)
  const [open, setOpen] = useState(false)
  const [delAlert, setDelAlert] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [salert, setSAlert] = useState(false)
  const navigate = useNavigate()
  const { id } = useParams()
  // URL을 선택 상태의 SSOT로 사용
  const target = id ?? null
  const { data: roles = [] } = useRoleListQuery()
  const { invalidateRoles } = useInvalidateAdminQueries()
  const { formatMessage } = useIntl()
  const { enqueueSnackbar } = useSnackbar()

  const list: RoleRow[] = useMemo(
    () =>
      (roles as RoleApiItem[]).map(role => ({
        id: role.roleid,
        roleid: role.roleid,
        rolename: role.rolename,
        primary: role.rolename,
        secondary: role.roleid,
      })),
    [roles],
  )

  const handleDelete = async () => {
    const deleteId = isMobile ? mobileSelected?.id : target
    if (!deleteId) return

    await execute(async () => {
      await axios.delete(`/api/v1/admin/role/${deleteId}`)
      await invalidateRoles()
      setMobileSelected(null)
      enqueueSnackbar(formatMessage({ id: "role.delete.snackbar" }), {
        variant: "warning",
      })
      if (!isMobile) {
        navigate("/admin/role")
      }
    }, enqueueSnackbar)
  }

  const handleAdd = async (datas: { roleid: string; rolename: string }) => {
    await execute(async () => {
      await axios.post("/api/v1/admin/role", datas)
      await invalidateRoles()
      setOpen(false)
      enqueueSnackbar(formatMessage({ id: "role.add.snackbar" }))
    }, enqueueSnackbar)
  }

  const setSelected = (selectedId: string | number | null) => {
    if (selectedId == null) {
      navigate("/admin/role")
    } else {
      navigate(`/admin/role/${selectedId}`)
    }
  }

  const headCells: TableHeadCell[] = [
    {
      id: "roleid",
      disablePadding: false,
      label: formatMessage({ id: "role.id" }),
    },
    {
      id: "rolename",
      disablePadding: false,
      label: formatMessage({ id: "role.name" }),
    },
  ]

  const onPrevDelete = async () => {
    const roleId = isMobile ? mobileSelected?.id : target
    if (roleId == null) return
    const data = await adminApi.getRoleUsers(roleId)
    const size = data?.length ?? 0
    if (size === 0) {
      openConfirm(setDelAlert)
    } else {
      setTitle(formatMessage({ id: "common.info" }))
      setContent(formatMessage({ id: "error.account.delete" }))
      openConfirm(setSAlert)
    }
  }

  const onTooltips: ToolbarAction[] = [
    {
      title: "Delete",
      icon: <DeleteIcon />,
      click: onPrevDelete,
    },
  ]

  const offTooltips: ToolbarAction[] = [
    {
      title: "Add",
      icon: <AddIcon />,
      click: () => {
        setOpen(true)
      },
    },
  ]

  const dialogs = (
    <>
      <AddRoleDiv
        open={open}
        setOpen={setOpen}
        title={formatMessage({ id: "role.add" })}
        handleAdd={handleAdd}
      />
      <ConfirmDialog
        open={delAlert}
        setOpen={setDelAlert}
        handleOK={handleDelete}
        title={formatMessage({ id: "common.delete" })}
        content={formatMessage({ id: "common.delete.question" })}
      />
      <ConfirmDialog open={salert} setOpen={setSAlert} title={title} content={content} />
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
          list={list}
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
        rows={list}
        onTooltips={onTooltips}
        offTooltips={offTooltips}
        showTooltip
      />
      {dialogs}
    </>
  )
}
