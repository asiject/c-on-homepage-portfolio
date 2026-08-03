import { useLayoutEffect } from "react"
import Dialog from "@mui/material/Dialog"
import DialogActions from "@mui/material/DialogActions"
import DialogContent from "@mui/material/DialogContent"
import DialogContentText from "@mui/material/DialogContentText"
import DialogTitle from "@mui/material/DialogTitle"
import Button from "@mui/material/Button"
import { useIntl } from "react-intl"
import type { ConfirmDialogProps } from "@/admin/types"

/** Dialog open 직전 트리거 blur — #root aria-hidden과 focus 충돌 방지 */
export const openConfirm = (setOpen: (open: boolean) => void) => {
  const active = document.activeElement
  if (active instanceof HTMLElement) active.blur()
  setOpen(true)
}

const ConfirmDialog = ({ open, setOpen, handleOK, title, content }: ConfirmDialogProps) => {
  const { formatMessage } = useIntl()

  // open 전환 직후 모달 밖 포커스 제거 (호출부가 setOpen(true) 직접 호출해도 대응)
  useLayoutEffect(() => {
    if (!open) return
    const active = document.activeElement
    if (!(active instanceof HTMLElement)) return
    if (!active.closest(".MuiModal-root")) active.blur()
  }, [open])

  const handleClose = () => setOpen(false)

  const handleSubmit = () => {
    handleOK?.()
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      disableAutoFocus={false}
      disableRestoreFocus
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
