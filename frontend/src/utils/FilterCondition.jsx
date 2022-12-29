export function noticeFilter({list, keyword}) {
  return keyword
    ? list?.filter(({category, title, writer}) => category?.includes(keyword) || title?.includes(keyword) || writer?.includes(keyword))
    : list;
}
export function faqFilter({list, keyword}) {
  return keyword ? list?.filter(({category, question}) => category?.includes(keyword) || question?.includes(keyword)) : list;
}
export function askFilter({list, keyword}) {
  return keyword
    ? list?.filter(({category, title, email}) => category?.includes(keyword) || title?.includes(keyword) || email?.includes(keyword))
    : list;
}
