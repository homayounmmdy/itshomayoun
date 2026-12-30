/** A story's date in its own language: «۲۸ دی ۱۴۰۵» style for Persian, "December 28, 2026" for English. */
export function storyDate(date: string, lang: "fa" | "en" = "fa"): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString(lang === "en" ? "en-US" : "fa", { year: "numeric", month: "long", day: "numeric" });
}
