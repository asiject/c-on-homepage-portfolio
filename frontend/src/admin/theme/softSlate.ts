import { createTheme } from "@mui/material/styles"

/** Soft Slate — 밝은 뉴트럴, 얇은 보더, 여백 중심 */
export const softSlate = {
  bg: "#f7f7f5",
  sidebar: "#f0efeb",
  border: "#e4e2dc",
  ink: "#2c2c2a",
  muted: "#6b6b66",
  surface: "#ffffff",
  warn: "#c45c26",
  radius: 8,
  radiusLg: 10,
  font: '"DM Sans", "IBM Plex Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
} as const

export const adminTheme = createTheme({
  typography: {
    fontFamily: softSlate.font,
    h1: { fontWeight: 700, letterSpacing: "-0.03em" },
    h2: { fontWeight: 600, letterSpacing: "-0.02em" },
    h6: { fontWeight: 600, letterSpacing: "-0.02em" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: softSlate.radius },
  palette: {
    mode: "light",
    background: {
      default: softSlate.bg,
      paper: softSlate.surface,
    },
    text: {
      primary: softSlate.ink,
      secondary: softSlate.muted,
    },
    divider: softSlate.border,
    primary: {
      main: softSlate.ink,
      contrastText: softSlate.surface,
    },
    secondary: {
      main: softSlate.sidebar,
      contrastText: softSlate.ink,
    },
    warning: {
      main: softSlate.warn,
      contrastText: softSlate.surface,
    },
    gray: {
      main: "#aaaaaa",
      contrastText: softSlate.surface,
    },
    "button.primary": {
      main: softSlate.surface,
      contrastText: softSlate.ink,
    },
    button: {
      main: softSlate.surface,
      contrastText: softSlate.ink,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: softSlate.bg,
          color: softSlate.ink,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: softSlate.bg,
          color: softSlate.ink,
          boxShadow: "none",
          borderBottom: `1px solid ${softSlate.border}`,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: softSlate.sidebar,
          borderRight: `1px solid ${softSlate.border}`,
          color: softSlate.ink,
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: softSlate.radius,
          margin: "2px 8px",
          "&.Mui-selected": {
            backgroundColor: softSlate.surface,
            boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
            "&:hover": {
              backgroundColor: softSlate.surface,
            },
          },
          "&:hover": {
            backgroundColor: "rgba(0,0,0,0.04)",
          },
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: softSlate.radius,
        },
        contained: {
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        outlined: {
          borderColor: softSlate.border,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        outlined: {
          borderColor: softSlate.border,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${softSlate.border}`,
          boxShadow: "none",
          borderRadius: softSlate.radiusLg,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: softSlate.radius,
          backgroundColor: softSlate.surface,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: softSlate.border,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#cfcbc3",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: softSlate.ink,
            borderWidth: 1,
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: softSlate.border,
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: softSlate.radius,
        },
      },
    },
  },
})
