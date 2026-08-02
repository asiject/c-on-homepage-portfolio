import { useEffect, useMemo, type ReactNode } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { FormattedMessage, useIntl } from "react-intl"
import { useIsMobile } from "@/hooks/useResponsive"
import type { SelectChangeEvent } from "@mui/material/Select"

import Box from "@mui/material/Box"
import List from "@mui/material/List"
import Divider from "@mui/material/Divider"
import ListItemText from "@mui/material/ListItemText"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import FormControl from "@mui/material/FormControl"
import { Button, ListItemButton } from "@mui/material"

import { useSetRecoilState, useRecoilState } from "recoil"
import { userState, titleState, localeState } from "../../recoils/layout"
import { useMenuListQuery } from "@/admin/hooks/useAdminQueries"
import secureStorage from "../../utils/SecureStorage"
import { normalizeMenuTitleId } from "../../utils/formatMessageId"
import { softSlate } from "@/admin/theme/softSlate"
import type { AdminUser, Locale, MenuItem as AdminMenuItem } from "@/admin/types"

interface NavMenuItem {
  id: number
  menuid: number
  url: string
  title: string
  useYn: string
}

interface MenuProps {
  id: number
  title: ReactNode
  url: string
  onPageMove: (url: string, title: ReactNode) => void
}

export default function MenuList({ open: _open, setOpen }: { open?: boolean; setOpen?: (v: boolean) => void }) {
  const isMobile = useIsMobile()
  const { formatMessage } = useIntl()
  const location = useLocation()
  const setTitle = useSetRecoilState(titleState)
  const [locale, setLocale] = useRecoilState(localeState)
  const { data: menus = [] } = useMenuListQuery()
  const [user, setUser] = useRecoilState(userState)

  const list: NavMenuItem[] = useMemo(
    () =>
      (menus as AdminMenuItem[]).map(item => ({
        id: item.id,
        menuid: item.id,
        url: item.url,
        title: item.title,
        useYn: item.useyn,
      })),
    [menus],
  )

  useEffect(() => {
    if (user == null) {
      setUser(secureStorage.getItem("#user") as AdminUser)
    }
  }, [setUser, user])

  const navigate = useNavigate()
  const onPageMove = (url: string, title: ReactNode) => {
    if (url != location?.pathname) {
      if (isMobile) setOpen?.(false)
      const titleCheck =
        title != null && typeof title === "object" && "props" in title
          ? String((title as { props?: { id?: string } }).props?.id ?? "")
          : String(title ?? "")
      secureStorage.setItem("menuTitle", titleCheck)
      setTitle(titleCheck)
      navigate(url)
    }
  }

  const onLogout = () => {
    secureStorage.removeItem("#user")
    secureStorage.removeItem("menuTitle")
    navigate("/admin")
  }

  const handleLocale = (e: SelectChangeEvent) => {
    const {
      target: { value },
    } = e
    secureStorage.setItem("locale", value)
    setLocale(value as Locale)
  }
  return (
    <List sx={{ px: 0.5, pt: 1 }}>
      <Box
        sx={{
          px: 2,
          pb: 0.5,
          pt: 0.5,
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: softSlate.muted,
          opacity: 0.85,
        }}
      >
        Menu
      </Box>
      {list?.flatMap(({ menuid, title, url, useYn }) => {
        if (useYn !== "Y") return []
        const titleId = normalizeMenuTitleId(title)
        const defaultLabel = titleId.split(".").pop()
        return [
          <AdminNavItem
            key={menuid}
            id={menuid}
            title={<FormattedMessage id={titleId} defaultMessage={defaultLabel} />}
            url={url}
            onPageMove={onPageMove}
          />,
        ]
      })}

      <Divider sx={{ my: 1.5, mx: 1 }} />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <FormControl sx={{ width: "100%", px: 1, pt: 0.5 }}>
          <Select
            displayEmpty
            onChange={handleLocale}
            value={locale}
            size="small"
            sx={{
              borderRadius: `${softSlate.radius}px`,
              backgroundColor: softSlate.surface,
              "& .MuiOutlinedInput-notchedOutline": { borderColor: softSlate.border },
            }}
          >
            <MenuItem disabled>{formatMessage({ id: "language" })}</MenuItem>
            <MenuItem key="ko" value="ko">
              {formatMessage({ id: "locale.ko" })}
            </MenuItem>
            <MenuItem key="en" value="en">
              {formatMessage({ id: "locale.en" })}
            </MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mx: 1,
          mt: 1,
          mb: 1.5,
        }}
      >
        <Button
          variant="outlined"
          color="primary"
          onClick={onLogout}
          aria-label={formatMessage({ id: "logout" })}
          sx={{
            width: "100%",
            borderRadius: `${softSlate.radius}px`,
            borderColor: softSlate.border,
            color: softSlate.ink,
            backgroundColor: softSlate.surface,
            "&:hover": {
              borderColor: "#cfcbc3",
              backgroundColor: softSlate.surface,
            },
          }}
          size="medium"
        >
          {formatMessage({ id: "logout" })}
        </Button>
      </Box>
    </List>
  )
}

const AdminNavItem = ({ id, title, url, onPageMove }: MenuProps) => {
  const location = useLocation()
  return (
    <ListItemButton
      selected={location?.pathname.startsWith(url)}
      key={id}
      onClick={() => onPageMove(url, title)}
      sx={{ py: 1 }}
    >
      <ListItemText
        primary={title}
        primaryTypographyProps={{ fontSize: 13.5, fontWeight: 500 }}
      />
    </ListItemButton>
  )
}
