import { http, withAuthHeaders } from "@/api/http"
import SecureStorage from "@/admin/utils/SecureStorage"
import type { AuthToken } from "@/admin/types"

const getAuthHeaders = () => {
  const token = SecureStorage.getItem("token") as AuthToken | null
  return withAuthHeaders(token?.id_token ?? "")
}

/** Admin REST 리소스 — TanStack Query / Recoil 공용 fetch */
export const adminApi = {
  getMenus: async () => {
    const { data } = await http.get("/api/v1/admin/menus", { headers: getAuthHeaders() })
    return data
  },
  getUsers: async () => {
    const { data } = await http.get("/api/v1/admin/users", { headers: getAuthHeaders() })
    return data
  },
  getUser: async (userid: string) => {
    const { data } = await http.get(`/api/v1/admin/users/${userid}`, { headers: getAuthHeaders() })
    return data
  },
  getRoles: async () => {
    const { data } = await http.get("/api/v1/admin/role", { headers: getAuthHeaders() })
    return data
  },
  getRoleUsers: async (roleid: string | number) => {
    const { data } = await http.get(`/api/v1/admin/role/${roleid}/users`, {
      headers: getAuthHeaders(),
    })
    return data
  },
  getBlacklist: async () => {
    const { data } = await http.get("/api/v1/admin/blacklist", { headers: getAuthHeaders() })
    return data
  },
  getNotices: async () => {
    const { data } = await http.get("/api/v1/admin/notice/", { headers: getAuthHeaders() })
    return data
  },
  getNotice: async (noticeid: string | number) => {
    const { data } = await http.get(`/api/v1/admin/notice/${noticeid}`, {
      headers: getAuthHeaders(),
    })
    return data
  },
  getFaqs: async () => {
    const { data } = await http.get("/api/v1/admin/faq/", { headers: getAuthHeaders() })
    return data
  },
  getFaq: async (faqid: string | number) => {
    const { data } = await http.get(`/api/v1/admin/faq/${faqid}`, { headers: getAuthHeaders() })
    return data
  },
  getAsks: async () => {
    const { data } = await http.get("/api/v1/admin/ask/", { headers: getAuthHeaders() })
    return data
  },
  getAsk: async (askid: string | number) => {
    const { data } = await http.get(`/api/v1/admin/ask/${askid}`, { headers: getAuthHeaders() })
    return data
  },
  deleteNotice: async (noticeid: string | number) => {
    await http.delete(`/api/v1/admin/notice/${noticeid}`, { headers: getAuthHeaders() })
  },
  deleteFaq: async (faqid: string | number) => {
    await http.delete(`/api/v1/admin/faq/${faqid}`, { headers: getAuthHeaders() })
  },
  deleteAsk: async (askid: string | number) => {
    await http.delete(`/api/v1/admin/ask/${askid}`, { headers: getAuthHeaders() })
  },
  getAskFiles: async (refid: string | number) => {
    const { data } = await http.get(`/api/v1/admin/file/${refid}/uploadlist`, {
      headers: getAuthHeaders(),
    })
    return data
  },
  getClientUsers: async () => {
    const { data } = await http.get("/api/v1/client/users", { headers: getAuthHeaders() })
    return data
  },
}

export const adminQueryKeys = {
  menus: ["admin", "menus"] as const,
  users: ["admin", "users"] as const,
  user: (id: string) => ["admin", "users", id] as const,
  roles: ["admin", "roles"] as const,
  roleUsers: (id: string | number) => ["admin", "roles", id, "users"] as const,
  blacklist: ["admin", "blacklist"] as const,
  notices: ["admin", "notices"] as const,
  notice: (id: string | number) => ["admin", "notices", id] as const,
  faqs: ["admin", "faqs"] as const,
  faq: (id: string | number) => ["admin", "faqs", id] as const,
  asks: ["admin", "asks"] as const,
  ask: (id: string | number) => ["admin", "asks", id] as const,
  askFiles: (id: string | number) => ["admin", "asks", id, "files"] as const,
  clientUsers: ["admin", "clientUsers"] as const,
}
