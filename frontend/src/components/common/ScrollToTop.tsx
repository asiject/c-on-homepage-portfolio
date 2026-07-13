import { Box } from "@mui/material"

interface ScrollToTopProps {
  onClick: () => void
}

const ScrollToTop = ({ onClick }: ScrollToTopProps) => (
  <Box
    role="button"
    tabIndex={0}
    aria-label="맨 위로 이동"
    onClick={onClick}
    onKeyDown={e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        onClick()
      }
    }}
    sx={{
      position: "fixed",
      bottom: 20,
      right: 20,
      bgcolor: "#FFF",
      borderRadius: "50%",
      width: 40,
      height: 40,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      border: "1px solid #CCC",
      cursor: "pointer",
    }}
  >
    <Box component="img" src="/img/tothetop.webp" alt="" sx={{ width: "50%", mb: "2px" }} />
  </Box>
)

export default ScrollToTop
