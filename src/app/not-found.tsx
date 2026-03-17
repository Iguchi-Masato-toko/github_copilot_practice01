import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        maxWidth: 600,
        margin: "4rem auto",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "1.6rem", marginBottom: "0.75rem" }}>
        ページが見つかりません
      </h2>
      <p style={{ color: "#718096", marginBottom: "1.5rem" }}>
        お探しのページは存在しないか、移動した可能性があります。
      </p>
      <Link
        href="/"
        style={{
          display: "inline-block",
          padding: "0.5em 1.5em",
          background: "#2b6cb0",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "6px",
          fontSize: "0.9rem",
        }}
      >
        トップに戻る
      </Link>
    </div>
  );
}
