import axios from "axios";
import {selector} from "recoil";
import SecureStorage from "../utils/SecureStorage";
import {noticeListState, faqListState} from "./data";

export const noticeListQuery = selector({
  key: "noticeListQuery",
  get: () => async () => {
    return await axiosProcess(async headers => {
      const {data} = await axios(`/api/v1/admin/notice/`, {headers});
      return data;
    });
  },
  set: ({set}, newValue) => {
    set(noticeListState, newValue);
  },
});
export const noticeInfoQuery = selector({
  key: "noticeInfoQuery",
  get: () => async noticeid => {
    return await axiosProcess(async headers => {
      const {data} = await axios(`/api/v1/admin/notice/${noticeid}`, {headers});
      return data;
    });
  },
});
export const faqListQuery = selector({
  key: "faqListQuery",
  get: () => async () => {
    return await axiosProcess(async headers => {
      const {data} = await axios(`/api/v1/admin/faq/`, {headers});
      return data;
    });
  },
  set: ({set}, newValue) => {
    set(faqListState, newValue);
  },
});
export const faqInfoQuery = selector({
  key: "faqInfoQuery",
  get: () => async faqid => {
    return await axiosProcess(async headers => {
      const {data} = await axios(`/api/v1/admin/faq/${faqid}`, {headers});
      return data;
    });
  },
});

const axiosProcess = async caller => {
  try {
    const idToken = SecureStorage.getItem("token")?.id_token;
    const headers = {authorization: `Bear ${idToken}`};

    return await caller(headers);
  } catch (err) {
    if (err.response) {
      const {data} = err.response;
      console.error(data);
    } else {
      console.error(err);
    }
  }
};
