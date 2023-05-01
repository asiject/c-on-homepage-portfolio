import React from "react";
import {useIntl} from "react-intl";
import {Box, Button} from "@mui/material";
import {MStyles} from "../../../layout/MStyles";

export default function MDownload() {
  const {formatMessage} = useIntl();
  const handleNavigate = link => {
    window.open(link);
  };
  return (
    <Box sx={MStyles.container}>
      <Box sx={MStyles.downloadBox}>
        <Box component="ul">
          <Box component="li">
            <Box component="img" src="/public/img/app_store.webp" alt="Apple App Store" />
          </Box>
          <Box component="li">
            <Box>A</Box>
            <Box>P</Box>
            <Box>P</Box>
            <Box>&nbsp;</Box>
            <Box>S</Box>
            <Box>T</Box>
            <Box>O</Box>
            <Box>R</Box>
            <Box>E</Box>
          </Box>
          {/* APP STORE */}
          <Box component="li" className="between">
            <Button
              color="main"
              variant="contained"
              onClick={() => handleNavigate("https://apps.apple.com/kr/app/%EB%94%B0%EB%9C%BB%ED%95%9C-%EC%84%B8%EA%B3%84-c-on/id1601067422")}>
              {formatMessage({id: "home.download"})}
            </Button>
          </Box>
          {/*  */}
          <Box component="li">
            <Box component="img" src="/public/img/play_store.webp" alt="Google Play Store" />
          </Box>
          {/* <Box component="li">PLAY STORE</Box> */}
          <Box component="li">
            <Box>P</Box>
            <Box>L</Box>
            <Box>A</Box>
            <Box>Y</Box>
            <Box>&nbsp;</Box>
            <Box>S</Box>
            <Box>T</Box>
            <Box>O</Box>
            <Box>R</Box>
            <Box>E</Box>
          </Box>
          <Box component="li">
            <Button color="main" variant="contained" onClick={() => handleNavigate("https://play.google.com/store/apps/details?id=org.kccc.zion")}>
              {formatMessage({id: "home.download"})}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
