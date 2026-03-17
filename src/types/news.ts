export const CATEGORIES = ["社会", "経済", "科学", "AI"] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Article {
  id: string;
  title: string;
  summary: string;
  category: Category;
  publishedAt: string; // ISO 8601
  source: string;
}
