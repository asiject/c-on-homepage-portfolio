import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { RecoilRoot, useRecoilValue } from "recoil"
import { IntlProvider } from "react-intl"
import { ThemeProvider } from "@mui/material"
import App from "./App"
import { localeState } from "@/recoils/data"
import { locales } from "@/locale"
import { theme } from "@/theme"
import "@/styles/global.css"

const AppProviders = () => {
  const locale = useRecoilValue(localeState)

  return (
    <BrowserRouter>
      <IntlProvider locale={locale} messages={locales[locale]}>
        <ThemeProvider theme={theme}>
          <App />
        </ThemeProvider>
      </IntlProvider>
    </BrowserRouter>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RecoilRoot>
      <AppProviders />
    </RecoilRoot>
  </StrictMode>,
)
