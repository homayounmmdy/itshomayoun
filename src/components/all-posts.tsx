import fixRTL from "rtl-text-tools";
import { getPosts } from "@/lib/get-posts";
import { getPlaylists, readingMinutesFor } from "@/lib/playlist";
import { PostsBrowser, type BrowsePost } from "@/components/posts-browser";

/** Server side of the posts page: gathers every post for the browser. */
export default async function AllPosts() {
  const posts = await getPosts();
  const series = getPlaylists().sort((a, b) => b.posts.length - a.posts.length);
  const seriesOf = new Map(series.flatMap((s) => s.posts.map((p) => [p.slug, s.name] as const)));
  const data: BrowsePost[] = posts.map((p) => ({
    route: p.route, title: fixRTL(p.title, "persian"), date: String(p.frontMatter.date ?? ""),
    series: seriesOf.get(p.route), tags: p.frontMatter.tags ?? [], minutes: readingMinutesFor(p.route),
  }));
  return <PostsBrowser posts={data} series={series.map((s) => s.name)} />;
}
