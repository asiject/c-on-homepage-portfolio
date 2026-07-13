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
    <List>
      {list
        ?.filter(item => item.useYn === "Y")
        .map(({ menuid, title, url }) => {
          const titleId = normalizeMenuTitleId(title)
          const defaultLabel = titleId.split(".").pop()
          return (
            <AdminNavItem
              key={menuid}
              id={menuid}
              title={<FormattedMessage id={titleId} defaultMessage={defaultLabel} />}
              url={url}
              onPageMove={onPageMove}
            />
          )
        })}

      <Divider />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <FormControl sx={{ width: "100%", padding: "10px 10px 0 10px" }}>
          <Select displayEmpty onChange={handleLocale} value={locale} sx={{ borderRadius: "14px" }}>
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
          height: "50px",
          margin: "10px",
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={onLogout}
          aria-label={formatMessage({ id: "logout" })}
          sx={{
            width: "100%",
            borderRadius: "14px",
            boxShadow: "none",
            border: "1px solid #ccc",
          }}
          size="large"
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
    >
      <ListItemText primary={title} />
    </ListItemButton>
  )
}
