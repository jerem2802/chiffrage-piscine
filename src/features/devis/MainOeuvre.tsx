import type { ForfaitMainOeuvre, LigneMainOeuvre, UniteFacturation } from '../../types/devis';
import { UNITES_FACTURATION as UNITES } from '../../types/devis';
import { formatEuros } from '../../utils/format';
import { calculerTotalMainOeuvre } from '../../calculations/devis';
import { Button } from '../../components/ui/Button';

interface MainOeuvreProps {
  mainOeuvre: ForfaitMainOeuvre;
  onUpdate: (champs: Partial<ForfaitMainOeuvre>) => void;
  onAjouterPoste: () => void;
  onModifierPoste: (id: string, champs: Partial<LigneMainOeuvre>) => void;
  onSupprimerPoste: (id: string) => void;
}

function totalLigne(l: LigneMainOeuvre): number {
  return l.unite === 'forfait' ? l.tauxUnitaire : l.quantite * l.tauxUnitaire;
}

function labelUnite(unite: UniteFacturation): string {
  return UNITES.find((u) => u.value === unite)?.suffixe ?? unite;
}

export function MainOeuvre({
  mainOeuvre,
  onUpdate,
  onAjouterPoste,
  onModifierPoste,
  onSupprimerPoste,
}: MainOeuvreProps) {
  const total = calculerTotalMainOeuvre(mainOeuvre);

  return (
    <div className="main-oeuvre">
      <div className="mo-header">
        <label className="mo-toggle">
          <input
            type="checkbox"
            checked={mainOeuvre.actif}
            onChange={(e) => onUpdate({ actif: e.target.checked })}
          />
          <span>Main d'œuvre / Pose</span>
        </label>

        {mainOeuvre.actif && (
          <div className="mo-mode">
            <label>
              <input type="radio" value="poste" checked={mainOeuvre.mode === 'poste'} onChange={() => onUpdate({ mode: 'poste' })} />
              Par ligne
            </label>
            <label>
              <input type="radio" value="forfait" checked={mainOeuvre.mode === 'forfait'} onChange={() => onUpdate({ mode: 'forfait' })} />
              Forfait global
            </label>
          </div>
        )}
      </div>

      {mainOeuvre.actif && mainOeuvre.mode === 'forfait' && (
        <div className="mo-forfait">
          <label className="input-label">Montant forfait HT</label>
          <div className="input-wrapper">
            <input
              className="input-field"
              type="number" min={0} step={10}
              value={mainOeuvre.forfaitTotal}
              onChange={(e) => onUpdate({ forfaitTotal: parseFloat(e.target.value) || 0 })}
            />
            <span className="input-suffix">€</span>
          </div>
        </div>
      )}

      {mainOeuvre.actif && mainOeuvre.mode === 'poste' && (
        <div className="mo-postes">
          {mainOeuvre.lignes.map((ligne) => (
            <div key={ligne.id} className="mo-poste-card">

              {/* Ligne 1 : description + supprimer */}
              <div className="mo-card-top">
                <input
                  className="line-input mo-poste-nom"
                  value={ligne.poste}
                  onChange={(e) => onModifierPoste(ligne.id, { poste: e.target.value })}
                  placeholder="Description (ex: Pose liner)"
                />
                <button className="btn-icon-only btn-danger" onClick={() => onSupprimerPoste(ligne.id)} type="button">✕</button>
              </div>

              {/* Ligne 2 : unité + calcul + total */}
              <div className="mo-card-bottom">
                <select
                  className="mo-unite-select"
                  value={ligne.unite}
                  onChange={(e) => onModifierPoste(ligne.id, { unite: e.target.value as UniteFacturation })}
                >
                  {UNITES.map((u) => (
                    <option key={u.value} value={u.value}>{u.label}</option>
                  ))}
                </select>

                {ligne.unite !== 'forfait' && (
                  <>
                    <input
                      className="line-input mo-input-num"
                      type="number" min={0} step={0.5}
                      value={ligne.quantite}
                      onChange={(e) => onModifierPoste(ligne.id, { quantite: parseFloat(e.target.value) || 0 })}
                      placeholder="Qté"
                      title={`Quantité (${labelUnite(ligne.unite)})`}
                    />
                    <span className="mo-sep">{labelUnite(ligne.unite)} ×</span>
                  </>
                )}

                <input
                  className="line-input mo-input-num"
                  type="number" min={0} step={1}
                  value={ligne.tauxUnitaire}
                  onChange={(e) => onModifierPoste(ligne.id, { tauxUnitaire: parseFloat(e.target.value) || 0 })}
                  placeholder={ligne.unite === 'forfait' ? 'Montant €' : 'Prix unit.'}
                  title={ligne.unite === 'forfait' ? 'Montant HT' : `Prix €/${labelUnite(ligne.unite)}`}
                />
                <span className="mo-sep">{ligne.unite === 'forfait' ? '€ HT' : `€/${labelUnite(ligne.unite)}`}</span>

                <span className="mo-ligne-total">{formatEuros(totalLigne(ligne))}</span>
              </div>

            </div>
          ))}

          <Button variant="ghost" size="sm" onClick={onAjouterPoste}>
            + Ajouter une ligne
          </Button>
        </div>
      )}

      {mainOeuvre.actif && (
        <div className="mo-total">
          <span>Total pose / M.O.</span>
          <strong>{formatEuros(total)}</strong>
        </div>
      )}
    </div>
  );
}
