import { useCallback, useEffect, useMemo, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useRecoilValue, useSetRecoilState } from "recoil"
import { useIntl } from "react-intl"
import CloseIcon from "@mui/icons-material/Close"
import SearchIcon from "@mui/icons-material/Search"
import { Box, IconButton, InputBase, Paper } from "@mui/material"
import SafeHtml from "@/components/common/SafeHtml"
import Pagination from "@/components/layout/Pagination"
import { layoutStyles, noticeStyles } from "@/components/layout/styles"
import { fetchNotice } from "@/api/client"
import { noticeListState } from "@/recoils/data"
import { noticeListQuery } from "@/recoils/query"
import { noticeFilter } from "@/utils/filterCondition"
import { formatYmd, getNoticeCategoryLabel } from "@/utils/formatDate"
import { execute } from "@/utils/fileUtils"
import { unescapeHtml } from "@/utils/xssFilter"
import type { NoticeItem, NoticeListItem } from "@/types"

const LIMIT = 5

const mapNoticeToListItem = (notice: NoticeItem): NoticeListItem => ({
  id: notice.noticeid,
  category: getNoticeCategoryLabel(notice.category),
  writer: notice.writer,
  title: unescapeHtml(notice.title),
  content: unescapeHtml(notice.content),
  createdate: formatYmd(notice.createdate),
})

const Notice = () => {
  const { formatMessage } = useIntl()
  const navigate = useNavigate()
  const { id } = useParams<{ id?: string }>()
  const fetchNotices = useRecoilValue(noticeListQuery)
  const setNoticeListCache = useSetRecoilState(noticeListState)

  const [list, setList] = useState<NoticeListItem[]>([])
  const [fetchedArticle, setFetchedArticle] = useState<NoticeListItem | null>(null)
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState("")
  const [keyword, setKeyword] = useState("")
  const [loadError, setLoadError] = useState<string | null>(null)

  const activeId = id ? Number(id) : list[0]?.id ?? null

  const article = useMemo(() => {
    if (activeId === null) return null
    const fromList = list.find(n => n.id === activeId)
    if (fromList) return fromList
    if (fetchedArticle?.id === activeId) return fetchedArticle
    return null
  }, [activeId, list, fetchedArticle])

  const loadArticleById = useCallback(async (noticeId: number) => {
    setLoadError(null)
    await execute(async () => {
      const notice = await fetchNotice(noticeId)
      if (!notice) throw new Error("공지사항을 찾을 수 없습니다.")
      setFetchedArticle(mapNoticeToListItem(notice))
      window.scrollTo(0, 0)
    }, msg => setLoadError(msg))
  }, [])

  const loadNoticeList = useCallback(async () => {
    setLoadError(null)
    await execute(async () => {
      const noticeList = await fetchNotices()
      setNoticeListCache(noticeList)
      const mapped = noticeList.map(mapNoticeToListItem)
      setList(mapped)
      // 직접 URL 진입 시 목록에 없는 id면 이어서 단건 로드
      const urlId = id ? Number(id) : null
      if (urlId && !mapped.some(n => n.id === urlId)) {
        await loadArticleById(urlId)
      }
    }, msg => setLoadError(msg))
  }, [fetchNotices, setNoticeListCache, id, loadArticleById])

  useEffect(() => {
    void loadNoticeList()
  }, [loadNoticeList])

  const handleNoticeClick = (noticeId: number) => {
    navigate(`/notice/${noticeId}`)
    window.scrollTo(0, 0)
    if (!list.some(n => n.id === noticeId)) {
      void loadArticleById(noticeId)
    }
  }

  const handleSearch = () => setKeyword(searchInput)
  const handleKeyUp = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch()
  }

  const filteredRows = useMemo(() => noticeFilter({ list, keyword }), [list, keyword])
  const offset = (page - 1) * LIMIT

  return (
    <Box sx={layoutStyles.containerMax1000}>
      <Box sx={noticeStyles.noticeBox}>
        <Box sx={noticeStyles.noticeHeader}>{formatMessage({ id: "notice.header" })}</Box>

        {loadError && (
          <Box sx={{ color: "#F5655E", mb: 2 }} role="alert">{loadError}</Box>
        )}

        {article && (
          <Box sx={noticeStyles.contentBox}>
            <Box sx={noticeStyles.noticeTitle}>
              {`${article.id} : [${article.category}] ${article.title}`}
            </Box>
            <Box sx={noticeStyles.noticeWritingInfo}>
              <Box component="span">{formatMessage({ id: "notice.writer" })} : {article.writer}</Box>
              {formatMessage({ id: "notice.written.date" })} : {article.createdate}
            </Box>
            <Box sx={noticeStyles.noticeContent}>
              <SafeHtml html={article.content} />
            </Box>
          </Box>
        )}

        {list.length > 0 && (
          <Box sx={noticeStyles.listBox}>
            <Box sx={noticeStyles.listHeader}>
              <Box sx={noticeStyles.listNumber}>{formatMessage({ id: "notice.number" })}</Box>
              <Box sx={noticeStyles.listCategory}>{formatMessage({ id: "notice.category" })}</Box>
              <Box sx={noticeStyles.listTitle}>{formatMessage({ id: "notice.title" })}</Box>
              <Box sx={noticeStyles.listDate}>{formatMessage({ id: "notice.written.date" })}</Box>
            </Box>
            {filteredRows.slice(offset, offset + LIMIT).map(notice => (
              <Box
                key={notice.id}
                sx={noticeStyles.listItem}
                onClick={() => handleNoticeClick(notice.id)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === "Enter" && handleNoticeClick(notice.id)}
                aria-current={activeId === notice.id ? "true" : undefined}
              >
                <Box sx={noticeStyles.listNumber}>{notice.id}</Box>
                <Box sx={noticeStyles.listCategory}>[{notice.category}]</Box>
                <Box sx={noticeStyles.listTitle} className="title">{notice.title}</Box>
                <Box sx={noticeStyles.listDate} className="date">{notice.createdate}</Box>
              </Box>
            ))}
            <Box sx={noticeStyles.pagingBox}>
              {filteredRows.length > 0 && (
                <Pagination total={filteredRows.length} limit={LIMIT} page={page} onPageChange={setPage} />
              )}
            </Box>
            <Box sx={noticeStyles.searchBox}>
              <Paper component="div">
                <IconButton type="button" aria-label="검색" onClick={handleSearch}>
                  <SearchIcon />
                </IconButton>
                <InputBase
                  sx={{ ml: 1, flex: 1 }}
                  onKeyUp={handleKeyUp}
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                />
                {searchInput && (
                  <IconButton aria-label="검색어 삭제" onClick={() => { setSearchInput(""); setKeyword("") }}>
                    <CloseIcon />
                  </IconButton>
                )}
              </Paper>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default Notice
