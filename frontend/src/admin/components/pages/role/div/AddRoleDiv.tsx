import { useState } from "react"
import { useForm } from "react-hook-form"
import { useIntl } from "react-intl"
import axios from "axios"
import { getFieldErrorMessage } from "../../../../utils/formHelpers"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"
import Modal from "@mui/material/Modal"
import {TextField} from "@mui/material"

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

interface RoleFormData {
  roleid: string
  rolename: string
}

interface AddRoleDivProps {
  open: boolean
  setOpen: (open: boolean) => void
  title: string
  handleAdd: (datas: RoleFormData) => void | Promise<void>
}

export default function AddRoleDiv({open, setOpen, title, handleAdd}: AddRoleDivProps) {
  const [roldid, setRoleid] = useState("")
  const [rolename, setRolename] = useState("")
  const handleClose = () => setOpen(false)
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<RoleFormData>()

  const onSubmit = (datas: RoleFormData) => {
    handleAdd(datas)
    setRoleid("")
    setRolename("")
  }
  const handleCloseModal = () => {
    handleClose()
    setRoleid("")
    setRolename("")
  }
  const {formatMessage} = useIntl()
  return (
    <div>
      <Modal open={open} onClose={handleCloseModal}>
        <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography
            id="modal-modal-title"
            component="h2"
            sx={{
              fontWeight: "bold",
              textAlign: "left",
              paddingLeft: "10px",
              margin: "10px 0",
            }}>
            {title}
          </Typography>
          <TextField
            autoFocus
            {...register("roleid", {
              validate: {
                duplicate: async roleid => {
                  const {data} = await axios.get(`/api/v1/admin/role/${roleid}/duplicate`)
                  return !data?.duplicate || formatMessage({id: "error.role.id"})
                  // "권한 ID가 존재합니다"
                },
              },
              pattern: {
                value: /^[A-Z,_,0-9]*$/,
                message: formatMessage({id: "error.uppercase"}),
                // "영문 대문자만 입력하세요"
              },
              required: formatMessage({id: "error.require"}), // "필수입니다"
            })}
            error={errors.roleid != undefined}
            helperText={getFieldErrorMessage(errors.roleid?.message ?? errors.roleid)}
            label={formatMessage({id: "role.id"})}
            // 권한 ID
            variant="outlined"
            size="small"
            value={roldid}
            onChange={e => setRoleid(e.target.value?.toUpperCase().replace(/[^A-Z|0-9|_]/g, ""))}
            sx={{marginBottom: "20px"}}
          />
          <TextField
            {...register("rolename", {
              required: formatMessage({id: "error.require"}), // "필수입니다"
            })}
            error={errors.rolename != undefined}
            helperText={getFieldErrorMessage(errors.rolename?.message ?? errors.rolename)}
            label={formatMessage({id: "role.name"})} //"권한명"
            variant="outlined"
            size="small"
            value={rolename}
            onChange={e => setRolename(e.target.value?.trim())}
          />
          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "flex-end",
            }}>
            <Button onClick={handleClose} sx={{color: "gray"}}>
              {formatMessage({id: "common.close"})}
              {/* 닫기 */}
            </Button>
            <Button type="submit">
              {formatMessage({id: "common.add"})}
              {/* 추가 */}
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  )
}
