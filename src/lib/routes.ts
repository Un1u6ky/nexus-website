import { articles } from "../data/pages";
import { comparisons } from "../data/comparisons";

export const contentRoutes = [
  "download",
  "features",
  "docs",
  "changelog",
  ...articles.map((article) => article.slug),
  ...comparisons.map((article) => article.slug),
];

export const allArticles = [...articles, ...comparisons];
