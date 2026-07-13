import axios from "axios"

export const addTempFiles = async (
  formData: FormData,
  callback: (files: unknown[]) => void,
) => {
  const { data } = await axios.post<{ files: unknown[] }>("/api/v1/file", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })
  callback(data.files)
}
