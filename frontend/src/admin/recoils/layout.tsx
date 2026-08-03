import { atom } from "recoil"
import SecureStorage from "../utils/SecureStorage"
import type { AdminUser, AuthToken, Locale } from "@/admin/types"

export const titleState = atom<string | null>({
  key: "admin/titleState",
  default: null,
})

export const localeState = atom<Locale>({
  key: "admin/localeState",
  default: (SecureStorage.getItem("locale") as Locale | null) ?? "ko",
})

export const userState = atom<AdminUser | null>({
  key: "admin/userState",
  default: SecureStorage.getItem("#user") as AdminUser | null,
})

export const naviState = atom<Record<string, string>>({
  key: "admin/naviState",
  default: {},
})

export type { AuthToken }
