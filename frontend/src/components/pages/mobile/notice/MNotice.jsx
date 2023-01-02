import React, {useState, useEffect, useRef} from "react";
import {useParams, useNavigate} from "react-router-dom";
import {useRecoilState} from "recoil";
import {useIntl} from "react-intl";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {InputBase, Paper} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import {Box, Button} from "@mui/material";
import {MStyles} from "../../../layout/MStyles";
import {MNoticeStyles} from "../../../layout/MNoticeStyles";
import {noticeListQuery} from "../../../../recoils/query";
import {unescape} from "../../../../utils/XSSFilter";
import {ymd} from "../../../../utils/formatDate";
import Pagination from "../../../layout/Pagination";
import {noticeFilter} from "../../../../utils/FilterCondition";

export default function MNotice() {
  const {formatMessage} = useIntl();
  const navigate = useNavigate();
  const {id} = useParams();
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [article, setArticle] = useState([]);
  const [getNoticeListQuery, setNoticeListQuery] = useRecoilState(noticeListQuery);
  const listRef = useRef(null);
  const openRef = useRef(null);
  const [listOpen, setListOpen] = useState(false);
  const LIMIT = 5;
  const OFFSET = (page - 1) * LIMIT;
  //search
  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (keyword == "") {
      noticeListFunc();
    }
  }, [id, setList]);
  const noticeListFunc = async () => {
    const noticeList = await getNoticeListQuery();
    setNoticeListQuery(noticeList);
    if (noticeList.length > 0) {
      setList(
        noticeList?.map(notice => ({
          id: notice.noticeid,
          category: notice.category == "service" ? "서비스" : notice.category == "check" ? "점검 안내" : "공지 사항",
          title: unescape(notice.title),
          content: unescape(notice.content),
          create_date: ymd(notice.create_date),
        })),
      );
      if (id === undefined) {
        setArticle({
          id: noticeList[0].noticeid,
          category: noticeList[0].category == "service" ? "서비스" : noticeList[0].category == "check" ? "점검 안내" : "공지 사항",
          writer: noticeList[0].writer,
          title: unescape(noticeList[0].title),
          content: unescape(noticeList[0].content),
          create_date: ymd(noticeList[0].create_date),
        });
      } else {
        const notice = noticeList.filter(notice => notice.noticeid == id)[0];
        setArticle({
          id: notice.noticeid,
          category: notice.category == "service" ? "서비스" : notice.category == "check" ? "점검 안내" : "공지 사항",
          writer: notice.writer,
          title: unescape(notice.title),
          content: unescape(notice.content),
          create_date: ymd(notice.create_date),
        });
      }
      window.scrollTo(0, 0);
    }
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

  const rows = noticeFilter({list, keyword});

  return (
    <Box sx={MStyles.container}>
      <Box sx={MNoticeStyles.noticeBoxMobile}>
        <Box sx={MNoticeStyles.noticeHeader}>{formatMessage({id: "notice.header"})}</Box>
        {article && (
          <Box sx={article.id != undefined ? MNoticeStyles.contentBox : MNoticeStyles.none}>
            <Box sx={MNoticeStyles.noticeTitle}>{article.id != undefined && `${article.id} [${article.category}] ${unescape(article.title)}`}</Box>
            <Box sx={MNoticeStyles.noticeWritingInfo}>
              <span>
                {formatMessage({id: "notice.writer"})} : {article && article.writer}
              </span>{" "}
              {formatMessage({id: "notice.written.date"})} : {article && article.create_date}
            </Box>
            <Box sx={MNoticeStyles.noticeContent}>{article && <div dangerouslySetInnerHTML={{__html: unescape(article.content)}}></div>}</Box>
          </Box>
        )}

        <Box sx={list.length > 0 ? MNoticeStyles.listBox : MNoticeStyles.none} ref={listRef}>
          {list &&
            rows.slice(OFFSET, OFFSET + LIMIT).map((notice, index) => {
              return (
                <Box key={index} sx={{borderBottom: "1px solid #1A1A1A", margin: "12px 0"}} onClick={() => navigate(`/m/notice/${notice.id}`)}>
                  <Box sx={MNoticeStyles.queueNumber}>{notice.id}</Box>
                  <Box sx={MNoticeStyles.listItem}>
                    <Box>[{notice.category}]</Box>
                    <Box>{notice.title}</Box>
                    <Box className="date">{notice.create_date}</Box>
                  </Box>
                </Box>
              );
            })}
          {list && (
            <Box sx={MNoticeStyles.pagingBox}>
              {rows.length != 0 && <Pagination total={rows.length} limit={LIMIT} page={page} setPage={setPage} />}
            </Box>
          )}
          <Box sx={MNoticeStyles.searchBox}>
            <Paper component="div">
              <IconButton sx={{p: "0px"}} onClick={handleSearch}>
                <SearchIcon />
              </IconButton>
              <InputBase onKeyUp={onEnter} value={search} onChange={e => setSearch(e.target.value)} />
              {search && (
                <IconButton sx={{p: "10px"}} onClick={removeKeyword}>
                  <CloseIcon />
                </IconButton>
              )}
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
