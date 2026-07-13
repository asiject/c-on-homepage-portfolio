import { useState } from "react"
import { useForm } from "react-hook-form"
import { useIntl } from "react-intl"
import { TextField } from "@mui/material"
import { Box } from "@mui/system"
import { getFieldErrorMessage } from "../../../utils/formHelpers"
import type { AdminUser } from "@/admin/types"

interface UserEditProps {
  submitRef: React.RefObject<HTMLInputElement>
  onSubmit: (data: Record<string, unknown>) => void
  user: AdminUser | null
}

export default function UserEdit({ submitRef, onSubmit, user }: UserEditProps) {
  const [username, setUsername] = useState(user?.username || "")
  const [phone, setPhone] = useState(user?.phone || "")
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Record<string, unknown>>()
  const intl = useIntl()

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "20px",
        ".MuiOutlinedInput-root": { width: "300px", borderRadius: "14px" },
      }}
    >
      <input type="hidden" {...register("userid")} defaultValue={user?.userid} />
      <TextField
        label={intl.formatMessage({ id: "account.name" })}
        {...register("username", {
          required: intl.formatMessage({ id: "error.name" }),
        })}
        error={errors.username != undefined}
        helperText={getFieldErrorMessage(errors.username?.message ?? errors.username)}
        sx={{ marginBottom: "10px" }}
        value={username}
        onChange={e => setUsername(e.target.value.replace(/[^a-z|A-Z|0-9|ㄱ-ㅎ|가-힣]/g, ""))}
      />
      <TextField
        label={intl.formatMessage({ id: "account.sabun" })}
        type="number"
        {...register("sabun")}
        sx={{ marginBottom: "10px" }}
        defaultValue={user?.sabun || ""}
      />
      <TextField
        label={intl.formatMessage({ id: "account.phone" })}
        {...register("phone")}
        sx={{ marginBottom: "10px" }}
        value={phone}
        onChange={e => setPhone(e.target.value.replace(/[^|0-9|-]/g, ""))}
      />
      <input type="submit" ref={submitRef} style={{ display: "none" }} />
    </Box>
  )
}
