import { format } from "date-fns"

export const formatYmd = (dateStr: string): string => {
  try {
    return format(new Date(dateStr), "yyyy-MM-dd")
  } catch {
    return dateStr
  }
}

export const getNoticeCategoryLabel = (category: string): string => {
  switch (category) {
    case "service":
      return "서비스"
    case "check":
      return "점검 안내"
    default:
      return "공지 사항"
  }
}
