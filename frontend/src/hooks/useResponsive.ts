import { useMediaQuery, useTheme } from "@mui/material"

/** md(960px) 미만이면 모바일 레이아웃 */
export const useIsMobile = (): boolean => {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.down("md"))
}
