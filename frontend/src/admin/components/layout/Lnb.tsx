import { useRecoilValue } from "recoil"
import Box from "@mui/material/Box"
import Drawer from "@mui/material/Drawer"
import Divider from "@mui/material/Divider"
import IconButton from "@mui/material/IconButton"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"
import type { DrawerControlProps } from "@/admin/types"
import type { AdminUser } from "@/admin/types"
import { softSlate } from "@/admin/theme/softSlate"

import MenuList from "./MenuList"
import DrawerHeader from "./DrawerHeader"
import secureStorage from "../../utils/SecureStorage"
import { userState } from "../../recoils/layout"

const drawerWidth = 240

export default function Lnb({ open, setOpen }: DrawerControlProps) {
  let user = useRecoilValue(userState)
  if (user == null) {
    user = secureStorage.getItem("#user") as AdminUser
  }

  const handleDrawerClose = () => {
    setOpen(false)
  }

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: softSlate.sidebar,
          borderRight: `1px solid ${softSlate.border}`,
        },
      }}
      variant="persistent"
      anchor="left"
      open={open}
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
          <Box sx={{ minWidth: 0 }}>
            <Box sx={{ fontWeight: 700, fontSize: 14, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              C-ON Admin
            </Box>
            <Box
              sx={{
                fontSize: 12,
                color: softSlate.muted,
                mt: 0.25,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.username ? `${user.username}님` : ""}
            </Box>
          </Box>
        </Box>
        <IconButton
          sx={{ marginLeft: "auto", color: softSlate.muted }}
          onClick={handleDrawerClose}
          aria-label="close drawer"
          size="small"
        >
          <ChevronLeftIcon />
        </IconButton>
      </DrawerHeader>
      <Divider />
      <MenuList open={open} setOpen={setOpen} />
    </Drawer>
  )
}
