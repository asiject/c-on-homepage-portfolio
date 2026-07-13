import { atom } from "recoil"
import secureStorage from "@/utils/secureStorage"
import type { FaqItem, Locale, NoticeItem } from "@/types"

export const localeState = atom<Locale>({
  key: "localeState",
  default: (secureStorage.getItem("locale") as Locale | null) ?? "ko",
})

export const noticeListState = atom<NoticeItem[]>({
  key: "noticeListState",
  default: [],
})

export const faqListState = atom<FaqItem[]>({
  key: "faqListState",
  default: [],
})
