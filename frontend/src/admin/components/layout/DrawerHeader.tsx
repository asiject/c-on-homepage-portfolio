import { Box } from "@mui/material"
import type { DrawerHeaderProps } from "@/admin/types"

export default function DrawerHeader({ children }: DrawerHeaderProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        padding: "16px 12px 12px 16px",
        minHeight: 64,
        justifyContent: "flex-start",
      }}
    >
      {children}
    </Box>
  )
}
