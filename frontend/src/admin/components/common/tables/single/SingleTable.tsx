import * as React from "react"
import { useIntl } from "react-intl"
import Box from "@mui/material/Box"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableRow from "@mui/material/TableRow"
import Paper from "@mui/material/Paper"
import Checkbox from "@mui/material/Checkbox"
import TableHead from "@mui/material/TableHead"
import { IconButton, TableFooter, TablePagination } from "@mui/material"
import FirstPageIcon from "@mui/icons-material/FirstPage"
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft"
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight"
import LastPageIcon from "@mui/icons-material/LastPage"
import type { SingleTableProps, TableHeadCell } from "@/admin/types"

import SingleTableToolbar from "./SingleTableToolbar"

// URL params(id)는 string, mock row.id는 number일 수 있어 String으로 비교
const idsEqual = (a: string | number | null | undefined, b: string | number) =>
  a != null && String(a) === String(b)

const rowStyles = (isDisabled: boolean) => ({
  selected: {
    backgroundColor: isDisabled ? "#ccc!important" : "#FFFFFF",
    "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: "secondary.main" },
  },
})

const SingleTableHead = ({ headCells }: { headCells: TableHeadCell[] }) => (
  <TableHead>
    <TableRow>
      <TableCell />
      {headCells.map(headCell => (
        <TableCell key={headCell.id} align="center" padding={headCell.disablePadding ? "none" : "normal"}>
          {headCell.label}
        </TableCell>
      ))}
    </TableRow>
  </TableHead>
)

const SingleTable = ({
  selected = null,
  setSelected,
  rows = [],
  headCells,
  onTooltips,
  offTooltips,
  showTooltip,
  title,
  height,
  useSrch,
  setKeyword,
  type,
  setType,
  typeBox,
  listBox,
  gamelist,
  setGamecode,
}: SingleTableProps) => {
  const { formatMessage } = useIntl()
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)

  const handleClick = (_event: React.MouseEvent, rowId: string | number) => {
    if (!setSelected) return
    setSelected(idsEqual(selected, rowId) ? null : rowId)
  }

  const isSelected = (rowId: string | number) => idsEqual(selected, rowId)

  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage)

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const visibleRows =
    rowsPerPage > 0 ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : rows

  return (
    <Box sx={{ width: "100%" }}>
      <Paper sx={{ width: "100%", mb: 2 }}>
        <SingleTableToolbar
          selected={selected}
          onTooltips={onTooltips}
          offTooltips={offTooltips}
          showTooltip={showTooltip}
          title={title}
          useSrch={useSrch}
          setKeyword={setKeyword}
          type={type}
          setType={setType}
          typeBox={typeBox}
          listBox={listBox}
          gamelist={gamelist}
          setGamecode={setGamecode}
        />
        <TableContainer sx={{ overflow: "scroll", height: height ?? 400 }}>
          <Table stickyHeader size="medium">
            <SingleTableHead headCells={headCells} />
            <TableBody>
              {visibleRows.map((row, _index) => {
                const rowId = row.id as string | number
                const isItemSelected = isSelected(rowId)
                const isDisabled = (row.useyn ?? "Y") === "N"
                return (
                  <TableRow
                    key={rowId}
                    hover
                    onClick={event => !isDisabled && handleClick(event, rowId)}
                    selected={isItemSelected}
                    sx={rowStyles(isDisabled).selected}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox checked={isItemSelected} />
                    </TableCell>
                    {headCells.map(cell => (
                      <TableCell key={cell.id} align="center">
                        {String(row[cell.id] ?? "")}
                      </TableCell>
                    ))}
                  </TableRow>
                )
              })}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={headCells.length + 1} align="center">
                    {formatMessage({ id: "common.nodata" })}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
            {rows.length > 0 && (
              <TableFooter>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
                    labelRowsPerPage=""
                    count={rows.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                  />
                </TableRow>
              </TableFooter>
            )}
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}

interface PaginationActionsProps {
  count: number
  page: number
  rowsPerPage: number
  onPageChange: (event: React.MouseEvent<HTMLButtonElement>, page: number) => void
}

const TablePaginationActions = ({ count, page, rowsPerPage, onPageChange }: PaginationActionsProps) => (
  <Box sx={{ flexShrink: 0, ml: 2.5 }}>
    <IconButton onClick={e => onPageChange(e, 0)} disabled={page === 0} aria-label="first page">
      <FirstPageIcon />
    </IconButton>
    <IconButton onClick={e => onPageChange(e, page - 1)} disabled={page === 0} aria-label="previous page">
      <KeyboardArrowLeft />
    </IconButton>
    <IconButton
      onClick={e => onPageChange(e, page + 1)}
      disabled={page >= Math.ceil(count / rowsPerPage) - 1}
      aria-label="next page"
    >
      <KeyboardArrowRight />
    </IconButton>
    <IconButton
      onClick={e => onPageChange(e, Math.max(0, Math.ceil(count / rowsPerPage) - 1))}
      disabled={page >= Math.ceil(count / rowsPerPage) - 1}
      aria-label="last page"
    >
      <LastPageIcon />
    </IconButton>
  </Box>
)

export default SingleTable
