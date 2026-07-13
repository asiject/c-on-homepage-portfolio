import { useRecoilValue } from "recoil"
import Box from "@mui/material/Box"
import Drawer from "@mui/material/Drawer"
import Divider from "@mui/material/Divider"
import IconButton from "@mui/material/IconButton"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"
import type { DrawerControlProps } from "@/admin/types"

import type { AdminUser } from "@/admin/types"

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
        },
      }}
      variant="persistent"
      anchor="left"
      open={open}
    >
      <DrawerHeader>
        <Box>{user?.username}님</Box>
        <IconButton sx={{ marginLeft: "auto" }} onClick={handleDrawerClose} aria-label="close drawer">
          <ChevronLeftIcon />
        </IconButton>
      </DrawerHeader>
      <Divider />
      <MenuList open={open} setOpen={setOpen} />
    </Drawer>
  )
}
