import { useState } from "react"
import { useIntl } from "react-intl"
import { useRecoilValue } from "recoil"
import { styled } from "@mui/material/styles"
import Box from "@mui/material/Box"
import CssBaseline from "@mui/material/CssBaseline"
import MuiAppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import MenuIcon from "@mui/icons-material/Menu"
import { useIsMobile } from "@/hooks/useResponsive"
import type { LayoutProps, OpenProps } from "@/admin/types"
import { softSlate } from "@/admin/theme/softSlate"

import Lnb from "./Lnb"
import { titleState } from "../../recoils/layout"
import SecureStorage from "../../utils/SecureStorage"
import { formatMessageId } from "../../utils/formatMessageId"

const drawerWidth = 240

const Main = styled("main", { shouldForwardProp: prop => prop !== "open" })<OpenProps>(
  ({ theme, open }) => ({
    backgroundColor: softSlate.bg,
    minHeight: "100vh",
    height: "100%",
    flexGrow: 1,
    padding: theme.breakpoints.up("md") ? "24px" : 0,
    marginLeft: `-${drawerWidth}px`,
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
    }),
  }),
)

const AppBar = styled(MuiAppBar, { shouldForwardProp: prop => prop !== "open" })<OpenProps>(
  ({ theme, open }) => ({
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
      width: `calc(100% - ${drawerWidth}px)`,
      marginLeft: `${drawerWidth}px`,
      transition: theme.transitions.create(["margin", "width"], {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
    }),
  }),
)

const Layout = ({ children }: LayoutProps) => {
  const title = useRecoilValue(titleState)
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(!isMobile)
  const [prevIsMobile, setPrevIsMobile] = useState(isMobile)
  const { formatMessage } = useIntl()
  const titleId = SecureStorage.getItem("menuTitle") as string | null
  const menuTitle = titleId ? formatMessageId(formatMessage, titleId) : ""

  // 뷰포트 전환 시 drawer 기본 상태 동기화
  if (isMobile !== prevIsMobile) {
    setPrevIsMobile(isMobile)
    setOpen(!isMobile)
  }

  return (
    <Box sx={{ display: "flex", fontFamily: softSlate.font }}>
      <CssBaseline />
      <AppBar position="fixed" open={open} elevation={0} color="transparent">
        <Toolbar sx={{ minHeight: 56 }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={() => setOpen(true)}
            edge="start"
            sx={{ mr: 2, ...(open && { display: "none" }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            noWrap
            component="div"
            sx={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.02em", color: softSlate.ink }}
          >
            {menuTitle || title}
          </Typography>
        </Toolbar>
      </AppBar>
      <Lnb open={open} setOpen={setOpen} />
      <Main open={open}>
        <Box sx={{ padding: "0px 8px", minHeight: 56 }} />
        {children}
      </Main>
    </Box>
  )
}

export default Layout
