import { Box, CircularProgress } from "@mui/material"

const Loader = () => (
  <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
    <CircularProgress color="main" />
  </Box>
)

export default Loader
