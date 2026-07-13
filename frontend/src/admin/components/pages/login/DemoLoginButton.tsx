import { useNavigate } from "react-router-dom"
import { useSetRecoilState } from "recoil"
import { Button, Box, Typography } from "@mui/material"
import { http } from "@/api/http"

import SecureStorage from "../../../utils/SecureStorage"
import { userState } from "../../../recoils/layout"
import { DEMO_USER, createMockIdToken } from "../../../mocks/mockData"

const nextpage = "/admin/dashboard"

// 포트폴리오용 데모 로그인 — Google OAuth 없이 Admin 체험
const DemoLoginButton = () => {
  const navigate = useNavigate()
  const setLoginUser = useSetRecoilState(userState)

  const handleDemoLogin = async () => {
    try {
      const { data } = await http.post("/api/v1/login", {
        email: DEMO_USER.userid,
        username: DEMO_USER.username,
      })

      SecureStorage.setItem("#user", data)
      SecureStorage.setItem("token", {
        id_token: createMockIdToken(),
        access_token: "mock-access-token",
        refresh_token: "mock-refresh-token",
        token_type: "Bearer",
      })

      setLoginUser(data)
      navigate(nextpage)
    } catch (error) {
      console.error("[demo login]", error)
    }
  }

  return (
    <Box sx={{display: "flex", flexDirection: "column", gap: 2, alignItems: "center"}}>
      <Typography variant="body2" color="text.secondary">
        포트폴리오 데모 모드
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={handleDemoLogin}
        sx={{width: 240, borderRadius: "14px", fontWeight: "bold"}}
        aria-label="데모 로그인">
        데모 로그인
      </Button>
    </Box>
  )
}

export default DemoLoginButton
