import { atom } from "recoil"

export const urgentNoticeState = atom({
  key: "admin/urgentNoticeState",
  default: [],
})

export const urgentTerminateState = atom({
  key: "admin/urgentTerminateState",
  default: [],
})
