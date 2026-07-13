import Dialog from "@mui/material/Dialog"
import DialogActions from "@mui/material/DialogActions"
import DialogContent from "@mui/material/DialogContent"
import DialogContentText from "@mui/material/DialogContentText"
import DialogTitle from "@mui/material/DialogTitle"
import Button from "@mui/material/Button"
import { useIntl } from "react-intl"
import type { ConfirmDialogProps } from "@/admin/types"

const ConfirmDialog = ({ open, setOpen, handleOK, title, content }: ConfirmDialogProps) => {
  const { formatMessage } = useIntl()

  const handleClose = () => setOpen(false)

  const handleSubmit = () => {
    handleOK?.()
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
      sx={{
        ".MuiPaper-root": { borderRadius: "14px" },
        ".MuiDialogContent-root": { minWidth: "290px" },
      }}
    >
      <DialogTitle id="confirm-dialog-title" sx={{ fontWeight: "bold" }}>
        {title}
      </DialogTitle>
      <DialogContent sx={{ minWidth: "300px" }}>
        <DialogContentText id="confirm-dialog-description" sx={{ whiteSpace: "pre-wrap" }}>
          {content}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit" aria-label={formatMessage({ id: "common.close" })}>
          {formatMessage({ id: "common.close" })}
        </Button>
        {handleOK && (
          <Button
            onClick={handleSubmit}
            sx={{ color: "warning.main" }}
            autoFocus
            aria-label={title}
          >
            {title}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  )
}

export default ConfirmDialog
