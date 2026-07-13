import CryptoJS from "crypto-js"
import SecureStorageLib from "secure-web-storage"

const SECRET_KEY = "cccvlm1212"

const secureStorage = new SecureStorageLib(localStorage, {
  hash(key: string) {
    return CryptoJS.SHA256(key + SECRET_KEY).toString()
  },
  encrypt(data: string) {
    return CryptoJS.AES.encrypt(data, SECRET_KEY).toString()
  },
  decrypt(data: string) {
    return CryptoJS.AES.decrypt(data, SECRET_KEY).toString(CryptoJS.enc.Utf8)
  },
})

export default secureStorage
