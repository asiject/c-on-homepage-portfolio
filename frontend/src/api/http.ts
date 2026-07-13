import axios from "axios"

/** Homepage·Admin 공통 HTTP 클라이언트 */
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "",
  timeout: 15000,
})

export type AuthHeaders = { authorization: string }

export const withAuthHeaders = (idToken: string): AuthHeaders => ({
  authorization: `Bear ${idToken}`,
})
