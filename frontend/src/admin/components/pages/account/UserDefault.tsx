import { useIntl } from "react-intl"
import { Avatar } from "@mui/material"
import type { AdminUser } from "@/admin/types"

interface UserDefaultProps {
  user: AdminUser | null
}

function UserDefualt({ user: _user }: UserDefaultProps) {
  const intl = useIntl()
  return (
    <>
      <div className="avatar">
        <Avatar sx={{ width: 150, height: 150 }} />
      </div>
      <ul className="info-box">
        <li>
          <div className="no_data">
            {intl.formatMessage({ id: "common.nodata" })}
          </div>
          {/* 데이터가 없습니다 */}
        </li>
      </ul>
    </>
  )
}

export default UserDefualt
