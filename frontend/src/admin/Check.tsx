import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import queryString from "query-string"
import { useSetRecoilState } from "recoil"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { AdminUser } from "@/admin/types"

import secureStorage from "./utils/SecureStorage"
import { parseJwt } from "./utils/JwtUtils"
import { userState } from "./recoils/layout"

interface AuthTokenPayload {
  id_token: string
  access_token: string
  refresh_token: string
  token_type: string
}

const parseAuthToken = (raw: string): AuthTokenPayload | null => {
  try {
    const data = JSON.parse(raw) as Partial<AuthTokenPayload>
    if (!data?.id_token || !data?.refresh_token) return null
    return {
      id_token: data.id_token,
      access_token: data.access_token ?? "",
      refresh_token: data.refresh_token,
      token_type: data.token_type ?? "Bearer",
    }
  } catch {
    return null
  }
}

export default function Check() {
  const location = useLocation()
  const navigate = useNavigate()
  const setLoginUser = useSetRecoilState(userState)

  const parsed = queryString.parse(location.search)
  const token = parsed.token
  const hasToken = typeof token === "string" && token.length > 0
  const auth = hasToken ? parseAuthToken(token) : null

  useEffect(() => {
    if (!hasToken || !auth) {
      navigate("/admin")
    }
  }, [hasToken, auth, navigate])

  const loginQuery = useQuery({
    queryKey: ["admin", "oauth-login", auth?.id_token],
    queryFn: async () => {
      if (!auth) throw new Error("invalid token")

      secureStorage.setItem("token", auth)
      window.history.replaceState({}, "", location.pathname)

      const payload = parseJwt(auth.id_token)
      const email = String(payload.email ?? "")
      const name = String(payload.name ?? "")

      if (!email.includes("@kccc.org")) {
        throw new Error("unauthorized domain")
      }

      const headers = { authorization: `Bear ${auth.id_token}` }
      const { data } = await axios.post(
        "/api/v1/login",
        { email, username: name, refresh_token: auth.refresh_token },
        { headers },
      )
      return data as AdminUser
    },
    enabled: !!auth,
    retry: false,
    staleTime: Infinity,
  })

  useEffect(() => {
    if (loginQuery.isSuccess && loginQuery.data) {
      setLoginUser(loginQuery.data)
      secureStorage.setItem("#user", loginQuery.data)
      navigate("/admin/dashboard")
      return
    }
    if (loginQuery.isError) {
      if (loginQuery.error instanceof Error && loginQuery.error.message === "unauthorized domain") {
        alert("관리자 계정만 접근할 수 있습니다")
      }
      navigate("/admin")
    }
  }, [
    loginQuery.isSuccess,
    loginQuery.isError,
    loginQuery.data,
    loginQuery.error,
    navigate,
    setLoginUser,
  ])

  if (!hasToken) {
    return null
  }

  return <div role="status">Please Wait...</div>
}
