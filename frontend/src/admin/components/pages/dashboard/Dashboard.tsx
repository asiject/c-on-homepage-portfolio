import { useState } from "react"
import { Button, OutlinedInput, Typography } from "@mui/material"
import { Box } from "@mui/system"
import { format } from "date-fns"
import axios from "axios"
import { useRecoilState } from "recoil"
import Error from "../../common/Error"
import Loading from "../../common/Loading"
import ConfirmDialog, { openConfirm } from "../../common/dialog/Confirm"
import { useUrgentNoticeQuery } from "../../../recoils/urgent/useUrgentQueries"
import { userState } from "../../../recoils/layout"
import { softSlate } from "@/admin/theme/softSlate"
import type { UrgentNotice } from "@/admin/types"

const sectionLabelSx = {
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: "0.04em",
  textTransform: "uppercase" as const,
  color: softSlate.muted,
  mb: 1.25,
}

const panelSx = {
  mb: 3.5,
  maxWidth: 960,
}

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

  const noticeCount = data?.length ?? 0

  const handleNoticeKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") openConfirm(setOpen)
  }

  const handleTerminateKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") openConfirm(setOpen2)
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
    <Box sx={{ maxWidth: 960 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 1.5,
          mb: 3,
        }}
      >
        <StatCard label="긴급공지" value={String(noticeCount)} />
        <StatCard label="상태" value="운영중" />
        <StatCard label="계정" value={loginUser?.username ?? "—"} />
      </Box>

      <Box sx={panelSx}>
        <Typography sx={sectionLabelSx}>긴급공지</Typography>
        <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
          <OutlinedInput
            fullWidth
            placeholder="긴급공지 메시지를 입력하세요"
            value={notice}
            onChange={e => setNotice(e.target.value)}
            onKeyDown={handleNoticeKeyDown}
            sx={{ flex: 1, minWidth: 220 }}
            endAdornment={
              <Button
                variant="contained"
                color="primary"
                onClick={() => openConfirm(setOpen)}
                sx={{ ml: 1, height: 40, px: 2, whiteSpace: "nowrap" }}
              >
                긴급공지
              </Button>
            }
          />
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {data?.map(item => (
            <NoticeItem key={item.noticeid ?? item.createdate} notice={item} />
          ))}
          {!data?.length && (
            <Box
              sx={{
                p: 2,
                border: `1px solid ${softSlate.border}`,
                borderRadius: `${softSlate.radius}px`,
                backgroundColor: softSlate.surface,
                color: softSlate.muted,
                fontSize: 13.5,
              }}
            >
              등록된 긴급공지가 없습니다.
            </Box>
          )}
        </Box>
      </Box>

      <Box sx={panelSx}>
        <Typography sx={sectionLabelSx}>강제종료</Typography>
        <OutlinedInput
          fullWidth
          placeholder="강제종료 사유"
          value={terminate}
          onChange={e => setTerminate(e.target.value)}
          onKeyDown={handleTerminateKeyDown}
          endAdornment={
            <Button
              variant="contained"
              color="warning"
              onClick={() => openConfirm(setOpen2)}
              sx={{ ml: 1, height: 40, px: 2, whiteSpace: "nowrap" }}
            >
              강제종료
            </Button>
          }
        />
      </Box>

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
  )
}

const StatCard = ({ label, value }: { label: string; value: string }) => (
  <Box
    sx={{
      p: "14px 16px",
      backgroundColor: softSlate.surface,
      border: `1px solid ${softSlate.border}`,
      borderRadius: `${softSlate.radiusLg}px`,
    }}
  >
    <Box sx={{ fontSize: 11, fontWeight: 600, color: softSlate.muted }}>{label}</Box>
    <Box sx={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", mt: 0.5, color: softSlate.ink }}>
      {value}
    </Box>
  </Box>
)

const NoticeItem = ({ notice }: { notice: UrgentNotice }) => {
  const { createdate, message, userid } = notice
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 1.5,
        p: "12px 14px",
        backgroundColor: softSlate.surface,
        border: `1px solid ${softSlate.border}`,
        borderRadius: `${softSlate.radius}px`,
      }}
    >
      <Box>
        <Box sx={{ fontWeight: 500, color: softSlate.ink }}>{message}</Box>
        <Box sx={{ fontSize: 11, color: softSlate.muted, mt: 0.5 }}>
          {format(new Date(createdate), "yyyy-MM-dd HH:mm:ss")} · {userid}
        </Box>
      </Box>
    </Box>
  )
}

export default Dashboard
