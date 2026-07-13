import { addMonths } from "date-fns"

type FilterParams<T> = {
  list?: T[]
  keyword?: string
}

export function userFilter({ list, keyword }: FilterParams<Record<string, unknown>>) {
  return keyword
    ? list?.filter(({ userid, username, phone, sabun }) =>
        String(userid)?.includes(keyword) ||
        String(username)?.includes(keyword) ||
        String(phone)?.includes(keyword) ||
        String(sabun)?.includes(keyword),
      )
    : list
}

export function blacklistFilter({ list, keyword }: FilterParams<Record<string, unknown>>) {
  return keyword
    ? list?.filter(({ userid, nickname }) =>
        String(userid)?.includes(keyword) || String(nickname)?.includes(keyword),
      )
    : list
}

export function ordersFilter({
  list,
  keyword,
  startDate,
  endDate,
  all,
}: FilterParams<Record<string, unknown>> & { startDate?: string; endDate?: string; all?: boolean }) {
  const srchList = keyword
    ? list?.filter(item =>
        Object.values(item).some(text => String(text).includes(keyword)),
      )
    : list
  const resultList = all
    ? srchList
    : srchList?.filter(
        ({ chgdate }) =>
          new Date(String(chgdate)).getTime() >= new Date(String(startDate)).getTime() &&
          new Date(String(chgdate)).getTime() < addMonths(new Date(String(endDate)), 1).getTime(),
      )
  return resultList
}

export function noticeFilter({ list, keyword }: FilterParams<Record<string, unknown>>) {
  return keyword
    ? list?.filter(({ category, title, writer }) =>
        String(category)?.includes(keyword) ||
        String(title)?.includes(keyword) ||
        String(writer)?.includes(keyword),
      )
    : list
}

export function faqFilter({ list, keyword }: FilterParams<Record<string, unknown>>) {
  return keyword
    ? list?.filter(({ category, question }) =>
        String(category)?.includes(keyword) || String(question)?.includes(keyword),
      )
    : list
}

export function askFilter({ list, keyword }: FilterParams<Record<string, unknown>>) {
  return keyword
    ? list?.filter(({ category, title, email }) =>
        String(category)?.includes(keyword) ||
        String(title)?.includes(keyword) ||
        String(email)?.includes(keyword),
      )
    : list
}
