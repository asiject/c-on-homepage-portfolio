import { useQuery, useQueryClient } from "@tanstack/react-query"
import { adminApi, adminQueryKeys } from "@/admin/api/resources"

const queryOptions = {
  refetchOnWindowFocus: false,
  retry: 0,
} as const

/** 공지 목록 — 서버 상태 (TanStack Query) */
export const useNoticeListQuery = () =>
  useQuery({
    queryKey: adminQueryKeys.notices,
    queryFn: adminApi.getNotices,
    ...queryOptions,
  })

export const useNoticeDetailQuery = (noticeid?: string) =>
  useQuery({
    queryKey: adminQueryKeys.notice(noticeid ?? ""),
    queryFn: () => adminApi.getNotice(noticeid!),
    enabled: Boolean(noticeid),
    ...queryOptions,
  })

export const useFaqListQuery = () =>
  useQuery({
    queryKey: adminQueryKeys.faqs,
    queryFn: adminApi.getFaqs,
    ...queryOptions,
  })

export const useFaqDetailQuery = (faqid?: string) =>
  useQuery({
    queryKey: adminQueryKeys.faq(faqid ?? ""),
    queryFn: () => adminApi.getFaq(faqid!),
    enabled: Boolean(faqid),
    ...queryOptions,
  })

export const useAskListQuery = () =>
  useQuery({
    queryKey: adminQueryKeys.asks,
    queryFn: adminApi.getAsks,
    ...queryOptions,
  })

export const useAskDetailQuery = (askid?: string) =>
  useQuery({
    queryKey: adminQueryKeys.ask(askid ?? ""),
    queryFn: () => adminApi.getAsk(askid!),
    enabled: Boolean(askid),
    ...queryOptions,
  })

export const useUserListQuery = () =>
  useQuery({
    queryKey: adminQueryKeys.users,
    queryFn: adminApi.getUsers,
    ...queryOptions,
  })

export const useMenuListQuery = () =>
  useQuery({
    queryKey: adminQueryKeys.menus,
    queryFn: adminApi.getMenus,
    ...queryOptions,
  })

export const useRoleListQuery = () =>
  useQuery({
    queryKey: adminQueryKeys.roles,
    queryFn: adminApi.getRoles,
    ...queryOptions,
  })

export const useBlacklistQuery = () =>
  useQuery({
    queryKey: adminQueryKeys.blacklist,
    queryFn: adminApi.getBlacklist,
    ...queryOptions,
  })

export const useUserDetailQuery = (userid?: string) =>
  useQuery({
    queryKey: adminQueryKeys.user(userid ?? ""),
    queryFn: () => adminApi.getUser(userid!),
    enabled: Boolean(userid),
    ...queryOptions,
  })

export const useRoleUsersQuery = (roleid?: string) =>
  useQuery({
    queryKey: adminQueryKeys.roleUsers(roleid ?? ""),
    queryFn: () => adminApi.getRoleUsers(roleid!),
    enabled: Boolean(roleid),
    ...queryOptions,
  })

export const useAskFilesQuery = (refid?: string) =>
  useQuery({
    queryKey: adminQueryKeys.askFiles(refid ?? ""),
    queryFn: () => adminApi.getAskFiles(refid!),
    enabled: Boolean(refid),
    ...queryOptions,
  })

export const useClientUsersQuery = (enabled = true) =>
  useQuery({
    queryKey: adminQueryKeys.clientUsers,
    queryFn: adminApi.getClientUsers,
    enabled,
    ...queryOptions,
  })

/** 목록 캐시 무효화 헬퍼 */
export const useInvalidateAdminQueries = () => {
  const queryClient = useQueryClient()
  return {
    invalidateNotices: () => queryClient.invalidateQueries({ queryKey: adminQueryKeys.notices }),
    invalidateFaqs: () => queryClient.invalidateQueries({ queryKey: adminQueryKeys.faqs }),
    invalidateAsks: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "asks"] }),
    invalidateUsers: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] }),
    invalidateMenus: () => queryClient.invalidateQueries({ queryKey: adminQueryKeys.menus }),
    invalidateRoles: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "roles"] }),
    invalidateBlacklist: () => queryClient.invalidateQueries({ queryKey: adminQueryKeys.blacklist }),
    invalidateClientUsers: () =>
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.clientUsers }),
  }
}
