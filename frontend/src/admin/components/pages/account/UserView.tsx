import {useIntl} from "react-intl"
import {Box} from "@mui/material"
import type { AdminUser } from "@/admin/types"

interface UserViewProps {
  user: AdminUser | null
}

function UserView({user}: UserViewProps) {
  const {formatMessage} = useIntl()

  const styles = {
    view: {
      "ul, li": {
        margin: 0,
        padding: 0,
        listStyle: "none",
      },
      ".info-box": {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "20px",
      },
      ".info-box li": {
        minWidth: "300px",
        textAlign: "left",
        height: "30px",
        display: "flex",
      },

      ".info-box .header": {
        width: "100px",
      },
    },
  }
  return (
    <Box sx={styles.view}>
      <ul className="info-box">
        <li>
          <div className="header">{formatMessage({id: "account.id"})}</div>
          {/* 이름 */}
          <div>{user?.userid}</div>
        </li>
        <li>
          <div className="header">{formatMessage({id: "account.name"})}</div>
          {/* 이름 */}
          <div>{user?.username}</div>
        </li>
        <li>
          <div className="header">{formatMessage({id: "account.sabun"})}</div>
          {/* 간사번호 */}
          <div>{user?.sabun}</div>
        </li>
        <li>
          <div className="header">{formatMessage({id: "account.phone"})}</div>
          {/* 연락처 */}
          <div>{user?.phone}</div>
        </li>
      </ul>
    </Box>
  )
}

export default UserView
