import React, { useEffect, useState, useRef, useReducer } from "react"
import axios from "axios"
import { useSnackbar } from "notistack"
import { useParams, useNavigate } from "react-router"
import { useRecoilValue } from "recoil"
import { useIntl } from "react-intl"
import { useForm } from "react-hook-form"
import { Box, Button, MenuItem, Select, Input, FormControl, InputLabel } from "@mui/material"
import CheckIcon from "@mui/icons-material/Check"
import { useIsMobile } from "@/hooks/useResponsive"
import type { ToolbarAction } from "@/admin/types"

import WebEditor from "../../thirdparty/editor/WebEditorLazy"
import MViewLayout from "../../layout/MViewLayout"
import ConfirmDialog from "../../common/dialog/Confirm"
import { userState } from "../../../recoils/layout"
import { execute } from "../../../utils/Executor"
import { unescape, xss } from "../../../utils/XSSFilter"
import { adminApi } from "@/admin/api/resources"
import { useInvalidateAdminQueries, useNoticeDetailQuery } from "@/admin/hooks/useAdminQueries"

interface NoticeFormData {
  title?: string
  content?: string
  category?: string
  writer?: string
  [key: string]: unknown
}

export default function NoticeWrite() {
  const isMobile = useIsMobile()
  const intl = useIntl()
  const [alert, setAlert] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const params = useParams()
  const navigate = useNavigate()
  const noticeid = params?.id
  const loginUser = useRecoilValue(userState)
  const formRef = useRef<HTMLFormElement>(null)
  const { data: noticeData } = useNoticeDetailQuery(noticeid)
  const { invalidateNotices } = useInvalidateAdminQueries()

  const { register, handleSubmit } = useForm<NoticeFormData>()

  const textFocus = useRef<HTMLElement | null>(null)
  const [draft, dispatchDraft] = useReducer(
    (
      state: { title: string; category: string; content: string },
      action:
        | { type: "load"; title: string; category: string; content: string }
        | { type: "title"; value: string }
        | { type: "category"; value: string }
        | { type: "content"; value: string },
    ) => {
      switch (action.type) {
        case "load":
          return { title: action.title, category: action.category, content: action.content }
        case "title":
          return { ...state, title: action.value }
        case "category":
          return { ...state, category: action.value }
        case "content":
          return { ...state, content: action.value }
        default:
          return state
      }
    },
    { title: "", category: "", content: "" },
  )
  const { title, category, content } = draft
  const setTitle = (value: string) => dispatchDraft({ type: "title", value })
  const setCategory = (value: string) => dispatchDraft({ type: "category", value })
  const setContent = (value: React.SetStateAction<string>) => {
    const next = typeof value === "function" ? value(draft.content) : value
    dispatchDraft({ type: "content", value: next })
  }
  const [contentFileList, setContentFileList] = useState<string[]>([])
  const [, setClipTempGroupList] = useState<
    Array<{ fileid: string | number; filepath: string }>
  >([])
  const [, setClipTempImageList] = useState<Array<{ originlink: string }>>([])

  useEffect(() => {
    if (!noticeData) return
    dispatchDraft({
      type: "load",
      title: unescape(String(noticeData.title ?? "")),
      category: String(noticeData.category ?? ""),
      content: unescape(String(noticeData.content ?? "")),
    })
  }, [noticeData])

  const handleDelete = async () => {
    if (!noticeid) return
    await execute(async () => {
      await adminApi.deleteNotice(noticeid)
      await invalidateNotices()
      enqueueSnackbar(intl.formatMessage({ id: "notice.delete.snackbar" }), {
        variant: "warning",
      })
      setTimeout(() => {
        navigate("/admin/notice")
      }, 100)
    }, enqueueSnackbar)
  }

  const noticeWriting = async (formData: NoticeFormData) => {
    const payload: NoticeFormData = { ...formData }
    payload.writer = String(loginUser?.username ?? "")
    payload.title = formData.title ? xss(formData.title) : xss(title)
    payload.content = formData.content ? xss(formData.content) : xss(content)
    payload.category = category || "notice"

    if (!payload.content) {
      enqueueSnackbar(intl.formatMessage({ id: "content.waring.snackbar" }), {
        variant: "warning",
      })
      return
    }

    await execute(async () => {
      const { data } = noticeid
        ? await axios.put(`/api/v1/admin/notice/${noticeid}`, payload)
        : await axios.post("/api/v1/admin/notice", payload)

      await invalidateNotices()
      if (data.noticeid) {
        navigate(`/admin/notice/${data.noticeid}`)
      } else if (noticeid) {
        navigate(`/admin/notice/${noticeid}`)
      } else {
        navigate("/admin/notice")
      }
    }, enqueueSnackbar)
  }

  const mobileOffTooltips: ToolbarAction[] = [
    {
      title: "Check",
      icon: <CheckIcon />,
      click: () => {
        formRef.current?.requestSubmit()
      },
    },
  ]

  const formContent = (
    <Box
      sx={{
        backgroundColor: "white",
        width: "100%",
        borderRadius: "4px",
        padding: isMobile ? "12px" : "20px",
        boxShadow: isMobile
          ? "none"
          : "0px 2px 1px -1px rgb(0 0 0 / 20%), 0px 1px 1px 0px rgb(0 0 0 / 14%), 0px 1px 3px 0px rgb(0 0 0 / 12%)",
        div: { marginBottom: "8px" },
      }}
    >
      <Box component="form" ref={formRef} onSubmit={handleSubmit(noticeWriting)}>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "stretch" : "center",
            gap: "24px",
          }}
        >
          <FormControl fullWidth={isMobile}>
            <InputLabel id="title">제목</InputLabel>
            <Input
              id="notice-title"
              sx={{ minWidth: isMobile ? "100%" : "500px" }}
              {...register("title")}
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </FormControl>
          <FormControl sx={{ minWidth: isMobile ? "100%" : "120px" }}>
            <InputLabel id="category">카테고리</InputLabel>
            <Select
              labelId="category"
              id="category"
              value={category}
              label="카테고리"
              required
              onChange={e => setCategory(e.target.value)}
            >
              <MenuItem value="notice">공지사항</MenuItem>
              <MenuItem value="service">서비스 이용</MenuItem>
              <MenuItem value="check">정기점검</MenuItem>
            </Select>
          </FormControl>
          {!isMobile && (
            <>
              <Button variant="contained" color="primary" type="submit">
                작성
              </Button>
              <Button variant="outlined" color="inherit" onClick={() => navigate("/admin/notice")}>
                취소
              </Button>
            </>
          )}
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
            isFaq={false}
          />
        </Box>
      </Box>
    </Box>
  )

  return (
    <>
      {isMobile ? (
        <MViewLayout offTooltips={mobileOffTooltips} noList>
          {formContent}
        </MViewLayout>
      ) : (
        formContent
      )}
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
