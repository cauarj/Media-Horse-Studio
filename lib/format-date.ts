export function formatDate(
  value: Date | string | null | undefined
): string {
  if (value === null || value === undefined || value === "") {
    return "Not available";
  }

  const date = value instanceof Date ? value : new Date(value);

  if (isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString();
}
