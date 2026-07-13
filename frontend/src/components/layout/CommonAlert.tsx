import { useIntl } from "react-intl"
import CheckIcon from "@mui/icons-material/Check"
import DoneIcon from "@mui/icons-material/Done"
import WarningIcon from "@mui/icons-material/Warning"
import { Box, Button, Modal } from "@mui/material"
import type { AlertHeader } from "@/types"
import { layoutStyles } from "./styles"

interface CommonAlertProps {
  header?: AlertHeader
  message: string
  open: boolean
  onClose: () => void
}

const CommonAlert = ({ header = "warning", message, open, onClose }: CommonAlertProps) => {
  const { formatMessage } = useIntl()
  const isDone = header === "done"

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="alert-title" aria-describedby="alert-message">
      <Box sx={layoutStyles.alertBox}>
        <Box sx={layoutStyles.alertHeader}>
          <Box sx={{ bgcolor: isDone ? "#73D6A4" : "#F60" }}>
            {isDone ? <DoneIcon /> : <WarningIcon />}
            <Box component="span">{header}</Box>
          </Box>
        </Box>
        <Box id="alert-message" sx={layoutStyles.alertMessage}>{message}</Box>
        <Box sx={layoutStyles.alertContent}>
          <Button variant="contained" color={isDone ? "main" : "warning"} onClick={onClose}>
            <CheckIcon sx={{ mr: 1 }} />
            {formatMessage({ id: "common.confirm" })}
          </Button>
        </Box>
      </Box>
    </Modal>
  )
}

export default CommonAlert
