
import type { ForfaitEscalier } from '../../types/devis';
import { formatEuros } from '../../utils/format';

interface EscalierForfaitProps {
  escalier: ForfaitEscalier;
  onUpdate: (champs: Partial<ForfaitEscalier>) => void;
}

export function EscalierForfait({ escalier, onUpdate }: EscalierForfaitProps) {
  return (
    <div className="escalier-forfait">
      <label className="mo-toggle">
        <input
          type="checkbox"
          checked={escalier.actif}
          onChange={(e) => onUpdate({ actif: e.target.checked })}
        />
        <span>Forfait escalier</span>
      </label>

      {escalier.actif && (
        <div className="escalier-fields">
          <input
            className="line-input escalier-designation"
            value={escalier.designation}
            onChange={(e) => onUpdate({ designation: e.target.value })}
            placeholder="Désignation"
          />
          <div className="input-wrapper">
            <input
              className="input-field line-number"
              type="number"
              min={0}
              step={10}
              value={escalier.montantHT}
              onChange={(e) =>
                onUpdate({ montantHT: parseFloat(e.target.value) || 0 })
              }
            />
            <span className="input-suffix">€ HT</span>
          </div>
          <span className="escalier-total">{formatEuros(escalier.montantHT)}</span>
        </div>
      )}
    </div>
  );
}
