import Link from "next/link";
import { CATEGORIES, Category } from "@/types/news";
import styles from "./CategoryTabs.module.css";

interface Props {
  active: Category | "all";
}

export default function CategoryTabs({ active }: Props) {
  return (
    <nav className={styles.nav} aria-label="カテゴリ絞り込み">
      <Link
        href="/"
        className={
          active === "all" ? `${styles.tab} ${styles.active}` : styles.tab
        }
        aria-current={active === "all" ? "page" : undefined}
      >
        すべて
      </Link>
      {CATEGORIES.map((cat) => (
        <Link
          key={cat}
          href={`/?category=${encodeURIComponent(cat)}`}
          className={
            active === cat ? `${styles.tab} ${styles.active}` : styles.tab
          }
          aria-current={active === cat ? "page" : undefined}
        >
          {cat}
        </Link>
      ))}
    </nav>
  );
}
