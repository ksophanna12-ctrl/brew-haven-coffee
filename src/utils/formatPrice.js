// Parses a price value that may come from Firestore as a string like "$4.20"
// or already as a number, and returns a clean numeric value.
export function parsePrice(value) {
  if (typeof value === "number") return value
  if (typeof value === "string") {
    const cleaned = value.replace(/[^0-9.]/g, "")
    const parsed = parseFloat(cleaned)
    return Number.isNaN(parsed) ? 0 : parsed
  }
  return 0
}

export function formatPrice(value) {
  return `$${parsePrice(value).toFixed(2)}`
}
