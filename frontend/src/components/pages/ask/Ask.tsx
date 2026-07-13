import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { useRecoilValue, useSetRecoilState } from "recoil"
import { useIntl } from "react-intl"
import CloseIcon from "@mui/icons-material/Close"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import SearchIcon from "@mui/icons-material/Search"
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  FormControl,
  IconButton,
  InputBase,
  MenuItem,
  Paper,
  Select,
  TextField,
} from "@mui/material"
import SafeHtml from "@/components/common/SafeHtml"
import CommonAlert from "@/components/layout/CommonAlert"
import Pagination from "@/components/layout/Pagination"
import { askStyles, layoutStyles } from "@/components/layout/styles"
import { submitAsk } from "@/api/client"
import { faqListState } from "@/recoils/data"
import { faqListQuery } from "@/recoils/query"
import { faqFilter } from "@/utils/filterCondition"
import { execute, getFileDisplayName } from "@/utils/fileUtils"
import { unescapeHtml } from "@/utils/xssFilter"
import type { AlertHeader, FaqItem, UploadFileItem } from "@/types"
import FileUpload from "./FileUpload"

const FAQ_LIMIT = 10

interface AskFormValues {
  title: string
  text: string
}

const Ask = () => {
  const { formatMessage } = useIntl()
  const fetchFaqs = useRecoilValue(faqListQuery)
  const setFaqListCache = useSetRecoilState(faqListState)

  const [searchInput, setSearchInput] = useState("")
  const [keyword, setKeyword] = useState("")
  const [faqList, setFaqListLocal] = useState<FaqItem[]>([])
  const [page, setPage] = useState(1)

  const [category, setCategory] = useState("")
  const [mailname, setMailname] = useState("")
  const [maildomain, setMaildomain] = useState("")
  const [fileList, setFileList] = useState<UploadFileItem[]>([])
  const [uploadList, setUploadList] = useState<string[]>([])
  const [fileDialogOpen, setFileDialogOpen] = useState(false)

  const [alertOpen, setAlertOpen] = useState(false)
  const [alertMessage, setAlertMessage] = useState("")
  const [alertHeader, setAlertHeader] = useState<AlertHeader>("warning")

  const delFileListRef = useRef<string[]>([])
  const { register, handleSubmit, reset } = useForm<AskFormValues>()

  const showAlert = (msg: string, header: AlertHeader = "warning") => {
    setAlertMessage(msg)
    setAlertHeader(header)
    setAlertOpen(true)
  }

  const loadFaqs = useCallback(async () => {
    await execute(async () => {
      const data = await fetchFaqs()
      setFaqListCache(data)
      setFaqListLocal(data)
    }, msg => showAlert(msg))
  }, [fetchFaqs, setFaqListCache])

  useEffect(() => {
    loadFaqs()
  }, [loadFaqs])

  const filteredFaqs = useMemo(() => faqFilter({ list: faqList, keyword }), [faqList, keyword])
  const offset = (page - 1) * FAQ_LIMIT

  const resetForm = () => {
    reset()
    setCategory("")
    setMailname("")
    setMaildomain("")
    setFileList([])
    setUploadList([])
    delFileListRef.current = []
  }

  const onSubmit = async (values: AskFormValues) => {
    await execute(async () => {
      const success = await submitAsk({
        title: values.title,
        text: values.text,
        category,
        email: `${mailname}@${maildomain}`,
        ids: uploadList,
      })
      if (!success) throw new Error("문의 등록에 실패했습니다. 잠시 후 다시 시도해 주세요.")
      showAlert("등록되었습니다", "done")
      resetForm()
    }, msg => showAlert(msg))
  }

  return (
    <Box sx={layoutStyles.containerMax800}>
      <Box sx={askStyles.faqBox}>
        <Box sx={askStyles.contentHeader}>{formatMessage({ id: "faq.faq" })}</Box>
        <Box sx={{ display: "flex", justifyContent: "center", my: "40px" }}>
          <Paper component="div" sx={{ p: "2px 10px", display: "flex", alignItems: "center", width: "100%", maxWidth: 730, border: "1px solid #CCC", borderRadius: "20px", boxShadow: "none" }}>
            <IconButton type="button" aria-label="FAQ 검색" onClick={() => setKeyword(searchInput)}>
              <SearchIcon />
            </IconButton>
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder={formatMessage({ id: "faq.placeholder" })}
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyUp={e => e.key === "Enter" && setKeyword(searchInput)}
            />
            {searchInput && (
              <IconButton aria-label="검색어 삭제" onClick={() => { setSearchInput(""); setKeyword("") }}>
                <CloseIcon />
              </IconButton>
            )}
          </Paper>
        </Box>
        <Box sx={askStyles.askListBox}>
          {filteredFaqs.slice(offset, offset + FAQ_LIMIT).map(faq => (
            <Accordion key={faq.faqid} sx={{ boxShadow: "none" }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={askStyles.faqHeader}>
                <SafeHtml html={unescapeHtml(faq.question)} />
              </AccordionSummary>
              <AccordionDetails sx={askStyles.faqContent}>
                <SafeHtml html={unescapeHtml(faq.answer)} />
              </AccordionDetails>
            </Accordion>
          ))}
          <Box sx={askStyles.pagingBox}>
            {filteredFaqs.length > 0 && (
              <Pagination total={filteredFaqs.length} limit={FAQ_LIMIT} page={page} onPageChange={setPage} />
            )}
          </Box>
        </Box>
      </Box>

      <Box sx={askStyles.askBox}>
        <Box sx={askStyles.contentHeader}>{formatMessage({ id: "ask.ask" })}</Box>
        <Box sx={askStyles.askContentBox} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="input-title">{formatMessage({ id: "ask.title" })} <Box component="span">*</Box></label>
          </Box>
          <Box sx={askStyles.askInputBox}>
            <TextField {...register("title")} fullWidth id="input-title" required />
          </Box>

          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="username">{formatMessage({ id: "ask.email" })} <Box component="span">*</Box></label>
          </Box>
          <Box sx={askStyles.askInputBox} className="email">
            <TextField id="username" required value={mailname} onChange={e => setMailname(e.target.value)} />
            <Box component="span">@</Box>
            <TextField required value={maildomain} onChange={e => setMaildomain(e.target.value)} />
          </Box>

          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="select-category">{formatMessage({ id: "ask.category" })} <Box component="span">*</Box></label>
          </Box>
          <Box sx={askStyles.askSelectBox}>
            <FormControl fullWidth>
              <Select id="select-category" required value={category} onChange={e => setCategory(e.target.value)}>
                <MenuItem value="bug">{formatMessage({ id: "ask.bug" })}</MenuItem>
                <MenuItem value="user">{formatMessage({ id: "ask.user" })}</MenuItem>
                <MenuItem value="etc">{formatMessage({ id: "ask.etc" })}</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="input-text-box">{formatMessage({ id: "ask.content" })} <Box component="span">*</Box></label>
          </Box>
          <Box sx={askStyles.askTextBox}>
            <TextField
              id="input-text-box"
              {...register("text")}
              required
              multiline
              minRows={4}
              maxRows={4}
              inputProps={{ maxLength: 1000 }}
              placeholder={formatMessage({ id: "ask.length.limit" })}
            />
          </Box>

          <Box sx={askStyles.askContentHeader}>{formatMessage({ id: "ask.file.attached" })}</Box>
          <Box sx={askStyles.askFileBox}>
            <Box>
              <Box component="span">{formatMessage({ id: "ask.file.limit" })}</Box>
              <Button variant="contained" type="button" onClick={() => setFileDialogOpen(true)}>
                {formatMessage({ id: "ask.add.files" })}
              </Button>
            </Box>
            <FileUpload
              open={fileDialogOpen}
              onClose={() => setFileDialogOpen(false)}
              fileList={fileList}
              onFileListChange={setFileList}
              uploadList={uploadList}
              onUploadListChange={setUploadList}
              delFileListRef={delFileListRef}
              onError={msg => showAlert(msg)}
            />
          </Box>
          <Box>
            {fileList.map(item => (
              <Box key={item.fileid}>{getFileDisplayName(item)}</Box>
            ))}
          </Box>
          <Box sx={askStyles.askButton}>
            <Button color="main" variant="outlined" type="submit">
              {formatMessage({ id: "ask.submit" })}
            </Button>
          </Box>
        </Box>
      </Box>

      <CommonAlert open={alertOpen} onClose={() => setAlertOpen(false)} message={alertMessage} header={alertHeader} />
    </Box>
  )
}

export default Ask
