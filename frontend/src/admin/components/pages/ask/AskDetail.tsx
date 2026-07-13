import { useState } from "react"
import { useSnackbar } from "notistack"
import { useParams, useNavigate } from "react-router"
import { useIntl } from "react-intl"
import { Box } from "@mui/material"
import { adminApi } from "@/admin/api/resources"
import {
  useAskDetailQuery,
  useAskFilesQuery,
  useInvalidateAdminQueries,
} from "@/admin/hooks/useAdminQueries"

import ConfirmDialog from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"
import formatDate from "../../../utils/formatDate"
import SafeHtml from "@/components/common/SafeHtml"

interface AskDetailData {
  title?: string
  createdate?: string
  category?: string
  email?: string
  text?: string
}

interface AskFileItem {
  fileid: string | number
  filename?: string
}

export default function AskDetail() {
  const intl = useIntl()
  const [alert, setAlert] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const params = useParams()
  const navigate = useNavigate()
  const askid = params?.id
  const { data: ask } = useAskDetailQuery(askid)
  const { data: files = [] } = useAskFilesQuery(askid)
  const { invalidateAsks } = useInvalidateAdminQueries()

  const askData = (ask ?? null) as AskDetailData | null
  const fileList = (files as AskFileItem[]) ?? []

  const handleDelete = async () => {
    if (!askid) return

    await execute(async () => {
      await adminApi.deleteAsk(askid)
      await invalidateAsks()
      enqueueSnackbar(intl.formatMessage({ id: "ask.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate("/admin/ask")
      }, 100)
    }, enqueueSnackbar)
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
              <Box>{askData && <SafeHtml html={askData.title ?? ""} />}</Box>
            </Box>
            <Box component="li">
              <Box className="header">작성 시간</Box>
              <Box>{askData && formatDate(String(askData.createdate ?? ""))}</Box>
            </Box>
            <Box component="li">
              <Box className="header">분류</Box>
              <Box>{askData?.category}</Box>
            </Box>
            <Box component="li">
              <Box className="header">이메일</Box>
              <Box>{askData?.email}</Box>
            </Box>
            <Box component="li">
              <Box className="header">내용</Box>
              <Box>{askData && <SafeHtml html={askData.text ?? ""} rich />}</Box>
            </Box>
            <Box component="li">
              <Box className="header">첨부 파일</Box>
              <Box>
                {fileList.map(file => {
                  const { fileid, filename } = file
                  const fileLink = `/file/${fileid}`
                  return (
                    <Box key={fileid}>
                      <Box component="img" src={fileLink} alt={filename ?? `첨부파일 ${fileid}`} />
                    </Box>
                  )
                })}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <ConfirmDialog
        open={alert}
        setOpen={setAlert}
        handleOK={handleDelete}
        title={intl.formatMessage({ id: "common.delete" })}
        content={intl.formatMessage({ id: "common.delete.question" })}
      />
    </>
  )
}
