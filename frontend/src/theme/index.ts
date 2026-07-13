import { createTheme } from "@mui/material/styles"

export const theme = createTheme({
  palette: {
    main: { main: "#73D6A4", contrastText: "#FFF" },
    sub: { main: "#FFC05C", contrastText: "#FFF" },
    red: { main: "#F5655E", contrastText: "#FFF" },
    blue: { main: "#8DC1FF", contrastText: "#FFF" },
    purple: { main: "#C1A1FF", contrastText: "#FFF" },
    coolgray: { main: "#ACB5C2", contrastText: "#FFF" },
  },
  breakpoints: {
    values: { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 },
  },
})
