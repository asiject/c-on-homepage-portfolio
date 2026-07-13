import { useEffect, useMemo, useState } from "react"
import { useIntl } from "react-intl"
import { useParams, useNavigate, useLocation } from "react-router"
import { useSnackbar } from "notistack"
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import EditIcon from "@mui/icons-material/Edit"
import CancelIcon from "@mui/icons-material/Cancel"
import { useIsMobile } from "@/hooks/useResponsive"
import type { MobileListItem, TableHeadCell, ToolbarAction } from "@/admin/types"
import { adminApi } from "@/admin/api/resources"
import { useInvalidateAdminQueries, useNoticeListQuery } from "@/admin/hooks/useAdminQueries"

import SingleTable from "../../common/tables/single/SingleTable"
import MListLayout from "../../layout/MListLayout"
import ConfirmDialog from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"
import formatDate from "../../../utils/formatDate"
import { unescape } from "../../../utils/XSSFilter"
import { noticeFilter } from "../../../utils/FilterCondition"

interface NoticeRow extends MobileListItem {
  category?: string
  title?: string
  writer?: string
  createdate?: string
}

interface NoticeApiItem {
  noticeid: string | number
  category?: string
  title?: string
  writer?: string
  createdate?: string
}

export default function NoticeList() {
  const isMobile = useIsMobile()
  const [alert, setAlert] = useState(false)
  const [reload, setReload] = useState(false)
  const [keyword, setKeyword] = useState("")
  const [mobileSelected, setMobileSelected] = useState<MobileListItem | null>(null)
  const { data: notices = [], isLoading } = useNoticeListQuery()
  const { invalidateNotices } = useInvalidateAdminQueries()
  const { id } = useParams()
  const [target, setTarget] = useState<string | number | null | undefined>(id)
  const navigate = useNavigate()
  const location = useLocation()
  const { enqueueSnackbar } = useSnackbar()
  const intl = useIntl()

  useEffect(() => {
    setTarget(id ?? null)
  }, [id])

  const list: NoticeRow[] = useMemo(
    () =>
      (notices as NoticeApiItem[]).map(notice => ({
        id: notice.noticeid,
        category: notice.category,
        title: unescape(notice.title ?? ""),
        writer: notice.writer,
        createdate: formatDate(notice.createdate ?? ""),
        primary: unescape(notice.title ?? ""),
        secondary: notice.writer,
      })),
    [notices],
  )

  const setSelected = (selectedId: string | number | null) => {
    setTarget(selectedId)
    if (selectedId == null) {
      navigate("/admin/notice")
    } else {
      navigate(`/admin/notice/${selectedId}`)
    }
  }

  const handleDelete = async () => {
    const deleteId = isMobile ? mobileSelected?.id : target
    if (!deleteId) return

    await execute(async () => {
      await adminApi.deleteNotice(deleteId)
      await invalidateNotices()
      enqueueSnackbar(intl.formatMessage({ id: "notice.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate("/admin/notice")
      }, 100)
    }, enqueueSnackbar)
  }

  const headCells: TableHeadCell[] = [
    {
      id: "category",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "notice.category" }),
    },
    {
      id: "title",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "notice.title" }),
    },
    {
      id: "writer",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "notice.writer" }),
    },
    {
      id: "createdate",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "notice.createdate" }),
    },
  ]

  const onCancel = () => {
    navigate("/admin/notice")
  }

  const onTooltips: ToolbarAction[] = [
    {
      title: "Edit",
      icon: <EditIcon />,
      click: () => {
        const editId = isMobile ? mobileSelected?.id : target
        if (editId) navigate(`/admin/notice/${editId}/edit`)
      },
    },
    {
      title: "Delete",
      icon: <DeleteIcon />,
      click: () => {
        setAlert(true)
      },
    },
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

  const offTooltips: ToolbarAction[] = [
    {
      title: "Add",
      icon: <AddIcon sx={isMobile ? { color: "white" } : undefined} />,
      click: () => {
        navigate("/admin/notice/new")
      },
    },
  ]

  const rows = noticeFilter({ list, keyword })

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

  if (isLoading) {
    return <div role="status">Loading...</div>
  }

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
