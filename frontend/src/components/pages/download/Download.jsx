import React from "react";

import {Box, Button} from "@mui/material";

import {styles} from "../../layout/styles";

export default function Download() {
  return (
    <Box sx={styles.container}>
      <Box sx={styles.downloadBox}>
        <Box component="ul">
          <Box component="li">
            <Box component="ul">
              <Box component="li">
                <Box component="img" src="/public/img/app_store.webp" alt="Apple App Store" />
              </Box>
              {/* <Box component="li">APP STORE</Box> */}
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
              <Box component="li" className="between">
                <Box component="img" src="/public/img/qr_play_store.webp" alt="Apple App Store QR Image" />
              </Box>
            </Box>
          </Box>
          {/*  */}
          <Box component="li">
            <Box component="ul">
              <Box component="li">
                <Box component="img" src="/public/img/play_store.webp" alt="Google Play Store" />
              </Box>
              {/* <Box component="li">PLAY STORE</Box> */}
              <Box component="li">
                {" "}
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
                <Box component="img" src="/public/img/qr_play_store.webp" alt="Google Play Store QR Image" />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
