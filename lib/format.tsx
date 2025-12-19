export function getInitials(name: string) {
  if (!name) return "";
  const parts = name.trim().split(" ").filter(Boolean);
  if (parts.length === 1) {
    // kalau cuma 1 kata
    return parts[0].substring(0, 2).toUpperCase();
  }
  // ambil dua kata pertama
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function formatDate(
  date: string | Date | null | undefined,
  options?: Intl.DateTimeFormatOptions,
): string {
  if (!date) return "-";

  const parsedDate = typeof date === "string" ? new Date(date) : date;

  // Pastikan valid date
  if (isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleDateString("id-ID", {
    dateStyle: "medium", // bisa 'short' | 'medium' | 'long' | 'full'
    ...options,
  });
}
