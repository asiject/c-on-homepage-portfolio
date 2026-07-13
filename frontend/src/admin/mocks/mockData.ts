// 포트폴리오용 초기 mock 데이터
const now = new Date().toISOString()

export interface MockUser {
  userid: string
  username: string
  phone: string
  sabun: number
  createdate: string
}

export interface MockMenu {
  menuid: number
  id: number
  title: string
  url: string
  useyn: string
  sortno: number
}

export interface MockRole {
  roleid: number
  id: number
  rolename: string
  description: string
}

export interface MockBlacklist {
  blacklistid: number
  userid: string
  status: string
  startDate: string
  endDate: string | null
  description: string
  createDate: string
}

export interface MockClientUser {
  userid: string
  nickname: string
  characterid: number
}

export interface MockNotice {
  noticeid: number
  title: string
  writer: string
  category: string
  content: string
  createdate: string
  updatedate: string
}

export interface MockFaq {
  faqid: number
  question: string
  answer: string
  sortno: number
  category: string
}

export interface MockAsk {
  askid: number
  title: string
  email: string
  category: string
  text: string
  createdate: string
}

export interface MockUrgentNotice {
  noticeid: number
  userid: string
  message: string
  createdate: string
}

export interface MockUrgentTerminate {
  terminateid: number
  userid: string
  message: string
  createdate: string
}

export interface MockFile {
  fileid: string
  filename: string
  filepath: string
}

export interface MockStore {
  menus: MockMenu[]
  users: MockUser[]
  roles: MockRole[]
  roleUsers: Record<string | number, string[]>
  blacklist: MockBlacklist[]
  clientUsers: MockClientUser[]
  notices: MockNotice[]
  faqs: MockFaq[]
  asks: MockAsk[]
  urgentNotices: MockUrgentNotice[]
  urgentTerminates: MockUrgentTerminate[]
  files: Record<string, MockFile[]>
  customMessages: { ko: Record<string, string>; en: Record<string, string> }
  nextIds: {
    menu: number
    role: number
    blacklist: number
    notice: number
    faq: number
    ask: number
    file: number
    urgentNotice: number
    urgentTerminate: number
  }
}

export const DEMO_USER: MockUser = {
  userid: "admin@kccc.org",
  username: "Portfolio Admin",
  phone: "010-0000-0000",
  sabun: 1001,
  createdate: now,
}

// JWT 파싱/만료 검사가 동작하도록 mock id_token 생성
export const createMockIdToken = () => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }))
  const payload = btoa(
    JSON.stringify({
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 365,
      email: DEMO_USER.userid,
      name: DEMO_USER.username,
    }),
  )
  return `${header}.${payload}.mock-signature`
}

export const createInitialStore = (): MockStore => ({
  menus: [
    { menuid: 1, id: 1, title: "menu.dashboard", url: "/admin/dashboard", useyn: "Y", sortno: 1 },
    { menuid: 2, id: 2, title: "menu.account", url: "/admin/account", useyn: "Y", sortno: 2 },
    { menuid: 3, id: 3, title: "menu.menu", url: "/admin/menu", useyn: "Y", sortno: 3 },
    { menuid: 4, id: 4, title: "menu.role", url: "/admin/role", useyn: "Y", sortno: 4 },
    { menuid: 5, id: 5, title: "menu.blacklist", url: "/admin/blacklist", useyn: "Y", sortno: 5 },
    { menuid: 6, id: 6, title: "menu.notice", url: "/admin/notice", useyn: "Y", sortno: 6 },
    { menuid: 7, id: 7, title: "menu.faq", url: "/admin/faq", useyn: "Y", sortno: 7 },
    { menuid: 8, id: 8, title: "menu.ask", url: "/admin/ask", useyn: "Y", sortno: 8 },
  ],
  users: [
    DEMO_USER,
    {
      userid: "manager@kccc.org",
      username: "운영 매니저",
      phone: "010-1111-2222",
      sabun: 1002,
      createdate: now,
    },
  ],
  roles: [
    { roleid: 1, id: 1, rolename: "Super Admin", description: "전체 관리 권한" },
    { roleid: 2, id: 2, rolename: "Content Manager", description: "콘텐츠 관리 권한" },
  ],
  roleUsers: {
    1: ["admin@kccc.org"],
    2: ["manager@kccc.org"],
  },
  blacklist: [
    {
      blacklistid: 1,
      userid: "blocked@example.com",
      status: "Y",
      startDate: now,
      endDate: null,
      description: "포트폴리오 샘플 블랙리스트",
      createDate: now,
    },
  ],
  clientUsers: [
    { userid: "user01", nickname: "David", characterid: 1 },
    { userid: "user02", nickname: "Rachel", characterid: 2 },
    { userid: "user03", nickname: "Grace", characterid: 3 },
  ],
  notices: [
    {
      noticeid: 1,
      title: "C-ON 서비스 점검 안내",
      writer: "운영팀",
      category: "공지",
      content: "<p>포트폴리오 데모용 공지사항입니다.</p>",
      createdate: now,
      updatedate: now,
    },
    {
      noticeid: 2,
      title: "신규 기능 업데이트",
      writer: "개발팀",
      category: "업데이트",
      content: "<p>관리자 대시보드 UI가 개선되었습니다.</p>",
      createdate: now,
      updatedate: now,
    },
  ],
  faqs: [
    {
      faqid: 1,
      question: "C-ON이 무엇인가요?",
      answer: "C-ON은 메타버스 기반 커뮤니티 플랫폼입니다.",
      sortno: 1,
      category: "서비스",
    },
    {
      faqid: 2,
      question: "관리자 계정은 어떻게 발급되나요?",
      answer: "조직 도메인 이메일로 Google OAuth 인증 후 자동 등록됩니다.",
      sortno: 2,
      category: "계정",
    },
  ],
  asks: [
    {
      askid: 1,
      title: "로그인 문의",
      email: "user@example.com",
      category: "계정",
      text: "Google 로그인이 되지 않습니다.",
      createdate: now,
    },
    {
      askid: 2,
      title: "콘텐츠 수정 요청",
      email: "editor@example.com",
      category: "콘텐츠",
      text: "공지사항 내용 수정을 요청드립니다.",
      createdate: now,
    },
  ],
  urgentNotices: [
    { noticeid: 1, userid: "admin@kccc.org", message: "서버 점검 예정 (데모)", createdate: now },
  ],
  urgentTerminates: [
    {
      terminateid: 1,
      userid: "admin@kccc.org",
      message: "긴급 종료 테스트 (데모)",
      createdate: now,
    },
  ],
  files: {},
  customMessages: {
    ko: {},
    en: {},
  },
  nextIds: {
    menu: 9,
    role: 3,
    blacklist: 2,
    notice: 3,
    faq: 3,
    ask: 3,
    file: 1,
    urgentNotice: 2,
    urgentTerminate: 2,
  },
})
