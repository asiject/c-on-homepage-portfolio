import * as React from "react"
import {useRecoilValue} from "recoil"

import Box from "@mui/material/Box"
import Drawer from "@mui/material/Drawer"
import Divider from "@mui/material/Divider"
import IconButton from "@mui/material/IconButton"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"

import type { AdminUser } from "@/admin/types"

import MenuList from "./MenuList"
import DrawerHeader from "./DrawerHeader"
import { userState } from "../../recoils/layout"
import secureStorage from "../../utils/SecureStorage"

export default function MobileLnb({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  let user = useRecoilValue(userState)
  if (user == null) {
    user = secureStorage.getItem("#user") as AdminUser
  }
  const toggleDrawer = (nextOpen: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" || (event as React.KeyboardEvent).key === "Shift")
    ) {
      return
    }
    setOpen(nextOpen)
  }

  return (
    <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
      <DrawerHeader>
        <Box>{user?.username}</Box>
        <IconButton sx={{marginLeft: "auto"}} edge="end" onClick={toggleDrawer(false)}>
          <ChevronLeftIcon />
        </IconButton>
      </DrawerHeader>
      <Divider />
      <Box sx={{width: 250}} onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
        <MenuList open={open} setOpen={setOpen} />
      </Box>
    </Drawer>
  )
}
