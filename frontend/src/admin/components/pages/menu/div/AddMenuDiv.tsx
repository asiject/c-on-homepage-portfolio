import {useState, type ChangeEvent} from "react"
import {useForm} from "react-hook-form"
import {useIntl} from "react-intl"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"
import Modal from "@mui/material/Modal"
import {TextField} from "@mui/material"
import { normalizeMenuTitleId, buildMenuUrl } from "../../../../utils/formatMessageId"
import { getFieldErrorMessage } from "../../../../utils/formHelpers"

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 320,
  bgcolor: "background.paper",
  borderRadius: "14px",
  boxShadow: 24,
  p: 2,
  textAlign: "center",
}

interface MenuFormData {
  title: string
  url: string
  labelKo: string
  labelEn?: string
}

interface AddMenuDivProps {
  open: boolean
  setOpen: (open: boolean) => void
  title: string
  handleAdd: (datas: {
    title: string
    url?: string
    labelKo?: string
    labelEn?: string
    [key: string]: unknown
  }) => void | Promise<void>
}

export default function AddMenuDiv({open, setOpen, title, handleAdd}: AddMenuDivProps) {
  const [titleId, setTitleId] = useState("")
  const [labelKo, setLabelKo] = useState("")
  const [labelEn, setLabelEn] = useState("")
  const [menuurl, setMenuurl] = useState("")
  const handleClose = () => setOpen(false)
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: {errors},
  } = useForm<MenuFormData>()
  const {formatMessage} = useIntl()

  const resetForm = () => {
    reset()
    setTitleId("")
    setLabelKo("")
    setLabelEn("")
    setMenuurl("")
  }

  const onSubmit = (datas: MenuFormData) => {
    const normalizedTitle = normalizeMenuTitleId(datas.title)
    handleAdd({
      ...datas,
      title: normalizedTitle,
      url: datas.url || buildMenuUrl(normalizedTitle),
      labelKo: datas.labelKo,
      labelEn: datas.labelEn || datas.labelKo,
    })
    resetForm()
  }

  const handleCloseModal = () => {
    handleClose()
    resetForm()
  }

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value?.toLowerCase().replace(/[^a-z0-9.]/g, "")
    const url = value ? buildMenuUrl(value) : ""
    setTitleId(value)
    setValue("title", value, {shouldValidate: true})
    setMenuurl(url)
    setValue("url", url, {shouldValidate: true})
  }

  return (
    <div>
      <Modal open={open} onClose={handleCloseModal}>
        <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography
            id="modal-modal-title"
            component="h2"
            sx={{fontWeight: "bold", textAlign: "left", mb: 2}}>
            {title}
          </Typography>
          <TextField
            autoFocus
            {...register("title", {required: formatMessage({id: "error.require"})})}
            error={errors.title != undefined}
            helperText={getFieldErrorMessage(errors.title?.message ?? errors.title) || "예: reports → menu.reports"}
            label={formatMessage({id: "menu.menu.titleid"})}
            placeholder="reports"
            variant="outlined"
            size="small"
            fullWidth
            value={titleId}
            onChange={handleTitleChange}
            sx={{mb: 2}}
          />
          <TextField
            {...register("labelKo", {required: formatMessage({id: "error.require"})})}
            error={errors.labelKo != undefined}
            helperText={getFieldErrorMessage(errors.labelKo?.message ?? errors.labelKo)}
            label={formatMessage({id: "menu.menu.labelKo"})}
            variant="outlined"
            size="small"
            fullWidth
            value={labelKo}
            onChange={e => {
              const value = e.target.value
              setLabelKo(value)
              setValue("labelKo", value, {shouldValidate: true})
            }}
            sx={{mb: 2}}
          />
          <TextField
            {...register("labelEn")}
            label={formatMessage({id: "menu.menu.labelEn"})}
            variant="outlined"
            size="small"
            fullWidth
            value={labelEn}
            onChange={e => {
              const value = e.target.value
              setLabelEn(value)
              setValue("labelEn", value)
            }}
            sx={{mb: 2}}
          />
          <TextField
            {...register("url", {required: formatMessage({id: "error.require"})})}
            error={errors.url != undefined}
            helperText={getFieldErrorMessage(errors.url?.message ?? errors.url)}
            label={formatMessage({id: "menu.menu.url"})}
            variant="outlined"
            size="small"
            fullWidth
            value={menuurl}
            onChange={e => {
              const value = e.target.value?.trim()
              setMenuurl(value)
              setValue("url", value, {shouldValidate: true})
            }}
            sx={{mb: 2}}
          />
          <Box sx={{display: "flex", width: "100%", justifyContent: "flex-end"}}>
            <Button onClick={handleCloseModal} sx={{color: "gray"}}>
              {formatMessage({id: "common.close"})}
            </Button>
            <Button type="submit">{formatMessage({id: "common.add"})}</Button>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}
