import { Fragment, useState } from "react"
import { useIntl } from "react-intl"
import Dialog from "@mui/material/Dialog"
import ListItemText from "@mui/material/ListItemText"
import ListItem from "@mui/material/ListItem"
import List from "@mui/material/List"
import Divider from "@mui/material/Divider"
import MuiAppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import IconButton from "@mui/material/IconButton"
import Typography from "@mui/material/Typography"
import CloseIcon from "@mui/icons-material/Close"
import Slide from "@mui/material/Slide"
import { Checkbox } from "@mui/material"
import CheckIcon from "@mui/icons-material/Check"

import ConfirmDialog, { openConfirm } from "../dialog/Confirm"

interface UserListItem {
  id: string | number
  username?: string
  loginid?: string
}

interface UserListDivProps {
  open: boolean
  setOpen: (open: boolean) => void
  userList: UserListItem[]
  handleAdd: (selected: UserListItem[]) => void | Promise<void>
  selectList: UserListItem[]
}

export default function UserListDiv({
  open,
  setOpen,
  userList,
  handleAdd,
  selectList,
}: UserListDivProps) {
  const [selected, setSelected] = useState<UserListItem[]>(selectList)
  const [wasOpen, setWasOpen] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const { formatMessage } = useIntl()

  // 다이얼로그 open 시점에 selectList로 시드
  if (open && !wasOpen) {
    setWasOpen(true)
    setSelected(selectList)
  } else if (!open && wasOpen) {
    setWasOpen(false)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const isSelected = (user: UserListItem) => selected.find(u => u.id == user.id) != null

  const handleClick = (_event: React.MouseEvent, user: UserListItem) => {
    const curSel = selected.find(u => u.id == user.id)
    if (curSel) {
      setSelected(selected.filter(u => u.id != user.id))
    } else {
      setSelected([...selected, user])
    }
  }

  const handleSubmit = () => {
    openConfirm(setConfirm)
  }

  const menuList = userList?.map(u => {
    const isItemSelected = isSelected(u)
    return (
      <Fragment key={u.id}>
        <ListItem button onClick={e => handleClick(e, u)}>
          <Checkbox checked={isItemSelected} />
          <ListItemText primary={u.username} secondary={u.loginid} />
        </ListItem>
        <Divider />
      </Fragment>
    )
  })

  return (
    <div>
      <Dialog fullScreen open={open} onClose={handleClose} TransitionComponent={Slide} TransitionProps={{ direction: "up" } as never}>
        <MuiAppBar sx={{ position: "relative" }}>
          <Toolbar>
            <IconButton edge="start" color="inherit" onClick={handleClose} aria-label="close">
              <CloseIcon />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              {formatMessage({ id: "account.select" })}
            </Typography>
            <IconButton edge="end" color="inherit" onClick={handleSubmit} aria-label="submit">
              <CheckIcon />
            </IconButton>
          </Toolbar>
        </MuiAppBar>
        <List>{menuList}</List>
      </Dialog>
      <ConfirmDialog
        open={confirm}
        setOpen={setConfirm}
        handleOK={() => {
          handleAdd(selected)
        }}
        title={formatMessage({ id: "common.add" })}
        content={formatMessage({ id: "common.add.question" })}
      />
    </div>
  )
}
