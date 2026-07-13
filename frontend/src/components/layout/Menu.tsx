import { useMemo } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Box, Button } from "@mui/material"
import { layoutStyles } from "./styles"

const MENU_ITEMS: Array<{ path: string; label: string; match: (p: string) => boolean; className?: string }> = [
  { path: "/", label: "Home", match: p => p === "/" },
  { path: "/download", label: "Download", match: p => p.includes("download") },
  { path: "/notice", label: "Notice", match: p => p.includes("notice") },
  { path: "/qna", label: "Q&A", match: p => p.includes("qna"), className: "qna" },
]

const Menu = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const currentPath = useMemo(() => location.pathname, [location.pathname])

  return (
    <Box sx={layoutStyles.menubar}>
      {MENU_ITEMS.map(({ path, label, match, className }) => (
        <Button
          key={path}
          className={`${match(currentPath) ? "now" : ""} ${className ?? ""}`}
          onClick={() => navigate(path)}
        >
          {label}
        </Button>
      ))}
    </Box>
  )
}

export default Menu
