export const parseJwt = (token: string): Record<string, unknown> => {
  const base64Url = token.split(".")[1]
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map(c => `%${("00" + c.charCodeAt(0).toString(16)).slice(-2)}`)
      .join(""),
  )
  return JSON.parse(jsonPayload)
}

export const checkExpiredToken = (id_token: string): boolean => {
  const { exp } = parseJwt(id_token)
  const now = new Date()
  return String(now.getTime()) > String(exp)
}

export const refreshToken = () => {
  // reserved
}
