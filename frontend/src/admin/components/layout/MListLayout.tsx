import { Fragment, useCallback, useEffect, useState, type Dispatch, type SetStateAction } from "react"
import { useNavigate } from "react-router-dom"
import { useIntl } from "react-intl"
import { useRecoilState, useRecoilValue } from "recoil"
import Box from "@mui/material/Box"
import CssBaseline from "@mui/material/CssBaseline"
import MuiAppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import MenuIcon from "@mui/icons-material/Menu"
import { Checkbox, Divider, InputBase, List, ListItem, ListItemText } from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"
import SearchIcon from "@mui/icons-material/Search"
import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import { useIsMobile } from "@/hooks/useResponsive"
import type { MListLayoutProps, MobileListItem } from "@/admin/types"

import MobileLnb from "./MobileLnb"
import SubAppBar from "./SubAppBar"
import Navigation from "../pages/mobile/common/Navigation"
import NoData from "../pages/mobile/common/NoData"
import secureStorage from "../../utils/SecureStorage"
import { titleState, naviState } from "../../recoils/layout"
import { formatMessageId } from "../../utils/formatMessageId"

const DEFAULT_INTERSECT_OPTION: IntersectionObserverInit = {
  threshold: 0.5,
  rootMargin: "0px",
}

const useIntersect = (
  onIntersect: (entry: IntersectionObserverEntry, observer: IntersectionObserver) => void,
  option: IntersectionObserverInit = DEFAULT_INTERSECT_OPTION,
) => {
  const [ref, setRef] = useState<Element | null>(null)
  const root = option.root ?? null
  const threshold = option.threshold ?? DEFAULT_INTERSECT_OPTION.threshold
  const rootMargin = option.rootMargin ?? DEFAULT_INTERSECT_OPTION.rootMargin

  const checkIntersect = useCallback(
    ([entry]: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      if (entry.isIntersecting) onIntersect(entry, observer)
    },
    [onIntersect],
  )

  useEffect(() => {
    if (!ref) return
    const observer = new IntersectionObserver(checkIntersect, { root, threshold, rootMargin })
    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref, checkIntersect, root, threshold, rootMargin])

  return setRef
}

const DrawerHeader = ({ navi, children }: { navi?: boolean; children?: React.ReactNode }) => (
  <Box sx={{ minHeight: navi ? "96px" : "56px" }}>{children}</Box>
)

interface SearchBarProps {
  open: boolean
  setSrch?: (value: boolean) => void
  setKeyword?: (value: string) => void
  text: string
  setText: (value: string) => void
  setPage?: Dispatch<SetStateAction<number>>
}

const SearchBar = ({ open, setSrch, setKeyword, text, setText, setPage }: SearchBarProps) => (
  <>
    <Box sx={{ width: "100%" }}>
      <IconButton
        color="inherit"
        aria-label="close search"
        edge="start"
        onClick={() => {
          setSrch?.(false)
          setKeyword?.("")
          setText("")
          setPage?.(1)
        }}
        sx={{ ...(open && { display: "none" }) }}
      >
        <CloseIcon />
      </IconButton>
      <InputBase
        sx={{ color: "white", width: "calc(100% - 36px)" }}
        autoFocus
        value={text}
        onKeyUp={e => {
          if (e.key === "Enter") setKeyword?.(text)
        }}
        onChange={e => setText(e.target.value)}
      />
    </Box>
    <SearchIcon
      onClick={() => {
        setKeyword?.(text)
        setPage?.(1)
      }}
    />
  </>
)

