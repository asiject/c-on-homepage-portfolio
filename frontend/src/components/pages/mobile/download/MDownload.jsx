import React from "react";
import {useNavigate} from "react-router-dom";
import {useIntl} from "react-intl";

import {Box, Button, Typography} from "@mui/material";

import {MStyles} from "../../../layout/MStyles";

export default function MDownload() {
  const {formatMessage} = useIntl();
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
            <Button color="main" variant="contained" onClick={() => {}}>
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
            <Button color="main" variant="contained" onClick={() => {}}>
              {formatMessage({id: "home.download"})}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
