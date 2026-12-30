import { ListPage } from "@/components/site/list-page";
import { getPosts } from "@/lib/get-posts";
import { formatDate } from "@/lib/format-date";
import { getTags } from "@/lib/get-tags";
import type { Metadata } from "next";

type TagPageParams = {
  tag: string;
};

type TagPageProps = {
  params: Promise<TagPageParams>;
};

export async function generateMetadata(props: TagPageProps): Promise<Metadata> {
  const params = await props.params;
  return {
    title: `پست با تگ "${decodeURIComponent(params.tag)}"`,
  };
}

export async function generateStaticParams(): Promise<TagPageParams[]> {
  const allTags = await getTags();
  return [...new Set(allTags)].map((item) => ({ tag: item.name }));
}

export default async function TagPage(props: TagPageProps) {
  const params = await props.params;
  const decodedTag = decodeURIComponent(params.tag);
  const posts = await getPosts({ tags: [decodedTag] });
  return (
    <ListPage
      back={{ href: "/posts", label: "آرشیو فنی" }}
      kicker={`${posts.length.toLocaleString("fa")} مقاله با تگ`}
      title={`#${decodedTag}`}
      items={posts.map((p) => ({ href: p.route, title: p.title, note: formatDate(p.frontMatter.date) ?? undefined }))}
    />
  );
}
