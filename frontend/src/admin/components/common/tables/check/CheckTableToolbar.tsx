import { useIntl } from "react-intl"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"
import { Box } from "@mui/system"
import type { ToolbarAction } from "@/admin/types"

interface ExtendedToolbarAction extends ToolbarAction {
  type?: string
}

interface CheckTableToolbarProps {
  title?: string
  numSelected: number
  onTooltips?: ExtendedToolbarAction[]
  offTooltips?: ExtendedToolbarAction[]
  showTooltip?: boolean
}

export default function CheckTableToolbar({
  title,
  numSelected,
  onTooltips,
  offTooltips,
  showTooltip,
}: CheckTableToolbarProps) {
  const { formatMessage } = useIntl()

  const makeButton = (obj: ExtendedToolbarAction) => (
    <span key={obj.title}>
      {obj.type ? (
        <Box onClick={obj.click}>{obj.icon}</Box>
      ) : (
        <Tooltip title={obj.title}>
          <IconButton onClick={obj.click} aria-label={obj.title}>
            {obj.icon}
          </IconButton>
        </Tooltip>
      )}
    </span>
  )

  const drawToolTip = (tooltips?: ExtendedToolbarAction[]) => tooltips?.map(tooltip => makeButton(tooltip))

  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(showTooltip &&
          numSelected > 0 && {
            bgcolor: "secondary.main",
          }),
      }}
    >
      {showTooltip && numSelected > 0 ? (
        <Typography sx={{ flex: "1 1 100%" }} color="inherit" variant="subtitle1" component="div">
          {formatMessage({ id: "common.selected" }, { count: numSelected })}
        </Typography>
      ) : (
        <Typography sx={{ flex: "1 1 100%" }} id="tableTitle" component="div">
          {title}
        </Typography>
      )}

      {showTooltip && (numSelected > 0 ? drawToolTip(onTooltips) : drawToolTip(offTooltips))}
    </Toolbar>
  )
}
