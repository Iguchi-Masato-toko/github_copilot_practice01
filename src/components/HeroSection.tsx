import Link from "next/link";
import { Article } from "@/types/news";
import styles from "./HeroSection.module.css";

interface Props {
  article: Article;
}

export default function HeroSection({ article }: Props) {
  const date = new Date(article.publishedAt).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className={styles.hero} aria-label="主要記事">
      <Link href={`/news/${article.id}`} className={styles.link}>
        <div className={styles.categoryBadge}>{article.category}</div>
        <h2 className={styles.title}>{article.title}</h2>
        <p className={styles.summary}>{article.summary}</p>
        <footer className={styles.meta}>
          <time dateTime={article.publishedAt}>{date}</time>
          <span>{article.source}</span>
        </footer>
      </Link>
    </section>
  );
}
