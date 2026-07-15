"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex, rehypeSlug]}
      components={{
        h2: ({ children, id, ...props }) => (
          <h2 id={id} className="scroll-mt-20 group" {...props}>
            {children}
            <a
              href={`#${id}`}
              className="ml-2 opacity-0 group-hover:opacity-100 text-gray-500 hover:text-blue-400 transition-all text-lg no-underline"
              aria-hidden
            >
              #
            </a>
          </h2>
        ),
        h3: ({ children, id, ...props }) => (
          <h3 id={id} className="scroll-mt-20 group" {...props}>
            {children}
            <a
              href={`#${id}`}
              className="ml-2 opacity-0 group-hover:opacity-100 text-gray-500 hover:text-blue-400 transition-all text-base no-underline"
              aria-hidden
            >
              #
            </a>
          </h3>
        ),
        h4: ({ children, id, ...props }) => (
          <h4 id={id} className="scroll-mt-20 group" {...props}>
            {children}
          </h4>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
