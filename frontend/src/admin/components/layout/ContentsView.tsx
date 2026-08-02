import { useParams, useLocation } from "react-router"
import { useIntl } from "react-intl"
import { Card } from "@mui/material"
import { Box } from "@mui/system"
import type { ContentsViewProps } from "@/admin/types"
import { softSlate } from "@/admin/theme/softSlate"

const NoData = () => {
  const { formatMessage } = useIntl()
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: softSlate.muted,
        minHeight: 200,
      }}
    >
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
    <Box sx={{ display: "flex", gap: 1.5, ".view + .view": { paddingLeft: 0 } }}>
      <Box className="view" sx={{ flexGrow: 1, maxWidth: isOpen ? "50%" : "100%" }}>
        {LeftList}
      </Box>
      <Box className="view" sx={{ flexGrow: 1, maxWidth: "50%", minWidth: "50%", paddingBottom: "16px" }}>
        {isOpen ? RightView : <NoData />}
      </Box>
    </Box>
  )
}

export default ContentsView
