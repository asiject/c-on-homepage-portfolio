import React, {useEffect, useState} from "react";
import {Route, Routes, useNavigate, useLocation, Navigate} from "react-router-dom";
import {isMobile} from "react-device-detect";
import {useRecoilState} from "recoil";

import {Box} from "@mui/material";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";

import {userState} from "./recoils/layout";
import Header from "./components/layout/Header";
import Home from "./components/pages/home/Home";
import Download from "./components/pages/download/Download";
import Notice from "./components/pages/notice/Notice";
import Ask from "./components/pages/ask/Ask";
import Bottom from "./components/layout/Bottom";

import MHome from "./components/pages/mobile/home/MHome";
import MDownload from "./components/pages/mobile/download/MDownload";
import MNotice from "./components/pages/mobile/notice/MNotice";
import MAsk from "./components/pages/mobile/ask/MAsk";
import MBottom from "./components/layout/MBottom";

import secureStorage from "./utils/SecureStorage";

export default function App() {
  const [loginUser, setLoginUser] = useRecoilState(userState);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const mobileDir = "/m" + location.pathname;

  useEffect(() => {
    if (isMobile && location.pathname?.startsWith("/m") === false) {
      navigate(mobileDir);
    }
  }, [location]);

  useEffect(() => {
    if (loginUser == null) {
      setLoginUser(secureStorage.getItem("#user"));
    }
  }, [setLoginUser]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll); //clean up
    };
  }, []);
  const handleScroll = () => {
    if (window.scrollY >= 100) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <Box sx={{width: "100%"}}>
      <Routes>
        <Route path="/" element={<Header />}>
          <Route path="/" element={<Home />} />
          <Route path="download" element={<Download />} />
          <Route path="notice" element={<Notice />} />
          <Route path="notice/:id" element={<Notice />} />
          <Route path="qna" element={<Ask />} />
        </Route>
        {/* MOBILE */}
        <Route path="/m/" element={<Header />}>
          <Route path="/m/" element={<MHome />} />
          <Route path="download" element={<MDownload />} />
          <Route path="notice" element={<MNotice />} />
          <Route path="notice/:id" element={<MNotice />} />
          <Route path="qna" element={<MAsk />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      {isMobile ? <MBottom /> : <Bottom />}
      {open && <ToTheTop />}
    </Box>
  );
}

function ToTheTop() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#FFF",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        border: "1px solid #CCC",
        cursor: "pointer",
      }}
      onClick={scrollToTop}>
      {/* <ArrowDropUpIcon sx={{fontSize: "3.125rem"}} /> */}
      <Box component="img" src="/public/img/tothetop.webp" sx={{width: "50%", marginBottom: "2px"}} />
    </Box>
  );
}
