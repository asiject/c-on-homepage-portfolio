import {useEffect, useState} from "react"
import {useLocation} from "react-router-dom"
import {useIntl} from "react-intl"
import {Box, Typography} from "@mui/material"
import {mockStoreApi} from "../../../mocks/mockStore"
import {formatMessageId} from "../../../utils/formatMessageId"

// 커스텀 메뉴 URL 전용 페이지 (기존 정적 라우트 외)
export default function DynamicMenuPage() {
  const {pathname} = useLocation()
  const {formatMessage} = useIntl()
  const [menu, setMenu] = useState<{ title: string; url: string } | null>(null)

  useEffect(() => {
    if (import.meta.env.VITE_USE_MOCK !== "true") return
    setMenu(mockStoreApi.getMenuByUrl(pathname))
  }, [pathname])

  const menuTitle = menu ? formatMessageId(formatMessage, menu.title) : pathname

  return (
    <Box sx={{p: 3}}>
      <Typography variant="h5" sx={{mb: 2}}>
        {menuTitle}
      </Typography>
      <Typography color="text.secondary">
        {formatMessage({id: "menu.dynamic.description", defaultMessage: "메뉴 관리에서 추가한 커스텀 페이지입니다."})}
      </Typography>
      {menu && (
        <Typography variant="body2" sx={{mt: 2}}>
          URL: {menu.url}
        </Typography>
      )}
    </Box>
  )
}
