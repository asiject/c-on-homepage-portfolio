import { useParams, useLocation } from "react-router"
import { useIntl } from "react-intl"
import { Card } from "@mui/material"
import { Box } from "@mui/system"
import type { ContentsViewProps } from "@/admin/types"

const NoData = () => {
  const { formatMessage } = useIntl()
  return (
    <Card sx={{ height: "100%", padding: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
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
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box className="view" sx={{ maxWidth: "100%" }}>
        {UpperPartView}
      </Box>
      <Box className="view" sx={{ borderRadius: "32px" }}>
        {isOpen ? LowerPartView : <NoData />}
      </Box>
    </Box>
  )
}

export default ContentsViewVertical
