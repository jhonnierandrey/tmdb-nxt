/** Today's date in UTC as YYYY-MM-DD, the format TMDB uses. */
export function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDays(date: string, days: number): string {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

/** A movie without a date counts as upcoming unless TMDB marks it Released. */
export function isUpcoming(
  movie: { release_date?: string | null; status?: string },
  today = getToday(),
): boolean {
  if (!movie.release_date) return movie.status !== "Released";
  return movie.release_date > today;
}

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
    timeZone: "UTC",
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

/** Google search for a person. The role helps to tell namesakes apart. */
export function getPersonSearchUrl(name: string, role: string): string {
  const query = new URLSearchParams({ q: `${name} ${role}` });
  return `https://www.google.com/search?${query}`;
}

export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words;

  return letters
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase();
}
