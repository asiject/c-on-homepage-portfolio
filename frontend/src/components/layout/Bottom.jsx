import React, {useState, useEffect} from "react";
import {useRecoilState} from "recoil";
import {useIntl} from "react-intl";

import {Box, Link, Button, Menu, MenuItem} from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import {styles} from "./styles";
import {localeState} from "../../recoils/layout";
import SecureStorage from "../../utils/SecureStorage";

export default function Bottom() {
  const {formatMessage} = useIntl();
  const [locale, setLocale] = useRecoilState(localeState);
  const [localeOpen, setLocaleOpen] = useState(null);
  const [flag, setFlag] = useState(false);
  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const handleResize = () => {
    if (window.innerWidth < 641) {
      setFlag(true);
    } else {
      setFlag(false);
    }
  };

  const handleLocale = value => {
    SecureStorage.setItem("locale", value);
    setLocale(value);
    setLocaleOpen(false);
    setAnchorEl(null);
  };
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = event => {
    setAnchorEl(event.currentTarget);
    setLocaleOpen(true);
  };
  const handleClose = () => {
    setAnchorEl(null);
    setLocaleOpen(false);
  };

  return (
    <Box sx={flag ? styles.bottomBoxColumn : styles.bottomBox}>
      <Box sx={styles.bottomLogo}>
        <Box component="img" src="/public/img/vlm_logo.webp" alt="vlm logo" width="110" height="32" />
      </Box>
      <Box sx={flag ? styles.copyrightColumn : styles.copyright}>
        <Box>
          <Box component="span">{formatMessage({id: "company.address"})}</Box>
        </Box>
        <Box component="span">ⓒ 2022 CCC VLM. All rights Reserved.</Box>
        <Box sx={styles.serviceGuideLink}>
          <Link to="/">{formatMessage({id: "company.personal.information.processing.policy"})}</Link> |{" "}
          <Link to="/">{formatMessage({id: "company.service.usage.policy"})}</Link>
        </Box>
      </Box>
      <Box sx={styles.locale}>
        <Button
          id="locale-button"
          aria-controls={open ? "locale-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={e => handleClick(e)}
          onClose={() => handleClose()}>
          <LanguageIcon color="coolgray" />
          {localeOpen ? (
            <ArrowDropDownIcon color="coolgray" onClick={() => setLocaleOpen(false)} />
          ) : (
            <ArrowDropUpIcon color="coolgray" onClick={() => setLocaleOpen(true)} />
          )}
        </Button>
        <Menu
          id="locale-menu"
          sx={styles.localeMenu}
          aria-labelledby="locale-button"
          anchorEl={anchorEl}
          open={open}
          onClose={() => handleClose()}
          anchorOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}>
          <MenuItem onClick={() => handleLocale("ko")}>한국어</MenuItem>
          <MenuItem onClick={() => handleLocale("en")}>English</MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}
