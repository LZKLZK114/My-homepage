import { NextRequest, NextResponse } from "next/server";
import { resolvePdfPath } from "@/lib/notes";
import fs from "fs";

export async function GET(
  _request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const { path } = params;

  if (!path || path.length === 0) {
    return NextResponse.json({ error: "No file path provided" }, { status: 400 });
  }

  const filePath = resolvePdfPath(path);

  if (!filePath) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  const fileBuffer = fs.readFileSync(filePath);

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${path[path.length - 1]}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
