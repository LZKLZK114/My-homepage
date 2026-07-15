"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PostMeta, Heading } from "@/lib/posts";

interface TocEntry {
  slug: string;
  title: string;
  date: string;
  headings: Heading[];
}

export default function TableOfContents({ posts }: { posts: TocEntry[] }) {
  if (posts.length === 0) return null;

  return (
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
            d="M4 6h16M4 12h16M4 18h7"
          />
        </svg>
        Directory
      </h2>

      <div className="space-y-3">
        {posts.map((post, i) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="glass-card p-4"
          >
            {/* Post title */}
            <Link
              href={`/posts/${post.slug}`}
              className="flex items-center gap-2 group/post"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/60 group-hover/post:bg-blue-400 transition-colors" />
              <span className="text-sm font-medium text-white group-hover/post:text-blue-300 transition-colors">
                {post.title}
              </span>
              <span className="text-xs text-gray-600">{post.date}</span>
            </Link>

            {/* Section links */}
            {post.headings.length > 0 && (
              <div className="mt-2 ml-3.5 border-l border-white/5 pl-4 space-y-1">
                {post.headings.map((h) => (
                  <Link
                    key={`${post.slug}#${h.id}`}
                    href={`/posts/${post.slug}#${h.id}`}
                    className="block text-xs text-gray-500 hover:text-blue-300 transition-colors py-0.5 truncate"
                    style={{ paddingLeft: `${(h.level - 2) * 12}px` }}
                  >
                    {h.text}
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
