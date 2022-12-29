import React, {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import {isMobile} from "react-device-detect";

import {Box, Typography} from "@mui/material";

import secureStorage from "./utils/SecureStorage";
import {useRecoilState} from "recoil";
import {userState} from "./recoils/layout";

const nextpage = isMobile ? "/m/admin/dashboard" : "/admin/dashboard";

const styles = {
  root: {
    background: "linear-gradient(-30deg, #9bd2c6, #fffbeb)",
    height: "75vh",
    paddingTop: "25vh",
    display: "flex",
    justifyContent: "center",
  },
  loginForm: {
    padding: "20px",
    flexDirection: "column",
    background: "#FFFFFF",
    borderRadius: "32px",
    boxShadow: 12,
  },
  textField: {
    width: "100%",
    marginBottom: "20px",
    ".MuiOutlinedInput-root": {
      borderRadius: "14px",
    },
  },
  loginBox: {
    width: "360px",
    // height: "240px",
    margin: "0 20px 100px 20px",
  },
};

export default function Login() {
  return (
    <Box sx={styles.root}>
      <Box sx={styles.loginBox}>
        <LoginDiv />
      </Box>
    </Box>
  );
}

function LoginDiv() {
  const [loginUser, setLoginUser] = useRecoilState(userState);
  const navigate = useNavigate();

  const onLoginSuccess = async result => {
    // console.log("accessToken >", result);
    const {profileObj, accessToken} = result;
    const {email} = profileObj;
    const headers = {authorization: `Bear ${accessToken}`, "Content-Type": "application/x-www-form-urlencoded"};
    const {data} = await axios.post("/api/v1/login", {email}, {headers});
    secureStorage.setItem("#user", data);
    secureStorage.setItem("access_token", accessToken);
    const user = secureStorage.getItem("#user");
    // console.log("user >", user, loginUser);
    setLoginUser(user);
  };

  const handleLogin = async () => {
    const target = window.open("http://localhost:4000/login/google", "_self");
  };
  return (
    <Box component={"form"} sx={styles.loginForm}>
      <Typography variant="h6" sx={{marginBottom: "20px"}}>
        로그인
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "200px",
          height: "40px",
          gap: "10px",
          paddingLeft: "10px",
          boxShadow: "rgb(0 0 0 / 24%) 0px 2px 2px 0px, rgb(0 0 0 / 24%) 0px 0px 1px 0px",
          cursor: "pointer",
          ":active": {
            color: "#dddddd",
          },
        }}
        onClick={handleLogin}>
        <GoogleIcon />
        <Box>Sign in with Google</Box>
      </Box>
    </Box>
  );
}

function GoogleIcon({active}) {
  return (
    <svg width="18" height="18" xmlns="http://www.w3.org/2000/svg">
      <g fill="#000" fillRule="evenodd">
        <path
          d="M9 3.48c1.69 0 2.83.73 3.48 1.34l2.54-2.48C13.46.89 11.43 0 9 0 5.48 0 2.44 2.02.96 4.96l2.91 2.26C4.6 5.05 6.62 3.48 9 3.48z"
          fill="#EA4335"
        />
        <path d="M17.64 9.2c0-.74-.06-1.28-.19-1.84H9v3.34h4.96c-.1.83-.64 2.08-1.84 2.92l2.84 2.2c1.7-1.57 2.68-3.88 2.68-6.62z" fill="#4285F4" />
        <path
          d="M3.88 10.78A5.54 5.54 0 0 1 3.58 9c0-.62.11-1.22.29-1.78L.96 4.96A9.008 9.008 0 0 0 0 9c0 1.45.35 2.82.96 4.04l2.92-2.26z"
          fill="#FBBC05"
        />
        <path
          d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.84-2.2c-.76.53-1.78.9-3.12.9-2.38 0-4.4-1.57-5.12-3.74L.97 13.04C2.45 15.98 5.48 18 9 18z"
          fill="#34A853"
        />
        <path fill="none" d="M0 0h18v18H0z" />
      </g>
    </svg>
  );
}
