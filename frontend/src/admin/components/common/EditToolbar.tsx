import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import type { ToolbarAction } from "@/admin/types"

export interface EditToolbarProps {
  selected?: boolean
  onTooltips?: ToolbarAction[]
  offTooltips?: ToolbarAction[]
  title?: string
}

/** Account/Notice/Faq/Ask 공통 편집 툴바 */
export default function EditToolbar({ selected, onTooltips, offTooltips, title }: EditToolbarProps) {
  const makeButton = (obj: ToolbarAction) => (
    <Tooltip key={obj.title} title={obj.title}>
      <IconButton onClick={obj.click} aria-label={obj.title}>
        {obj.icon}
      </IconButton>
    </Tooltip>
  )

  const drawToolTip = (tooltips?: ToolbarAction[]) => tooltips?.map(tooltip => makeButton(tooltip))

  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(selected && {
          bgcolor: "secondary.main",
        }),
      }}
    >
      <Typography sx={{ flex: "1 1 100%" }} id="tableTitle" component="div">
        {title}
      </Typography>
      {selected ? drawToolTip(onTooltips) : drawToolTip(offTooltips)}
    </Toolbar>
  )
}
