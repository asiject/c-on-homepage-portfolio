import { useParams, useLocation } from "react-router"
import { useIntl } from "react-intl"
import { Card } from "@mui/material"
import { Box } from "@mui/system"
import type { ContentsViewProps } from "@/admin/types"

const NoData = () => {
  const { formatMessage } = useIntl()
  return (
    <Card sx={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {formatMessage({ id: "common.nodata" })}
    </Card>
  )
}

const ContentsView = ({ LeftList, RightView }: ContentsViewProps) => {
  const params = useParams()
  const id = params?.id
  const { pathname } = useLocation()
  const isOpen = Boolean(id) || pathname.endsWith("new")

  return (
    <Box sx={{ display: "flex", ".view + .view": { paddingLeft: "10px" } }}>
      <Box className="view" sx={{ flexGrow: 1, maxWidth: isOpen ? "50%" : "100%" }}>
        {LeftList}
      </Box>
      <Box
        className="view"
        sx={{ flexGrow: 1, maxWidth: "50%", minWidth: "50%", paddingBottom: "16px", borderRadius: "32px" }}
      >
        {isOpen ? RightView : <NoData />}
      </Box>
    </Box>
  )
}

export default ContentsView
