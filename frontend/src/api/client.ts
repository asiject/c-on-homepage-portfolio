import type { AskFormData, FaqItem, NoticeItem, UploadFileItem } from "@/types"
import { mockApi } from "./mock/data"
import { http } from "@/api/http"

const isMockMode = import.meta.env.VITE_USE_MOCK === "true"

/** homepage API — 공유 http 클라이언트 사용 */
export const apiClient = http

export const fetchNotices = async (): Promise<NoticeItem[]> => {
  if (isMockMode) return mockApi.getNotices()
  const { data } = await apiClient.get<NoticeItem[]>("/api/v1/admin/notice/")
  return data
}

export const fetchNotice = async (noticeid: number): Promise<NoticeItem | undefined> => {
  if (isMockMode) return mockApi.getNotice(noticeid)
  const { data } = await apiClient.get<NoticeItem>(`/api/v1/admin/notice/${noticeid}`)
  return data
}

export const fetchFaqs = async (): Promise<FaqItem[]> => {
  if (isMockMode) return mockApi.getFaqs()
  const { data } = await apiClient.get<FaqItem[]>("/api/v1/admin/faq/")
  return data
}

export const submitAsk = async (formData: AskFormData): Promise<boolean> => {
  if (isMockMode) {
    const result = await mockApi.submitAsk(formData)
    return result.success
  }
  const { data } = await apiClient.post("/api/v1/admin/ask", formData)
  return Boolean(data)
}

export const uploadTempFiles = async (files: File[]): Promise<UploadFileItem[]> => {
  if (isMockMode) return mockApi.uploadFiles(files)

  const formData = new FormData()
  formData.append("reftype", "UPLOAD")
  files.forEach(file => formData.append("file", file))

  const { data } = await apiClient.post<{ files: UploadFileItem[] }>(
    "/api/v1/admin/file",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  )
  return data.files
}
