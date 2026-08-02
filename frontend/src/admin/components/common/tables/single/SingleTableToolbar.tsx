import { useState } from "react"
import type { ReactNode } from "react"
import Toolbar from "@mui/material/Toolbar"
import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"
import SearchIcon from "@mui/icons-material/Search"
import { InputBase, Paper, Select, MenuItem, InputLabel, FormControl } from "@mui/material"
import { Box } from "@mui/system"
import CloseIcon from "@mui/icons-material/Close"
import type { ToolbarAction } from "@/admin/types"

export interface SingleTableToolbarProps {
  selected?: string | number | null
  onTooltips?: ToolbarAction[]
  offTooltips?: ToolbarAction[]
  showTooltip?: boolean
  title?: string
  useSrch?: boolean
  setKeyword?: (value: string) => void
  type?: string
  setType?: (value: string) => void
  typeBox?: ReactNode
  listBox?: ReactNode
  gamelist?: Array<{ code: string; [key: string]: unknown }>
  setGamecode?: (code: string) => void
}

const makeButton = (obj: ToolbarAction) => (
  <Tooltip key={obj.title} title={obj.title}>
    <IconButton onClick={obj.click}>{obj.icon}</IconButton>
  </Tooltip>
)

const drawToolTip = (tooltips?: ToolbarAction[]) => (
  <Box sx={{ marginLeft: "auto" }}>{tooltips?.map(tooltip => makeButton(tooltip))}</Box>
)

export default function SingleTableToolbar({
  selected,
  onTooltips,
  offTooltips,
  showTooltip,
  useSrch,
  setKeyword,
  type,
  setType,
  typeBox,
  listBox,
  gamelist,
  setGamecode,
}: SingleTableToolbarProps) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState(type ?? "")
  const [game, setGame] = useState("")
  const [prevType, setPrevType] = useState(type)

  // type prop 변경 시 category 동기화
  if (type !== prevType) {
    setPrevType(type)
    if (type) {
      setCategory(type)
    }
  }

  const handleSearch = () => {
    setKeyword?.(search)
  }

  const onEnter = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  const removeKeyword = () => {
    setKeyword?.("")
    setSearch("")
  }

  const handleTypeChange = (e: { target: { value: string } }) => {
    setGame("")
    setGamecode?.("")
    setCategory(e.target.value)
    setType?.(e.target.value)
  }

  const handleGameChange = (e: { target: { value: string } }) => {
    setGame(e.target.value)
    setGamecode?.(e.target.value)
  }

  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(showTooltip &&
          selected && {
            bgcolor: "secondary.main",
          }),
      }}
    >
      {showTooltip && useSrch && !selected && (
        <Paper
          component="div"
          sx={{
            p: "2px 4px",
            display: "flex",
            alignItems: "left",
            justifyContent: "left",
            borderRadius: "14px",
            border: "1px solid #ccc",
            boxShadow: "none",
          }}
        >
          <IconButton sx={{ p: "10px" }} onClick={handleSearch} aria-label="search">
            <SearchIcon />
          </IconButton>
          <InputBase
            sx={{ ml: 1, flex: 1, width: 120 }}
            onKeyUp={onEnter}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <IconButton sx={{ p: "10px" }} onClick={removeKeyword} aria-label="clear search">
              <CloseIcon />
            </IconButton>
          )}
        </Paper>
      )}

      {showTooltip && (selected ? drawToolTip(onTooltips) : drawToolTip(offTooltips))}

      {typeBox && listBox && !selected && (
        <Box sx={{ flexDirection: "row" }}>
          <FormControl variant="standard" sx={{ flexDirection: "row" }}>
            <InputLabel id="type">Type</InputLabel>
            <Select value={category} labelId="type" onChange={handleTypeChange} sx={{ minWidth: 120 }}>
              <MenuItem value="ELO">Elo</MenuItem>
              <MenuItem value="SCORE">Score</MenuItem>
            </Select>
          </FormControl>
          <FormControl variant="standard" sx={{ flexDirection: "row" }}>
            <InputLabel id="name">Name</InputLabel>
            <Select value={game} labelId="name" onChange={handleGameChange} sx={{ minWidth: 120 }}>
              {gamelist?.map(list => (
                <MenuItem key={list.code} value={list.code}>
                  {list.code}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      )}
    </Toolbar>
  )
}
