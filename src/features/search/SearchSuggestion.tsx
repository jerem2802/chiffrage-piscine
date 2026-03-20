
import type { Article } from '../../types/article';
import { formatEuros } from '../../utils/format';

interface SearchSuggestionProps {
  article: Article;
  onSelect: (article: Article) => void;
}

export function SearchSuggestion({ article, onSelect }: SearchSuggestionProps) {
  return (
    <button
      className="suggestion-item"
      onClick={() => onSelect(article)}
      type="button"
    >
      <div className="suggestion-ref">{article.reference}</div>
      <div className="suggestion-designation">{article.designation}</div>
      <div className="suggestion-meta">
        <span className="suggestion-famille">{article.famille}</span>
        <span className="suggestion-unite">{article.unite}</span>
        <span className="suggestion-prix">{formatEuros(article.prixVenteHT)} HT</span>
      </div>
    </button>
  );
}
