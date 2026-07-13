type CkEditorLoader = {
  file: Promise<File>
  uploadTotal?: number
  uploaded?: number
}

type UploadResponse = {
  files: Array<{ fileid: string; filepath: string }>
  error?: { message: string }
}

export default class FileUploadAdapter {
  loader: CkEditorLoader
  contentFileList: string[]
  setContentFileList: React.Dispatch<React.SetStateAction<string[]>>
  isFaq: boolean
  xhr: XMLHttpRequest | null = null

  constructor(
    loader: CkEditorLoader,
    contentFileList: string[],
    setContentFileList: React.Dispatch<React.SetStateAction<string[]>>,
    isFaq: boolean,
  ) {
    this.loader = loader
    this.contentFileList = contentFileList
    this.setContentFileList = setContentFileList
    this.isFaq = isFaq
  }

  _initRequest() {
    const xhr = (this.xhr = new XMLHttpRequest())
    xhr.open("POST", "/api/v1/file", true)
    xhr.responseType = "json"
  }

  _initListeners(resolve: (value: { default: string }) => void, reject: (reason?: unknown) => void, file: File) {
    const xhr = this.xhr
    if (!xhr) return
    const loader = this.loader
    const genericErrorText = `Couldn't upload file: ${file.name}`

    xhr.addEventListener("error", () => reject(genericErrorText))
    xhr.addEventListener("abort", () => reject())
    xhr.addEventListener("load", () => {
      const response = xhr.response as UploadResponse | null
      if (!response || response.error) {
        return reject(response?.error?.message ?? genericErrorText)
      }
      const uploaded = response.files?.[0]
      if (uploaded) {
        this.setContentFileList(prev => [...prev, uploaded.fileid])
        resolve({ default: `/${uploaded.filepath}` })
      }
    })

    xhr.upload?.addEventListener("progress", evt => {
      if (evt.lengthComputable) {
        loader.uploadTotal = evt.total
        loader.uploaded = evt.loaded
      }
    })
  }

  _sendRequest(file: File) {
    const data = new FormData()
    data.append("file", file)
    data.append("group", "ETC")
    data.append("filetype", "IMAGE")
    data.append("reftype", this.isFaq ? "FAQ" : "ENQUIRY")
    this.xhr?.send(data)
  }

  upload() {
    return this.loader.file.then(
      file =>
        new Promise<{ default: string }>((resolve, reject) => {
          this._initRequest()
          this._initListeners(resolve, reject, file)
          this._sendRequest(file)
        }),
    )
  }

  abort() {
    this.xhr?.abort()
  }
}
