import { useNavigate } from "react-router-dom"
import { Box } from "@mui/material"

const Logo = () => {
  const navigate = useNavigate()

  return (
    <Box
      sx={{ pt: "1px", cursor: "pointer" }}
      onClick={() => navigate("/")}
      role="link"
      tabIndex={0}
      aria-label="C-ON 홈으로 이동"
      onKeyDown={e => {
        if (e.key === "Enter") navigate("/")
      }}
    >
      <Box component="img" sx={{ maxHeight: { xs: "30px", md: "36px" } }} src="/img/logo.webp" alt="C-ON Logo" />
    </Box>
  )
}

export default Logo
