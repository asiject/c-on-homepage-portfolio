import { useState } from "react"
import { useRecoilState } from "recoil"
import { useIntl } from "react-intl"
import LanguageIcon from "@mui/icons-material/Language"
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown"
import { Box, Button, Drawer, Link, Menu, MenuItem } from "@mui/material"
import { localeState } from "@/recoils/data"
import secureStorage from "@/utils/secureStorage"
import type { Locale } from "@/types"
import { useIsMobile } from "@/hooks/useResponsive"
import { layoutStyles } from "./styles"

const Bottom = () => {
  const { formatMessage } = useIntl()
  const isMobile = useIsMobile()
  const [locale, setLocale] = useRecoilState(localeState)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleLocaleChange = (value: Locale) => {
    secureStorage.setItem("locale", value)
    setLocale(value)
    setAnchorEl(null)
    setDrawerOpen(false)
  }

  return (
    <Box sx={layoutStyles.bottomBox} component="footer">
      <Box sx={layoutStyles.bottomLogo}>
        <Box component="img" src="/img/vlm_logo.webp" alt="VLM logo" width={isMobile ? 138 : 110} height={isMobile ? 40 : 32} />
      </Box>
      <Box sx={layoutStyles.copyright}>
        <Box>{formatMessage({ id: "company.address" })}</Box>
        <Box component="span">ⓒ 2022 CCC VLM. All rights Reserved.</Box>
        <Box sx={layoutStyles.serviceGuideLink}>
          <Link href="/">{formatMessage({ id: "company.personal.information.processing.policy" })}</Link>
          {" | "}
          <Link href="/">{formatMessage({ id: "company.service.usage.policy" })}</Link>
        </Box>
      </Box>
      <Box>
        {isMobile ? (
          <>
            <Button onClick={() => setDrawerOpen(true)} aria-label="언어 선택">
              <LanguageIcon color="coolgray" />
              <ArrowDropDownIcon color="coolgray" />
            </Button>
            <Drawer anchor="bottom" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
              <Box sx={{ p: 2 }}>
                <Box role="button" tabIndex={0} sx={{ py: 1.5, borderBottom: "1px solid #ccc" }} onClick={() => handleLocaleChange("ko")}>
                  한국어
                </Box>
                <Box role="button" tabIndex={0} sx={{ py: 1.5 }} onClick={() => handleLocaleChange("en")}>
                  English
                </Box>
              </Box>
            </Drawer>
          </>
        ) : (
          <>
            <Button
              id="locale-button"
              aria-controls={anchorEl ? "locale-menu" : undefined}
              aria-haspopup="true"
              onClick={e => setAnchorEl(e.currentTarget)}
            >
              <LanguageIcon color="coolgray" />
              <ArrowDropDownIcon color="coolgray" />
            </Button>
            <Menu
              id="locale-menu"
              sx={layoutStyles.localeMenu}
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
            >
              <MenuItem selected={locale === "ko"} onClick={() => handleLocaleChange("ko")}>한국어</MenuItem>
              <MenuItem selected={locale === "en"} onClick={() => handleLocaleChange("en")}>English</MenuItem>
            </Menu>
          </>
        )}
      </Box>
    </Box>
  )
}

export default Bottom
