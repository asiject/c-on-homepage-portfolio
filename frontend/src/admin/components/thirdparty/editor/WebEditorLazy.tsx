import { lazy, Suspense, type ComponentProps } from "react"
import { Box, CircularProgress } from "@mui/material"

const WebEditorInner = lazy(() => import("./WebEditor"))

type WebEditorProps = ComponentProps<typeof WebEditorInner>

/** CKEditor 번들 지연 로딩 래퍼 */
export default function WebEditorLazy(props: WebEditorProps) {
  return (
    <Suspense
      fallback={
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }} role="status" aria-label="editor loading">
          <CircularProgress size={32} />
        </Box>
      }
    >
      <WebEditorInner {...props} />
    </Suspense>
  )
}
