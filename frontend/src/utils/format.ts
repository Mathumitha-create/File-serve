export function money(value: string | number | null | undefined, compact = true) {
  if (value == null || !Number.isFinite(Number(value))) return 'Not available'
  const n = Number(value), abs = Math.abs(n), sign = n < 0 ? '−' : ''
  if (!compact) return `${sign}₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(abs)}`
  if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Cr`
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} L`
  return `${sign}₹${abs.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
}
export const percent = (value: string | null | undefined) => value == null ? 'Not available' : `${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}%`
export const dateLabel = (value: string | null) => value ? new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Date unavailable'
export const humanize = (value: string) => value.replaceAll('_', ' ')
