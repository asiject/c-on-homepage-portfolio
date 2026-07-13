import { sanitizeHtml, sanitizeRichHtml } from "@/utils/xssFilter"

interface SafeHtmlProps {
  html: string
  className?: string
  /** true면 CKEditor 리치 HTML 허용 태그 사용 */
  rich?: boolean
}

/** XSS 방어 HTML 렌더링 컴포넌트 */
const SafeHtml = ({ html, className, rich = false }: SafeHtmlProps) => (
  <div
    className={className}
    dangerouslySetInnerHTML={{ __html: rich ? sanitizeRichHtml(html) : sanitizeHtml(html) }}
  />
)

export default SafeHtml
