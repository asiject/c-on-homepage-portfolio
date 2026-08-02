declare module "ckeditor5-custom-build/build/ckeditor" {
  const ClassicEditor: unknown
  export default ClassicEditor
}

declare module "@ckeditor/ckeditor5-react" {
  import type { ComponentType, Ref } from "react"

  export interface CKEditorProps {
    editor: unknown
    config?: Record<string, unknown>
    data?: string | null
    disabled?: boolean
    onReady?: (editor: CKEditorInstance) => void
    onChange?: (event: unknown, editor: CKEditorInstance) => void
    onBlur?: (event: unknown, editor: CKEditorInstance) => void
    onFocus?: (event: unknown, editor: CKEditorInstance) => void
  }

  export interface CKEditorInstance {
    getData: () => string
    plugins: {
      get: (name: string) => {
        createUploadAdapter?: (loader: unknown) => unknown
      }
    }
    editing: {
      view: {
        document: {
          on: (event: string, callback: (evt: unknown, data: Record<string, unknown>) => void) => void
          off: (event: string, callback: (evt: unknown, data: Record<string, unknown>) => void) => void
        }
      }
    }
  }

  export const CKEditor: ComponentType<CKEditorProps & { ref?: Ref<unknown> }>
}
