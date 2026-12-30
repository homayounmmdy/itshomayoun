import { ListPage } from "@/components/site/list-page";
import { getPlaylists } from "@/lib/playlist";
import { slugify } from "@/lib/utils";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const playlist = getPlaylists().find((p) => slugify(p.name) === decodeURIComponent(slug));
  return { title: playlist?.name ?? "فهرست" };
}

export default async function PlaylistPage({ params }: Props) {
  const { slug } = await params;
  const playlist = getPlaylists().find((p) => slugify(p.name) === decodeURIComponent(slug));
  if (!playlist) notFound();
  return (
    <ListPage
      back={{ href: "/playlists", label: "همهٔ فهرست‌ها" }}
      kicker={`${playlist.posts.length.toLocaleString("fa")} مقاله`}
      title={playlist.name}
      items={playlist.posts.map((p) => ({ href: p.slug, title: p.title }))}
    />
  );
}
