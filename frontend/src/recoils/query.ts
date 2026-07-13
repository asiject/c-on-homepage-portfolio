import { selector } from "recoil"
import { fetchFaqs, fetchNotices } from "@/api/client"
import { faqListState, noticeListState } from "./data"

export const noticeListQuery = selector({
  key: "noticeListQuery",
  get: () => fetchNotices,
  set: ({ set }, newValue) => {
    if (Array.isArray(newValue)) set(noticeListState, newValue)
  },
})

export const faqListQuery = selector({
  key: "faqListQuery",
  get: () => fetchFaqs,
  set: ({ set }, newValue) => {
    if (Array.isArray(newValue)) set(faqListState, newValue)
  },
})
