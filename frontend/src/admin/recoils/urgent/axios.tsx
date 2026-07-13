import axios from "axios";

export const urgentTerminateAxios = () => {
  return axios.get(`/api/v1/admin/manager/urgent/terminate`);
};
export const urgentNoticeAxios = () => {
  return axios.get(`/api/v1/admin/manager/urgent/notice`);
};
