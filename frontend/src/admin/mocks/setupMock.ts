import axios from "axios"
import { http } from "@/api/http"
import { handleMockRequest } from "./mockHandlers"

let isMockEnabled = false

export const isMockMode = () => isMockEnabled

const attachMockAdapter = (client: typeof axios | typeof http) => {
  client.interceptors.request.use(config => {
    const mockResponse = handleMockRequest(config)
    if (!mockResponse) return config

    config.adapter = () =>
      Promise.resolve({
        data: mockResponse.data,
        status: mockResponse.status,
        statusText: "OK",
        headers: {},
        config,
        request: {},
      })

    return config
  })
}

/** axios 요청을 mock 응답으로 대체 (default axios + 공유 http) */
export const setupMock = () => {
  if (isMockEnabled) return

  isMockEnabled = true
  attachMockAdapter(axios)
  attachMockAdapter(http)

  console.info("[portfolio] Mock API enabled — backend server not required")
}
