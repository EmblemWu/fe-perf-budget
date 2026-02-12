export function toCompactJson(value: unknown) {
  return JSON.stringify(value, null, 2)
}