const MListLayout = ({
  children,
  onTooltips,
  offTooltips,
  selected,
  setSelected,
  navi,
  srch,
  setSrch,
  setKeyword,
  setPage,
  size,
  noList,
  list,
  view,
}: MListLayoutProps) => {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(!isMobile)
  const [text, setText] = useState("")
  const navigate = useNavigate()
  const [naviNames, setNaviNames] = useRecoilState(naviState)
  const { formatMessage } = useIntl()
  const titleId = secureStorage.getItem("menuTitle") as string | null
  const menuTitle = titleId ? formatMessageId(formatMessage, titleId) : ""
  const title = useRecoilValue(titleState)

  const loadMore = () => setPage?.(prev => prev + 1)

  const setRef = useIntersect((entry, observer) => {
    observer.unobserve(entry.target)
    loadMore()
    observer.observe(entry.target)
  })

  const selectedItem = Array.isArray(selected) ? selected[0] ?? null : selected ?? null

  const isSelected = (item: MobileListItem) => selectedItem?.id === item?.id

  const handlePage = (e: React.MouseEvent, item: MobileListItem) => {
    e.stopPropagation()
    const id = item?.id
    navigate(`./${id}`)
    setSelected?.(item)
    if (id != null && !naviNames[String(id)]) {
      setNaviNames(prev => ({ ...prev, [String(id)]: item?.name ?? "" }))
      if (item?.name) secureStorage.setItem(String(id), item.name)
    }
  }

  const handleClick = (e: React.MouseEvent, item: MobileListItem) => {
    e.stopPropagation()
    if (!setSelected) return
    setSelected(selectedItem?.id === item?.id ? null : item)
  }

  const dataList = list?.map(item => {
    const isItemSelected = isSelected(item)
    const isDisabled = (item?.useyn ?? "Y") === "N"
    return (
      <Fragment key={item.id}>
        <ListItem
          secondaryAction={!view ? <ChevronRightIcon /> : undefined}
          sx={{ paddingLeft: "0", backgroundColor: isDisabled ? "#ccc!important" : "inherit" }}
          onClick={e => !view && handlePage(e, item)}
        >
          {setSelected ? (
            <Checkbox
              checked={isItemSelected}
              sx={{ "& .MuiSvgIcon-root": { fontSize: 28 } }}
              color="primary"
              onClick={e => handleClick(e, item)}
            />
          ) : (
            <Box sx={{ width: "10px" }} />
          )}
          <ListItemText primary={item.primary} secondary={item.secondary} />
        </ListItem>
        <Divider />
      </Fragment>
    )
  })

  const targetList = selected ? onTooltips : offTooltips
  const iconList = targetList?.map(el => (
    <Box key={el.title} sx={{ display: "flex", alignItems: "center", paddingLeft: "8px" }} onClick={el.click}>
      {el.icon}
    </Box>
  ))

  return (
    <Box>
      <CssBaseline />
      <MuiAppBar position="fixed">
        <Toolbar>
          {srch && !selected ? (
            <SearchBar open={open} setSrch={setSrch} setKeyword={setKeyword} text={text} setText={setText} setPage={setPage} />
          ) : (
            <>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={() => setOpen(true)}
                sx={{ ...(open && { display: "none" }) }}
              >
                <MenuIcon />
              </IconButton>
              <Typography noWrap component="div" sx={{ flexGrow: 1, fontSize: 16, fontWeight: 600, letterSpacing: "-0.02em" }}>
                {menuTitle || title}
              </Typography>
              {iconList}
            </>
          )}
        </Toolbar>
        <SubAppBar>{navi ? <Navigation /> : null}</SubAppBar>
      </MuiAppBar>
      <MobileLnb open={open} setOpen={setOpen} />
      <Box component="main">
        <DrawerHeader navi={navi} />
        <Box sx={{ "ul,li": { margin: 0, padding: 0 } }}>
          <List>{dataList}</List>
          {!noList && <NoData list={dataList} />}
          {children}
        </Box>
      </Box>
      {size != null && list && size !== list.length && setPage && (
        <Box ref={setRef} sx={{ width: "100%", textAlign: "center" }}>
          Loading...
        </Box>
      )}
    </Box>
  )
}

export default MListLayout
