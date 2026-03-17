"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      role="alert"
      style={{
        maxWidth: 600,
        margin: "4rem auto",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "1.4rem", marginBottom: "0.75rem" }}>
        エラーが発生しました
      </h2>
      <p style={{ color: "#718096", marginBottom: "1.5rem" }}>
        ページの読み込み中に問題が起きました。
      </p>
      <button
        onClick={reset}
        style={{
          padding: "0.5em 1.5em",
          background: "#2b6cb0",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "0.9rem",
        }}
      >
        再読み込み
      </button>
    </div>
  );
}
