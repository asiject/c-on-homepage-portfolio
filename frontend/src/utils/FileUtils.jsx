import axios from "axios";

export const addTempFiles = async (formData, callback) => {
  await axios.post("/api/v1/admin/file", formData, {headers: {"Content-Type": `multipart/form-data`}}).then(({data}) => {
    callback(data.files);
  });
};
