import React from "react";
import ReactLoading from "react-loading";
import {Box} from "@mui/material";

export default function Loader() {
  return (
    <Box
      sx={{
        display: "flex",
        width: "100vw",
        justifyContent: "center",
        alignItems: "center",
        position: "fixed",
        height: "100vh",
        background: "rgba(0, 0, 0, 0.1)",
        zIndex: "20000",
        top: 0,
        left: 0,
      }}>
      <ReactLoading type="spin" color="#A593E0" />
    </Box>
  );
}
