import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import PageTransition from "@/components/PageTransition";

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-6 pb-20">
        <section className="pt-24 pb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Posts
          </h1>
          <p className="mt-3 text-gray-400">
            All knowledge entries, sorted by date.
          </p>
        </section>

        <section>
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-sm">
                Nothing here yet. Add markdown files to{" "}
                <code className="text-gray-400 bg-white/5 px-1.5 py-0.5 rounded text-xs">content/</code>.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post, i) => (
                <PostCard key={post.slug} {...post} index={i} />
              ))}
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  );
}
