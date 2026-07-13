import { useState } from "react"
import { useSnackbar } from "notistack"
import { useParams, useNavigate } from "react-router"
import { useIntl } from "react-intl"
import { Box } from "@mui/material"
import { adminApi } from "@/admin/api/resources"
import { useFaqDetailQuery, useInvalidateAdminQueries } from "@/admin/hooks/useAdminQueries"

import ConfirmDialog from "../../common/dialog/Confirm"
import { execute } from "../../../utils/Executor"
import { unescape } from "../../../utils/XSSFilter"
import SafeHtml from "@/components/common/SafeHtml"

interface FaqDetailData {
  question?: string
  category?: string
  sortno?: number | string
  answer?: string
}

export default function FaqDetail() {
  const intl = useIntl()
  const [alert, setAlert] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const params = useParams()
  const navigate = useNavigate()
  const faqid = params?.id
  // FAQ 상세 — TanStack Query
  const { data: faq } = useFaqDetailQuery(faqid)
  const { invalidateFaqs } = useInvalidateAdminQueries()

  const faqData = (faq ?? null) as FaqDetailData | null

  const handleDelete = async () => {
    if (!faqid) return

    await execute(async () => {
      await adminApi.deleteFaq(faqid)
      await invalidateFaqs()
      enqueueSnackbar(intl.formatMessage({ id: "faq.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate("/admin/faq")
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
              <Box className="header">질문</Box>
              <Box>{faqData && unescape(faqData.question ?? "")}</Box>
            </Box>
            <Box component="li">
              <Box className="header">카테고리</Box>
              <Box>{faqData && faqData.category}</Box>
            </Box>
            <Box component="li">
              <Box className="header">순서</Box>
              <Box>{faqData && faqData.sortno}</Box>
            </Box>
            <Box component="li">
              <Box className="header">답변</Box>
              <Box>{faqData && <SafeHtml html={String(faqData.answer ?? "")} rich />}</Box>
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
