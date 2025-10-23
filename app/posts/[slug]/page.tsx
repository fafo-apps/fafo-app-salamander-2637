import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/app/utils/supabase";

export const revalidate = 60;

async function getPost(slug: string) {
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, content, cover_image_url, location, published_at, created_at")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Failed to load post", error);
    return null;
  }
  return data;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return notFound();

  return (
    <article className="prose prose-zinc dark:prose-invert max-w-none">
      <div className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
        <Link href="/" className="hover:underline">← Back to all stories</Link>
      </div>

      {post.cover_image_url && (
        // Use standard img to avoid domain config
        <img
          src={post.cover_image_url}
          alt={post.title}
          className="mb-6 w-full rounded-lg object-cover"
        />
      )}

      <h1 className="mb-2 text-3xl font-semibold tracking-tight">{post.title}</h1>
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        {post.location && <span>{post.location}</span>}
        {post.published_at && <span aria-hidden>•</span>}
        {post.published_at && (
          <time dateTime={post.published_at}>
            {new Date(post.published_at).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        )}
      </div>

      {post.excerpt && (
        <p className="text-lg text-zinc-700 dark:text-zinc-300">{post.excerpt}</p>
      )}

      {post.content ? (
        <div className="mt-6 whitespace-pre-wrap leading-relaxed text-zinc-800 dark:text-zinc-200">
          {post.content}
        </div>
      ) : (
        <p className="mt-6 text-zinc-600 dark:text-zinc-400">No content yet.</p>
      )}
    </article>
  );
}
