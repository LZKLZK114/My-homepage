import Link from "next/link";
import { getNotesTree } from "@/lib/notes";
import PageTransition from "@/components/PageTransition";

export default function NotesPage() {
  const subjects = getNotesTree();

  // Count total PDFs recursively
  function countPdfs(items: typeof subjects): number {
    let count = 0;
    for (const item of items) {
      if (item.type === "pdf") count++;
      if (item.children.length > 0) count += countPdfs(item.children);
    }
    return count;
  }

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-6 pb-20">
        {/* Hero */}
        <section className="pt-24 pb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Notes
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-xl leading-relaxed">
            笔记 — lecture notes in discrete mathematics, high school math, and more.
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

        {/* Empty state */}
        {subjects.length === 0 ? (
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
                  d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">
              No notes yet. Add PDF files to <code className="text-gray-400 bg-white/5 px-1.5 py-0.5 rounded text-xs">NOTES/</code> to get started.
            </p>
          </div>
        ) : (
          /* Subject cards */
          <section>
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
                  d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z"
                />
              </svg>
              Subjects
            </h2>
            <div className="space-y-3">
              {subjects.map((subject) => {
                const pdfCount = countPdfs(subject.children);
                const chapterCount = subject.children.filter(
                  (c) => c.type === "chapter"
                ).length;

                return (
                  <Link
                    key={subject.fullPath}
                    href={`/notes/${encodeURIComponent(subject.name)}`}
                    className="block group"
                  >
                    <article className="glass-card p-5 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors duration-200">
                            {subject.name}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {chapterCount > 0 && `${chapterCount} chapter${chapterCount > 1 ? "s" : ""}`}
                            {chapterCount > 0 && pdfCount > 0 && " · "}
                            {pdfCount > 0 && `${pdfCount} PDF${pdfCount > 1 ? "s" : ""}`}
                          </p>
                        </div>
                        <svg
                          className="w-5 h-5 text-gray-600 group-hover:text-blue-400 transition-colors shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M8.25 4.5l7.5 7.5-7.5 7.5"
                          />
                        </svg>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  );
}
