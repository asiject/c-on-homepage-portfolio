import React, { useEffect, useState, useRef, useReducer } from "react"
import axios from "axios"
import { useSnackbar } from "notistack"
import { useParams, useNavigate } from "react-router"
import { useIntl } from "react-intl"
import { useForm } from "react-hook-form"
import { Box, Button, Input, FormControl, InputLabel, Select, MenuItem } from "@mui/material"

import WebEditor from "../../thirdparty/editor/WebEditorLazy"
import ConfirmDialog from "../../common/dialog/Confirm"
import { adminApi } from "@/admin/api/resources"
import { useFaqDetailQuery, useInvalidateAdminQueries } from "@/admin/hooks/useAdminQueries"
import { execute } from "../../../utils/Executor"
import { unescape, xss } from "../../../utils/XSSFilter"

interface FaqWriteForm {
  question: string
  answer?: string
  sortno?: number | string
  category?: string
}

interface ClipTempFile {
  fileid: string | number
  filepath: string
}

interface ClipTempImage {
  originlink: string
}

export default function FaqWrite() {
  const intl = useIntl()
  const [alert, setAlert] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const params = useParams()
  const navigate = useNavigate()
  const faqid = params?.id
  const { register, handleSubmit } = useForm<FaqWriteForm>()
  const { data: faqData } = useFaqDetailQuery(faqid)
  const { invalidateFaqs } = useInvalidateAdminQueries()

  const textFocus = useRef(null)
  const [draft, dispatchDraft] = useReducer(
    (
      state: { question: string; content: string; category: string; sortno: number },
      action:
        | { type: "load"; question: string; content: string; category: string; sortno: number }
        | { type: "question"; value: string }
        | { type: "content"; value: string }
        | { type: "category"; value: string }
        | { type: "sortno"; value: number },
    ) => {
      switch (action.type) {
        case "load":
          return {
            question: action.question,
            content: action.content,
            category: action.category,
            sortno: action.sortno,
          }
        case "question":
          return { ...state, question: action.value }
        case "content":
          return { ...state, content: action.value }
        case "category":
          return { ...state, category: action.value }
        case "sortno":
          return { ...state, sortno: action.value }
        default:
          return state
      }
    },
    { question: "", content: "", category: "", sortno: 1 },
  )
  const { question, content, category, sortno } = draft
  const setQuestion = (value: string) => dispatchDraft({ type: "question", value })
  const setContent = (value: React.SetStateAction<string>) => {
    const next = typeof value === "function" ? value(draft.content) : value
    dispatchDraft({ type: "content", value: next })
  }
  const setCategory = (value: string) => dispatchDraft({ type: "category", value })
  const setSortno = (value: number) => dispatchDraft({ type: "sortno", value })
  const [contentFileList, setContentFileList] = useState<string[]>([])
  const [, setClipTempGroupList] = useState<ClipTempFile[]>([])
  const [, setClipTempImageList] = useState<ClipTempImage[]>([])

  useEffect(() => {
    if (!faqData) return
    dispatchDraft({
      type: "load",
      question: unescape(String(faqData.question ?? "")),
      content: unescape(String(faqData.answer ?? "")),
      category: String(faqData.category ?? ""),
      sortno: Number(faqData.sortno ?? 1),
    })
  }, [faqData])

  const handleDelete = async () => {
    if (!faqid) return
    await execute(async () => {
      await adminApi.deleteFaq(faqid)
      await invalidateFaqs()
      enqueueSnackbar(intl.formatMessage({ id: "faq.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate(`/admin/faq`)
      }, 100)
    }, enqueueSnackbar)
  }

  const faqWriting = async (formParams: FaqWriteForm) => {
    formParams.question = xss(formParams.question)
    formParams.answer = formParams.answer ? xss(formParams.answer) : xss(content)
    formParams.sortno = sortno || "1"
    formParams.category = formParams.category ?? category
    if (formParams.answer == "" || formParams.answer == undefined) {
      enqueueSnackbar(intl.formatMessage({ id: "content.waring.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate(`/admin/faq/new`)
      }, 100)
      return
    }
    await execute(async () => {
      const { data } = await axios.post("/api/v1/admin/faq", formParams)
      await invalidateFaqs()
      if (data) {
        navigate("/admin/faq")
      }
    }, enqueueSnackbar)
  }

  return (
    <>
      <Box
        sx={{
          backgroundColor: "white",
          width: "100%",
          borderRadius: "4px",
          padding: "20px",
          boxShadow:
            "0px 2px 1px -1px rgb(0 0 0 / 20%), 0px 1px 1px 0px rgb(0 0 0 / 14%), 0px 1px 3px 0px rgb(0 0 0 / 12%)",
          div: { marginBottom: "8px" },
        }}
      >
        <Box component="form" onSubmit={handleSubmit(faqWriting)}>
          <Box sx={{ width: "100%", display: "flex", alignItems: "center", gap: "24px" }}>
            <FormControl>
              <InputLabel id="title">제목</InputLabel>
              <Input
                id="question"
                sx={{ minWidth: "480px" }}
                {...register("question")}
                required
                value={question}
                onChange={e => setQuestion(e.target.value)}
              />
            </FormControl>
            <FormControl sx={{ minWidth: "120px" }}>
              <InputLabel id="category">카테고리</InputLabel>
              <Select
                labelId="category"
                {...register("category")}
                value={category}
                label="카테고리"
                required={true}
                onChange={e => setCategory(e.target.value)}
              >
                <MenuItem value={"notice"}>공지사항</MenuItem>
                <MenuItem value={"service"}>서비스 이용</MenuItem>
                <MenuItem value={"check"}>정기점검</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: "40px" }}>
              <InputLabel id="sortno">Sorting Number</InputLabel>
              <Input
                id="sortno"
                {...register("sortno")}
                value={sortno}
                onChange={e => setSortno(Number(e.target.value) || 1)}
              />
            </FormControl>
            <Button variant="contained" color="primary" type={"submit"} aria-label="FAQ 작성">
              작성
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              aria-label="FAQ 작성 취소"
              onClick={() => {
                navigate("/admin/faq")
              }}
            >
              취소
            </Button>
          </Box>
          <Box>
            <WebEditor
              content={content}
              setContent={setContent}
              size={undefined}
              textFocus={textFocus}
              contentFileList={contentFileList}
              setContentFileList={setContentFileList}
              setClipTempGroupList={setClipTempGroupList}
              setClipTempImageList={setClipTempImageList}
              isFaq
            />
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
