import { describe, expect, it } from "vitest"
import { escapeHtml, sanitizeHtml, unescapeHtml } from "@/utils/xssFilter"

describe("xssFilter", () => {
  it("escapeHtml escapes tags and newlines", () => {
    expect(escapeHtml('<script>alert(1)</script>\n')).toContain("&lt;script&gt;")
    expect(escapeHtml('<b>ok</b>')).toBe("&lt;b&gt;ok&lt;/b&gt;")
  })

  it("unescapeHtml restores escaped tags", () => {
    expect(unescapeHtml("&lt;p&gt;hi&lt;/p&gt;")).toBe("<p>hi</p>")
  })

  it("sanitizeHtml strips script tags", () => {
    const dirty = '&lt;p&gt;safe&lt;/p&gt;&lt;script&gt;alert(1)&lt;/script&gt;'
    const clean = sanitizeHtml(dirty)
    expect(clean).toContain("safe")
    expect(clean.toLowerCase()).not.toContain("<script")
  })

  it("escapeHtml handles nullish", () => {
    expect(escapeHtml(null)).toBe("")
    expect(escapeHtml(undefined)).toBe("")
  })
})
