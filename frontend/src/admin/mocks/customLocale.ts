export const MENU_LOCALE_EVENT = "menu-locale-updated"

export const notifyMenuLocaleUpdate = () => {
  window.dispatchEvent(new Event(MENU_LOCALE_EVENT))
}
