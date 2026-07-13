import { useEffect, useMemo, useState } from "react"
import { useIntl } from "react-intl"
import { useParams, useNavigate, useLocation } from "react-router"
import { useSnackbar } from "notistack"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import CancelIcon from "@mui/icons-material/Cancel"
import { useIsMobile } from "@/hooks/useResponsive"
import type { MobileListItem, TableHeadCell, ToolbarAction } from "@/admin/types"
import { adminApi } from "@/admin/api/resources"
import { useAskListQuery, useInvalidateAdminQueries } from "@/admin/hooks/useAdminQueries"

import SingleTable from "../../common/tables/single/SingleTable"
import MListLayout from "../../layout/MListLayout"
import ConfirmDialog from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"
import formatDate from "../../../utils/formatDate"
import { askFilter } from "../../../utils/FilterCondition"

interface AskRow extends MobileListItem {
  category?: string
  title?: string
  email?: string
  createdate?: string
}

interface AskApiItem {
  askid: string | number
  category?: string
  title?: string
  email?: string
  createdate?: string
}

export default function AskList() {
  const isMobile = useIsMobile()
  const [alert, setAlert] = useState(false)
  const [reload, setReload] = useState(false)
  const [keyword, setKeyword] = useState("")
  const [mobileSelected, setMobileSelected] = useState<MobileListItem | null>(null)
  // 문의 목록 — TanStack Query
  const { data: asks = [], isLoading } = useAskListQuery()
  const { invalidateAsks } = useInvalidateAdminQueries()
  const { id } = useParams()
  const [target, setTarget] = useState<string | number | null | undefined>(id)
  const navigate = useNavigate()
  const location = useLocation()
  const { enqueueSnackbar } = useSnackbar()
  const intl = useIntl()

  useEffect(() => {
    setTarget(id ?? null)
  }, [id])

  const list: AskRow[] = useMemo(
    () =>
      (asks as AskApiItem[]).map(ask => ({
        id: ask.askid,
        category: ask.category,
        title: ask.title,
        email: ask.email,
        createdate: formatDate(ask.createdate ?? ""),
        primary: ask.title,
        secondary: ask.email,
      })),
    [asks],
  )

  const setSelected = (selectedId: string | number | null) => {
    setTarget(selectedId)
    if (selectedId == null) {
      navigate("/admin/ask")
    } else {
      navigate(`/admin/ask/${selectedId}`)
    }
  }

  const handleDelete = async () => {
    const deleteId = isMobile ? mobileSelected?.id : target
    if (!deleteId) return

    await execute(async () => {
      await adminApi.deleteAsk(deleteId)
      await invalidateAsks()
      enqueueSnackbar(intl.formatMessage({ id: "ask.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate("/admin/ask")
      }, 100)
    }, enqueueSnackbar)
  }

  const headCells: TableHeadCell[] = [
    {
      id: "category",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "ask.category" }),
    },
    {
      id: "title",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "ask.title" }),
    },
    {
      id: "email",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "ask.email" }),
    },
    {
      id: "createdate",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "ask.createdate" }),
    },
  ]

  const onCancel = () => {
    navigate("/admin/ask")
  }

  const onTooltips: ToolbarAction[] = [
    {
      title: "Edit",
      icon: <EditIcon />,
      click: () => {
        const editId = isMobile ? mobileSelected?.id : target
        if (editId) navigate(`/admin/ask/${editId}/edit`)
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

  const offTooltips: ToolbarAction[] = []

  const rows = askFilter({ list, keyword })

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
    return <div role="status">{intl.formatMessage({ id: "common.loading", defaultMessage: "Loading..." })}</div>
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
