import { useEffect } from "react"
import { useNavigate, useLocation, Routes, Outlet, Route, Navigate } from "react-router-dom"
import { useRecoilState } from "recoil"
import { Box } from "@mui/system"
import { useIsMobile } from "../hooks/useResponsive"

import Layout from "./components/layout/Layout"
import ContentsView from "./components/layout/ContentsView"
import ContentsViewVertical from "./components/layout/ContentsViewVertical"
import ContentsViewSingle from "./components/layout/ContentsViewSingle"
import MListLayout from "./components/layout/MListLayout"
import secureStorage from "./utils/SecureStorage"
import { userState } from "./recoils/layout"
import Login from "./Login"
import Check from "./Check"
import Dashboard from "./components/pages/dashboard/Dashboard"
import AccountList from "./components/pages/account/AccountList"
import AccountInfo from "./components/pages/account/AccountInfo"
import AccountEdit from "./components/pages/account/AccountEdit"
import RoleList from "./components/pages/role/RoleList"
import RoleInfo from "./components/pages/role/RoleInfo"
import MenuList from "./components/pages/menu/MenuList"
import Blacklist from "./components/pages/blacklist/Blacklist"
import NoticeList from "./components/pages/notice/NoticeList"
import NoticeDetail from "./components/pages/notice/NoticeDetail"
import NoticeWrite from "./components/pages/notice/NoticeWrite"
import FaqList from "./components/pages/faq/FaqList"
import FaqDetail from "./components/pages/faq/FaqDetail"
import FaqWrite from "./components/pages/faq/FaqWrite"
import AskList from "./components/pages/ask/AskList"
import AskDetail from "./components/pages/ask/AskDetail"
import DynamicMenuPage from "./components/pages/menu/DynamicMenuPage"

const AuthShell = ({ children }: { children: React.ReactNode }) => {
  const isMobile = useIsMobile()
  if (isMobile) return <>{children}</>
  return <Layout>{children}</Layout>
}

const ResponsiveDashboard = () => {
  const isMobile = useIsMobile()
  if (isMobile) {
    return (
      <MListLayout noList>
        <Box sx={{ margin: "20px" }}>
          <Dashboard />
        </Box>
      </MListLayout>
    )
  }
  return <Dashboard />
}

const ResponsiveAccount = () => {
  const isMobile = useIsMobile()
  if (isMobile) {
    return (
      <>
        <AccountList />
        <Outlet />
      </>
    )
  }
  return <ContentsView LeftList={<AccountList />} RightView={<Outlet />} />
}

const ResponsiveRole = () => {
  const isMobile = useIsMobile()
  if (isMobile) {
    return (
      <>
        <RoleList />
        <Outlet />
      </>
    )
  }
  return <ContentsView LeftList={<RoleList />} RightView={<Outlet />} />
}

const ResponsiveMenu = () => {
  const isMobile = useIsMobile()
  return isMobile ? <MenuList /> : <ContentsViewSingle ListView={<MenuList />} />
}

const ResponsiveBlacklist = () => {
  const isMobile = useIsMobile()
  return isMobile ? <Blacklist /> : <ContentsViewSingle ListView={<Blacklist />} />
}

const ResponsiveNotice = () => {
  const isMobile = useIsMobile()
  if (isMobile) {
    return (
      <>
        <NoticeList />
        <Outlet />
      </>
    )
  }
  return <ContentsViewVertical UpperPartView={<NoticeList />} LowerPartView={<Outlet />} />
}

const ResponsiveFaq = () => {
  const isMobile = useIsMobile()
  if (isMobile) {
    return (
      <>
        <FaqList />
        <Outlet />
      </>
    )
  }
  return <ContentsViewVertical UpperPartView={<FaqList />} LowerPartView={<Outlet />} />
}

const App = () => {
  const [loginUser, setLoginUser] = useRecoilState(userState)
  const navigate = useNavigate()
  const location = useLocation()
  const { pathname } = location

  useEffect(() => {
    if (pathname.startsWith("/admin")) {
      navigate(pathname.replace("/admin", "/admin"), { replace: true })
    }
  }, [pathname, navigate])

  useEffect(() => {
    if (pathname.length > 1 && pathname.endsWith("/")) {
      navigate(pathname.slice(0, -1), { replace: true })
    }
  }, [pathname, navigate])

  useEffect(() => {
    if (loginUser != null) return
    const storedUser = secureStorage.getItem("#user") as typeof loginUser
    if (storedUser != null) {
      setLoginUser(storedUser)
    }
  }, [loginUser, setLoginUser])

  const tempUser = loginUser || secureStorage.getItem("#user")

  return (
    <Routes>
      <Route path="/admin/check" element={<Check />} />
      <Route path="/admin" element={<Login />} />
      <Route
        path="/admin"
        element={
          tempUser ? (
            <AuthShell>
              <Outlet />
            </AuthShell>
          ) : (
            <Navigate to="/admin" replace />
          )
        }
      >
        <Route path="dashboard" element={<ResponsiveDashboard />} />
        <Route path="account" element={<ResponsiveAccount />}>
          <Route path="new" element={<AccountEdit />} />
          <Route path=":id/edit" element={<AccountEdit />} />
          <Route path=":id" element={<AccountInfo />} />
        </Route>
        <Route path="menu" element={<ResponsiveMenu />} />
        <Route path="role" element={<ResponsiveRole />}>
          <Route path=":id" element={<RoleInfo />} />
        </Route>
        <Route path="blacklist" element={<ResponsiveBlacklist />} />
        <Route path="notice" element={<ResponsiveNotice />}>
          <Route path="new" element={<NoticeWrite />} />
          <Route path=":id/edit" element={<NoticeWrite />} />
          <Route path=":id" element={<NoticeDetail />} />
        </Route>
        <Route path="faq" element={<ResponsiveFaq />}>
          <Route path=":id" element={<FaqDetail />} />
          <Route path=":id/edit" element={<FaqWrite />} />
          <Route path="new" element={<FaqWrite />} />
        </Route>
        <Route path="ask" element={<ResponsiveAsk />}>
          <Route path=":id" element={<AskDetail />} />
        </Route>
        <Route path="*" element={<DynamicMenuPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}

const ResponsiveAsk = () => {
  const isMobile = useIsMobile()
  if (isMobile) {
    return (
      <>
        <AskList />
        <Outlet />
      </>
    )
  }
  return <ContentsViewVertical UpperPartView={<AskList />} LowerPartView={<Outlet />} />
}

export default App
