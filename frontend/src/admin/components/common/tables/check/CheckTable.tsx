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
import { IconButton, TableFooter, TablePagination } from "@mui/material"
import FirstPageIcon from "@mui/icons-material/FirstPage"
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft"
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight"
import LastPageIcon from "@mui/icons-material/LastPage"
import type { CheckTableProps, CheckTableRow } from "@/admin/types"

import CheckTableHead from "./CheckTableHead"
import CheckTableToolbar from "./CheckTableToolbar"

interface TablePaginationActionsProps {
  count: number
  page: number
  rowsPerPage: number
  onPageChange: (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void
}

const rowStyles = (isDisabled: boolean) => ({
  selected: {
    backgroundColor: isDisabled ? "#ccc!important" : "#FFFFFF",
    "&.Mui-selected, &.Mui-selected:hover": {
      backgroundColor: "secondary.main",
    },
  },
})

const isRowSelected = (selected: (string | number)[] | undefined, name: string | number) =>
  selected != null && selected.indexOf(name) !== -1

const makeDetails = (row: CheckTableRow) => {
  const tags: React.ReactNode[] = []
  for (const key in row) {
    if (key === "id") continue
    if (key === "thumbnail") {
      tags.push(
        <TableCell key={key} align="center" sx={{ padding: "10px 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Box component="img" src={row[key] as string} width="80px" height="80px" />
        </TableCell>,
      )
    } else {
      tags.push(
        <TableCell key={key} align="center">
          {row[key] as React.ReactNode}
        </TableCell>,
      )
    }
  }
  return tags
}

export default function CheckTable({
  title,
  selected,
  setSelected,
  rows,
  headCells,
  onTooltips,
  offTooltips,
  showTooltip,
}: CheckTableProps) {
  const { formatMessage } = useIntl()
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelecteds = rows?.map(n => n.id) ?? []
      setSelected(newSelecteds)
      return
    }
    setSelected([])
  }

  const handleClick = (_event: React.MouseEvent, namespace: string | number, isDisabled?: boolean) => {
    // 미사용 행은 선택 불가
    if (isDisabled) return

    const selectedIndex = selected?.indexOf(namespace)
    let newSelected: (string | number)[] = []

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, namespace)
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected?.slice(1))
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected?.slice(0, -1))
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(selected?.slice(0, selectedIndex), selected?.slice(selectedIndex + 1))
    }

    setSelected(newSelected)
  }

  const handleChangePage = (_event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const visibleRows =
    rowsPerPage > 0 ? rows?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : rows

  return (
    <Box sx={{ width: "100%" }}>
      <Paper sx={{ width: "100%", mb: 2 }}>
        <CheckTableToolbar
          title={title}
          numSelected={selected?.length || 0}
          onTooltips={onTooltips}
          offTooltips={offTooltips}
          showTooltip={showTooltip}
        />
        <TableContainer sx={{ overflow: "scroll", height: 400 }}>
          <Table stickyHeader aria-labelledby="tableTitle" size="medium">
            <CheckTableHead
              headCells={headCells}
              numSelected={selected?.length || 0}
              onSelectAllClick={handleSelectAllClick}
              rowCount={rows?.length || 0}
            />
            <TableBody>
              {visibleRows?.map((row, index) => {
                const isItemSelected = isRowSelected(selected, row.id)
                const labelId = `enhanced-table-checkbox-${index}`
                const isDisabled = (row?.useyn ?? "Y") === "N"
                return (
                  <TableRow
                    hover
                    onClick={event => handleClick(event, row.id, isDisabled)}
                    role="checkbox"
                    aria-checked={isItemSelected}
                    tabIndex={-1}
                    key={row.id}
                    selected={isItemSelected}
                    sx={rowStyles(isDisabled).selected}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={isItemSelected}
                        disabled={isDisabled}
                        inputProps={{
                          "aria-labelledby": labelId,
                        }}
                      />
                    </TableCell>
                    {makeDetails(row)}
                  </TableRow>
                )
              })}
              {(!rows || rows.length === 0) && (
                <TableRow style={{ height: 53 }}>
                  <TableCell colSpan={20} align="center">
                    {formatMessage({ id: "common.nodata" })}
                    {/* 데이터가 없습니다 */}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
            {(rows?.length ?? 0) > 0 && (
              <TableFooter>
                <TableRow
                  sx={{
                    ".MuiToolbar-root": { padding: 0 },
                    ".MuiTablePagination-spacer": { flex: 0 },
                    ".MuiTablePagination-displayedRows": { marginLeft: "auto" },
                  }}
                >
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
                    labelRowsPerPage=""
                    count={rows?.length || 0}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    SelectProps={{
                      native: true,
                    }}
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

function TablePaginationActions({ count, page, rowsPerPage, onPageChange }: TablePaginationActionsProps) {
  const handleFirstPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, 0)
  }

  const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page - 1)
  }

  const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page + 1)
  }

  const handleLastPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1))
  }

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton onClick={handleFirstPageButtonClick} disabled={page === 0} aria-label="first page">
        <FirstPageIcon />
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
        <KeyboardArrowLeft />
      </IconButton>
      <IconButton onClick={handleNextButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="next page">
        <KeyboardArrowRight />
      </IconButton>
      <IconButton onClick={handleLastPageButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="last page">
        <LastPageIcon />
      </IconButton>
    </Box>
  )
}
