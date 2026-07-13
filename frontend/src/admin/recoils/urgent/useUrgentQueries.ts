import { useQuery } from "@tanstack/react-query"
import { urgentNoticeAxios, urgentTerminateAxios } from "./axios"
import type { UrgentNotice } from "@/admin/types"

const queryOptions = {
  refetchOnWindowFocus: false,
  retry: 0,
} as const

/** 긴급공지 목록 — TanStack Query v5 */
export const useUrgentNoticeQuery = () =>
  useQuery({
    queryKey: ["admin", "urgent", "notice"],
    queryFn: urgentNoticeAxios,
    ...queryOptions,
    select: res => (res.data ?? []) as UrgentNotice[],
  })

/** 강제종료 목록 — TanStack Query v5 */
export const useUrgentTerminateQuery = () =>
  useQuery({
    queryKey: ["admin", "urgent", "terminate"],
    queryFn: urgentTerminateAxios,
    ...queryOptions,
    select: res => (res.data ?? []) as UrgentNotice[],
  })
