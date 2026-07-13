import TableCell from "@mui/material/TableCell"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Checkbox from "@mui/material/Checkbox"
import type { TableHeadCell } from "@/admin/types"

interface CheckTableHeadProps {
  headCells: TableHeadCell[]
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void
  numSelected: number
  rowCount: number
}

export default function CheckTableHead({
  headCells,
  onSelectAllClick,
  numSelected,
  rowCount,
}: CheckTableHeadProps) {
  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{
              "aria-label": "select all",
            }}
          />
        </TableCell>
        {headCells.map(headCell => (
          <TableCell
            key={headCell.id}
            align="center"
            padding={headCell.disablePadding ? "none" : "normal"}
          >
            {headCell.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  )
}
