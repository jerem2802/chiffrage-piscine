import type { Article } from '../../types/article';
import { formatEuros, hexRgba } from '../../utils/format';

interface SearchSuggestionProps {
  article: Article;
  onSelect: (article: Article) => void;
}

export function SearchSuggestion({ article, onSelect }: SearchSuggestionProps) {
  const c = article.familleColor;

  return (
    <button className="suggestion-item" onClick={() => onSelect(article)} type="button"
      style={{ borderLeft: `4px solid ${c}` }}>
      <div className="suggestion-designation">{article.designation}</div>
      <div className="suggestion-meta">
        <span
          className="suggestion-famille"
          style={{
            background: hexRgba(c, 0.15),
            color: c,
            borderColor: hexRgba(c, 0.35),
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
