declare module "@mui/material/SvgIcon" {
  interface SvgIconPropsColorOverrides {
    coolgray: true
  }
}

declare module "@mui/material/CircularProgress" {
  interface CircularProgressPropsColorOverrides {
    main: true
  }
}

declare module "@mui/material/styles" {
  interface Palette {
    main: Palette["primary"]
    sub: Palette["primary"]
    red: Palette["primary"]
    blue: Palette["primary"]
    purple: Palette["primary"]
    coolgray: Palette["primary"]
  }
  interface PaletteOptions {
    main?: PaletteOptions["primary"]
    sub?: PaletteOptions["primary"]
    red?: PaletteOptions["primary"]
    blue?: PaletteOptions["primary"]
    purple?: PaletteOptions["primary"]
    coolgray?: PaletteOptions["primary"]
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    main: true
    sub: true
    red: true
    blue: true
    purple: true
    coolgray: true
  }
}

export {}
