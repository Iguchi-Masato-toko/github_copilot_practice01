import Link from "next/link";
import { Article } from "@/types/news";
import styles from "./NewsCard.module.css";

interface Props {
  article: Article;
}

export default function NewsCard({ article }: Props) {
  const date = new Date(article.publishedAt).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className={styles.card}>
      <Link href={`/news/${article.id}`} className={styles.link}>
        <span
          className={styles.category}
          aria-label={`カテゴリ: ${article.category}`}
        >
          {article.category}
        </span>
        <h2 className={styles.title}>{article.title}</h2>
        <p className={styles.summary}>{article.summary}</p>
        <footer className={styles.meta}>
          <time dateTime={article.publishedAt}>{date}</time>
          <span aria-label={`情報源: ${article.source}`}>{article.source}</span>
        </footer>
      </Link>
    </article>
  );
}
