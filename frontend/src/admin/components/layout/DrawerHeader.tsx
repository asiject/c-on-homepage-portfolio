import { Box } from "@mui/material"
import type { DrawerHeaderProps } from "@/admin/types"

export default function DrawerHeader({ children }: DrawerHeaderProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        padding: "8px 16px",
        justifyContent: "flex-end",
      }}
    >
      {children}
    </Box>
  )
}
