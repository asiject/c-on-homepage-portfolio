import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft"
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight"
import { IconButton } from "@mui/material"
import type { CustomArrowProps } from "react-slick"

export const SliderPrevArrow = ({ className, style, onClick }: CustomArrowProps) => (
  <IconButton
    className={className}
    style={style}
    onClick={onClick}
    aria-label="이전 슬라이드"
    sx={{ position: "absolute", zIndex: 100, borderRadius: "50%", bgcolor: "#FFF" }}
  >
    <KeyboardArrowLeftIcon />
  </IconButton>
)

export const SliderNextArrow = ({ className, style, onClick }: CustomArrowProps) => (
  <IconButton
    className={className}
    style={style}
    onClick={onClick}
    aria-label="다음 슬라이드"
    sx={{ position: "absolute", zIndex: 100, borderRadius: "50%", bgcolor: "#FFF" }}
  >
    <KeyboardArrowRightIcon />
  </IconButton>
)
