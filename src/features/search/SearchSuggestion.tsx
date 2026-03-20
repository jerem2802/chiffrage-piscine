import type { Article } from '../../types/article';
import { formatEuros } from '../../utils/format';

interface SearchSuggestionProps {
  article: Article;
  onSelect: (article: Article) => void;
}

export function SearchSuggestion({ article, onSelect }: SearchSuggestionProps) {
  return (
    <button className="suggestion-item" onClick={() => onSelect(article)} type="button">
      <div className="suggestion-designation">{article.designation}</div>
      <div className="suggestion-meta">
        <span
          className="suggestion-famille"
          style={{
            background: article.familleColor + '18',
            color: article.familleColor,
            borderColor: article.familleColor + '40',
          }}
        >
          {article.familleLabel}
        </span>
        {article.sousFamille && (
          <span className="suggestion-sous-famille">{article.sousFamille}</span>
        )}
        <span className="suggestion-unite">{article.unite}</span>
        <span className="suggestion-prix">{formatEuros(article.prixNetHT)} HT</span>
      </div>
    </button>
  );
}
