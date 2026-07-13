import {
  createInitialStore,
  DEMO_USER,
  type MockStore,
  type MockMenu,
  type MockUser,
  type MockRole,
  type MockBlacklist,
  type MockNotice,
  type MockFaq,
  type MockUrgentNotice,
  type MockUrgentTerminate,
  type MockFile,
} from "./mockData"
import { normalizeMenuTitleId, buildMenuUrl } from "../utils/formatMessageId"
import { notifyMenuLocaleUpdate } from "./customLocale"

const STORAGE_KEY = "c-on-portfolio-mock-store"

let store: MockStore | null = null

const loadStore = (): MockStore => {
  if (store) return store

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    store = saved ? (JSON.parse(saved) as MockStore) : createInitialStore()
  } catch {
    store = createInitialStore()
  }

  if (!store.customMessages) {
    store.customMessages = { ko: {}, en: {} }
  }

  return store
}

const persistStore = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

/** Recoil 등에서 freeze된 객체와 공유되지 않도록 복사본 반환 */
const cloneMenu = (menu: MockMenu): MockMenu => ({ ...menu })

export const resetMockStore = () => {
  store = createInitialStore()
  persistStore()
}

export const getMockStore = (): MockStore => loadStore()

type NextIdKey = keyof MockStore["nextIds"]

const nextId = (key: NextIdKey): number => {
  const currentStore = loadStore()
  const id = currentStore.nextIds[key]
  currentStore.nextIds[key] = id + 1
  persistStore()
  return id
}

interface AddMenuBody {
  title: string
  url?: string
  labelKo?: string
  labelEn?: string
  [key: string]: unknown
}

