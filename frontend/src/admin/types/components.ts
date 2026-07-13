import type { Dispatch, ReactNode, SetStateAction } from "react"

/** Drawer/AppBar styled 컴포넌트용 */
export interface OpenProps {
  open?: boolean
}

export interface DrawerControlProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export interface DrawerHeaderProps {
  children?: ReactNode
}

export interface ContentsViewProps {
  LeftList?: ReactNode
  RightView?: ReactNode
  UpperPartView?: ReactNode
  LowerPartView?: ReactNode
  ListView?: ReactNode
}

export interface ToolbarAction {
  title: string
  icon: ReactNode
  click: () => void
}

export interface MobileListItem {
  id: string | number
  primary?: string
  secondary?: string
  name?: string
  useyn?: string
  [key: string]: unknown
}

export interface MListLayoutProps {
  children?: ReactNode
  onTooltips?: ToolbarAction[]
  offTooltips?: ToolbarAction[]
  selected?: MobileListItem | null
  setSelected?: Dispatch<SetStateAction<MobileListItem | null>> | null
  navi?: boolean
  srch?: boolean
  setSrch?: (value: boolean) => void
  setKeyword?: (value: string) => void
  setPage?: Dispatch<SetStateAction<number>>
  size?: number
  noList?: boolean
  list?: MobileListItem[]
  view?: boolean
}

export interface MViewLayoutProps extends Omit<MListLayoutProps, "selected" | "setSelected" | "list"> {
  selected?: MobileListItem | MobileListItem[] | null
  setSelected?: (value: MobileListItem | MobileListItem[] | null) => void
  list?: MobileListItem[]
}

export interface TableHeadCell {
  id: string
  label: string
  numeric?: boolean
  disablePadding?: boolean
}

export interface CheckTableRow {
  id: string | number
  useyn?: string
  thumbnail?: string
  [key: string]: unknown
}

export interface CheckTableProps {
  title?: string
  selected: (string | number)[]
  setSelected: Dispatch<SetStateAction<(string | number)[]>>
  rows: CheckTableRow[]
  headCells: TableHeadCell[]
  onTooltips?: ToolbarAction[]
  offTooltips?: ToolbarAction[]
  showTooltip?: boolean
}

export interface ConfirmDialogProps {
  open: boolean
  setOpen: (open: boolean) => void
  handleOK?: () => void
  title: string
  content: string
}

export interface SingleTableProps {
  title?: string
  selected?: string | number | null
  setSelected?: (id: string | number | null) => void
  rows?: Record<string, unknown>[]
  headCells: TableHeadCell[]
  onTooltips?: ToolbarAction[]
  offTooltips?: ToolbarAction[]
  showTooltip?: boolean
  height?: number | string
  useSrch?: boolean
  setKeyword?: (value: string) => void
  type?: string
  setType?: (value: string) => void
  typeBox?: ReactNode
  listBox?: ReactNode
  gamelist?: Array<{ code: string; [key: string]: unknown }>
  setGamecode?: (code: string) => void
}
