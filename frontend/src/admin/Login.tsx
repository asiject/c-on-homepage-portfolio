import axios from "axios"
import { useNavigate } from "react-router-dom"
import {useSetRecoilState} from "recoil"
import {useForm} from "react-hook-form"
import {useSnackbar} from "notistack"
import {Box, Button, TextField, Typography} from "@mui/material"

import secureStorage from "./utils/SecureStorage"
import {userState} from "./recoils/layout"
import GoogleLoginButton from "./components/pages/login/GoogleLoginButton"
import DemoLoginButton from "./components/pages/login/DemoLoginButton"
import { softSlate } from "./theme/softSlate"
import type { AdminUser } from "@/admin/types"

const isMockMode = import.meta.env.VITE_USE_MOCK === "true"

const nextpage = "/admin/dashboard"

const styles = {
  root: {
    background: softSlate.bg,
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: softSlate.font,
  },
  loginForm: {
    padding: "28px 24px",
    flexDirection: "column",
    background: softSlate.surface,
    borderRadius: `${softSlate.radiusLg}px`,
    border: `1px solid ${softSlate.border}`,
    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
  },
  textField: {
    width: "100%",
    marginBottom: "16px",
    ".MuiOutlinedInput-root": {
      borderRadius: `${softSlate.radius}px`,
    },
  },
  loginBox: {
    width: "360px",
    margin: "0 20px",
  },
}

interface LoginFormParams {
  userid: string
  passwd: string
  loginid?: string
}

export default function Login() {
  return (
    <Box sx={styles.root}>
      <Box sx={styles.loginBox}>
        {isMockMode ? <DemoLoginDiv /> : <GoogleLoginDiv />}
        {/* LoginDiv — 자격증명 로그인 UI는 export로 유지, 필요 시 여기에 교체 */}
      </Box>
    </Box>
  )
}

/** 아이디/비밀번호 로그인 UI (비목 모드에서 전환용으로 export 유지) */
export function LoginDiv() {
  const navigate = useNavigate()
  const setLoginUser = useSetRecoilState(userState)

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<LoginFormParams>()

  const {enqueueSnackbar} = useSnackbar()

  const onEnter = (params: LoginFormParams) => {
    if ((window.event as KeyboardEvent | undefined)?.key === "Enter") {
      onLogin(params)
    }
  }

  const onLogin = async (params: LoginFormParams) => {
    try {
      const {data} = await axios.post(`/api/v1/admin/login`, params)
      const user = (data as AdminUser[])[0]
      secureStorage.setItem("#user", JSON.stringify(user))
      setLoginUser(user)
      navigate(nextpage)
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } }
      if (axiosErr.response?.data?.message) {
        enqueueSnackbar(`[ERROR] ${axiosErr.response.data.message}`, { variant: "error", autoHideDuration: 3000 })
      } else if (err instanceof Error) {
        enqueueSnackbar(err.message, { variant: "error", autoHideDuration: 3000 })
      } else {
        enqueueSnackbar("Login failed", { variant: "error", autoHideDuration: 3000 })
      }
    }
  }

  return (
    <Box component={"form"} sx={styles.loginForm} onSubmit={handleSubmit(onLogin)}>
      <Typography variant="h6" sx={{marginBottom: "20px"}}>
        로그인
      </Typography>

      <TextField
        autoFocus
        label="아이디"
        {...register("userid", {
          required: "아이디를 입력해주세요.",
        })}
        error={errors.loginid != undefined}
        helperText={errors.loginid?.message != null ? String(errors.loginid.message) : undefined}
        sx={styles.textField}
        size="medium"
      />

      <TextField
        label="비밀번호"
        type="password"
        {...register("passwd", {
          required: "비밀번호를 입력해주세요.",
        })}
        error={errors.passwd != undefined}
        helperText={errors.passwd?.message != null ? String(errors.passwd.message) : undefined}
        sx={styles.textField}
        size="medium"
        onKeyUp={handleSubmit(onEnter)}
      />

      <Button
        variant="contained"
        color="primary"
        sx={{width: "100%", fontSize: "16px", fontWeight: 600, borderRadius: `${softSlate.radius}px`}}
        onClick={handleSubmit(onLogin)}>
        로그인
      </Button>
    </Box>
  )
}

function DemoLoginDiv() {
  return (
    <Box sx={styles.loginForm}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2.5, justifyContent: "center" }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: "8px",
            backgroundColor: softSlate.ink,
            color: softSlate.surface,
            display: "grid",
            placeItems: "center",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          C
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
          C-ON Admin
        </Typography>
      </Box>
      <DemoLoginButton />
    </Box>
  )
}

function GoogleLoginDiv() {
  return (
    <Box>
      <GoogleLoginButton />
    </Box>
  )
}
