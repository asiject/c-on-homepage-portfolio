import DOMPurify from "dompurify"

const unescapeTag = (value: string): string =>
  value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\\n/g, "\n")

const escapeTag = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "\\n")

export const unescapeHtml = (text: string): string => unescapeTag(text)

/** 저장 전 plain/HTML 이스케이프 */
export const escapeHtml = (text: unknown): string => {
  if (typeof text === "string") return escapeTag(text)
  return text == null ? "" : String(text)
}

/** XSS 방어: 일반 HTML(홈페이지 공지/FAQ용) */
export const sanitizeHtml = (html: string): string =>
  DOMPurify.sanitize(unescapeTag(html), {
    ALLOWED_TAGS: ["p", "br", "b", "strong", "i", "em", "u", "span", "a", "ul", "ol", "li", "h1", "h2", "h3", "h4"],
    ALLOWED_ATTR: ["href", "target", "rel", "class"],
  })

/** XSS 방어: CKEditor 리치 콘텐츠(Admin 공지/FAQ용) */
export const sanitizeRichHtml = (html: string): string =>
  DOMPurify.sanitize(unescapeTag(html), {
    ALLOWED_TAGS: [
      "p", "br", "b", "strong", "i", "em", "u", "span", "a",
      "ul", "ol", "li", "h1", "h2", "h3", "h4",
      "div", "img", "table", "thead", "tbody", "tr", "td", "th",
      "figure", "figcaption",
    ],
    ALLOWED_ATTR: ["href", "target", "rel", "class", "src", "alt", "width", "height", "style"],
  })
