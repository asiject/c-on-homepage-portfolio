import { useState } from "react"
import { Outlet } from "react-router-dom"
import { Box, Button } from "@mui/material"
import Logo from "./Logo"
import Menu from "./Menu"
import Lnb from "./Lnb"
import { layoutStyles } from "./styles"

const Header = () => {
  const [lnbOpen, setLnbOpen] = useState(false)

  return (
    <Box>
      <Box sx={layoutStyles.header} component="header">
        <Logo />
        <Menu />
        <Button sx={layoutStyles.lnbButton} onClick={() => setLnbOpen(true)} aria-label="메뉴 열기">
          <Box component="img" src="/img/menu.webp" sx={{ maxHeight: "30px" }} alt="" />
        </Button>
      </Box>
      <Outlet />
      <Lnb open={lnbOpen} onClose={() => setLnbOpen(false)} />
    </Box>
  )
}

export default Header
