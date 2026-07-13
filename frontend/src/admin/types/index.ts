import type { ReactNode } from "react"
import type { OpenProps, DrawerControlProps, DrawerHeaderProps, ContentsViewProps, MListLayoutProps, MViewLayoutProps, CheckTableProps, ConfirmDialogProps, SingleTableProps, ToolbarAction, MobileListItem, TableHeadCell, CheckTableRow } from "./components"

export type Locale = "ko" | "en"

export interface AdminUser {
  userid?: string
  username?: string
  phone?: string
  sabun?: number
  createdate?: string
  isAdmin?: string | boolean
  [key: string]: unknown
}

export interface AuthToken {
  id_token: string
  access_token?: string
  refresh_token?: string
  token_type?: string
}

export interface MenuItem {
  menuid: number
  id: number
  title: string
  url: string
  useyn: string
  sortno: number
  [key: string]: unknown
}

export interface UrgentNotice {
  noticeid?: number
  message: string
  userid: string
  createdate: string
}

export type {
  OpenProps,
  DrawerControlProps,
  DrawerHeaderProps,
  ContentsViewProps,
  MListLayoutProps,
  MViewLayoutProps,
  CheckTableProps,
  ConfirmDialogProps,
  SingleTableProps,
  ToolbarAction,
  MobileListItem,
  TableHeadCell,
  CheckTableRow,
}

export interface LayoutProps {
  children?: ReactNode
}
