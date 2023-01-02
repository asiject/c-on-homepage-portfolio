import React, {useState, useEffect, useRef} from "react";
import {useParams, useNavigate} from "react-router-dom";
import {useRecoilState} from "recoil";
import {useIntl} from "react-intl";

import {InputBase, Paper} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import {Box} from "@mui/material";
import {styles} from "../../layout/styles";
import {noticeStyles} from "../../layout/noticeStyles";
import {noticeListQuery} from "../../../recoils/query";
import {unescape} from "../../../utils/XSSFilter";
import {ymd} from "../../../utils/formatDate";
import Pagination from "../../layout/Pagination";
import {noticeFilter} from "../../../utils/FilterCondition";

export default function Notice() {
  const {formatMessage} = useIntl();
  const navigate = useNavigate();
  const {id} = useParams();
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [article, setArticle] = useState([]);
  const [getNoticeListQuery, setNoticeListQuery] = useRecoilState(noticeListQuery);
  const listRef = useRef(null);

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
          writer: notice.writer,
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
    <Box sx={styles.containerMax1000}>
      <Box sx={noticeStyles.noticeBox}>
        <Box sx={noticeStyles.noticeHeader}>{formatMessage({id: "notice.header"})}</Box>
        {article && (
          <Box sx={article.id != undefined ? noticeStyles.contentBox : noticeStyles.none}>
            <Box sx={noticeStyles.noticeTitle}>
              {article.id != undefined && `${article.id} : [${article.category}] ${unescape(article.title)}`}
              {/* {article && article.id} {article && `[${article.category}]`} {article && unescape(article.title)} */}
            </Box>
            <Box sx={noticeStyles.noticeWritingInfo}>
              <span>
                {formatMessage({id: "notice.writer"})} : {article && article.writer}
              </span>
              {formatMessage({id: "notice.written.date"})} : {article && article.create_date}
            </Box>
            <Box sx={noticeStyles.noticeContent}>{article && <div dangerouslySetInnerHTML={{__html: unescape(article.content)}}></div>}</Box>
          </Box>
        )}
        <Box sx={list.length > 0 ? noticeStyles.listBox : noticeStyles.none} ref={listRef}>
          <Box sx={noticeStyles.listHeader}>
            <Box sx={noticeStyles.listNumber}>{formatMessage({id: "notice.number"})}</Box>
            <Box sx={noticeStyles.listCategory}>{formatMessage({id: "notice.category"})}</Box>
            <Box sx={noticeStyles.listTitle}>{formatMessage({id: "notice.title"})}</Box>
            <Box sx={noticeStyles.listDate}>{formatMessage({id: "notice.written.date"})}</Box>
          </Box>
          {list &&
            rows.slice(OFFSET, OFFSET + LIMIT).map((notice, index) => {
              return (
                <Box key={index} sx={noticeStyles.listItem} onClick={() => navigate(`/notice/${notice.id}`)}>
                  <Box sx={noticeStyles.listNumber}>{notice.id}</Box>
                  <Box sx={noticeStyles.listCategory}>[{notice.category}]</Box>
                  <Box sx={noticeStyles.listTitle} className="title">
                    {notice.title}
                  </Box>
                  <Box sx={noticeStyles.listDate} className="date">
                    {notice.create_date}
                  </Box>
                </Box>
              );
            })}
          {list && (
            <Box sx={noticeStyles.pagingBox}>
              {rows.length != 0 && <Pagination total={rows.length} limit={LIMIT} page={page} setPage={setPage} />}
            </Box>
          )}
          <Box sx={noticeStyles.searchBox}>
            <Paper component="div">
              <IconButton type="button" sx={{p: "0px"}} aria-label="search" onClick={handleSearch}>
                <SearchIcon />
              </IconButton>
              <InputBase sx={{ml: 1, flex: 1}} onKeyUp={onEnter} value={search} onChange={e => setSearch(e.target.value)} />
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
