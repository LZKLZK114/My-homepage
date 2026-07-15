import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Background from "@/components/Background";
import ClickEffect from "@/components/ClickEffect";

export const metadata: Metadata = {
  title: "ZiKuo Li",
  description: "Personal knowledge base of ZiKuo Li — notes, math, and ideas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Background />
        <ClickEffect />
        <Nav />
        <main className="min-h-screen pt-14">{children}</main>
      </body>
    </html>
  );
}
