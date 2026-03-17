import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "最新ニュース",
  description: "社会・経済・科学・AIの最新ニュースをお届けします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <header
          style={{
            background: "#1a202c",
            color: "#f7fafc",
            padding: "1rem 1.5rem",
            marginBottom: "0",
          }}
        >
          <a href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <span style={{ fontSize: "1.25rem", fontWeight: 800 }}>
              📰 最新ニュース
            </span>
          </a>
        </header>
        {children}
        <footer
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            textAlign: "center",
            fontSize: "0.8rem",
            color: "#718096",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          © 2026 最新ニュース — このサイトの記事はすべて仮想のものです。
        </footer>
      </body>
    </html>
  );
}
