export function formatPrice(value?: number) {
  return value?.toLocaleString('en-US') ?? ''
}

export function parsePrice(text: string) {
  const value = text.trim().replaceAll(' ', '')
  if (!value) return undefined
  if (!/^(\d+|\d{1,3}(,\d{3})+)$/.test(value)) return NaN
  const amount = Number(value.replaceAll(',', ''))
  return Number.isSafeInteger(amount) ? amount : NaN
}
