export function formatDate(value: Date | number | string, pattern = 'YYYY-MM-DD HH:mm:ss'): string {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n: number): string => String(n).padStart(2, '0')
  const tokens: Record<string, string> = {
    YYYY: String(date.getFullYear()),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
  }
  return pattern.replace(/YYYY|MM|DD|HH|mm|ss/g, (token) => tokens[token] ?? token)
}

export function formatNumber(value: number, maximumFractionDigits = 2): string {
  return value.toLocaleString('zh-CN', { maximumFractionDigits })
}

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB'] as const
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const unit = units[exponent] ?? 'B'
  return `${valueToFixed(bytes / 1024 ** exponent, exponent === 0 ? 0 : 2)} ${unit}`
}

function valueToFixed(value: number, digits: number): string {
  return value.toFixed(digits)
}
