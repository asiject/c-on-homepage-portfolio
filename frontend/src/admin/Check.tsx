import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import queryString from "query-string"
import { useRecoilState } from "recoil"
import axios from "axios"
import type { AdminUser } from "@/admin/types"

import secureStorage from "./utils/SecureStorage"
import { parseJwt } from "./utils/JwtUtils"
import { userState } from "./recoils/layout"

export default function Check() {
  const location = useLocation()
  const navigate = useNavigate()
  const [loginUser, setLoginUser] = useRecoilState(userState)

  const parsed = queryString.parse(location.search)
  const token = parsed.token

  useEffect(() => {
    if (!token || Array.isArray(token)) {
      navigate("/admin")
      return
    }
    tokenFunc(token)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 마운트 시 토큰 1회 처리
  }, [token, navigate])

  const tokenFunc = (tokenValue: string) => {
    const { id_token, access_token, refresh_token, token_type } = JSON.parse(tokenValue) as {
      id_token: string
      access_token: string
      refresh_token: string
      token_type: string
    }
    secureStorage.setItem("token", { id_token, access_token, refresh_token, token_type })
    // OAuth 콜백 쿼리 제거
    window.history.replaceState({}, "", location.pathname)
    if (id_token) {
      setToken(id_token, refresh_token)
    }
  }

  async function setToken(id_token: string, refresh_token: string) {
    const payload = parseJwt(id_token)
    const email = String(payload.email ?? "")
    const name = String(payload.name ?? "")

    if (!email.includes("@kccc.org")) {
      alert("관리자 계정만 접근할 수 있습니다")
      navigate("/admin")
      return
    }

    const headers = { authorization: `Bear ${id_token}` }
    const { data } = await axios.post(
      "/api/v1/login",
      { email, username: name, refresh_token },
      { headers },
    )

    if (loginUser == null) {
      setLoginUser(data as AdminUser)
    }
    secureStorage.setItem("#user", data)
    navigate("/admin/dashboard")
  }

  if (!token || Array.isArray(token)) {
    return null
  }

  return <div role="status">Please Wait...</div>
}
