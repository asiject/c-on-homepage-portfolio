import React from "react";
import ReactDOM from "react-dom/client";
import {BrowserRouter} from "react-router-dom";
import {RecoilRoot, useRecoilValue} from "recoil";
import {IntlProvider} from "react-intl";
import {createTheme, ThemeProvider} from "@mui/material";
import {localeState} from "./recoils/layout";
import {ko, en} from "./locale";
import App from "./App";

const theme = createTheme({
  palette: {
    main: {
      main: "#73D6A4",
      contrastText: "#FFF",
    },
    sub: {
      main: "#FFC05C",
      contrastText: "#FFF",
    },
    red: {
      main: "#F5655E",
      contrastText: "#FFF",
    },
    blue: {
      main: "#8DC1FF",
      contrastText: "#FFF",
    },
    purple: {
      main: "#C1A1FF",
      contrastText: "#FFF",
    },
    black: {
      main: "#000",
      contrastText: "#FFF",
    },
    white: {
      main: "#FFF",
      contrastText: "#000",
    },
    gray: {
      main: "#A1A1A1",
      contrastText: "#FFF",
    },
    coolgray: {
      main: "#ACB5C2",
      contrastText: "#FFF",
    },
  },
});
const locales = {
  ko,
  en,
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <RecoilRoot>
    <Init />
  </RecoilRoot>,
);

function Init() {
  const locale = useRecoilValue(localeState);
  // const history = createBrowserHistory();
  // history.listen(({location, action}) => {
  //   // 토큰검증 & 재발급
  //   const token = SecureStorage.getItem("token");
  //   if (token) {
  //     const {id_token, refresh_token} = token;
  //     const isExpired = checkExpiredToken(id_token);
  //     // 30분 남았을 때 연장
  //     const {exp} = parseJwt(id_token);
  //     const checkTime = addMinutes(new Date(), 30).getTime();
  //     // DIV 처리도 방법이긴 함.
  //     if (isExpired) {
  //       setLoginUser(null);
  //       SecureStorage.removeItem("#user");
  //       SecureStorage.removeItem("token");
  //     } else if (String(exp) < String(checkTime)) {
  //       axios.post("/api/v1/refreshToken", {refresh_token}).then(({data}) => {
  //         SecureStorage.setItem("token", data);
  //       });
  //     }
  //     return true;
  //   }
  // });
  return (
    <BrowserRouter>
      <IntlProvider locale={locale} messages={locales[locale]}>
        <ThemeProvider theme={theme}>
          <App />
        </ThemeProvider>
      </IntlProvider>
    </BrowserRouter>
  );
}
