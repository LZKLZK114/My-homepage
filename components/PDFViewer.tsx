"use client";

import { useState } from "react";

interface PDFViewerProps {
  fullPath: string;   // relative path within NOTES, e.g. "离散数学与结构/一.集合论/1.Zermelo-Fraenkel集合论.pdf"
  title: string;      // display title
}

export default function PDFViewer({ fullPath, title }: PDFViewerProps) {
  const [loading, setLoading] = useState(true);

  const pdfUrl = `/api/notes/file/${fullPath}`;

  return (
    <div className="w-full">
      {/* Title bar */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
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
              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
            />
          </svg>
          {title}
        </h2>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-500 hover:text-blue-400 transition-colors flex items-center gap-1"
        >
          <svg
            className="w-3.5 h-3.5"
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
          Open in new tab
        </a>
      </div>

      {/* PDF container */}
      <div className="glass-card relative overflow-hidden" style={{ minHeight: "80vh" }}>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
              <span className="text-sm text-gray-400">Loading PDF...</span>
            </div>
          </div>
        )}
        <iframe
          src={pdfUrl}
          className="w-full border-0 block"
          style={{ height: "80vh" }}
          onLoad={() => setLoading(false)}
          title={title}
        />
      </div>
    </div>
  );
}
