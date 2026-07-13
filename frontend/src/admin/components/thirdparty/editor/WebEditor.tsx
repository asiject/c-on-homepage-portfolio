import { useEffect, useState, type Dispatch, type Ref, type SetStateAction } from "react"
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
  const [_content, _setContent] = useState<string | null>(null)
  const [flag, setFlag] = useState(true)
  let fileFlag = false

  useEffect(() => {
    if (content === "") {
      _setContent("")
    }
    if (content && flag) {
      _setContent(content)
      setFlag(false)
    }
  }, [content, flag])

  return (
    <Box sx={size === 80 ? { ".ck-content": { minHeight: 80 } } : { ".ck-content": { minHeight: "300px" } }}>
      <CKEditor
        editor={ClassicEditor}
        config={editorConfiguration}
        data={_content}
        ref={textFocus}
        onReady={(editor: CKEditorInstance) => {
          const fileRepo = editor.plugins.get("FileRepository")
          fileRepo.createUploadAdapter = (loader: unknown) =>
            new FileUploadAdapter(
              loader as { file: Promise<File> },
              contentFileList,
              setContentFileList,
              isFaq,
            )

          editor.editing.view.document.on("clipboardInput", async (_evt, data) => {
            const dataTransfer = data.dataTransfer as { files: File[] } | undefined
            if (!dataTransfer || dataTransfer.files.length === 0) return

            const fd = new FormData()
            fd.append("file", dataTransfer.files[0])
            fd.append("filetype", "IMAGE")
            fd.append("reftype", isFaq ? "FAQ" : "ENQUIRY")
            fileFlag = true

            await addTempFiles(fd, (result: unknown[]) => {
              const files = result as Array<{ fileid: string | number; filepath: string }>
              if (!files[0]) return
              setClipTempGroupList(prev => [
                ...prev,
                { fileid: files[0].fileid, filepath: `/${files[0].filepath}` },
              ])
            })
          })

          editor.editing.view.document.on("imageLoaded", async (_evt, data) => {
            const path = data.path as Array<{ src?: string }> | undefined
            const originlink = path?.[0]?.src ?? ""
            if (
              fileFlag &&
              originlink.indexOf("data:image") < 0 &&
              originlink.indexOf("/public/temp/") < 0
            ) {
              fileFlag = false
              setClipTempImageList(prev => [...prev, { originlink }])
            }
          })
        }}
        onChange={(_event, editor) => {
          setContent(editor.getData())
        }}
      />
    </Box>
  )
}
