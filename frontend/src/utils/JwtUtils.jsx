export function parseJwt(token) {
  let base64Url = token.split(".")[1];
  let base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  let jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map(function (c) {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join(""),
  );
  return JSON.parse(jsonPayload);
}
export function checkExpiredToken(id_token) {
  const {exp} = parseJwt(id_token);
  const now = new Date();
  return String(now.getTime()) > String(exp);
}

export function refreshToken() {
  // const {exp} = parseJwt(id_token);
  // const now = new Date();
  // console.log(now.getTime(), exp, String(now.getTime()) > String(exp));
}
