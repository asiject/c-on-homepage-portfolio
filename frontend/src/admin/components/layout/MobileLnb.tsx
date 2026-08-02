import * as React from "react"
import { useRecoilValue } from "recoil"

import Box from "@mui/material/Box"
import Drawer from "@mui/material/Drawer"
import Divider from "@mui/material/Divider"
import IconButton from "@mui/material/IconButton"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"

import type { AdminUser } from "@/admin/types"
import { softSlate } from "@/admin/theme/softSlate"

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
    <Drawer
      anchor="left"
      open={open}
      onClose={toggleDrawer(false)}
      PaperProps={{
        sx: {
          backgroundColor: softSlate.sidebar,
          borderRight: `1px solid ${softSlate.border}`,
        },
      }}
    >
      <DrawerHeader>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0 }}>
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: "8px",
              backgroundColor: softSlate.ink,
              color: softSlate.surface,
              display: "grid",
              placeItems: "center",
              fontSize: 11,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            C
          </Box>
          <Box sx={{ fontWeight: 600, fontSize: 14 }}>{user?.username}</Box>
        </Box>
        <IconButton
          sx={{ marginLeft: "auto", color: softSlate.muted }}
          edge="end"
          onClick={toggleDrawer(false)}
          size="small"
        >
          <ChevronLeftIcon />
        </IconButton>
      </DrawerHeader>
      <Divider />
      <Box sx={{ width: 250 }} onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
        <MenuList open={open} setOpen={setOpen} />
      </Box>
    </Drawer>
  )
}
