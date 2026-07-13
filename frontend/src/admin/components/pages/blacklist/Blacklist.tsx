import { useState, useEffect, useMemo } from "react"
import { useNavigate, useParams } from "react-router"
import { useIntl } from "react-intl"
import { useSnackbar } from "notistack"
import axios from "axios"
import { format } from "date-fns"
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import { useIsMobile } from "@/hooks/useResponsive"
import type { MobileListItem, TableHeadCell, ToolbarAction } from "@/admin/types"
import { useBlacklistQuery, useInvalidateAdminQueries } from "@/admin/hooks/useAdminQueries"

import AddBlacklistDiv from "./div/AddBlacklistDiv"
import ConfirmDialog from "../../common/dialog/Confirm"
import SingleTable from "../../common/tables/single/SingleTable"
import MListLayout from "../../layout/MListLayout"
import { execute } from "../../../utils/Executor"
import { blacklistFilter } from "../../../utils/FilterCondition"

interface BlacklistRow extends MobileListItem {
  userid: string
  status?: string
  startDate?: string
  endDate?: string
  description?: string
}

interface BlacklistApiItem {
  blacklistid: string | number
  userid: string
  status?: string
  startDate: string
  endDate: string
  description: string
}

const formatMobileSecondary = (description: string, startDate: string, endDate: string) =>
  `${description} (${format(new Date(startDate), "MM-dd ")}~ ${format(new Date(endDate), "MM-dd ")})`

export default function Blacklist() {
  const isMobile = useIsMobile()
  const [target, setTarget] = useState<string | number | null>(null)
  const [mobileSelected, setMobileSelected] = useState<MobileListItem | null>(null)
  const [keyword, setKeyword] = useState("")
  const [open, setOpen] = useState(false)
  const [delAlert, setDelAlert] = useState(false)
  const [title] = useState("")
  const [content] = useState("")
  const [salert, setSAlert] = useState(false)
  const [page, setPage] = useState(1)
  const navigate = useNavigate()
  const { id } = useParams()
  const { data: items = [] } = useBlacklistQuery()
  const { invalidateBlacklist } = useInvalidateAdminQueries()
  const { formatMessage } = useIntl()
  const { enqueueSnackbar } = useSnackbar()

  useEffect(() => {
    setTarget(id ?? null)
  }, [id])

  const list: BlacklistRow[] = useMemo(
    () =>
      (items as BlacklistApiItem[]).map(item => ({
        id: item.blacklistid,
        userid: item.userid,
        status: item.status,
        startDate: format(new Date(item.startDate), "yyyy-MM-dd HH:mm:ss"),
        endDate: format(new Date(item.endDate), "yyyy-MM-dd HH:mm:ss"),
        description: item.description,
        primary: item.userid,
        secondary: formatMobileSecondary(item.description, item.startDate, item.endDate),
      })),
    [items],
  )

  const handleDelete = async () => {
    const blacklistId = isMobile ? mobileSelected?.id : target
    if (!blacklistId) return

    await execute(async () => {
      await axios.delete(`/api/v1/admin/blacklist/${blacklistId}`)
      await invalidateBlacklist()
      setTarget(null)
      setMobileSelected(null)
      enqueueSnackbar(formatMessage({ id: "role.delete.snackbar" }), {
        variant: "warning",
      })
      if (!isMobile) {
        navigate("/admin/blacklist")
      }
    }, enqueueSnackbar)
  }

  const handleAdd = async (datas: {
    userid: string
    status: string
    startDate: string
    endDate: string
    description: string
  }) => {
    await execute(async () => {
      await axios.post("/api/v1/admin/blacklist", datas)
      await invalidateBlacklist()
      setOpen(false)
      enqueueSnackbar(formatMessage({ id: "blacklist.add.snackbar" }))
    }, enqueueSnackbar)
  }

  const setSelected = (selectedId: string | number | null) => {
    setTarget(selectedId)
  }

  const headCells: TableHeadCell[] = [
    {
      id: "userid",
      disablePadding: false,
      label: formatMessage({ id: "blacklist.userid" }),
    },
    {
      id: "status",
      disablePadding: false,
      label: formatMessage({ id: "blacklist.status" }),
    },
    {
      id: "startdate",
      disablePadding: false,
      label: formatMessage({ id: "blacklist.startdate" }),
    },
    {
      id: "enddate",
      disablePadding: false,
      label: formatMessage({ id: "blacklist.enddate" }),
    },
    {
      id: "description",
      disablePadding: false,
      label: formatMessage({ id: "blacklist.description" }),
    },
  ]

  const onTooltips: ToolbarAction[] = [
    {
      title: "Delete",
      icon: <DeleteIcon />,
      click: () => {
        setDelAlert(true)
      },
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

  const rows = blacklistFilter({ list, keyword })
  const pagingRows = isMobile ? rows?.filter((_, i) => i < 10 * page) : rows

  const dialogs = (
    <>
      <AddBlacklistDiv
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
          list={pagingRows as MobileListItem[]}
          onTooltips={onTooltips}
          offTooltips={offTooltips}
          setPage={setPage}
          size={rows?.length}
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
