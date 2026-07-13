import { describe, expect, it } from "vitest"
import { getFieldErrorMessage, toSafeString } from "@/admin/utils/formHelpers"
import {
  buildMenuUrl,
  normalizeMenuTitleId,
  isCustomMenuUrl,
} from "@/admin/utils/formatMessageId"
import formatRelativeDate from "@/admin/utils/formatDate"
import { noticeFilter, userFilter } from "@/admin/utils/FilterCondition"

describe("formHelpers", () => {
  it("getFieldErrorMessage reads message", () => {
    expect(getFieldErrorMessage(undefined)).toBeUndefined()
    expect(getFieldErrorMessage("required")).toBe("required")
    expect(getFieldErrorMessage({ message: "필수" } as never)).toBe("필수")
  })

  it("toSafeString converts safely", () => {
    expect(toSafeString(null)).toBe("")
    expect(toSafeString(12)).toBe("12")
  })
})

describe("formatMessageId", () => {
  it("normalizeMenuTitleId prefixes menu.", () => {
    expect(normalizeMenuTitleId("notice")).toBe("menu.notice")
    expect(normalizeMenuTitleId("menu.faq")).toBe("menu.faq")
    expect(normalizeMenuTitleId("")).toBe("")
  })

  it("buildMenuUrl builds admin path", () => {
    expect(buildMenuUrl("notice")).toBe("/admin/notice")
  })

  it("isCustomMenuUrl detects custom routes", () => {
    expect(isCustomMenuUrl("/admin/notice")).toBe(false)
    expect(isCustomMenuUrl("/admin/custom-page")).toBe(true)
  })
})

describe("FilterCondition", () => {
  it("userFilter matches keyword fields", () => {
    const list = [
      { userid: "a1", username: "Kim", phone: "010", sabun: 1 },
      { userid: "b2", username: "Lee", phone: "011", sabun: 2 },
    ]
    expect(userFilter({ list, keyword: "Kim" })).toHaveLength(1)
    expect(userFilter({ list })).toEqual(list)
  })

  it("noticeFilter matches title", () => {
    const list = [
      { category: "notice", title: "점검", writer: "admin" },
      { category: "event", title: "이벤트", writer: "admin" },
    ]
    expect(noticeFilter({ list, keyword: "점" })).toHaveLength(1)
  })
})

describe("formatRelativeDate", () => {
  it("returns 방금 전 for recent timestamps", () => {
    expect(formatRelativeDate(new Date())).toBe("방금 전")
  })
})
