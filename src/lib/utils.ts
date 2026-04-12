export function getYear(dateString?: string | null): string {
  if (!dateString) return "Unknown";
  return dateString.slice(0, 4);
}

export function formatDate(dateString?: string | null): string {
  if (!dateString) return "Unknown release date";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown release date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatRuntime(minutes?: number | null): string {
  if (!minutes || minutes <= 0) return "N/A";

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;

  return `${hours}h ${mins}m`;
}

export function formatVoteAverage(value?: number | null): string {
  if (typeof value !== "number") return "N/A";
  return value.toFixed(1);
}

export function truncateText(text: string, maxLength = 160): string {
  if (!text) return "";
  if (text.length <= maxLength) return text;

  return `${text.slice(0, maxLength).trimEnd()}…`;
}
