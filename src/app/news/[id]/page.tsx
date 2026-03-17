import { articles } from "@/lib/mock";
import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }));
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params;
  const article = articles.find((a) => a.id === id);

  if (!article) {
    notFound();
  }

  const date = new Date(article.publishedAt).toLocaleString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={styles.wrapper}>
      <article className={styles.article}>
        <Link href="/" className={styles.back} aria-label="ニュース一覧に戻る">
          ← 一覧に戻る
        </Link>
        <header>
          <span className={styles.category}>{article.category}</span>
          <h1 className={styles.title}>{article.title}</h1>
          <p className={styles.meta}>
            <time dateTime={article.publishedAt}>{date}</time>
            <span>・</span>
            <span>{article.source}</span>
          </p>
        </header>
        <div className={styles.divider} role="separator" />
        <p className={styles.summary}>{article.summary}</p>
        <p className={styles.notice}>
          ※ この記事は仮想のニュースです。実際の事実とは異なります。
        </p>
      </article>
    </div>
  );
}
