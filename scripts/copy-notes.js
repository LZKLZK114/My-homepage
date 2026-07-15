/**
 * Prebuild script:
 * Copies the NOTES/ directory into public/notes-files/
 * so PDFs are served as static assets on Vercel
 * (bypassing the serverless function response size limit).
 */
const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "..", "NOTES");
const destDir = path.join(__dirname, "..", "public", "notes-files");

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    console.warn(`[copy-notes] Source directory "${src}" not found, skipping.`);
    return;
  }

  // Remove old destination to ensure clean copy
  if (fs.existsSync(dest)) {
    fs.rmSync(dest, { recursive: true, force: true });
  }

  fs.mkdirSync(dest, { recursive: true });

  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.name.endsWith(".pdf")) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`[copy-notes] Copied: ${path.relative(destDir, destPath)}`);
    }
    // Skip non-PDF files (CLAUDE.md, .tex, etc.)
  }
}

console.log("[copy-notes] Copying NOTES/ → public/notes-files/ ...");
copyDir(srcDir, destDir);
console.log("[copy-notes] Done.");
