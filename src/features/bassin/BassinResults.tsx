
import type { SurfacesBassin } from '../../types/bassin';
import { formatSurface } from '../../utils/format';

interface BassinResultsProps {
  surfaces: SurfacesBassin;
  securitePct: number;
}

export function BassinResults({ surfaces, securitePct }: BassinResultsProps) {
  return (
    <div className="bassin-results">
      <h4 className="results-title">Surfaces calculées</h4>
      <div className="results-grid">
        <div className="result-row">
          <span className="result-label">Fond</span>
          <span className="result-value">{formatSurface(surfaces.fond)}</span>
        </div>
        <div className="result-row">
          <span className="result-label">Parois longueur (×2)</span>
          <span className="result-value">{formatSurface(surfaces.paroisLongueur)}</span>
        </div>
        <div className="result-row">
          <span className="result-label">Parois largeur (×2)</span>
          <span className="result-value">{formatSurface(surfaces.paroisLargeur)}</span>
        </div>
        <div className="result-row result-total">
          <span className="result-label">Surface totale brute</span>
          <span className="result-value">{formatSurface(surfaces.totalBrute)}</span>
        </div>
        <div className="result-row result-majoree">
          <span className="result-label">Surface majorée +{securitePct}%</span>
          <span className="result-value highlight">{formatSurface(surfaces.totalMajoree)}</span>
        </div>
      </div>
    </div>
  );
}
