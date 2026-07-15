import Link from "next/link";
import { notFound } from "next/navigation";
import { getNotesAtPath, getBreadcrumbs, isPdfPath } from "@/lib/notes";
import PageTransition from "@/components/PageTransition";
import PDFViewer from "@/components/PDFViewer";

export default function NotesBrowsePage({
  params,
}: {
  params: { path: string[] };
}) {
  const pathSegments = params.path;
  const isPdf = isPdfPath(pathSegments);
  const breadcrumbs = getBreadcrumbs(pathSegments);
  const items = getNotesAtPath(pathSegments);

  // If we can't find anything, 404
  if (!isPdf && items.length === 0) {
    notFound();
  }

  // PDF leaf name (without .pdf, decoded)
  const pdfName = isPdf
    ? decodeURIComponent(pathSegments[pathSegments.length - 1]).replace(
        /\.pdf$/,
        ""
      )
    : "";

  // Full path for PDF API (use the original encoded segments)
  const pdfFullPath = pathSegments.join("/");

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-6 pb-20">
        {/* Breadcrumbs */}
        <nav className="pt-20 pb-6 flex items-center gap-1.5 flex-wrap text-sm">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-1.5">
              {i > 0 && (
                <svg
                  className="w-3 h-3 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              )}
              {i === breadcrumbs.length - 1 ? (
                <span className="text-white/80 font-medium">{crumb.label}</span>
              ) : (
                <Link
                  href={crumb.href}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>

        {/* PDF Viewer */}
        {isPdf ? (
          <PDFViewer fullPath={pdfFullPath} title={pdfName} />
        ) : (
          /* Directory listing */
          <>
            {/* Parent-level PDFs (shown first) */}
            {items.filter((item) => item.type === "pdf").length > 0 && (
              <section className="mb-10">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  PDFs
                </h2>
                <div className="space-y-2">
                  {items
                    .filter((item) => item.type === "pdf")
                    .map((item) => (
                      <Link
                        key={item.fullPath}
                        href={`/notes/${item.fullPath}`}
                        className="block group"
                      >
                        <article className="glass-card p-4 cursor-pointer flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-red-400/70 shrink-0"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                              />
                            </svg>
                            <span className="text-white/85 group-hover:text-blue-300 transition-colors text-sm">
                              {item.name}
                            </span>
                          </div>
                          <svg
                            className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                            />
                          </svg>
                        </article>
                      </Link>
                    ))}
                </div>
              </section>
            )}

            {/* Subdirectories (chapters) */}
            {items.filter((item) => item.type === "chapter").length > 0 && (
              <section>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Chapters
                </h2>
                <div className="space-y-2">
                  {items
                    .filter((item) => item.type === "chapter")
                    .map((item) => (
                      <Link
                        key={item.fullPath}
                        href={`/notes/${item.fullPath}`}
                        className="block group"
                      >
                        <article className="glass-card p-4 cursor-pointer flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-yellow-400/70 shrink-0"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z"
                              />
                            </svg>
                            <div>
                              <span className="text-white/85 group-hover:text-blue-300 transition-colors text-sm">
                                {item.name}
                              </span>
                              <span className="text-gray-600 text-xs ml-2">
                                {item.children.length} item
                                {item.children.length !== 1 ? "s" : ""}
                              </span>
                            </div>
                          </div>
                          <svg
                            className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors shrink-0"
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
                        </article>
                      </Link>
                    ))}
                </div>
              </section>
            )}

            {/* Empty state for this level */}
            {items.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-500 text-sm">
                  This section is empty. Content coming soon.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </PageTransition>
  );
}
