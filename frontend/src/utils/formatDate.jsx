import {format, formatDistanceToNow} from "date-fns";
import {ko} from "date-fns/locale";

export default function (date) {
  const newDate = new Date(date);
  const now = new Date(Date.now());
  // 현재 시간과의 차이(초 단위)
  const diff = (now.getTime() - newDate.getTime()) / 1000;
  // 1분 미만일 때
  if (diff < 60) {
    return "방금 전";
  }
  // 3일 미만일 땐 시간 차이 출력
  else if (diff < 60 * 60 * 24 * 3) {
    return formatDistanceToNow(newDate, {addSuffix: true, locale: ko});
  }
  // 기준 시각과 현재 시각의 연도가 같으면 yy 필요없음 / 연도가 다르면 HH:mm 필요없음
  const returnDate =
    newDate.getFullYear == now.getFullYear ? format(newDate, "MM.dd HH:mm", {locale: ko}) : format(newDate, "yy.MM.dd", {locale: ko});
  return returnDate;
}
export function ymd(date) {
  const newDate = new Date(date);
  return format(newDate, "yy.MM.dd", {locale: ko});
}
