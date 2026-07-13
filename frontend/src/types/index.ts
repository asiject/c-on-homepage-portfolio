export type NoticeCategory = "service" | "check" | "notice"

export interface NoticeItem {
  noticeid: number
  category: NoticeCategory
  writer: string
  title: string
  content: string
  createdate: string
}

export interface NoticeListItem {
  id: number
  category: string
  writer: string
  title: string
  content: string
  createdate: string
}

export interface FaqItem {
  faqid: number
  category: string
  question: string
  answer: string
}

export interface AskFormData {
  title: string
  text: string
  category: string
  email: string
  ids: string[]
}

export interface UploadFileItem {
  fileid: string
  filename: string
  filepath: string
  file?: File
  result?: string
}

export interface UserProfile {
  email: string
  name: string
}

export type Locale = "ko" | "en"

export type AlertHeader = "warning" | "done"
