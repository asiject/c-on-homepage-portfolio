import React, {useState, useEffect, useRef, Suspense} from "react";
import {useForm} from "react-hook-form";
import {useRecoilState} from "recoil";
import axios from "axios";
import {useIntl} from "react-intl";

import {
  Box,
  Button,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Select,
  MenuItem,
  Paper,
  InputBase,
  IconButton,
  FormControl,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import {styles} from "../../layout/styles";
import {askStyles} from "../../layout/askStyles";
import Pagination from "../../layout/Pagination";
import Loader from "../../layout/Loader";
import CommonAlert from "../../layout/CommonAlert";
import {execute} from "../../../utils/Executor";
import {faqFilter} from "../../../utils/FilterCondition";
import {faqListQuery} from "../../../recoils/query";
import FileUpload from "../file/FileUpload";
import {unescape} from "../../../utils/XSSFilter";

export default function Ask() {
  const {formatMessage} = useIntl();
  //faq
  const [search, setSearch] = useState("");
  const [keyword, setKeyword] = useState("");
  const [list, setList] = useState([]);
  const [getFaqListQuery, setFaqListQuery] = useRecoilState(faqListQuery);
  const [page, setPage] = useState(1);
  const LIMIT = 10;
  const OFFSET = (page - 1) * LIMIT;

  useEffect(() => {
    faqFunc();
  }, []);
  const faqFunc = async () => {
    const faqList = await getFaqListQuery();
    setFaqListQuery(faqList);
    setList(faqList);
  };
  const onEnter = e => {
    if (e.key == "Enter") {
      handleSearch(e);
    }
  };
  const handleSearch = e => {
    setKeyword(search);
  };
  const removeKeyword = () => {
    setKeyword("");
    setSearch("");
  };
  const rows = faqFilter({list, keyword});

  // ask - content
  const [title, setTitle] = useState("");
  const [mailname, setMailname] = useState("");
  const [maildomain, setMaildomain] = useState("");
  const [category, setCategory] = useState("");
  const [text, setText] = useState("");

  // ask - file
  const [open, setOpen] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [uploadList, setUploadList] = useState([]);
  const [delFileList, setDelFileList] = useState([]);

  const itemList = useRef(null);

  const {register, handleSubmit} = useForm();
  const AskRegister = async params => {
    params.category = category;
    params.email = `${mailname}@${maildomain}`;
    params.ids = uploadList;
    await execute(async () => {
      const {data} = await axios.post(`/api/v1/admin/ask`, params);
      if (data) {
        // 등록 메시지
        messageFunc("등록되었습니다", "done");
        // Input창 초기화
        askInit();
      }
    });
  };
  const handleCategoryChange = e => {
    setCategory(e.target.value);
  };
  const askInit = () => {
    setTitle("");
    setMailname("");
    setMaildomain("");
    setCategory("");
    setText("");
    setFileList([]);
    setUploadList([]);
    setDelFileList([]);
  };

  //msg
  const [message, setMessage] = useState("");
  const [mOpen, setMOpen] = useState(false);
  const [header, setHeader] = useState("warning");

  const messageFunc = (msg, header) => {
    setMessage(msg);
    setHeader(header);
    setMOpen(true);
  };

  return (
    <Box sx={styles.containerMax800}>
      <Box sx={askStyles.faqBox}>
        <Box sx={askStyles.contentHeader}>{formatMessage({id: "faq.faq"})}</Box>
        <Box sx={{display: "flex", justifyContent: "center", margin: "80px 0 40px"}}>
          <Paper
            component="div"
            sx={{
              p: "2px 10px",
              display: "flex",
              alignItems: "center",
              width: "100%",
              maxWidth: "730px",
              border: "1px solid #CCC",
              borderRadius: "20px",
              boxShadow: "none",
            }}>
            <IconButton type="button" sx={{p: "10px", padding: 0}} aria-label="search" onClick={handleSearch}>
              <SearchIcon />
            </IconButton>
            <InputBase
              sx={{ml: 1, flex: 1}}
              placeholder={formatMessage({id: "faq.placeholder"})}
              inputProps={{"aria-label": formatMessage({id: "faq.placeholder"})}}
              onKeyUp={onEnter}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <IconButton sx={{p: "10px"}} onClick={removeKeyword}>
                <CloseIcon />
              </IconButton>
            )}
          </Paper>
        </Box>
        <Box sx={askStyles.askListBox}>
          {list &&
            rows.slice(OFFSET, OFFSET + LIMIT).map((ask, index) => {
              return (
                <Accordion key={index} sx={{boxShadow: "none", color: "#333", svg: {color: "#333"}}}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="faq1" id="faq1" sx={askStyles.faqHeader}>
                    <div dangerouslySetInnerHTML={{__html: unescape(ask.question)}}></div>
                  </AccordionSummary>
                  <AccordionDetails sx={askStyles.faqContent}>
                    <div dangerouslySetInnerHTML={{__html: unescape(ask.answer)}}></div>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          {list && (
            <Box sx={askStyles.pagingBox}>{rows.length != 0 && <Pagination total={rows.length} limit={LIMIT} page={page} setPage={setPage} />}</Box>
          )}
        </Box>
      </Box>
      <Box sx={askStyles.askBox}>
        <Box sx={askStyles.contentHeader}>{formatMessage({id: "ask.ask"})}</Box>
        <Box sx={askStyles.askContentBox} component="form" onSubmit={handleSubmit(AskRegister)}>
          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="input-title">
              {formatMessage({id: "ask.title"})} <Box component="span">*</Box>
            </label>
          </Box>
          <Box sx={askStyles.askInputBox}>
            <TextField {...register("title")} fullWidth id="input-title" required value={title} onChange={e => setTitle(e.target.value)} />
          </Box>
          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="username">
              {formatMessage({id: "ask.email"})} <Box component="span">*</Box>
            </label>
          </Box>
          <Box sx={askStyles.askInputBox} className="email">
            <TextField id="username" required value={mailname} onChange={e => setMailname(e.target.value)} />
            <Box component="span">@</Box>
            <TextField required value={maildomain} onChange={e => setMaildomain(e.target.value)} />
          </Box>
          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="select-category">
              {formatMessage({id: "ask.category"})} <Box component="span">*</Box>
            </label>
          </Box>
          <Box sx={askStyles.askSelectBox}>
            <FormControl>
              <Select id="select-category" required value={category} onChange={handleCategoryChange}>
                <MenuItem value="bug">{formatMessage({id: "ask.bug"})}</MenuItem>
                <MenuItem value="user">{formatMessage({id: "ask.user"})}</MenuItem>
                <MenuItem value="etc">{formatMessage({id: "ask.etc"})}</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box sx={askStyles.askContentHeader}>
            <label htmlFor="input-text-box">
              {formatMessage({id: "ask.content"})} <Box component="span">*</Box>
            </label>
          </Box>
          <Box sx={askStyles.askTextBox}>
            <TextField
              id="input-text-box"
              {...register("text")}
              required
              multiline
              minRows="4"
              maxRows="4"
              inputProps={{maxLength: 1000}}
              placeholder={formatMessage({id: "ask.length.limit"})}
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyUp={e => {
                if (e.target.value.length > 1000) {
                  e.target.value = e.target.value.substring(0, 1000);
                }
              }}
            />
          </Box>
          <Box sx={askStyles.askContentHeader}>
            {formatMessage({id: "ask.file.attached"})}{" "}
            {/* <Box component="span" sx={{fontSize: "0.9em", color: "#AAA !important"}}>
              ({formatMessage({id: "ask.file.limit"})})
            </Box> */}
          </Box>
          <Box sx={askStyles.askFileBox}>
            <Box onClick={() => setOpen(true)}>
              <Box component="span" ref={itemList}>
                {formatMessage({id: "ask.file.limit"})}
              </Box>
              <Button variant="contained" onClick={() => setOpen(true)}>
                {formatMessage({id: "ask.add.files"})}
              </Button>
            </Box>
            <Suspense fallback={<Loader />}>
              <FileUpload
                open={open}
                setOpen={setOpen}
                fileList={fileList}
                setFileList={setFileList}
                uploadList={uploadList}
                setUploadList={setUploadList}
                setDelFileList={setDelFileList}
              />
            </Suspense>
          </Box>
          <Box>
            {fileList.map((item, index) => (
              <Box key={index}>{item.file.name}</Box>
            ))}
          </Box>
          <Box sx={askStyles.askButton}>
            <Button color="main" variant="outlined" type="submit">
              {formatMessage({id: "ask.submit"})}
            </Button>
          </Box>
        </Box>
      </Box>
      <CommonAlert open={mOpen} setOpen={setMOpen} message={message} header={header} />
    </Box>
  );
}
