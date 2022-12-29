import React, {useEffect, useState} from "react";
import {useNavigate, useLocation} from "react-router-dom";
import {Box, Button, Dialog} from "@mui/material";
import {MStyles} from "./MStyles";

export default function Lnb({open, setOpen}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menu, setMenu] = useState("");
  const now = location.pathname.replace("/m/", "").replace("/m", "");
  useEffect(() => {
    setMenu(now);
  }, [location]);
  return (
    <Dialog
      open={open}
      sx={MStyles.Lnb}
      onClick={e => {
        if (e.target.classList.contains("MuiBackdrop-root")) {
          setOpen(false);
        }
      }}>
      <Box sx={MStyles.closeBtn}>
        <Button variant="contained" color="black" onClick={() => setOpen(false)}>
          X
        </Button>
      </Box>
      <Box sx={MStyles.LnbList}>
        <Button
          className={menu == "" ? "now" : ""}
          onClick={() => {
            setOpen(false);
            navigate("/m");
          }}>
          Home
        </Button>
        <Button
          className={menu.includes("download") ? "now" : ""}
          onClick={() => {
            setOpen(false);
            navigate("/m/download");
          }}>
          Download
        </Button>
        <Button
          className={menu.includes("notice") ? "now" : ""}
          onClick={() => {
            setOpen(false);
            navigate("/m/notice");
          }}>
          Notice
        </Button>
        <Button
          className={menu.includes("qna") ? "now" : ""}
          onClick={() => {
            setOpen(false);
            navigate("/m/qna");
          }}>
          Q&A
        </Button>
      </Box>
    </Dialog>
  );
}
