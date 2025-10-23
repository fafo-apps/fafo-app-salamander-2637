import Link from "next/link";
import { supabase } from "./utils/supabase";

export const revalidate = 60;

async function getPosts() {
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, cover_image_url, location, published_at")
    .order("published_at", { ascending: false })
    .limit(12);

  if (error) {
    console.error("Failed to load posts", error);
    return [] as Array<any>;
  }
  return data ?? [];
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main>
      {posts.length === 0 ? (
        <div className="rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/5 p-8">
          <h2 className="text-xl font-medium">Your first Saudi story awaits</h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            No posts yet. Add one in your Supabase dashboard (table: posts) with a title, slug, and cover image URL.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-6">
          {posts.map((post) => (
            <li key={post.id} className="group rounded-xl border border-black/10 dark:border-white/15 overflow-hidden bg-white/60 dark:bg-white/5">
              <Link href={`/posts/${post.slug}`} className="block">
                {post.cover_image_url ? (
                  // Using <img> to avoid extra image domain config
                  <img
                    src={post.cover_image_url}
                    alt={post.title}
                    className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-56 w-full bg-zinc-100 dark:bg-zinc-900" />
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                    {post.location && <span>{post.location}</span>}
                    {post.published_at && (
                      <span aria-hidden>•</span>
                    )}
                    {post.published_at && (
                      <time dateTime={post.published_at}>
                        {new Date(post.published_at).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{post.title}</h3>
                  {post.excerpt && (
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
