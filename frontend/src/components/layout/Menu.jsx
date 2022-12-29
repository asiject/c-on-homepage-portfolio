import React, {useState, useEffect} from "react";
import {useNavigate, useLocation} from "react-router-dom";
import {Box, Button} from "@mui/material";
import {styles} from "./styles";

export default function Menu() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menu, setMenu] = useState("");
  const now = location.pathname.replace("/m/", "").replace("/m", "");
  useEffect(() => {
    setMenu(now);
  }, [location]);
  return (
    <Box sx={styles.menubar}>
      <Button className={menu == "/" ? "now" : ""} onClick={() => navigate("")}>
        Home
      </Button>
      <Button className={menu.includes("download") ? "now" : ""} onClick={() => navigate("download")}>
        Download
      </Button>
      <Button className={menu.includes("notice") ? "now" : ""} onClick={() => navigate("notice")}>
        Notice
      </Button>
      <Button className={menu.includes("qna") ? "now qna" : "qna"} onClick={() => navigate("qna")}>
        Q&A
      </Button>
    </Box>
  );
}
