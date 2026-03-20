import { useState, useMemo } from 'react';
import type { Article } from '../types/article';
import { ARTICLES_SAMPLE } from '../data/articles.sample';

const CATALOGUE: Article[] = ARTICLES_SAMPLE;

function normalise(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function useArticleSearch() {
  const [query, setQuery] = useState('');

  const suggestions = useMemo<Article[]>(() => {
    const q = normalise(query.trim());
    if (q.length < 2) return [];

    return CATALOGUE.filter((a) => {
      const fields = [
        a.reference,
        a.designation,
        a.familleLabel,
        a.sousFamille ?? '',
        a.searchText ?? '',
        ...(a.aliases ?? []),
      ].map(normalise);
      return fields.some((f) => f.includes(q));
    }).slice(0, 12);
  }, [query]);

  const reset = () => setQuery('');

  return { query, setQuery, suggestions, reset };
}
