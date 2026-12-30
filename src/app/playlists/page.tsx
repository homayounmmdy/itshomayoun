import { Prose } from "@/components/site/prose";
import PlayListItem from "@/components/playlist-item";
import SeeMore from "@/components/ui/see-more";
import { getPlaylists } from "@/lib/playlist";
import { slugify } from "@/lib/utils";

function AllPlayListsPage() {
  const AMOUNT_OF_POST_TO_SHOW = 3;
  const playlists = getPlaylists();
  return (
    <Prose>
      <h1>فهرست‌ها</h1>
      {playlists.map((playlist) => {
        const topPosts = playlist.posts.slice(0, AMOUNT_OF_POST_TO_SHOW);
        const playlistSlug = slugify(playlist.name);
        return (
          <section key={playlist.name}>
            <h3>{playlist.name}</h3>
            <ul>
              {topPosts.map((post) => (
                <PlayListItem post={post} key={post.slug} />
              ))}
            </ul>
            {playlist.posts.length > AMOUNT_OF_POST_TO_SHOW && (
              <SeeMore
                title={`دیدن همه ${playlist.posts.length} پست ها`}
                href={`/playlists/${playlistSlug}`}
              />
            )}
          </section>
        );
      })}
    </Prose>
  );
}

export default AllPlayListsPage;
