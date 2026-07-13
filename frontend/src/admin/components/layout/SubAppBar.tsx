import { type ReactNode } from "react"
import { Box } from "@mui/system"

interface SubAppBarProps {
  children?: ReactNode
}

export default function SubAppBar({ children }: SubAppBarProps) {
  const styles = {
    subAppBar: {
      ".MuiBreadcrumbs-separator": {
        margin: "0px",
      },
    },
  }

  return <Box sx={styles.subAppBar}>{children}</Box>
}
