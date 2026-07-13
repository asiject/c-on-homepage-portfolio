import { Box } from "@mui/material"
import { homeStyles, layoutStyles } from "@/components/layout/styles"

/** 정적 UI — stable key 사용 (react-doctor) */
const APP_STORE_LETTERS = [
  { id: "app-a", char: "A" },
  { id: "app-p1", char: "P" },
  { id: "app-p2", char: "P" },
  { id: "app-space", char: " " },
  { id: "app-s", char: "S" },
  { id: "app-t", char: "T" },
  { id: "app-o", char: "O" },
  { id: "app-r", char: "R" },
  { id: "app-e", char: "E" },
] as const

const PLAY_STORE_LETTERS = [
  { id: "play-p", char: "P" },
  { id: "play-l", char: "L" },
  { id: "play-a", char: "A" },
  { id: "play-y", char: "Y" },
  { id: "play-space", char: " " },
  { id: "play-s", char: "S" },
  { id: "play-t", char: "T" },
  { id: "play-o", char: "O" },
  { id: "play-r", char: "R" },
  { id: "play-e", char: "E" },
] as const

const renderLetters = (items: readonly { id: string; char: string }[]) =>
  items.map(({ id, char }) => (
    <Box key={id} component="span">
      {char === " " ? "\u00A0" : char}
    </Box>
  ))

const Download = () => (
  <Box sx={layoutStyles.container}>
    <Box sx={homeStyles.downloadBox}>
      <Box component="ul">
        <Box component="li">
          <Box component="ul">
            <Box component="li">
              <Box component="img" src="/img/app_store.webp" alt="Apple App Store" />
            </Box>
            <Box component="li">{renderLetters(APP_STORE_LETTERS)}</Box>
            <Box component="li" className="between">
              <Box component="img" src="/img/qr_app_store.webp" alt="Apple App Store QR" />
            </Box>
          </Box>
        </Box>
        <Box component="li">
          <Box component="ul">
            <Box component="li">
              <Box component="img" src="/img/play_store.webp" alt="Google Play Store" />
            </Box>
            <Box component="li">{renderLetters(PLAY_STORE_LETTERS)}</Box>
            <Box component="li">
              <Box component="img" src="/img/qr_play_store.webp" alt="Google Play Store QR" />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  </Box>
)

export default Download
