declare module "secure-web-storage" {
  interface SecureStorageOptions {
    hash: (key: string) => string
    encrypt: (data: string) => string
    decrypt: (data: string) => string
  }

  export default class SecureStorage {
    constructor(storage: Storage, options: SecureStorageOptions)
    setItem(key: string, value: unknown): void
    getItem(key: string): unknown
    removeItem(key: string): void
  }
}
