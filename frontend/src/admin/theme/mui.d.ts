import type { PaletteOptions } from "@mui/material/styles"

declare module "@mui/material/styles" {
  interface Palette {
    gray: Palette["primary"]
    button: Palette["primary"]
    "button.primary": Palette["primary"]
  }
  interface PaletteOptions {
    gray?: PaletteOptions["primary"]
    button?: PaletteOptions["primary"]
    "button.primary"?: PaletteOptions["primary"]
  }
}

export {}
