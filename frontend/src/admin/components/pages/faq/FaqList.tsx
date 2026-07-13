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
import { useInvalidateAdminQueries, useFaqListQuery } from "@/admin/hooks/useAdminQueries"

import SingleTable from "../../common/tables/single/SingleTable"
import MListLayout from "../../layout/MListLayout"
import ConfirmDialog from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"
import { unescape } from "../../../utils/XSSFilter"
import { faqFilter } from "../../../utils/FilterCondition"

interface FaqRow extends MobileListItem {
  sortno?: number | string
  category?: string
  question?: string
}

interface FaqApiItem {
  faqid: string | number
  sortno?: number | string
  category?: string
  question?: string
}

export default function FaqList() {
  const isMobile = useIsMobile()
  const [alert, setAlert] = useState(false)
  const [reload, setReload] = useState(false)
  const [keyword, setKeyword] = useState("")
  const [mobileSelected, setMobileSelected] = useState<MobileListItem | null>(null)
  // FAQ 목록 — TanStack Query
  const { data: faqs = [], isLoading } = useFaqListQuery()
  const { invalidateFaqs } = useInvalidateAdminQueries()
  const { id } = useParams()
  const [target, setTarget] = useState<string | number | null | undefined>(id)
  const navigate = useNavigate()
  const location = useLocation()
  const { enqueueSnackbar } = useSnackbar()
  const intl = useIntl()

  useEffect(() => {
    setTarget(id ?? null)
  }, [id])

  const list: FaqRow[] = useMemo(
    () =>
      (faqs as FaqApiItem[]).map(faq => ({
        id: faq.faqid,
        sortno: faq.sortno,
        category: faq.category,
        question: unescape(faq.question ?? ""),
        primary: unescape(faq.question ?? ""),
        secondary: faq.category,
      })),
    [faqs],
  )

  const setSelected = (selectedId: string | number | null) => {
    setTarget(selectedId)
    if (selectedId == null) {
      navigate("/admin/faq")
    } else {
      navigate(`/admin/faq/${selectedId}`)
    }
  }

  const handleDelete = async () => {
    const deleteId = isMobile ? mobileSelected?.id : target
    if (!deleteId) return

    await execute(async () => {
      await adminApi.deleteFaq(deleteId)
      await invalidateFaqs()
      enqueueSnackbar(intl.formatMessage({ id: "faq.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate("/admin/faq")
      }, 100)
    }, enqueueSnackbar)
  }

  const headCells: TableHeadCell[] = [
    {
      id: "sortno",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "faq.sortno" }),
    },
    {
      id: "category",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "faq.category" }),
    },
    {
      id: "question",
      numeric: false,
      disablePadding: false,
      label: intl.formatMessage({ id: "faq.question" }),
    },
  ]

  const onCancel = () => {
    navigate("/admin/faq")
  }

  const onTooltips: ToolbarAction[] = [
    {
      title: "Edit",
      icon: <EditIcon />,
      click: () => {
        const editId = isMobile ? mobileSelected?.id : target
        if (editId) navigate(`/admin/faq/${editId}/edit`)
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
        navigate("/admin/faq/new")
      },
    },
  ]

  const rows = faqFilter({ list, keyword })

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
