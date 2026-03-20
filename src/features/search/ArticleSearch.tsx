import { useRef, useEffect } from 'react';
import type { Article } from '../../types/article';
import { useArticleSearch } from '../../hooks/useArticleSearch';
import { SearchSuggestion } from './SearchSuggestion';

interface ArticleSearchProps {
  onSelect: (article: Article) => void;
}

export function ArticleSearch({ onSelect }: ArticleSearchProps) {
  const { query, setQuery, suggestions, reset } = useArticleSearch();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelect = (article: Article) => {
    onSelect(article);
    reset();
    inputRef.current?.focus();
  };

  // Fermer suggestions au clic extérieur
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        reset();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [reset]);

  return (
    <div className="article-search" ref={containerRef}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          className="search-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un article (réf., désignation, famille)…"
          autoComplete="off"
        />
        {query && (
          <button className="search-clear" onClick={reset} type="button">
            ✕
          </button>
        )}
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions-list">
          {suggestions.map((a) => (
            <SearchSuggestion key={a.id} article={a} onSelect={handleSelect} />
          ))}
        </div>
      )}

      {query.length >= 2 && suggestions.length === 0 && (
        <div className="suggestions-empty">Aucun article trouvé pour « {query} »</div>
      )}
    </div>
  );
}
