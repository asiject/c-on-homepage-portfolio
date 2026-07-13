import { lazy, Suspense } from "react"

import { Route, Routes, Navigate, useLocation } from "react-router-dom"

import { Box } from "@mui/material"

import ScrollToTop from "@/components/common/ScrollToTop"

import Header from "@/components/layout/Header"

import Bottom from "@/components/layout/Bottom"

import Loader from "@/components/layout/Loader"

import { useScrollToTop } from "@/hooks/useScrollToTop"



// 라우트별 코드 스플리팅 — 초기 번들에서 페이지 분리

const Home = lazy(() => import("@/components/pages/home/Home"))

const Download = lazy(() => import("@/components/pages/download/Download"))

const Notice = lazy(() => import("@/components/pages/notice/Notice"))

const Ask = lazy(() => import("@/components/pages/ask/Ask"))

// Admin — /admin, /m/admin (별도 Recoil·Provider)

const AdminRoot = lazy(() => import("@/admin/AdminRoot"))



const PageLoader = () => (

  <Box sx={{ minHeight: "50vh", display: "flex", alignItems: "center", justifyContent: "center" }}>

    <Loader />

  </Box>

)



const HomepageRoutes = () => (

  <Routes>

    <Route path="/" element={<Header />}>

      <Route index element={<Home />} />

      <Route path="download" element={<Download />} />

      <Route path="notice" element={<Notice />} />

      <Route path="notice/:id" element={<Notice />} />

      <Route path="qna" element={<Ask />} />

    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />

  </Routes>

)



const App = () => {

  const { visible, scrollToTop } = useScrollToTop()

  const { pathname } = useLocation()

  const isAdminRoute = pathname.startsWith("/admin") || pathname.startsWith("/m/admin")



  return (

    <Box sx={{ width: "100%" }}>

      <Suspense fallback={<PageLoader />}>

        {/* Admin은 절대 경로(/admin/*) 라우팅 — splat Route 하위에 두면 매칭 실패 */}

        {isAdminRoute ? <AdminRoot /> : <HomepageRoutes />}

      </Suspense>

      {!isAdminRoute && <Bottom />}

      {!isAdminRoute && visible && <ScrollToTop onClick={scrollToTop} />}

    </Box>

  )

}



export default App


