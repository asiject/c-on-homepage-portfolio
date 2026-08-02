import { type ReactNode } from "react"
import { Box } from "@mui/system"

interface SubAppBarProps {
  children?: ReactNode
}

const styles = {
  subAppBar: {
    ".MuiBreadcrumbs-separator": {
      margin: "0px",
    },
  },
}

export default function SubAppBar({ children }: SubAppBarProps) {
  return <Box sx={styles.subAppBar}>{children}</Box>
}
