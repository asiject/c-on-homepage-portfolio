import type { AskFormData, FaqItem, NoticeItem, UploadFileItem } from "@/types"

export const MOCK_NOTICES: NoticeItem[] = [
  {
    noticeid: 3,
    category: "notice",
    writer: "C-ON Team",
    title: "C-ON 서비스 정식 오픈 안내",
    content: "<p>C-ON 서비스가 정식 오픈되었습니다. 많은 관심과 이용 부탁드립니다.</p>",
    createdate: "2022-06-01T09:00:00.000Z",
  },
  {
    noticeid: 2,
    category: "service",
    writer: "C-ON Team",
    title: "신규 기능 업데이트 - 파티플레이",
    content: "<p>파티플레이 기능이 추가되었습니다. 친구들과 함께 목표를 달성해 보세요!</p>",
    createdate: "2022-05-15T10:30:00.000Z",
  },
  {
    noticeid: 1,
    category: "check",
    writer: "C-ON Team",
    title: "정기 점검 안내 (2022.05.01)",
    content: "<p>서비스 안정화를 위한 정기 점검이 예정되어 있습니다.<br/>점검 시간: 02:00 ~ 06:00</p>",
    createdate: "2022-04-28T14:00:00.000Z",
  },
]

export const MOCK_FAQS: FaqItem[] = [
  {
    faqid: 1,
    category: "account",
    question: "C-ON은 어떤 서비스인가요?",
    answer: "<p>C-ON은 기독교 커뮤니티를 위한 메타버스 소셜 플랫폼입니다. 캐릭터를 만들고 광장에서 친구들을 만날 수 있습니다.</p>",
  },
  {
    faqid: 2,
    category: "download",
    question: "앱은 어디서 다운로드할 수 있나요?",
    answer: "<p>다운로드 페이지에서 App Store와 Google Play Store QR 코드를 확인하실 수 있습니다.</p>",
  },
  {
    faqid: 3,
    category: "account",
    question: "회원가입은 어떻게 하나요?",
    answer: "<p>앱 설치 후 Google 계정 또는 이메일로 간편하게 가입할 수 있습니다.</p>",
  },
  {
    faqid: 4,
    category: "service",
    question: "문의는 어떻게 남기나요?",
    answer: "<p>Q&amp;A 페이지 하단의 문의하기 폼을 통해 버그 신고, 유저 신고, 기타 문의를 접수할 수 있습니다.</p>",
  },
  {
    faqid: 5,
    category: "service",
    question: "파티플레이는 무엇인가요?",
    answer: "<p>여러 사용자가 함께 목표를 달성하는 협동 플레이 모드입니다. 순모임, 전도 체험 등 다양한 활동에 활용됩니다.</p>",
  },
]

const uploadedFiles = new Map<string, UploadFileItem>()

const createFileId = () => `mock-file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

export const mockApi = {
  getNotices: async (): Promise<NoticeItem[]> => {
    await delay()
    return MOCK_NOTICES
  },

  getNotice: async (noticeid: number): Promise<NoticeItem | undefined> => {
    await delay()
    return MOCK_NOTICES.find(n => n.noticeid === noticeid)
  },

  getFaqs: async (): Promise<FaqItem[]> => {
    await delay()
    return MOCK_FAQS
  },

  submitAsk: async (data: AskFormData): Promise<{ success: boolean }> => {
    await delay(500)
    console.info("[Mock API] 문의 접수:", data)
    return { success: true }
  },

  uploadFiles: async (files: File[]): Promise<UploadFileItem[]> => {
    await delay(400)
    return files.map(file => {
      const fileid = createFileId()
      const item: UploadFileItem = {
        fileid,
        filename: file.name,
        filepath: "mock",
        file,
        result: URL.createObjectURL(file),
      }
      uploadedFiles.set(fileid, item)
      return item
    })
  },
}
