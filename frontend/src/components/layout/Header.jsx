import React, {useState} from "react";
import {Outlet} from "react-router-dom";
import {isMobile} from "react-device-detect";

import {Box, Button} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import Logo from "./Logo";
import Lnb from "./Lnb";
import Menu from "./Menu";
import {styles} from "./styles";
import {MStyles} from "./MStyles";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <Box>
      <Box sx={isMobile ? MStyles.header : styles.header}>
        <Logo />
        {isMobile ? <LnbButton open={open} setOpen={setOpen} /> : <Menu />}
      </Box>
      <Box>
        <Outlet />
      </Box>
      <Lnb open={open} setOpen={setOpen} />
    </Box>
  );
}

function LnbButton({open, setOpen}) {
  return (
    <Button sx={MStyles.LnbButton} color="black" onClick={() => setOpen(!open)}>
      {/* <MenuIcon fontSize="large" /> */}
      <Box component="img" src="/public/img/menu.webp" sx={{maxHeight: "30px"}} />
    </Button>
  );
}
