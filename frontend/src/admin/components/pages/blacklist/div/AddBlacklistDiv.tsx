import { useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { useIntl } from "react-intl"
import { getFieldErrorMessage } from "../../../../utils/formHelpers"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"
import Modal from "@mui/material/Modal"
import { Autocomplete, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material"
import { useClientUsersQuery } from "@/admin/hooks/useAdminQueries"

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 260,
  bgcolor: "background.paper",
  borderRadius: "14px",
  boxShadow: 24,
  p: 1,
  textAlign: "center",
}

interface BlacklistFormData {
  userid: string
  status: string
  startDate: string
  endDate: string
  description: string
}

interface ClientUserOption {
  label: string
  userid: string
}

interface AddBlacklistDivProps {
  open: boolean
  setOpen: (open: boolean) => void
  title: string
  handleAdd: (datas: BlacklistFormData) => void | Promise<void>
}

export default function AddBlacklistDiv({ open, setOpen, title, handleAdd }: AddBlacklistDivProps) {
  const [user, setUser] = useState<ClientUserOption | null>(null)
  const [description, setDescription] = useState("")
  const { data: clientUsers = [] } = useClientUsersQuery(open)

  const list: ClientUserOption[] = useMemo(
    () =>
      (clientUsers as { userid: string }[]).map(item => ({
        label: item.userid,
        userid: item.userid,
      })),
    [clientUsers],
  )

  const handleClose = () => setOpen(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BlacklistFormData>()

  const onSubmit = (datas: BlacklistFormData) => {
    if (!user?.userid) return
    datas.userid = user.userid
    handleAdd(datas)
    setUser(null)
    setDescription("")
  }
  const handleCloseModal = () => {
    handleClose()
    setUser(null)
    setDescription("")
  }
  const { formatMessage } = useIntl()
  return (
    <div>
      <Modal open={open} onClose={handleCloseModal} aria-labelledby="modal-modal-title">
        <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography
            id="modal-modal-title"
            component="h2"
            sx={{
              fontWeight: "bold",
              textAlign: "left",
              paddingLeft: "10px",
              margin: "10px 0",
            }}
          >
            {title}
          </Typography>
          {list && (
            <Autocomplete
              value={user}
              onChange={(_event, newValue) => {
                setUser(newValue)
              }}
              size="small"
              sx={{ margin: "0 0 20px 10px", width: "calc(100% - 20px)" }}
              id="combo-box-demo"
              options={list}
              renderInput={params => (
                <TextField
                  {...params}
                  label={formatMessage({ id: "blacklist.userid" })}
                />
              )}
            />
          )}

          <FormControl sx={{ width: "223px", marginBottom: "20px" }} size="small">
            <InputLabel id="client-id-label">블랙일수</InputLabel>
            <Select
              {...register("status", {
                required: formatMessage({ id: "error.require" }),
              })}
              labelId="client-id-label"
              label={formatMessage({ id: "blacklist.days" })}
              fullWidth
            >
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={20}>20</MenuItem>
              <MenuItem value={30}>30</MenuItem>
              <MenuItem value={-1}>영구정지</MenuItem>
            </Select>
          </FormControl>

          <TextField
            {...register("description", {
              required: formatMessage({ id: "error.require" }),
            })}
            error={errors.description != undefined}
            helperText={getFieldErrorMessage(errors.description?.message ?? errors.description)}
            label={formatMessage({ id: "blacklist.description" })}
            variant="outlined"
            size="small"
            value={description}
            onChange={e => setDescription(e.target.value?.trim())}
          />
          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "flex-end",
            }}
          >
            <Button onClick={handleClose} sx={{ color: "gray" }} aria-label={formatMessage({ id: "common.close" })}>
              {formatMessage({ id: "common.close" })}
            </Button>
            <Button type="submit" aria-label={formatMessage({ id: "common.add" })}>
              {formatMessage({ id: "common.add" })}
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  )
}
