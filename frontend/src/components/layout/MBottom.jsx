import React, {useState} from "react";
import {useRecoilState} from "recoil";
import {useIntl} from "react-intl";

import {Box, Link, Button, Drawer} from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import {MStyles} from "./MStyles";
import {localeState} from "../../recoils/layout";
import SecureStorage from "../../utils/SecureStorage";

export default function MBottom() {
  const {formatMessage} = useIntl();
  const [localeOpen, setLocaleOpen] = useState(false);
  const [locale, setLocale] = useRecoilState(localeState);
  const handleLocale = value => {
    SecureStorage.setItem("locale", value);
    setLocale(value);
    setLocaleOpen(false);
  };

  return (
    <Box sx={MStyles.bottomBox}>
      <Box sx={MStyles.bottomLogo}>
        <Box component="img" src="/public/img/vlm_logo.webp" alt="vlm logo" width="138" height="40" />
      </Box>
      <Box sx={MStyles.bottomContentBox}>
        <Box sx={MStyles.copyright}>
          <Box>{formatMessage({id: "company.address"})}</Box>
          <Box>ⓒ 2022 CCC VLM. All rights Reserved.</Box>
          <Box sx={MStyles.serviceGuideLink}>
            <Link to="/" className="first-child">
              {formatMessage({id: "company.personal.information.processing.policy"})}
            </Link>
            <Link to="/">{formatMessage({id: "company.service.usage.policy"})}</Link>
          </Box>
        </Box>
      </Box>
      <Box sx={MStyles.locale}>
        <Button>
          <LanguageIcon color="coolgray" />
          {localeOpen ? (
            <ArrowDropDownIcon color="coolgray" onClick={() => setLocaleOpen(false)} />
          ) : (
            <ArrowDropUpIcon color="coolgray" onClick={() => setLocaleOpen(true)} />
          )}
        </Button>
        <Drawer
          open={localeOpen}
          anchor={"bottom"}
          sx={MStyles.localeBox}
          onClick={() => {
            setLocaleOpen(false);
          }}>
          <Box onClick={() => handleLocale("ko")}>한국어</Box>
          <Box onClick={() => handleLocale("en")}>English</Box>
        </Drawer>
      </Box>
    </Box>
  );
}
