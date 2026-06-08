export function formatXlm(value: string | number): string {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "0.00 XLM";
  return `${parsed.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 7
  })} XLM`;
}

export function formatDate(value: string): string {
  if (!value) return "Not set";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

export function sumAmounts(items: Array<{ amount: string }>): number {
  return items.reduce((total, item) => total + Number(item.amount || 0), 0);
}

export function clampAmount(value: number): number {
  return Math.max(0, Number.isFinite(value) ? value : 0);
}
