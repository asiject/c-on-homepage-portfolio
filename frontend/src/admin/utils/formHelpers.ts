import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"

type FormError = FieldError | Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>> | string | undefined

/** react-hook-form FieldError → TextField helperText용 문자열 변환 */
export const getFieldErrorMessage = (error: FormError): string | undefined => {
  if (error == null) return undefined
  if (typeof error === "string") return error
  if (error.message != null) return String(error.message)
  return undefined
}

/** unknown API 응답 필드를 안전하게 문자열로 변환 */
export const toSafeString = (value: unknown): string => {
  if (value == null) return ""
  return String(value)
}
