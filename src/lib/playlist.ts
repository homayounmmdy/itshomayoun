import fg from "fast-glob";
import matter from "gray-matter";
import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "content");
const WITHOUT_PLAYLIST_NUMBER = 999999999999999 // To keep it in bottom

export type Post = {
  title: string;
  slug: string;
  playlist: string;
  playlistOrder: number;
  /** Minutes to read, at about 200 words a minute. */
  minutes: number;
};

export type Playlist = {
  name: string;
  posts: Post[];
};

export function getPlaylists(): Playlist[] {
  const files = fg.sync("**/*.mdx", {
    cwd: CONTENT_DIR,
  });

  const playlists = new Map<string, Post[]>();

  for (const file of files) {
    const fullPath = path.join(CONTENT_DIR, file);
    const source = fs.readFileSync(fullPath, "utf8");

    const { data, content } = matter(source);

    if (!data.playlist) continue;

    const slug = "/" + file.replace(/\.mdx$/, "").replace(/\/index$/, "");

    const post: Post = {
      title: data.title ?? file,
      slug,
      playlist: data.playlist,
      playlistOrder: Number(data.playlistOrder ?? WITHOUT_PLAYLIST_NUMBER) ,
      minutes: readingMinutes(content),
    };

    if (!playlists.has(data.playlist)) {
      playlists.set(data.playlist, []);
    }

    playlists.get(data.playlist)!.push(post);
  }

  return Array.from(playlists.entries()).map(([name, posts]) => ({
    name,
    posts: posts.sort((a, b) => a.playlistOrder - b.playlistOrder),
  }));
}

/** Minutes to read a post's text, at about 200 words a minute (code blocks count less). */
export function readingMinutes(content: string): number {
  const text = content.replace(/```[\s\S]*?```/g, (m) => m.split(/\s+/).slice(0, Math.ceil(m.split(/\s+/).length / 3)).join(" "));
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Minutes to read the post at a route such as /posts/x. */
export function readingMinutesFor(route: string): number {
  const file = path.join(CONTENT_DIR, route.replace(/^\//, "") + ".mdx");
  if (!fs.existsSync(file)) return 0;
  return readingMinutes(matter(fs.readFileSync(file, "utf8")).content);
}

/** The address of a series page. */
export function seriesHref(name: string): string {
  return `/playlists/${name.toLocaleLowerCase().replaceAll(" ", "-")}`;
}

const fa = (n: number) => n.toLocaleString("fa");
export { fa };
