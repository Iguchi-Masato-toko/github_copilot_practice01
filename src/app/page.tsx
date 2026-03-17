import { articles } from "@/lib/mock";
import { Category, CATEGORIES } from "@/types/news";
import HeroSection from "@/components/HeroSection";
import CategoryTabs from "@/components/CategoryTabs";
import NewsCard from "@/components/NewsCard";
import styles from "./page.module.css";

interface Props {
  searchParams: Promise<{ category?: string }>;
}

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const rawCategory = params?.category;
  const category = CATEGORIES.includes(rawCategory as Category)
    ? (rawCategory as Category)
    : undefined;

  const filtered = category
    ? articles.filter((a) => a.category === category)
    : articles;

  const hero = filtered[0];
  const rest = filtered.slice(1);

  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>
        {category ? `${category}のニュース` : "すべてのニュース"}
      </h1>
      <CategoryTabs active={category ?? "all"} />
      {hero && <HeroSection article={hero} />}
      <section aria-label="ニュース一覧" className={styles.grid}>
        {rest.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </section>
    </main>
  );
}
