/**
 * Formats a Date as `YYYY-MM-DD` using local calendar fields for monospace UI labels.
 */
export function formatMonoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
