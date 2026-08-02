import { Button } from "@mui/material"

const handleGoogleLogin = () => {
  const loginUrl = import.meta.env.VITE_GOOGLE_LOGIN_URL || "/login/google"
  window.open(loginUrl, "_self")
}

/**
 * Google OAuth — 서버 리다이렉트 플로우(`/admin/check?token=...`)
 * 구식 react-google-login 제거, 팝업/리다이렉트 방식으로 통일
 */
export default function GoogleLoginButton() {
  return (
    <Button
      variant="contained"
      color="primary"
      fullWidth
      onClick={handleGoogleLogin}
      aria-label="Google 계정으로 로그인"
      sx={{ borderRadius: "14px", fontWeight: "bold", py: 1.2 }}
    >
      Google로 로그인
    </Button>
  )
}
