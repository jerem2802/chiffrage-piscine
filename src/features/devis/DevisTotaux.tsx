
import type { TotauxDevis } from '../../types/devis';
import { formatEuros, formatPct } from '../../utils/format';

interface DevisTotauxProps {
  totaux: TotauxDevis;
}

export function DevisTotaux({ totaux }: DevisTotauxProps) {
  return (
    <div className="devis-totaux">
      <div className="totaux-section">
        <div className="totaux-row">
          <span>Total fournitures HT</span>
          <span>{formatEuros(totaux.totalFournitureHT)}</span>
        </div>
        <div className="totaux-row">
          <span>Total pose / M.O. HT</span>
          <span>{formatEuros(totaux.totalPoseHT)}</span>
        </div>
      </div>

      <div className="totaux-divider" />

      <div className="totaux-row totaux-ht">
        <span>Total HT</span>
        <span>{formatEuros(totaux.totalHT)}</span>
      </div>
      <div className="totaux-row totaux-tva">
        <span>TVA ({totaux.tvaRate} %)</span>
        <span>{formatEuros(totaux.totalTVA)}</span>
      </div>

      <div className="totaux-divider" />

      <div className="totaux-row totaux-ttc">
        <span>Total TTC</span>
        <span>{formatEuros(totaux.totalTTC)}</span>
      </div>

      <div className="totaux-divider" />

      <div className="totaux-row totaux-marge">
        <span>Marge brute</span>
        <span>
          {formatEuros(totaux.margebrute)}{' '}
          <span className="marge-pct">({formatPct(totaux.margeBrutePct)})</span>
        </span>
      </div>
    </div>
  );
}
