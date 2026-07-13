import { beforeEach, describe, expect, it } from "vitest"
import { mockStoreApi, resetMockStore } from "@/admin/mocks/mockStore"

describe("mockStoreApi", () => {
  beforeEach(() => {
    localStorage.clear()
    resetMockStore()
  })

  it("returns seeded menus", () => {
    const menus = mockStoreApi.getMenus()
    expect(menus.length).toBeGreaterThan(0)
    expect(menus[0]).toHaveProperty("menuid")
    expect(menus[0]).toHaveProperty("title")
  })

  it("adds and deletes a notice", () => {
    const before = mockStoreApi.getNotices().length
    const created = mockStoreApi.addNotice({
      title: "테스트 공지",
      content: "<p>본문</p>",
      category: "notice",
      writer: "demo",
    })
    expect(created.noticeid).toBeDefined()
    expect(mockStoreApi.getNotices().length).toBe(before + 1)

    mockStoreApi.deleteNotice(created.noticeid)
    expect(mockStoreApi.getNotices().some(n => n.noticeid === created.noticeid)).toBe(false)
  })

  it("adds a menu with normalized title id", () => {
    const result = mockStoreApi.addMenu({ title: "custom", labelKo: "커스텀", labelEn: "Custom" })
    expect(result.title).toMatch(/^menu\./)
    expect(result.url).toMatch(/^\/admin\//)
  })
})
