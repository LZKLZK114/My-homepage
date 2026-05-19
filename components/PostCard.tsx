"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface PostCardProps {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  tags?: string[];
  index: number;
}

export default function PostCard({ slug, title, date, summary, tags, index }: PostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <Link href={`/posts/${slug}`} className="block group">
        <article className="glass-card p-6 cursor-pointer">
          {/* Date */}
          <time className="text-xs text-gray-500 font-mono tracking-wide">
            {date}
          </time>

          {/* Title */}
          <h3 className="text-lg font-semibold text-white mt-2 mb-2 group-hover:text-blue-300 transition-colors duration-200">
            {title}
          </h3>

          {/* Summary */}
          {summary && (
            <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
              {summary}
            </p>
          )}

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs rounded-full bg-white/5 text-gray-400 border border-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </article>
      </Link>
    </motion.div>
  );
}
