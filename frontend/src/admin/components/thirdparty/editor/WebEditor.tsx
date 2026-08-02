import { useEffect, useRef, useState, type Dispatch, type Ref, type SetStateAction } from "react"
import ClassicEditor from "ckeditor5-custom-build/build/ckeditor"
import { CKEditor, type CKEditorInstance } from "@ckeditor/ckeditor5-react"
import { Box } from "@mui/material"
import FileUploadAdapter from "./FileUploadAdapter"
import { addTempFiles } from "../../../utils/FileUtils"

interface ClipTempFile {
  fileid: string | number
  filepath: string
}

interface ClipTempImage {
  originlink: string
}

interface WebEditorProps {
  content: string
  setContent: Dispatch<SetStateAction<string>>
  size?: number
  textFocus?: Ref<unknown>
  contentFileList: string[]
  setContentFileList: Dispatch<SetStateAction<string[]>>
  setClipTempGroupList: Dispatch<SetStateAction<ClipTempFile[]>>
  setClipTempImageList: Dispatch<SetStateAction<ClipTempImage[]>>
  isFaq?: boolean
}

type EditorDocHandler = (evt: unknown, data: Record<string, unknown>) => void

const editorConfiguration = {
  toolbar: [
    "bold",
    "italic",
    "|",
    "bulletedList",
    "numberedList",
    "insertTable",
    "|",
    "imageUpload",
    "mediaEmbed",
    "|",
    "alignment:left",
    "alignment:center",
    "alignment:right",
    "alignment:justify",
    "link",
  ],
}

export default function WebEditor({
  content,
  setContent,
  size,
  textFocus,
  contentFileList,
  setContentFileList,
  setClipTempGroupList,
  setClipTempImageList,
  isFaq = false,
}: WebEditorProps) {
  const [editor, setEditor] = useState<CKEditorInstance | null>(null)
  const [editorHtml, setEditorHtml] = useState(content)
  const [seeded, setSeeded] = useState(Boolean(content))
  const fileFlagRef = useRef(false)

  // prop → 초기 HTML (렌더 중 조정, ref 미사용)
  if (content === "" && editorHtml !== "") {
    setEditorHtml("")
    setSeeded(false)
  } else if (content && !seeded) {
    setEditorHtml(content)
    setSeeded(true)
  }

  useEffect(() => {
    if (!editor) return

    const doc = editor.editing.view.document

    const onClipboardInput: EditorDocHandler = async (_evt, data) => {
      const dataTransfer = data.dataTransfer as { files: File[] } | undefined
      if (!dataTransfer || dataTransfer.files.length === 0) return

      const fd = new FormData()
      fd.append("file", dataTransfer.files[0])
      fd.append("filetype", "IMAGE")
      fd.append("reftype", isFaq ? "FAQ" : "ENQUIRY")
      fileFlagRef.current = true

      await addTempFiles(fd, (result: unknown[]) => {
        const files = result as Array<{ fileid: string | number; filepath: string }>
        if (!files[0]) return
        setClipTempGroupList(prev => [
          ...prev,
          { fileid: files[0].fileid, filepath: `/${files[0].filepath}` },
        ])
      })
    }

    const onImageLoaded: EditorDocHandler = async (_evt, data) => {
      const path = data.path as Array<{ src?: string }> | undefined
      const originlink = path?.[0]?.src ?? ""
      if (
        fileFlagRef.current &&
        originlink.indexOf("data:image") < 0 &&
        originlink.indexOf("/public/temp/") < 0
      ) {
        fileFlagRef.current = false
        setClipTempImageList(prev => [...prev, { originlink }])
      }
    }

    doc.on("clipboardInput", onClipboardInput)
    doc.on("imageLoaded", onImageLoaded)

    return () => {
      doc.off("clipboardInput", onClipboardInput)
      doc.off("imageLoaded", onImageLoaded)
    }
  }, [editor, isFaq, setClipTempGroupList, setClipTempImageList])

  return (
    <Box sx={size === 80 ? { ".ck-content": { minHeight: 80 } } : { ".ck-content": { minHeight: "300px" } }}>
      <CKEditor
        editor={ClassicEditor}
        config={editorConfiguration}
        data={editorHtml}
        ref={textFocus}
        onReady={(readyEditor: CKEditorInstance) => {
          const fileRepo = readyEditor.plugins.get("FileRepository")
          fileRepo.createUploadAdapter = (loader: unknown) =>
            new FileUploadAdapter(
              loader as { file: Promise<File> },
              contentFileList,
              setContentFileList,
              isFaq,
            )
          setEditor(readyEditor)
        }}
        onChange={(_event, readyEditor) => {
          setContent(readyEditor.getData())
        }}
      />
    </Box>
  )
}
