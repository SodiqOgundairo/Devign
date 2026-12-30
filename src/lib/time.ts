/** 9:05 AM, or 09:05. */
export function formatDisplay(hour: number, minute: number, use24: boolean): string {
  const two = (n: number) => String(n).padStart(2, "0");
  if (use24) return `${two(hour)}:${two(minute)}`;
  return `${hour % 12 || 12}:${two(minute)} ${hour >= 12 ? "PM" : "AM"}`;
}
