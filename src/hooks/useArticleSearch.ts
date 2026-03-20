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
      const ref = normalise(a.reference);
      const des = normalise(a.designation);
      const fam = normalise(a.famille);
      return ref.includes(q) || des.includes(q) || fam.includes(q);
    }).slice(0, 8);
  }, [query]);

  const reset = () => setQuery('');

  return { query, setQuery, suggestions, reset };
}
