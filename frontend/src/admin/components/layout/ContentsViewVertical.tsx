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
        padding: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: softSlate.muted,
        minHeight: 120,
        mt: 1.5,
      }}
    >
      {formatMessage({ id: "common.nodata" })}
    </Card>
  )
}

const ContentsViewVertical = ({ UpperPartView, LowerPartView }: ContentsViewProps) => {
  const params = useParams()
  const id = params?.id
  const { pathname } = useLocation()
  const isOpen = Boolean(id) || pathname.endsWith("new")

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Box className="view" sx={{ maxWidth: "100%" }}>
        {UpperPartView}
      </Box>
      <Box className="view">{isOpen ? LowerPartView : <NoData />}</Box>
    </Box>
  )
}

export default ContentsViewVertical
