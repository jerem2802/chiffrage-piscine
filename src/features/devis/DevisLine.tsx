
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
    <tr className="devis-line">
      <td className="col-designation">
        <input
          className="line-input line-designation"
          value={ligne.designation}
          onChange={(e) => onModifier(ligne.id, { designation: e.target.value })}
          placeholder="Désignation"
        />
      </td>
      <td className="col-type">
        <select
          className="line-select"
          value={ligne.type}
          onChange={(e) =>
            onModifier(ligne.id, { type: e.target.value as LigneDevis['type'] })
          }
        >
          <option value="fourniture">Fourniture</option>
          <option value="pose">Pose</option>
          <option value="forfait">Forfait</option>
        </select>
      </td>
      <td className="col-unite">{ligne.article?.unite ?? '—'}</td>
      <td className="col-qte">
        <input
          className="line-input line-number"
          type="number"
          min={0}
          step={0.1}
          value={ligne.quantite}
          onChange={(e) =>
            onModifier(ligne.id, { quantite: parseFloat(e.target.value) || 0 })
          }
        />
      </td>
      <td className="col-achat">
        <input
          className="line-input line-number"
          type="number"
          min={0}
          step={0.01}
          value={ligne.prixAchatHT}
          onChange={(e) =>
            onModifier(ligne.id, { prixAchatHT: parseFloat(e.target.value) || 0 })
          }
        />
      </td>
      <td className="col-vente">
        <input
          className="line-input line-number"
          type="number"
          min={0}
          step={0.01}
          value={ligne.prixVenteHT}
          onChange={(e) =>
            onModifier(ligne.id, { prixVenteHT: parseFloat(e.target.value) || 0 })
          }
        />
      </td>
      <td className="col-total">{formatEuros(total)}</td>
      <td className="col-actions">
        <button
          className="btn-icon-only btn-danger"
          onClick={() => onSupprimer(ligne.id)}
          title="Supprimer"
          type="button"
        >
          ✕
        </button>
      </td>
    </tr>
  );
}
