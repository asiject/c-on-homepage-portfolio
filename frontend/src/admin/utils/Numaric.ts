export function numberFormat(value: string | number): string {
  const regexp = /\B(?=(\d{3})+(?!\d))/g
  return String(value).replace(regexp, ",") + "원"
}
