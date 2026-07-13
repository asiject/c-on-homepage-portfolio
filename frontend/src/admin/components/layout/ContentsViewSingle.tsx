import { useParams, useLocation } from "react-router"
import { Box } from "@mui/system"
import type { ContentsViewProps } from "@/admin/types"

const ContentsViewSingle = ({ ListView }: ContentsViewProps) => {
  const params = useParams()
  const id = params?.id
  const { pathname } = useLocation()
  const isOpen = Boolean(id) || pathname.endsWith("new")

  return (
    <Box sx={{ display: "flex", ".view + .view": { paddingLeft: "10px" } }}>
      <Box className="view" sx={{ flexGrow: 1, maxWidth: isOpen ? "50%" : "100%" }}>
        {ListView}
      </Box>
    </Box>
  )
}

export default ContentsViewSingle
