import CryptoJS from "crypto-js"
import SecureStorageLib from "secure-web-storage"

/** 클라이언트 sessionStorage 난독화용 키 (브라우저 번들에 포함됨 — 진짜 비밀값 아님) */
const STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY

if (!STORAGE_KEY) {
  console.warn("[SecureStorage] VITE_STORAGE_KEY가 설정되지 않았습니다.")
}

const secureStorage = new SecureStorageLib(sessionStorage, {
  hash(key: string) {
    return CryptoJS.SHA256(key + STORAGE_KEY).toString()
  },
  encrypt(data: string) {
    return CryptoJS.AES.encrypt(data, STORAGE_KEY).toString()
  },
  decrypt(data: string) {
    return CryptoJS.AES.decrypt(data, STORAGE_KEY).toString(CryptoJS.enc.Utf8)
  },
})

export default secureStorage
