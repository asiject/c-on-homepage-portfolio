import { useEffect, useMemo, useState } from "react"
import { useLocation } from "react-router-dom"
import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil"
import { IntlProvider } from "react-intl"
import { SnackbarProvider } from "notistack"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Fade } from "@mui/material"
import { ThemeProvider, createTheme } from "@mui/material/styles"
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
import type { AuthToken, Locale } from "./types"

if (import.meta.env.VITE_USE_MOCK === "true") {
  setupMock()
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 0,
    },
  },
})

const adminTheme = createTheme({
  palette: {
    primary: {
      main: "#505050",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#E5EECB",
      contrastText: "#FFFFFF",
    },
    warning: {
      main: "#F4863B",
      contrastText: "#FFFFFF",
    },
    gray: {
      main: "#aaaaaa",
      contrastText: "#FFFFFF",
    },
    "button.primary": {
      main: "#FFFFFF",
      contrastText: "#9BD2C6",
    },
    button: {
      main: "#FFFFFF",
      contrastText: "#000000",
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

  useEffect(() => {
    const token = SecureStorage.getItem("token") as AuthToken | null
    if (!token?.id_token) return

    const { id_token, refresh_token } = token
    const isExpired = checkExpiredToken(id_token)

    if (isExpired) {
      setLoginUser(null)
      SecureStorage.removeItem("#user")
      SecureStorage.removeItem("token")
      return
    }

    const { exp } = parseJwt(id_token)
    const checkTime = addMinutes(new Date(), 30).getTime()
    if (String(exp) < String(checkTime) && refresh_token) {
      axios.post("/api/v1/refreshToken", { refresh_token }).then(({ data }) => {
        SecureStorage.setItem("token", data)
      })
    }
  }, [location.pathname, setLoginUser])

  return null
}

const AdminProviders = () => {
  const locale = useRecoilValue(localeState) as Locale
  const [messages, setMessages] = useState(mergeLocaleMessages)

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
