import type { FaqItem, NoticeListItem } from "@/types"

interface FilterParams<T> {
  list: T[]
  keyword: string
}

export const noticeFilter = ({ list, keyword }: FilterParams<NoticeListItem>): NoticeListItem[] => {
  if (!keyword) return list
  return list.filter(
    ({ category, title, writer }) =>
      category.includes(keyword) || title.includes(keyword) || writer.includes(keyword),
  )
}

export const faqFilter = ({ list, keyword }: FilterParams<FaqItem>): FaqItem[] => {
  if (!keyword) return list
  return list.filter(
    ({ category, question }) => category.includes(keyword) || question.includes(keyword),
  )
}
