import { useState, useEffect, useMemo } from "react"
import { useParams } from "react-router"
import { useIntl } from "react-intl"
import { useSnackbar } from "notistack"
import axios from "axios"
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline"
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline"
import { useIsMobile } from "@/hooks/useResponsive"
import type { MobileListItem, TableHeadCell, ToolbarAction } from "@/admin/types"
import { useInvalidateAdminQueries, useMenuListQuery } from "@/admin/hooks/useAdminQueries"

import AddMenuDiv from "./div/AddMenuDiv"
import SingleTable from "../../common/tables/single/SingleTable"
import MListLayout from "../../layout/MListLayout"
import ConfirmDialog from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"
import { formatMessageId, normalizeMenuTitleId, buildMenuUrl } from "../../../utils/formatMessageId"

interface MenuRow extends MobileListItem {
  menuid: string | number
  url?: string
  titleid?: string
  title?: string
  useyn?: string
}

interface MenuApiItem {
  menuid?: string | number
  id?: string | number
  url?: string
  title: string
  useyn?: string
}

export default function MenuList() {
  const isMobile = useIsMobile()
  const [target, setTarget] = useState<string | number | null>(null)
  const [mobileSelected, setMobileSelected] = useState<MobileListItem | null>(null)
  const [open, setOpen] = useState(false)
  const [delAlert, setDelAlert] = useState(false)
  const [page, setPage] = useState(1)
  const { id } = useParams()
  const { data: menus = [] } = useMenuListQuery()
  const { invalidateMenus } = useInvalidateAdminQueries()
  const { formatMessage } = useIntl()
  const { enqueueSnackbar } = useSnackbar()

  useEffect(() => {
    setTarget(id ?? null)
  }, [id])

  const list: MenuRow[] = useMemo(
    () =>
      (menus as MenuApiItem[]).map(item => {
        const menuid = item.menuid ?? item.id ?? ""
        return {
          id: menuid,
          menuid,
          url: item.url,
          titleid: item.title,
          title: formatMessageId(formatMessage, item.title),
          useyn: item.useyn,
          primary: formatMessageId(formatMessage, item.title),
          secondary: item.url,
        }
      }),
    [menus, formatMessage],
  )

  const handleDelete = async () => {
    const menuId = isMobile ? mobileSelected?.id : target
    if (!menuId) return

    await execute(async () => {
      await axios.delete(`/api/v1/admin/menus/${menuId}`)
      await invalidateMenus()
      setTarget(null)
      setMobileSelected(null)
      enqueueSnackbar(formatMessage({ id: "menu.delete.snackbar" }), {
        variant: "warning",
      })
    }, enqueueSnackbar)
  }

  const handleAdd = async (datas: { title: string; url?: string; [key: string]: unknown }) => {
    await execute(async () => {
      const titleId = normalizeMenuTitleId(datas.title)
      const payload = {
        ...datas,
        title: titleId,
        url: datas.url || buildMenuUrl(titleId),
      }
      await axios.post("/api/v1/admin/menus", payload)
      await invalidateMenus()
      setOpen(false)
      enqueueSnackbar(formatMessage({ id: "menu.add.snackbar" }))
    }, enqueueSnackbar)
  }

  const setSelected = (selectedId: string | number | null) => {
    setTarget(selectedId)
  }

  const handleUseYn = async (useyn: string) => {
    const menuId = isMobile ? mobileSelected?.id : target
    if (!menuId) return

    await execute(async () => {
      await axios.put(`/api/v1/admin/menus/${menuId}/useyn`, { useyn })
      await invalidateMenus()
      enqueueSnackbar(formatMessage({ id: `common.use.${useyn}` }))
      setTarget(null)
      setMobileSelected(null)
    }, enqueueSnackbar)
  }

  const headCells: TableHeadCell[] = [
    {
      id: "menuid",
      disablePadding: false,
      label: formatMessage({ id: "menu.menu.id" }),
    },
    {
      id: "url",
      disablePadding: false,
      label: formatMessage({ id: "menu.menu.url" }),
    },
    {
      id: "titleid",
      disablePadding: false,
      label: formatMessage({ id: "menu.menu.titleid" }),
    },
    {
      id: "menuname",
      disablePadding: false,
      label: formatMessage({ id: "menu.menu.name" }),
    },
    {
      id: "useyn",
      disablePadding: false,
      label: formatMessage({ id: "common.useyn" }),
    },
  ]

  const onPrevDelete = () => {
    setDelAlert(true)
  }

  const onTooltips: ToolbarAction[] = [
    {
      title: "사용",
      icon: <AddCircleOutlineIcon />,
      click: () => {
        handleUseYn("Y")
      },
    },
    {
      title: "미사용",
      icon: <RemoveCircleOutlineIcon />,
      click: () => {
        handleUseYn("N")
      },
    },
    {
      title: "Delete",
      icon: <DeleteIcon />,
      click: onPrevDelete,
    },
  ]

  const offTooltips: ToolbarAction[] = [
    {
      title: "Add",
      icon: <AddIcon sx={isMobile ? { color: "white" } : undefined} />,
      click: () => {
        setOpen(true)
      },
    },
  ]

  const pagingRows = isMobile ? list.filter((_, i) => i < 10 * page) : list

  const dialogs = (
    <>
      <AddMenuDiv
        open={open}
        setOpen={setOpen}
        title={formatMessage({ id: "menu.menu.add" })}
        handleAdd={handleAdd}
      />
      <ConfirmDialog
        open={delAlert}
        setOpen={setDelAlert}
        handleOK={handleDelete}
        title={formatMessage({ id: "common.delete" })}
        content={formatMessage({ id: "common.delete.question" })}
      />
    </>
  )

  if (isMobile) {
    return (
      <>
        <MListLayout
          list={pagingRows}
          onTooltips={onTooltips}
          offTooltips={offTooltips}
          setPage={setPage}
          size={list.length}
          selected={mobileSelected}
          setSelected={setMobileSelected}
          view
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
