import { useMemo } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Box, Button, Dialog } from "@mui/material"
import { lnbStyles } from "./styles"

const MENU_ITEMS = [
  { path: "/", label: "Home", match: (p: string) => p === "/" },
  { path: "/download", label: "Download", match: (p: string) => p.includes("download") },
  { path: "/notice", label: "Notice", match: (p: string) => p.includes("notice") },
  { path: "/qna", label: "Q&A", match: (p: string) => p.includes("qna") },
] as const

interface LnbProps {
  open: boolean
  onClose: () => void
}

const Lnb = ({ open, onClose }: LnbProps) => {
  const navigate = useNavigate()
  const location = useLocation()
  const currentPath = useMemo(() => location.pathname, [location.pathname])

  const handleNavigate = (path: string) => {
    onClose()
    navigate(path)
  }

  return (
    <Dialog
      open={open}
      sx={lnbStyles.lnb}
      onClose={(_, reason) => {
        if (reason === "backdropClick") onClose()
      }}
    >
      <Box sx={lnbStyles.closeBtn}>
        <Button variant="contained" sx={{ bgcolor: "#000", color: "#fff" }} onClick={onClose} aria-label="메뉴 닫기">
          X
        </Button>
      </Box>
      <Box sx={lnbStyles.lnbList}>
        {MENU_ITEMS.map(({ path, label, match }) => (
          <Button
            key={path}
            className={match(currentPath) ? "now" : ""}
            onClick={() => handleNavigate(path)}
          >
            {label}
          </Button>
        ))}
      </Box>
    </Dialog>
  )
}

export default Lnb
