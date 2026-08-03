import { useState } from "react"
import { useSnackbar } from "notistack"
import { useParams, useNavigate } from "react-router"
import { useIntl } from "react-intl"
import { Box } from "@mui/material"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import { useIsMobile } from "@/hooks/useResponsive"
import type { ToolbarAction } from "@/admin/types"
import { adminApi } from "@/admin/api/resources"
import { useInvalidateAdminQueries, useNoticeDetailQuery } from "@/admin/hooks/useAdminQueries"

import NoticeEditToolbar from "./toolbar/NoticeEditToolbar"
import MViewLayout from "../../layout/MViewLayout"
import ConfirmDialog, { openConfirm } from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"
import formatDate from "../../../utils/formatDate"
import { unescape } from "../../../utils/XSSFilter"
import SafeHtml from "@/components/common/SafeHtml"

interface NoticeDetailData {
  title?: string
  writer?: string
  category?: string
  content?: string
  createdate?: string
  updatedate?: string
}

const mobileDetailStyles = {
  "ul, li": {
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  li: {
    display: "flex",
    padding: "8px 16px",
    ".header": { width: "100px", flexShrink: 0 },
  },
}

function NoticeDetailContent({ notice }: { notice: NoticeDetailData | null }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        ul: {
          li: {
            display: "flex",
            listStyle: "none",
            ".header": { width: "120px" },
            "> div": { padding: "8px 20px" },
          },
        },
      }}
    >
      <Box component="ul">
        <Box component="li">
          <Box className="header">제목</Box>
          <Box>{notice && unescape(notice.title ?? "")}</Box>
        </Box>
        <Box component="li">
          <Box className="header">작성 시간</Box>
          <Box>
            {notice && formatDate(String(notice.createdate ?? ""))}
            {notice && notice.createdate !== notice.updatedate
              ? ` | 수정 시간 : ${formatDate(String(notice.updatedate ?? ""))}`
              : ""}
          </Box>
        </Box>
        <Box component="li">
          <Box className="header">작성자</Box>
          <Box>{notice?.writer}</Box>
        </Box>
        <Box component="li">
          <Box className="header">분류</Box>
          <Box>{notice?.category}</Box>
        </Box>
        <Box component="li">
          <Box className="header">내용</Box>
          <Box>{notice && <SafeHtml html={String(notice.content ?? "")} rich />}</Box>
        </Box>
      </Box>
    </Box>
  )
}

export default function NoticeDetail() {
  const isMobile = useIsMobile()
  const intl = useIntl()
  const [alert, setAlert] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const params = useParams()
  const navigate = useNavigate()
  const noticeid = params?.id
  // 공지 상세 — TanStack Query
  const { data: notice } = useNoticeDetailQuery(noticeid)
  const { invalidateNotices } = useInvalidateAdminQueries()

  const noticeData = (notice ?? null) as NoticeDetailData | null

  const handleDelete = async () => {
    if (!noticeid) return

    await execute(async () => {
      await adminApi.deleteNotice(noticeid)
      await invalidateNotices()
      enqueueSnackbar(intl.formatMessage({ id: "notice.delete.snackbar" }), {
        variant: "warning",
      })
      if (isMobile) {
        navigate(-1)
      } else {
        setTimeout(() => {
          navigate("/admin/notice")
        }, 100)
      }
    }, enqueueSnackbar)
  }

  const offTooltips: ToolbarAction[] = [
    {
      title: "Edit",
      icon: <EditIcon />,
      click: () => {
        navigate(isMobile ? "./edit" : `/admin/notice/${noticeid}/edit`)
      },
    },
    {
      title: "Delete",
      icon: <DeleteIcon />,
      click: () => {
        openConfirm(setAlert)
      },
    },
  ]

  const confirmDialog = (
    <ConfirmDialog
      open={alert}
      setOpen={setAlert}
      handleOK={handleDelete}
      title={intl.formatMessage({ id: "common.delete" })}
      content={intl.formatMessage({ id: "common.delete.question" })}
    />
  )

  if (isMobile) {
    return (
      <MViewLayout offTooltips={offTooltips} noList>
        <Box sx={mobileDetailStyles}>
          <NoticeDetailContent notice={noticeData} />
          {confirmDialog}
        </Box>
      </MViewLayout>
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
        <NoticeEditToolbar
          selected={false}
          onTooltips={[]}
          offTooltips={offTooltips}
          title={intl.formatMessage({ id: "notice.info" })}
        />
        <NoticeDetailContent notice={noticeData} />
      </Box>
      {confirmDialog}
    </>
  )
}
