import type { LigneDevis } from '../../types/devis';
import { formatEuros } from '../../utils/format';

interface DevisLineProps {
  ligne: LigneDevis;
  onModifier: (id: string, champs: Partial<LigneDevis>) => void;
  onSupprimer: (id: string) => void;
}

export function DevisLine({ ligne, onModifier, onSupprimer }: DevisLineProps) {
  const total = ligne.quantite * ligne.prixVenteHT;

  return (
    <div className="devis-line">

      {/* Désignation */}
      <div className="dg-col-desig">
        <input
          className="line-input line-designation"
          value={ligne.designation}
          onChange={(e) => onModifier(ligne.id, { designation: e.target.value })}
          placeholder="Désignation"
        />
      </div>

      {/* Type */}
      <div className="dg-col-type">
        <select
          className="line-select"
          value={ligne.type}
          onChange={(e) => onModifier(ligne.id, { type: e.target.value as LigneDevis['type'] })}
        >
          <option value="fourniture">Fourniture</option>
          <option value="pose">Pose</option>
          <option value="forfait">Forfait</option>
        </select>
      </div>

      {/* Quantité */}
      <div className="dg-col-qte">
        <input
          className="line-input line-number"
          type="number" min={0} step={0.1}
          value={ligne.quantite}
          onChange={(e) => onModifier(ligne.id, { quantite: parseFloat(e.target.value) || 0 })}
        />
        {ligne.article?.unite && (
          <span className="line-unite-badge">{ligne.article.unite}</span>
        )}
      </div>

      {/* Prix achat */}
      <div className="dg-col-achat">
        <input
          className="line-input line-number"
          type="number" min={0} step={0.01}
          value={ligne.prixAchatHT}
          onChange={(e) => onModifier(ligne.id, { prixAchatHT: parseFloat(e.target.value) || 0 })}
        />
      </div>

      {/* Prix vente */}
      <div className="dg-col-vente">
        <input
          className="line-input line-number"
          type="number" min={0} step={0.01}
          value={ligne.prixVenteHT}
          onChange={(e) => onModifier(ligne.id, { prixVenteHT: parseFloat(e.target.value) || 0 })}
        />
      </div>

      {/* Total */}
      <div className="dg-col-total">
        {formatEuros(total)}
      </div>

      {/* Supprimer */}
      <div className="dg-col-act">
        <button className="btn-icon-only btn-danger" onClick={() => onSupprimer(ligne.id)} type="button" title="Supprimer">✕</button>
      </div>

    </div>
  );
}
