import { catalog } from '@/data/catalog';
import type { Category, Title } from '@/types';

export function getAll(): Title[] {
  return catalog;
}

export function getById(id: string): Title | undefined {
  return catalog.find((t) => t.id === id);
}

export function getByCategory(category: Category | 'todos'): Title[] {
  if (category === 'todos') return catalog;
  return catalog.filter((t) => t.category === category);
}

export function getFeatured(): Title[] {
  return catalog.filter((t) => t.featured);
}

export function getTrending(): Title[] {
  return catalog.filter((t) => t.trending);
}

export function search(query: string): Title[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return catalog.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.genres.some((g) => g.toLowerCase().includes(q)) ||
      t.synopsis.toLowerCase().includes(q)
  );
}
