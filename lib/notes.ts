import fs from "fs";
import path from "path";

const notesDir = path.join(process.cwd(), "NOTES");

export interface NoteItem {
  name: string;       // display name (directory name or PDF filename without extension)
  fullPath: string;   // relative path from NOTES root, used for URL routing
  type: "subject" | "chapter" | "pdf";
  children: NoteItem[];
}

// File extensions to skip
const SKIP_EXTENSIONS = new Set([
  ".md", ".tex", ".aux", ".log", ".out", ".toc", ".synctex.gz",
]);

// Chinese ordinal mapping for sorting
const CHINESE_ORDINALS: Record<string, number> = {
  "一": 1, "二": 2, "三": 3, "四": 4, "五": 5,
  "六": 6, "七": 7, "八": 8, "九": 9, "十": 10,
};

function getSortKey(name: string): string {
  // Extract leading Chinese ordinal
  const cnMatch = name.match(/^([一二三四五六七八九十]+)[.．、]/);
  if (cnMatch) {
    const ord = CHINESE_ORDINALS[cnMatch[1]] ?? 99;
    return String(ord).padStart(3, "0");
  }
  // Extract leading Arabic numeral
  const numMatch = name.match(/^(\d+)[.．、]/);
  if (numMatch) {
    return String(parseInt(numMatch[1])).padStart(3, "0");
  }
  // Default: sort alphabetically
  return "999_" + name;
}

function shouldSkip(name: string): boolean {
  // Skip hidden files and non-content
  if (name.startsWith(".")) return true;
  if (name === "CLAUDE.md") return true;
  const ext = path.extname(name).toLowerCase();
  return SKIP_EXTENSIONS.has(ext);
}

function scanDir(dirPath: string, relativePath: string): NoteItem[] {
  if (!fs.existsSync(dirPath)) return [];

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const items: NoteItem[] = [];

  // Collect directories (sorted)
  const dirs = entries
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
    .sort((a, b) => getSortKey(a.name).localeCompare(getSortKey(b.name)));

  for (const dir of dirs) {
    const childRelPath = relativePath ? `${relativePath}/${dir.name}` : dir.name;
    const children = scanDir(path.join(dirPath, dir.name), childRelPath);
    // Only include directories that have content (PDFs)
    if (children.length > 0) {
      items.push({
        name: dir.name,
        fullPath: childRelPath,
        type: relativePath === "" ? "subject" : "chapter",
        children,
      });
    }
  }

  // Collect PDF files (sorted)
  const pdfs = entries
    .filter((e) => e.isFile() && e.name.endsWith(".pdf") && !shouldSkip(e.name))
    .sort((a, b) => getSortKey(a.name).localeCompare(getSortKey(b.name)));

  for (const pdf of pdfs) {
    const childRelPath = relativePath ? `${relativePath}/${pdf.name}` : pdf.name;
    items.push({
      name: pdf.name.replace(/\.pdf$/, ""),
      fullPath: childRelPath,
      type: "pdf",
      children: [],
    });
  }

  return items;
}

/** Get the full notes tree (subjects → chapters → PDFs) */
export function getNotesTree(): NoteItem[] {
  return scanDir(notesDir, "");
}

/** Navigate the tree by path segments, returning children at that level */
export function getNotesAtPath(pathSegments: string[]): NoteItem[] {
  if (pathSegments.length === 0) return getNotesTree();

  const tree = getNotesTree();

  function find(items: NoteItem[], segments: string[], depth: number): NoteItem[] | null {
    if (depth >= segments.length) return items;
    const target = decodeURIComponent(segments[depth]);

    for (const item of items) {
      if (item.name === target) {
        if (depth === segments.length - 1) return item.children;
        return find(item.children, segments, depth + 1);
      }
    }
    return null;
  }

  return find(tree, pathSegments, 0) ?? [];
}

/** Build breadcrumb trail from path segments */
export function getBreadcrumbs(pathSegments: string[]): { label: string; href: string }[] {
  const crumbs: { label: string; href: string }[] = [
    { label: "Notes", href: "/notes" },
  ];

  let accumulated = "";
  for (const seg of pathSegments) {
    const decoded = decodeURIComponent(seg);
    accumulated += `/${encodeURIComponent(decoded)}`;
    // Remove .pdf extension in breadcrumb display
    const label = decoded.replace(/\.pdf$/, "");
    crumbs.push({ label, href: `/notes${accumulated}` });
  }

  return crumbs;
}

/** Check if the last path segment is a PDF file */
export function isPdfPath(pathSegments: string[]): boolean {
  if (pathSegments.length === 0) return false;
  return pathSegments[pathSegments.length - 1].endsWith(".pdf");
}

/** Resolve path segments to a filesystem PDF path, with security validation */
export function resolvePdfPath(pathSegments: string[]): string | null {
  const decoded = pathSegments.map((s) => decodeURIComponent(s));
  const relPath = decoded.join("/");
  const fullPath = path.resolve(notesDir, relPath);

  // Security: must stay within NOTES directory
  if (!fullPath.startsWith(path.resolve(notesDir) + path.sep)) return null;
  if (!fs.existsSync(fullPath)) return null;
  if (!fullPath.endsWith(".pdf")) return null;

  return fullPath;
}
