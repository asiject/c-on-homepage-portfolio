import { useEffect, useMemo, useState } from "react"
import { useLocation } from "react-router-dom"
import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil"
import { IntlProvider } from "react-intl"
import { SnackbarProvider } from "notistack"
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query"
import { Fade } from "@mui/material"
import { ThemeProvider } from "@mui/material/styles"
import { addMinutes } from "date-fns"
import axios from "axios"

import AdminApp from "./App"
import { setupMock } from "./mocks/setupMock"
import { ko, en } from "./locale"
import { MENU_LOCALE_EVENT } from "./mocks/customLocale"
import { mockStoreApi } from "./mocks/mockStore"
import { localeState, userState } from "./recoils/layout"
import SecureStorage from "./utils/SecureStorage"
import { checkExpiredToken, parseJwt } from "./utils/JwtUtils"
import { adminTheme } from "./theme/softSlate"
import type { AuthToken, Locale } from "./types"

if (import.meta.env.VITE_USE_MOCK === "true") {
  setupMock()
}

const SOFT_SLATE_FONT_HREF =
  "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;500;600;700&family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap"

const ensureSoftSlateFonts = () => {
  if (typeof document === "undefined") return
  if (document.getElementById("admin-soft-slate-fonts")) return
  const link = document.createElement("link")
  link.id = "admin-soft-slate-fonts"
  link.rel = "stylesheet"
  link.href = SOFT_SLATE_FONT_HREF
  document.head.appendChild(link)
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 0,
    },
  },
})

const mergeLocaleMessages = () => {
  const custom = import.meta.env.VITE_USE_MOCK === "true"
    ? mockStoreApi.getCustomMessages()
    : { ko: {}, en: {} }
  return {
    ko: { ...ko, ...custom.ko },
    en: { ...en, ...custom.en },
  }
}

const TokenRefreshListener = () => {
  const location = useLocation()
  const setLoginUser = useSetRecoilState(userState)
  const token = SecureStorage.getItem("token") as AuthToken | null
  const idToken = token?.id_token
  const refreshToken = token?.refresh_token

  const isExpired = idToken ? checkExpiredToken(idToken) : false
  const shouldRefresh = (() => {
    if (!idToken || !refreshToken || isExpired) return false
    const { exp } = parseJwt(idToken)
    const checkTime = addMinutes(new Date(), 30).getTime()
    return String(exp) < String(checkTime)
  })()

  // 만료 토큰 정리 (fetch 없음)
  useEffect(() => {
    if (!idToken || !isExpired) return
    setLoginUser(null)
    SecureStorage.removeItem("#user")
    SecureStorage.removeItem("token")
  }, [idToken, isExpired, setLoginUser])

  // 갱신은 Query 레이어로 (effect 내 fetch 회피)
  useQuery({
    queryKey: ["admin", "token-refresh", location.pathname],
    queryFn: async () => {
      const { data } = await axios.post("/api/v1/refreshToken", { refresh_token: refreshToken })
      SecureStorage.setItem("token", data)
      return data
    },
    enabled: shouldRefresh,
    staleTime: 60_000,
    retry: 0,
  })

  return null
}

const AdminProviders = () => {
  const locale = useRecoilValue(localeState) as Locale
  const [messages, setMessages] = useState(mergeLocaleMessages)

  useEffect(() => {
    ensureSoftSlateFonts()
  }, [])

  useEffect(() => {
    const handleLocaleUpdate = () => setMessages(mergeLocaleMessages())
    window.addEventListener(MENU_LOCALE_EVENT, handleLocaleUpdate)
    return () => window.removeEventListener(MENU_LOCALE_EVENT, handleLocaleUpdate)
  }, [])

  const intlMessages = useMemo(() => messages[locale] || messages.ko, [messages, locale])

  return (
    <IntlProvider locale={locale} messages={intlMessages}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={adminTheme}>
          <SnackbarProvider
            classes={{
              variantSuccess: "SnackbarItem-variantSuccess",
              variantWarning: "SnackbarItem-variantWarning",
            }}
            hideIconVariant
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "center",
            }}
            variant="success"
            autoHideDuration={1000}
            TransitionComponent={Fade}
          >
            <TokenRefreshListener />
            <AdminApp />
          </SnackbarProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </IntlProvider>
  )
}

/** /admin 전용 루트 — Recoil·Provider 격리 */
const AdminRoot = () => (
  <RecoilRoot>
    <AdminProviders />
  </RecoilRoot>
)

export default AdminRoot
