import { useState } from "react"
import { Button, OutlinedInput } from "@mui/material"
import { Box } from "@mui/system"
import { format } from "date-fns"
import axios from "axios"
import { useRecoilState } from "recoil"
import Error from "../../common/Error"
import Loading from "../../common/Loading"
import ConfirmDialog from "../../common/dialog/Confirm"
import { useUrgentNoticeQuery } from "../../../recoils/urgent/useUrgentQueries"
import { userState } from "../../../recoils/layout"
import type { UrgentNotice } from "@/admin/types"

const Dashboard = () => {
  const { isLoading, isError, data, error } = useUrgentNoticeQuery()
  const [loginUser] = useRecoilState(userState)
  const [open, setOpen] = useState(false)
  const [open2, setOpen2] = useState(false)
  const [notice, setNotice] = useState("")
  const [terminate, setTerminate] = useState("")

  if (isLoading) return <Loading />
  if (isError) {
    console.error("Dashboard error:", error)
    return <Error />
  }

  const noticeMap = data?.map(item => (
    <NoticeItem key={item.noticeid ?? item.createdate} notice={item} />
  ))

  const handleNoticeKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") setOpen(true)
  }

  const handleTerminateKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") setOpen2(true)
  }

  const sendNotice = async () => {
    await axios.post("/api/v1/admin/manager/urgent/notice", {
      userid: loginUser?.userid,
      message: notice,
    })
  }

  const sendTerminate = async () => {
    await axios.post("/api/v1/admin/manager/urgent/terminate", {
      userid: loginUser?.userid,
      message: terminate,
    })
  }

  return (
    <>
      <h1>긴급공지</h1>
      <Box sx={{ ".MuiInputBase-root": { width: "1000px", paddingRight: "0px!important" } }}>
        <OutlinedInput
          onChange={e => setNotice(e.target.value)}
          onKeyDown={handleNoticeKeyDown}
          endAdornment={
            <Button sx={{ width: "100px", height: "60px" }} variant="outlined" onClick={() => setOpen(true)}>
              긴급공지
            </Button>
          }
        />
        {noticeMap}
      </Box>

      <h1>강제종료</h1>
      <Box sx={{ ".MuiInputBase-root": { width: "1000px", paddingRight: "0px!important" } }}>
        <OutlinedInput
          onChange={e => setTerminate(e.target.value)}
          onKeyDown={handleTerminateKeyDown}
          endAdornment={
            <Button sx={{ width: "100px", height: "60px" }} variant="outlined" onClick={() => setOpen2(true)}>
              강제종료
            </Button>
          }
        />
        <ConfirmDialog
          open={open}
          setOpen={setOpen}
          handleOK={sendNotice}
          title="긴급공지발송"
          content={`${notice} \n 발송하시겠습니까?`}
        />
        <ConfirmDialog
          open={open2}
          setOpen={setOpen2}
          handleOK={sendTerminate}
          title="강제종료"
          content={`${terminate} \n 강제종료하시겠습니까?`}
        />
      </Box>
    </>
  )
}

const NoticeItem = ({ notice }: { notice: UrgentNotice }) => {
  const { createdate, message, userid } = notice
  return (
    <Box sx={{ display: "flex", gap: "10px" }}>
      <Box sx={{ width: "500px" }}>{message}</Box>
      <Box>{userid}</Box>
      <Box>{format(new Date(createdate), "yyyy-MM-dd HH:mm:ss")}</Box>
    </Box>
  )
}

export default Dashboard
