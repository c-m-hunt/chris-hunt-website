/** Shared display helpers. Dates use en-GB so the site reads the same everywhere. */

export function formatNumber(value: number | null | undefined): string {
  return value == null ? '—' : value.toLocaleString('en-GB')
}

export function formatDecimal(value: number | null | undefined, fallback = '—'): string {
  return value == null ? fallback : value.toFixed(2)
}

export function plural(count: number, one: string, many = `${one}s`): string {
  return `${formatNumber(count)} ${count === 1 ? one : many}`
}

export function formatDate(iso: string, options?: Intl.DateTimeFormatOptions): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString(
    'en-GB',
    options ?? { day: 'numeric', month: 'short', year: 'numeric' },
  )
}