export const mockStoreApi = {
  getMenus: () => loadStore().menus.map(cloneMenu),

  addMenu: (body: AddMenuBody) => {
    const currentStore = loadStore()
    const { labelKo, labelEn, ...menuBody } = body
    const titleId = normalizeMenuTitleId(String(menuBody.title))
    const menuid = nextId("menu")
    const menu: MockMenu = {
      menuid,
      id: menuid,
      useyn: "Y",
      sortno: menuid,
      title: titleId,
      url: menuBody.url || buildMenuUrl(titleId),
    }

    if (labelKo) {
      currentStore.customMessages.ko[titleId] = labelKo
      currentStore.customMessages.en[titleId] = labelEn || labelKo
      notifyMenuLocaleUpdate()
    }

    currentStore.menus.push(menu)
    persistStore()
    return cloneMenu(menu)
  },

  deleteMenu: (menuid: string | number) => {
    const currentStore = loadStore()
    const target = currentStore.menus.find(item => String(item.menuid) === String(menuid))
    if (target?.title) {
      delete currentStore.customMessages.ko[target.title]
      delete currentStore.customMessages.en[target.title]
      notifyMenuLocaleUpdate()
    }
    currentStore.menus = currentStore.menus.filter(item => String(item.menuid) !== String(menuid))
    persistStore()
    return { status: "OK" }
  },

  updateMenuUseyn: (menuid: string | number, useyn: string) => {
    const currentStore = loadStore()
    const index = currentStore.menus.findIndex(item => String(item.menuid) === String(menuid))
    if (index >= 0) {
      currentStore.menus[index] = { ...currentStore.menus[index], useyn }
    }
    persistStore()
    return { status: "OK" }
  },

  getCustomMessages: () => {
    const { customMessages } = loadStore()
    return {
      ko: { ...customMessages.ko },
      en: { ...customMessages.en },
    }
  },

  getMenuByUrl: (url: string) => {
    const normalized = url?.replace(/\/$/, "")
    const menu = loadStore().menus.find(item => item.url?.replace(/\/$/, "") === normalized)
    return menu ? cloneMenu(menu) : null
  },

  getUsers: () => [...loadStore().users],
  getUser: (userid: string) => loadStore().users.find(item => item.userid === userid),

  addUser: (body: Partial<MockUser> & { userid: string }) => {
    const currentStore = loadStore()
    const user: MockUser = {
      username: body.username ?? body.userid,
      phone: body.phone ?? "",
      sabun: body.sabun ?? 0,
      ...body,
      createdate: new Date().toISOString(),
    }
    currentStore.users.push(user)
    persistStore()
    return user
  },

  updateUser: (userid: string, body: Partial<MockUser>) => {
    const currentStore = loadStore()
    const index = currentStore.users.findIndex(item => item.userid === userid)
    if (index < 0) return null
    currentStore.users[index] = { ...currentStore.users[index], ...body }
    persistStore()
    return currentStore.users[index]
  },

  deleteUser: (userid: string) => {
    const currentStore = loadStore()
    currentStore.users = currentStore.users.filter(item => item.userid !== userid)
    persistStore()
    return { status: "OK" }
  },

  getRoles: () => [...loadStore().roles],

  addRole: (body: Partial<MockRole>) => {
    const currentStore = loadStore()
    const roleid = nextId("role")
    const role: MockRole = {
      roleid,
      id: roleid,
      rolename: body.rolename ?? "",
      description: body.description ?? "",
      ...body,
    }
    currentStore.roles.push(role)
    currentStore.roleUsers[roleid] = []
    persistStore()
    return role
  },

  deleteRole: (roleid: string | number) => {
    const currentStore = loadStore()
    currentStore.roles = currentStore.roles.filter(item => String(item.roleid) !== String(roleid))
    delete currentStore.roleUsers[roleid]
    persistStore()
    return { status: "OK" }
  },

  getRoleUsers: (roleid: string | number) => {
    const userids = loadStore().roleUsers[roleid] || []
    return userids.map(userid => {
      const user = loadStore().users.find(item => item.userid === userid) || {
        userid,
        username: userid,
      }
      return { user }
    })
  },

  addRoleUser: (roleid: string | number, uids: string[] = []) => {
    const currentStore = loadStore()
    if (!currentStore.roleUsers[roleid]) currentStore.roleUsers[roleid] = []
    uids.forEach(userid => {
      if (!currentStore.roleUsers[roleid].includes(userid)) {
        currentStore.roleUsers[roleid].push(userid)
      }
    })
    persistStore()
    return { status: "OK" }
  },

  deleteRoleUser: (roleid: string | number, userid: string) => {
    const currentStore = loadStore()
    currentStore.roleUsers[roleid] = (currentStore.roleUsers[roleid] || []).filter(id => id !== userid)
    persistStore()
    return { status: "OK" }
  },

  checkRoleDuplicate: () => ({ status: "ok" }),

  getBlacklist: () => [...loadStore().blacklist],

  addBlacklist: (body: Partial<MockBlacklist>) => {
    const currentStore = loadStore()
    const blacklistid = nextId("blacklist")
    const item: MockBlacklist = {
      blacklistid,
      userid: body.userid ?? "",
      status: body.status ?? "Y",
      startDate: body.startDate ?? new Date().toISOString(),
      endDate: body.endDate ?? null,
      description: body.description ?? "",
      createDate: new Date().toISOString(),
      ...body,
    }
    currentStore.blacklist.push(item)
    persistStore()
    return item
  },

  deleteBlacklist: (blacklistid: string | number) => {
    const currentStore = loadStore()
    currentStore.blacklist = currentStore.blacklist.filter(
      item => String(item.blacklistid) !== String(blacklistid),
    )
    persistStore()
    return { status: "OK" }
  },

  getClientUsers: () => [...loadStore().clientUsers],

  getNotices: () => [...loadStore().notices],
  getNotice: (noticeid: string | number) =>
    loadStore().notices.find(item => String(item.noticeid) === String(noticeid)),

  addNotice: (body: Partial<MockNotice>) => {
    const currentStore = loadStore()
    const noticeid = nextId("notice")
    const now = new Date().toISOString()
    const notice: MockNotice = {
      noticeid,
      title: body.title ?? "",
      writer: body.writer ?? "",
      category: body.category ?? "notice",
      content: body.content ?? "",
      createdate: now,
      updatedate: now,
      ...body,
    }
    currentStore.notices.unshift(notice)
    persistStore()
    return notice
  },

  updateNotice: (noticeid: string | number, body: Partial<MockNotice>) => {
    const currentStore = loadStore()
    const index = currentStore.notices.findIndex(item => String(item.noticeid) === String(noticeid))
    if (index < 0) return null
    currentStore.notices[index] = {
      ...currentStore.notices[index],
      ...body,
      updatedate: new Date().toISOString(),
    }
    persistStore()
    return currentStore.notices[index]
  },

  deleteNotice: (noticeid: string | number) => {
    const currentStore = loadStore()
    currentStore.notices = currentStore.notices.filter(item => String(item.noticeid) !== String(noticeid))
    persistStore()
    return { status: "OK" }
  },

  getFaqs: () => [...loadStore().faqs],
  getFaq: (faqid: string | number) => loadStore().faqs.find(item => String(item.faqid) === String(faqid)),

  addFaq: (body: Partial<MockFaq>) => {
    const currentStore = loadStore()
    const faqid = nextId("faq")
    const faq: MockFaq = {
      faqid,
      question: body.question ?? "",
      answer: body.answer ?? "",
      sortno: body.sortno ?? 1,
      category: body.category ?? "",
      ...body,
    }
    currentStore.faqs.push(faq)
    persistStore()
    return faq
  },

  deleteFaq: (faqid: string | number) => {
    const currentStore = loadStore()
    currentStore.faqs = currentStore.faqs.filter(item => String(item.faqid) !== String(faqid))
    persistStore()
    return { status: "OK" }
  },

  getAsks: () => [...loadStore().asks],
  getAsk: (askid: string | number) => loadStore().asks.find(item => String(item.askid) === String(askid)),

  deleteAsk: (askid: string | number) => {
    const currentStore = loadStore()
    currentStore.asks = currentStore.asks.filter(item => String(item.askid) !== String(askid))
    persistStore()
    return { status: "OK" }
  },

  getUploadList: (refid: string | number): MockFile[] => loadStore().files[String(refid)] || [],

  addFile: () => {
    const fileid = `mock-file-${nextId("file")}`
    return {
      fileid,
      filename: "portfolio-sample.png",
      filepath: "/public/temp/mock",
    }
  },

  getUrgentNotices: () => [...loadStore().urgentNotices],
  getUrgentTerminates: () => [...loadStore().urgentTerminates],

  addUrgentNotice: (body: Partial<MockUrgentNotice>) => {
    const currentStore = loadStore()
    const noticeid = nextId("urgentNotice")
    const item: MockUrgentNotice = {
      noticeid,
      userid: body.userid ?? "",
      message: body.message ?? "",
      createdate: new Date().toISOString(),
      ...body,
    }
    currentStore.urgentNotices.unshift(item)
    persistStore()
    return { status: "OK", stub: true, data: item }
  },

  addUrgentTerminate: (body: Partial<MockUrgentTerminate>) => {
    const currentStore = loadStore()
    const terminateid = nextId("urgentTerminate")
    const item: MockUrgentTerminate = {
      terminateid,
      userid: body.userid ?? "",
      message: body.message ?? "",
      createdate: new Date().toISOString(),
      ...body,
    }
    currentStore.urgentTerminates.unshift(item)
    persistStore()
    return { status: "OK", stub: true, data: item }
  },

  login: ({ email, username }: { email: string; username?: string }) => {
    const currentStore = loadStore()
    const existing = currentStore.users.find(item => item.userid === email)
    if (existing) return existing

    const user: MockUser = {
      userid: email,
      username: username || email.split("@")[0],
      phone: "",
      sabun: 0,
      createdate: new Date().toISOString(),
    }
    currentStore.users.push(user)
    persistStore()
    return user
  },

  refreshToken: (refresh_token: string) => ({
    refresh_token,
    access_token: "mock-access-token",
    id_token: "mock-id-token",
    token_type: "Bearer",
  }),

  getDemoUser: () => DEMO_USER,
}
