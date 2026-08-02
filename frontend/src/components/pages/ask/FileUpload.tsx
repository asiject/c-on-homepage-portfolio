import { useEffect, useRef, useState } from "react"
import { useIntl } from "react-intl"
import CloseIcon from "@mui/icons-material/Close"
import { Box, Button, Dialog, IconButton } from "@mui/material"
import CommonAlert from "@/components/layout/CommonAlert"
import { askStyles } from "@/components/layout/styles"
import { addTempFiles, FILE_MAX_COUNT, getFileDisplayName, validateImageFile } from "@/utils/fileUtils"
import type { UploadFileItem } from "@/types"

interface FileUploadProps {
  open: boolean
  onClose: () => void
  fileList: UploadFileItem[]
  onFileListChange: (files: UploadFileItem[]) => void
  uploadList: string[]
  onUploadListChange: (ids: string[]) => void
  delFileListRef: React.MutableRefObject<string[]>
  onError?: (message: string) => void
}

/** blob URL 생명주기를 effect에 묶음 (create/revoke 쌍) */
const PreviewThumb = ({ file, alt }: { file: File; alt: string }) => {
  const [url, setUrl] = useState<string | null>(null)

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  if (!url) return null
  return <Box component="img" src={url} alt={alt} />
}

const FileUpload = ({
  open,
  onClose,
  fileList,
  onFileListChange,
  uploadList,
  onUploadListChange,
  delFileListRef,
  onError,
}: FileUploadProps) => {
  const { formatMessage } = useIntl()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [localAlert, setLocalAlert] = useState(false)
  const [localMessage, setLocalMessage] = useState("")

  const showLocalAlert = (msg: string) => {
    setLocalMessage(msg)
    setLocalAlert(true)
  }

  const handleDelete = (item: UploadFileItem) => {
    onFileListChange(fileList.filter(f => f.fileid !== item.fileid))
    delFileListRef.current = [...delFileListRef.current, item.fileid]
    onUploadListChange(uploadList.filter(id => id !== item.fileid))
  }

  const handleFileSelect = async (files: FileList | null) => {
    if (!files) return

    const fileArray = Array.from(files)
    if (fileList.length + fileArray.length > FILE_MAX_COUNT) {
      showLocalAlert("이미지는 5개 까지만 업로드 가능합니다")
      return
    }

    const validFiles: File[] = []
    for (const file of fileArray) {
      const error = validateImageFile(file)
      if (error) {
        showLocalAlert(error)
        continue
      }
      validFiles.push(file)
    }

    if (validFiles.length === 0) return

    await addTempFiles(
      validFiles,
      uploaded => {
        const newItems: UploadFileItem[] = uploaded.map((item, i) => ({
          ...item,
          file: validFiles[i],
        }))
        onFileListChange([...fileList, ...newItems])
        onUploadListChange([...uploadList, ...newItems.map(item => item.fileid)])
      },
      msg => onError?.(msg) ?? showLocalAlert(msg),
    )
  }

  const handleCancel = () => {
    onFileListChange([])
    onUploadListChange([])
    onClose()
  }

  return (
    <>
      <Dialog open={open} onClose={onClose} sx={askStyles.fileWrapper} fullWidth maxWidth="sm">
        <Box sx={{ p: 2 }}>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            multiple
            onChange={e => {
              handleFileSelect(e.target.files)
              e.target.value = ""
            }}
          />
          <Box sx={askStyles.fileButtonGroup}>
            <Button variant="contained" color="coolgray" onClick={() => fileInputRef.current?.click()}>
              {formatMessage({ id: "file.select" })}
            </Button>
            <Button variant="contained" onClick={onClose}>
              {formatMessage({ id: "file.upload" })}
            </Button>
            <Button variant="outlined" onClick={handleCancel}>
              {formatMessage({ id: "file.cancel" })}
            </Button>
          </Box>
          <Box>
            {fileList.map(item => (
              <Box key={item.fileid} sx={askStyles.fileListItem}>
                <Box sx={{ display: "flex", alignItems: "center", flex: 1 }}>
                  {item.file ? (
                    <PreviewThumb file={item.file} alt={item.filename} />
                  ) : item.result ? (
                    <Box component="img" src={item.result} alt={item.filename} />
                  ) : null}
                  <Box>{getFileDisplayName(item)}</Box>
                </Box>
                <IconButton aria-label="파일 삭제" onClick={() => handleDelete(item)}>
                  <CloseIcon />
                </IconButton>
              </Box>
            ))}
          </Box>
        </Box>
      </Dialog>
      <CommonAlert open={localAlert} onClose={() => setLocalAlert(false)} message={localMessage} header="warning" />
    </>
  )
}

export default FileUpload
