import {atom} from "recoil";
import SecureStorage from "../utils/SecureStorage";

export const titleState = atom({
  key: "titleState",
  default: null,
});
export const localeState = atom({
  key: "localeState",
  default: SecureStorage.getItem("locale") || "ko",
});
export const userState = atom({
  key: "userState",
  default: null,
});
export const naviState = atom({
  key: "naviState",
  default: {},
});
