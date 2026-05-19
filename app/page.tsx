import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import PageTransition from "@/components/PageTransition";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-6 pb-20">
        {/* Hero */}
        <section className="pt-24 pb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              My Knowledge
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-xl leading-relaxed">
            A personal knowledge garden. Notes, math, and ideas — rendered
            beautifully.
          </p>

          {/* Decorative divider */}
          <div className="mt-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400/15" />
            <div className="h-px flex-1 bg-gradient-to-l from-white/10 to-transparent" />
          </div>
        </section>

        {/* Post list */}
        <section>
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 mb-4">
                <svg
                  className="w-8 h-8 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  />
                </svg>
              </div>
              <p className="text-gray-500 text-sm">
                No posts yet. Add <code className="text-gray-400 bg-white/5 px-1.5 py-0.5 rounded text-xs">.md</code> files to{" "}
                <code className="text-gray-400 bg-white/5 px-1.5 py-0.5 rounded text-xs">content/</code> to get started.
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
