import React from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {createBrowserHistory} from "history";
import queryString from "query-string";
import secureStorage from "./utils/SecureStorage";
import {parseJwt} from "./utils/JwtUtils";
import axios from "axios";
import {userState} from "./recoils/layout";
import {useRecoilState} from "recoil";

export default function Check() {
  const location = useLocation();
  const navigate = useNavigate();
  const history = createBrowserHistory();
  const [loginUser, setLoginUser] = useRecoilState(userState);

  const {token} = queryString.parse(location.search);
  if (!token) {
    navigate("/admin");
    return;
  }
  // console.log("JSON.parse(token) >", JSON.parse(token));
  const {id_token, access_token, refresh_token, token_type} = JSON.parse(token);
  secureStorage.setItem("token", {id_token, access_token, refresh_token, token_type});
  history.replace("", "");
  if (id_token) {
    setToken(id_token, refresh_token);
  }

  async function setToken(id_token, refresh_token) {
    const {email, name} = parseJwt(id_token);
    const headers = {authorization: `Bear ${id_token}`};
    const {data} = await axios.post("/api/v1/login", {email, username: name, refresh_token: refresh_token}, {headers});
    if (loginUser == null) {
      setLoginUser(data);
    }
    secureStorage.setItem("#user", data);

    navigate("/admin/dashboard");
  }
  return <div>Please Wait...</div>;
}
