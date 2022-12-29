import React from "react";
import {useNavigate} from "react-router-dom";
import {Box} from "@mui/material";
import {isMobile} from "react-device-detect";

export default function Logo() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{paddingTop: "1px"}}
      onClick={() => {
        isMobile ? navigate("/m") : navigate("/");
      }}>
      <Box component="img" sx={{maxHeight: "36px"}} src="/public/img/logo.webp" alt="C-ON Logo" />
    </Box>
  );
}
