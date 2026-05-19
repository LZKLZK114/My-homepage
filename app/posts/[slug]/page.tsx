import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import PageTransition from "@/components/PageTransition";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <PageTransition>
      <article className="max-w-3xl mx-auto px-6 pb-20">
        {/* Header */}
        <header className="pt-24 pb-10">
          <time className="text-sm text-gray-500 font-mono tracking-wide">
            {post.date}
          </time>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
            {post.title}
          </h1>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-400 border border-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div className="mt-8 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />
        </header>

        {/* Content */}
        <div className="prose-content">
          <MarkdownRenderer content={post.content} />
        </div>
      </article>
    </PageTransition>
  );
}
