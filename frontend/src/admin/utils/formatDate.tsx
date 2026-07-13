import { format, formatDistanceToNow } from "date-fns"
import { ko } from "date-fns/locale"

export default function formatRelativeDate(date: string | number | Date): string {
  const newDate = new Date(date)
  const now = new Date(Date.now())
  const diff = (now.getTime() - newDate.getTime()) / 1000

  if (diff < 60) return "방금 전"
  if (diff < 60 * 60 * 24 * 3) {
    return formatDistanceToNow(newDate, { addSuffix: true, locale: ko })
  }

  return newDate.getFullYear() === now.getFullYear()
    ? format(newDate, "MM.dd HH:mm", { locale: ko })
    : format(newDate, "yy.MM.dd", { locale: ko })
}
