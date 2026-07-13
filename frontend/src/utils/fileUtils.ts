import { uploadTempFiles } from "@/api/client"
import type { UploadFileItem } from "@/types"

const extractErrorMessage = (error: unknown): string => {
  if (error && typeof error === "object" && "response" in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response
    if (response?.data?.message) return response.data.message
  }
  if (error instanceof Error) return error.message
  return "요청 처리 중 오류가 발생했습니다."
}

/** API 액션 실행 + 에러 메시지 반환 */
export const execute = async (
  action: () => Promise<void>,
  onError?: (message: string) => void,
): Promise<boolean> => {
  try {
    await action()
    return true
  } catch (error) {
    const message = extractErrorMessage(error)
    console.error("[API Error]", error)
    onError?.(message)
    return false
  }
}

export const addTempFiles = async (
  files: File[],
  callback: (uploaded: UploadFileItem[]) => void,
  onError?: (message: string) => void,
): Promise<boolean> => {
  return execute(async () => {
    const uploaded = await uploadTempFiles(files)
    callback(uploaded)
  }, onError)
}

export const formatFileSize = (size: number): string => {
  const units = [" kB", " MB", " GB"]
  let index = -1
  let fileSize = size
  do {
    fileSize /= 1024
    index++
  } while (fileSize > 1024 && index < units.length - 1)
  return `${Math.max(fileSize, 0.1).toFixed(1)}${units[index]}`
}

const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "gif"]
export const FILE_MAX_SIZE = 10 * 1024 * 1024 // 10MB
export const FILE_MAX_COUNT = 5

export const validateImageFile = (file: File): string | null => {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? ""
  if (file.size > FILE_MAX_SIZE) return `${file.name} 파일의 크기가 너무 큽니다`
  if (!ALLOWED_EXTENSIONS.includes(ext)) return `${ALLOWED_EXTENSIONS.join("|")} 이미지 포맷 파일만 업로드할 수 있습니다`
  return null
}

/** 파일명 + 크기 표시 */
export const getFileDisplayName = (item: UploadFileItem): string => {
  const name = item.filename ?? item.file?.name ?? "unknown"
  const size = item.file?.size
  return size ? `${name} (${formatFileSize(size)})` : name
}
