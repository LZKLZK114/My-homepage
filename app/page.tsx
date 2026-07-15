import { getAllPostsWithHeadings } from "@/lib/posts";
import { getNotesTree } from "@/lib/notes";
import PostCard from "@/components/PostCard";
import TableOfContents from "@/components/TableOfContents";
import PageTransition from "@/components/PageTransition";
import Link from "next/link";

export default function HomePage() {
  const posts = getAllPostsWithHeadings();
  const noteSubjects = getNotesTree();

  function countPdfs(items: typeof noteSubjects): number {
    let count = 0;
    for (const item of items) {
      if (item.type === "pdf") count++;
      if (item.children.length > 0) count += countPdfs(item.children);
    }
    return count;
  }

  const totalNotes = noteSubjects.length;
  const totalPdfs = noteSubjects.reduce((sum, s) => sum + countPdfs(s.children), 0);

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-6 pb-20">
        {/* Hero */}
        <section className="pt-24 pb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              ZiKuo Li
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-xl leading-relaxed">
            Personal knowledge archive — notes, papers, and ideas.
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

        {/* Quick links */}
        {totalNotes > 0 && (
          <section className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Notes card */}
              <Link href="/notes" className="block group">
                <article className="glass-card p-5 cursor-pointer h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-400/10 flex items-center justify-center shrink-0 group-hover:bg-blue-400/20 transition-colors">
                      <svg
                        className="w-5 h-5 text-blue-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-blue-300 transition-colors">
                        Notes
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {totalNotes} subject{totalNotes > 1 ? "s" : ""} · {totalPdfs} PDF
                        {totalPdfs !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>

              {/* Posts card */}
              <Link href="/posts" className="block group">
                <article className="glass-card p-5 cursor-pointer h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-400/20 transition-colors">
                      <svg
                        className="w-5 h-5 text-cyan-400"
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
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        Posts
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {posts.length} post{posts.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          </section>
        )}

        {/* Empty state */}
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
          <>
            {/* Directory tree: jump to post sections */}
            <TableOfContents posts={posts} />

            {/* Card list */}
            <section className="mt-12">
              <h2 className="text-lg font-semibold text-white/80 mb-5 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                Recent Posts
              </h2>
              <div className="space-y-4">
                {posts.map((post, i) => (
                  <PostCard key={post.slug} {...post} index={i} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </PageTransition>
  );
}
