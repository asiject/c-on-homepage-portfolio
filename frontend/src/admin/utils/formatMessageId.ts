import type { IntlShape } from "react-intl"

export const normalizeMenuTitleId = (titleId: string | null | undefined): string => {
  if (!titleId) return ""
  const trimmed = titleId.trim().toLowerCase()
  if (!trimmed) return ""
  return trimmed.includes(".") ? trimmed : `menu.${trimmed}`
}

const getDefaultMenuLabel = (titleId: string): string => {
  if (!titleId) return ""
  const parts = titleId.split(".")
  return parts[parts.length - 1]
}

export const buildMenuUrl = (titleId: string): string => {
  const slug = normalizeMenuTitleId(titleId).replace(/^menu\./, "")
  return `/admin/${slug}`
}

const STATIC_ADMIN_PATHS = new Set([
  "/admin",
  "/admin/check",
  "/admin/dashboard",
  "/admin/account",
  "/admin/menu",
  "/admin/role",
  "/admin/blacklist",
  "/admin/notice",
  "/admin/faq",
  "/admin/ask",
])

export const isCustomMenuUrl = (url: string | null | undefined): boolean => {
  if (!url?.startsWith("/admin/")) return false
  return !STATIC_ADMIN_PATHS.has(url.replace(/\/$/, ""))
}

export const formatMessageId = (formatMessage: IntlShape["formatMessage"], titleId: string | null | undefined): string => {
  if (!titleId) return ""

  const id = normalizeMenuTitleId(titleId)
  const defaultMessage = getDefaultMenuLabel(id)

  return formatMessage({ id, defaultMessage })
}
