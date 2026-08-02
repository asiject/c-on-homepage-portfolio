import * as React from "react"
import { useSnackbar } from "notistack"
import type { FieldErrors, UseFormRegister } from "react-hook-form"
import type { SelectChangeEvent } from "@mui/material/Select"

import OutlinedInput from "@mui/material/OutlinedInput"
import InputLabel from "@mui/material/InputLabel"
import MenuItem from "@mui/material/MenuItem"
import FormControl from "@mui/material/FormControl"
import ListItemText from "@mui/material/ListItemText"
import Select from "@mui/material/Select"
import Checkbox from "@mui/material/Checkbox"

const ITEM_HEIGHT = 48
const ITEM_PADDING_TOP = 8
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
}

interface CampusItem {
  id: string | number
  campusname: string
}

interface MultiCheckSelectForm {
  campusList: string[]
}

interface MultiCheckSelectProps {
  campusList: CampusItem[]
  register: UseFormRegister<MultiCheckSelectForm>
  errors: FieldErrors<MultiCheckSelectForm>
  width?: number | string
  size?: "small" | "medium"
  selectList?: string[]
}

export default function MultiCheckSelect({
  campusList,
  register,
  errors,
  width,
  size,
  selectList,
}: MultiCheckSelectProps) {
  const [label, setLabel] = React.useState<string[]>(selectList || [])
  const { enqueueSnackbar } = useSnackbar()

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event
    setLabel(typeof value === "string" ? value.split(",") : value)
  }

  const selectedSet = new Set(label)

  return (
    <>
      <FormControl
        sx={{ mb: 5, width: width || 223, maxWidth: "calc(100vw - 30px)" }}
        size={size || "small"}
      >
        <InputLabel id="multiple-label">캠퍼스 선택</InputLabel>
        <Select
          labelId="multiple-label"
          id="multiple-checkbox"
          multiple
          error={errors?.campusList != undefined}
          {...register("campusList", {
            validate: {
              selected: (v: string[]) => {
                if (v?.length == 0) {
                  enqueueSnackbar("캠퍼스를 선택해 주세요.", {
                    variant: "error",
                  })
                }
                return v?.length > 0
              },
            },
          })}
          value={label}
          onChange={handleChange}
          input={<OutlinedInput label="캠퍼스 선택" />}
          renderValue={(selected) => (selected as string[]).join(", ")}
          MenuProps={MenuProps}
        >
          {campusList?.map((c: CampusItem) => (
            <MenuItem key={c.id} value={c.campusname}>
              <Checkbox checked={selectedSet.has(c.campusname)} />
              <ListItemText primary={c.campusname} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </>
  )
}
