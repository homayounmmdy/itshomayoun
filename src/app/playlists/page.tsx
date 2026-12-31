import { SeriesCards } from "@/components/series-cards";

export const metadata = { title: "سری‌ها" };

export default function AllSeriesPage() {
  return (
    <div className="home-anim">
      <h1>سری‌ها</h1>
      <p>نوشته‌هایی که پشت سر هم خوانده می‌شوند، مثل فصل‌های یک کتاب.</p>
      <SeriesCards />
    </div>
  );
}
