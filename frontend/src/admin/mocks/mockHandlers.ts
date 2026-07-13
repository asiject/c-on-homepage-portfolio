import type { InternalAxiosRequestConfig } from "axios"
import { mockStoreApi } from "./mockStore"

interface MockResponse {
  status: number
  data: unknown
}

const parseUrl = (url: string) => {
  const path = url.replace(/^https?:\/\/[^/]+/, "").split("?")[0]
  return path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path
}

const getBody = (config: InternalAxiosRequestConfig): Record<string, unknown> => {
  if (!config.data) return {}
  if (typeof config.data === "string") {
    try {
      return JSON.parse(config.data) as Record<string, unknown>
    } catch {
      return {}
    }
  }
  return config.data as Record<string, unknown>
}

/** path segment를 string으로 안전하게 추출 */
const segment = (path: string, index: number): string => path.split("/")[index] ?? ""

export const handleMockRequest = (config: InternalAxiosRequestConfig): MockResponse | null => {
  const method = (config.method || "get").toLowerCase()
  const path = parseUrl(config.url || "")
  const body = getBody(config)

  console.info(`[mock] ${method.toUpperCase()} ${path}`)

  // 인증
  if (path === "/api/v1/login" && method === "post") {
    return {
      status: 200,
      data: mockStoreApi.login({
        email: String(body.email ?? ""),
        username: String(body.username ?? ""),
      }),
    }
  }
  if (path === "/api/v1/refreshToken" && method === "post") {
    return { status: 200, data: mockStoreApi.refreshToken(String(body.refresh_token ?? "")) }
  }
  if (path === "/api/v1/admin/login" && method === "post") {
    return { status: 200, data: [mockStoreApi.getDemoUser()] }
  }

  // 메뉴
  if (path === "/api/v1/admin/menus" && method === "get") {
    return { status: 200, data: mockStoreApi.getMenus() }
  }
  if (path === "/api/v1/admin/menus" && method === "post") {
    return {
      status: 200,
      data: mockStoreApi.addMenu({
        title: String(body.title ?? ""),
        url: body.url != null ? String(body.url) : undefined,
        labelKo: body.labelKo != null ? String(body.labelKo) : undefined,
        labelEn: body.labelEn != null ? String(body.labelEn) : undefined,
      }),
    }
  }
  if (/^\/api\/v1\/admin\/menus\/\d+$/.test(path) && method === "delete") {
    return { status: 200, data: mockStoreApi.deleteMenu(segment(path, 5)) }
  }
  if (/^\/api\/v1\/admin\/menus\/\d+\/useyn$/.test(path) && method === "put") {
    return {
      status: 200,
      data: mockStoreApi.updateMenuUseyn(segment(path, 5), String(body.useyn ?? "")),
    }
  }

  // 관리자 계정
  if (path === "/api/v1/admin/users" && method === "get") {
    return { status: 200, data: mockStoreApi.getUsers() }
  }
  if (path === "/api/v1/admin/users" && method === "post") {
    return {
      status: 200,
      data: mockStoreApi.addUser({
        userid: String(body.userid ?? body.loginid ?? ""),
        username: body.username != null ? String(body.username) : undefined,
        phone: body.phone != null ? String(body.phone) : undefined,
        sabun: body.sabun != null ? Number(body.sabun) : undefined,
      }),
    }
  }
  if (/^\/api\/v1\/admin\/users\/[^/]+$/.test(path) && method === "get") {
    const userid = decodeURIComponent(segment(path, 5))
    return { status: 200, data: mockStoreApi.getUser(userid) }
  }
  if (/^\/api\/v1\/admin\/users\/[^/]+$/.test(path) && method === "put") {
    const userid = decodeURIComponent(segment(path, 5))
    return { status: 200, data: mockStoreApi.updateUser(userid, body) }
  }
  if (/^\/api\/v1\/admin\/users\/[^/]+$/.test(path) && method === "delete") {
    const userid = decodeURIComponent(segment(path, 5))
    return { status: 200, data: mockStoreApi.deleteUser(userid) }
  }

  // 권한
  if (path === "/api/v1/admin/role" && method === "get") {
    return { status: 200, data: mockStoreApi.getRoles() }
  }
  if (path === "/api/v1/admin/role" && method === "post") {
    return { status: 200, data: mockStoreApi.addRole(body) }
  }
  if (/^\/api\/v1\/admin\/role\/\d+$/.test(path) && method === "delete") {
    return { status: 200, data: mockStoreApi.deleteRole(segment(path, 5)) }
  }
  if (/^\/api\/v1\/admin\/role\/\d+\/users$/.test(path) && method === "get") {
    return { status: 200, data: mockStoreApi.getRoleUsers(segment(path, 5)) }
  }
  if (/^\/api\/v1\/admin\/role\/\d+\/duplicate$/.test(path) && method === "get") {
    return { status: 200, data: mockStoreApi.checkRoleDuplicate() }
  }
  if (/^\/api\/v1\/admin\/role\/\d+$/.test(path) && method === "post") {
    return {
      status: 200,
      data: mockStoreApi.addRoleUser(segment(path, 5), (body.uids as string[]) || []),
    }
  }
  if (/^\/api\/v1\/admin\/role\/\d+\/[^/]+$/.test(path) && method === "delete") {
    const roleid = segment(path, 5)
    const userid = decodeURIComponent(segment(path, 6))
    return { status: 200, data: mockStoreApi.deleteRoleUser(roleid, userid) }
  }

  // 블랙리스트
  if (path === "/api/v1/admin/blacklist" && method === "get") {
    return { status: 200, data: mockStoreApi.getBlacklist() }
  }
  if (path === "/api/v1/admin/blacklist" && method === "post") {
    return { status: 200, data: mockStoreApi.addBlacklist(body) }
  }
  if (/^\/api\/v1\/admin\/blacklist\/\d+$/.test(path) && method === "delete") {
    return { status: 200, data: mockStoreApi.deleteBlacklist(segment(path, 5)) }
  }

  // 메타버스 유저 목록 (블랙리스트 추가용)
  if (path === "/api/v1/client/users" && method === "get") {
    return { status: 200, data: mockStoreApi.getClientUsers() }
  }

  // 공지
  if ((path === "/api/v1/admin/notice" || path === "/api/v1/admin/notice/") && method === "get") {
    return { status: 200, data: mockStoreApi.getNotices() }
  }
  if ((path === "/api/v1/admin/notice" || path === "/api/v1/admin/notice/") && method === "post") {
    return { status: 200, data: mockStoreApi.addNotice(body) }
  }
  if (/^\/api\/v1\/admin\/notice\/\d+$/.test(path) && method === "get") {
    return { status: 200, data: mockStoreApi.getNotice(segment(path, 5)) }
  }
  if (/^\/api\/v1\/admin\/notice\/\d+$/.test(path) && method === "put") {
    return { status: 200, data: mockStoreApi.updateNotice(segment(path, 5), body) }
  }
  if (/^\/api\/v1\/admin\/notice\/\d+$/.test(path) && method === "delete") {
    return { status: 200, data: mockStoreApi.deleteNotice(segment(path, 5)) }
  }

  // FAQ
  if ((path === "/api/v1/admin/faq" || path === "/api/v1/admin/faq/") && method === "get") {
    return { status: 200, data: mockStoreApi.getFaqs() }
  }
  if ((path === "/api/v1/admin/faq" || path === "/api/v1/admin/faq/") && method === "post") {
    return { status: 200, data: mockStoreApi.addFaq(body) }
  }
  if (/^\/api\/v1\/admin\/faq\/\d+$/.test(path) && method === "get") {
    return { status: 200, data: mockStoreApi.getFaq(segment(path, 5)) }
  }
  if (/^\/api\/v1\/admin\/faq\/\d+$/.test(path) && method === "delete") {
    return { status: 200, data: mockStoreApi.deleteFaq(segment(path, 5)) }
  }

  // 문의
  if ((path === "/api/v1/admin/ask" || path === "/api/v1/admin/ask/") && method === "get") {
    return { status: 200, data: mockStoreApi.getAsks() }
  }
  if (/^\/api\/v1\/admin\/ask\/\d+$/.test(path) && method === "get") {
    return { status: 200, data: mockStoreApi.getAsk(segment(path, 5)) }
  }
  if (/^\/api\/v1\/admin\/ask\/\d+$/.test(path) && method === "delete") {
    return { status: 200, data: mockStoreApi.deleteAsk(segment(path, 5)) }
  }

  // 파일
  if (/^\/api\/v1\/admin\/file\/\d+\/uploadlist$/.test(path) && method === "get") {
    return { status: 200, data: mockStoreApi.getUploadList(segment(path, 5)) }
  }
  if ((path === "/api/v1/admin/file" || path === "/api/v1/file") && method === "post") {
    const file = mockStoreApi.addFile()
    return { status: 200, data: { files: [file] } }
  }
  if (/^\/api\/v1\/admin\/file\/[^/]+$/.test(path) && method === "delete") {
    return { status: 200, data: { status: "OK" } }
  }
  if (path === "/api/v1/admin/file" && method === "get") {
    return { status: 200, data: "test" }
  }

  // 긴급 공지 / 강제 종료
  if (path === "/api/v1/admin/manager/urgent/notice" && method === "get") {
    return { status: 200, data: mockStoreApi.getUrgentNotices() }
  }
  if (path === "/api/v1/admin/manager/urgent/terminate" && method === "get") {
    return { status: 200, data: mockStoreApi.getUrgentTerminates() }
  }
  if (path === "/api/v1/admin/manager/urgent/notice" && method === "post") {
    return { status: 200, data: mockStoreApi.addUrgentNotice(body) }
  }
  if (path === "/api/v1/admin/manager/urgent/terminate" && method === "post") {
    return { status: 200, data: mockStoreApi.addUrgentTerminate(body) }
  }

  return null
}
