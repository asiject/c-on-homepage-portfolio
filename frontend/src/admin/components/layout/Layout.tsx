import { useEffect, useState } from "react"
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

import Lnb from "./Lnb"
import { titleState } from "../../recoils/layout"
import SecureStorage from "../../utils/SecureStorage"
import { formatMessageId } from "../../utils/formatMessageId"

const drawerWidth = 240

const Main = styled("main", { shouldForwardProp: prop => prop !== "open" })<OpenProps>(
  ({ theme, open }) => ({
    backgroundColor: "#f5f5f5",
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
  const { formatMessage } = useIntl()
  const titleId = SecureStorage.getItem("menuTitle") as string | null
  const menuTitle = titleId ? formatMessageId(formatMessage, titleId) : ""

  useEffect(() => {
    setOpen(!isMobile)
  }, [isMobile])

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={() => setOpen(true)}
            edge="start"
            sx={{ mr: 2, ...(open && { display: "none" }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography noWrap component="div" sx={{ fontFamily: "Cafe24Ssurround", fontSize: "22px" }}>
            {menuTitle || title}
          </Typography>
        </Toolbar>
      </AppBar>
      <Lnb open={open} setOpen={setOpen} />
      <Main open={open}>
        <Box sx={{ padding: "0px 8px", minHeight: 64 }} />
        {children}
      </Main>
    </Box>
  )
}

export default Layout
