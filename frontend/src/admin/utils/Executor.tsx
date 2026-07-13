import type { OptionsObject, SnackbarKey } from "notistack"
import type { AxiosError } from "axios"

type SnackbarFn = (message: string, options?: OptionsObject) => SnackbarKey

export const execute = async (action: (() => Promise<void>) | undefined, enqueueSnackbar: SnackbarFn) => {
  try {
    if (typeof action === "function") {
      await action()
    }
  } catch (error) {
    const axiosError = error as AxiosError<{ message?: string }>
    if (axiosError?.response) {
      console.error(axiosError.response)
      const message = axiosError.response.data?.message ?? "요청 처리 중 오류가 발생했습니다."
      enqueueSnackbar(message, { variant: "error" })
    } else {
      console.error(error)
      enqueueSnackbar(String(error), { variant: "error" })
    }
  }
}
