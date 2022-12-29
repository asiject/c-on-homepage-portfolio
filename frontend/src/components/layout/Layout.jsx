import React, {useState} from "react";
import {isMobile} from "react-device-detect";
import {useRecoilValue} from "recoil";

import {styled} from "@mui/material/styles";
import MuiAppBar from "@mui/material/AppBar";
import MenuIcon from "@mui/icons-material/Menu";
import {Box, CssBaseline, Toolbar, Typography, IconButton} from "@mui/material";

import {titleState} from "../../recoils/layout";
import SecureStorage from "../../utils/SecureStorage";
import {createBrowserHistory} from "history";

const drawerWidth = 240;

const Main = styled("main", {shouldForwardProp: prop => prop !== "open"})(({theme, open}) => {
  return {
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
    height: "100%",
    flexGrow: 1,
    padding: !isMobile && "24px",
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
  };
});

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: prop => prop !== "open",
})(({theme, open}) => ({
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
}));

export default function Layout({children}) {
  const title = useRecoilValue(titleState);
  const [open, setOpen] = useState(!isMobile);
  const titleId = SecureStorage.getItem("menuTitle");
  const menuTitle = titleId && formatMessage({id: titleId});
  const history = createBrowserHistory();

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  return (
    <Box sx={{display: "flex"}}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton color="inherit" aria-label="open drawer" onClick={handleDrawerOpen} edge="start" sx={{mr: 2, ...(open && {display: "none"})}}>
            <MenuIcon />
          </IconButton>
          <Typography noWrap component="div" sx={{fontFamily: "Cafe24Ssurround", fontSize: "22px"}}>
            {menuTitle || title}
          </Typography>
        </Toolbar>
      </AppBar>
      <Main open={open}>
        <Box sx={{padding: "0px 8px", minHeight: 64}} />
        {children}
      </Main>
    </Box>
  );
}
