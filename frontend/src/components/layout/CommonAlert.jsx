import React from "react";
import {useIntl} from "react-intl";

import {Box, Modal, Button} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import WarningIcon from "@mui/icons-material/Warning";
import DoneIcon from "@mui/icons-material/Done";

import {styles} from "./styles";

export default function CommonAlert({header, message, open, setOpen}) {
  const {formatMessage} = useIntl();
  const customHeader = header || "Warning";
  // 경고 메시지
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Modal open={open} onClose={handleClose} aria-labelledby="alert-modal-title" aria-describedby="alert-modal-description">
      <Box sx={styles.alertBox}>
        <Box sx={styles.alertHeader}>
          {header == "done" ? (
            <Box sx={{background: "#73D6A4"}}>
              <DoneIcon />
              <Box>{customHeader}</Box>
            </Box>
          ) : (
            <Box sx={{background: "#F60"}}>
              <WarningIcon />
              <Box>{customHeader}</Box>
            </Box>
          )}
        </Box>
        <Box sx={styles.alertMessage}>{message}</Box>
        <Box sx={styles.alertContent}>
          <Button variant="contained" color={header == "done" ? "main" : "warning"} onClick={() => handleClose()}>
            <CheckIcon sx={styles.mr8} /> {formatMessage({id: "common.confirm"})}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
