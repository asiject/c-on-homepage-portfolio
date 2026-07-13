import {atom} from "recoil";

export const urgentNoticeState = atom({
  key: "urgentNoticeState",
  default: [],
});
export const urgentTerminateState = atom({
  key: "urgentTerminateState",
  default: [],
});
