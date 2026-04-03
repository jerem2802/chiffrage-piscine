import { useState, useEffect } from 'react';
import type { LigneDevis } from '../../types/devis';
import { formatEuros, hexRgba } from '../../utils/format';

interface DevisLineProps {
  ligne: LigneDevis;
  onModifier: (id: string, champs: Partial<LigneDevis>) => void;
  onSupprimer: (id: string) => void;
}

export function DevisLine({ ligne, onModifier, onSupprimer }: DevisLineProps) {
  const total = ligne.quantite * ligne.prixVenteHT;

  // ── Draft local pour l'édition mobile ──
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ ...ligne });

  useEffect(() => {
    if (!editing) setDraft({ ...ligne });
  }, [ligne, editing]);

  const handleValider = () => {
    onModifier(ligne.id, {
      designation: draft.designation,
      type: draft.type,
      quantite: draft.quantite,
      prixAchatHT: draft.prixAchatHT,
      prixVenteHT: draft.prixVenteHT,
    });
    setEditing(false);
  };

  const typeLabel: Record<LigneDevis['type'], string> = {
    fourniture: 'Fourniture',
    pose: 'Pose',
    forfait: 'Forfait',
  };

  const familleColor = ligne.article?.familleColor;
  const familleLabel = ligne.article?.familleLabel;

  return (
    <>
      {/* ══════════════════════════════════════
          DESKTOP — grille inline éditable
      ══════════════════════════════════════ */}
      <div className="devis-line desktop-only" style={familleColor ? {
        borderLeft: `5px solid ${familleColor}`,
        background: hexRgba(familleColor, 0.08),
      } : undefined}>
        <div className="dg-col-desig">
          <input className="line-input line-designation" value={ligne.designation}
            onChange={(e) => onModifier(ligne.id, { designation: e.target.value })}
            placeholder="Désignation" />
        </div>
        <div className="dg-col-type">
          <select className="line-select" value={ligne.type}
            onChange={(e) => onModifier(ligne.id, { type: e.target.value as LigneDevis['type'] })}>
            <option value="fourniture">Fourniture</option>
            <option value="pose">Pose</option>
            <option value="forfait">Forfait</option>
          </select>
        </div>
        <div className="dg-col-qte">
          <input className="line-input line-number" type="text" inputMode="decimal"
            value={ligne.quantite}
            onFocus={(e) => e.target.select()}
            onChange={(e) => onModifier(ligne.id, { quantite: parseFloat(e.target.value) || 0 })} />
          {ligne.article?.unite && <span className="line-unite-badge">{ligne.article.unite}</span>}
        </div>
        <div className="dg-col-achat">
          <input className="line-input line-number" type="text" inputMode="decimal"
            value={ligne.prixAchatHT}
            onFocus={(e) => e.target.select()}
            onChange={(e) => onModifier(ligne.id, { prixAchatHT: parseFloat(e.target.value) || 0 })} />
        </div>
        <div className="dg-col-vente">
          <input className="line-input line-number" type="text" inputMode="decimal"
            value={ligne.prixVenteHT}
            onFocus={(e) => e.target.select()}
            onChange={(e) => onModifier(ligne.id, { prixVenteHT: parseFloat(e.target.value) || 0 })} />
        </div>
        <div className="dg-col-total">{formatEuros(total)}</div>
        <div className="dg-col-act">
          <button className="btn-icon-only btn-danger" onClick={() => onSupprimer(ligne.id)} type="button" title="Supprimer">✕</button>
        </div>
      </div>

      {/* ══════════════════════════════════════
          MOBILE — carte vue / édition
      ══════════════════════════════════════ */}
      <div className="mobile-only">

        {/* Mode vue */}
        {!editing && (
          <div className="dlm-view" onClick={() => setEditing(true)} role="button" tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(true)}
            style={familleColor ? {
              borderLeft: `5px solid ${familleColor}`,
              background: hexRgba(familleColor, 0.07),
            } : undefined}>
            <div className="dlm-view-main">
              <span className="dlm-designation">{ligne.designation || <em>Sans désignation</em>}</span>
              <span className="dlm-total">{formatEuros(total)}</span>
            </div>
            <div className="dlm-view-sub">
              {familleLabel && (
              <span className="dlm-badge dlm-badge-famille" style={{
                background: familleColor + '18',
                color: familleColor,
                borderColor: familleColor + '40',
              }}>{familleLabel}</span>
            )}
            <span className="dlm-badge">{typeLabel[ligne.type]}</span>
              <span className="dlm-qty">
                {ligne.quantite} {ligne.article?.unite ?? 'u'} × {formatEuros(ligne.prixVenteHT)}
              </span>
              <span className="dlm-edit-hint">Modifier →</span>
            </div>
          </div>
        )}

        {/* Mode édition */}
        {editing && (
          <div className="dlm-edit">
            <div className="dlm-edit-title">Modifier la ligne</div>

            <div className="dlm-field">
              <label className="dlm-label">Désignation</label>
              <input className="dlm-input" value={draft.designation}
                onChange={(e) => setDraft({ ...draft, designation: e.target.value })}
                placeholder="Désignation" autoFocus />
            </div>

            <div className="dlm-row2">
              <div className="dlm-field">
                <label className="dlm-label">Type</label>
                <select className="dlm-select" value={draft.type}
                  onChange={(e) => setDraft({ ...draft, type: e.target.value as LigneDevis['type'] })}>
                  <option value="fourniture">Fourniture</option>
                  <option value="pose">Pose</option>
                  <option value="forfait">Forfait</option>
                </select>
              </div>
              <div className="dlm-field">
                <label className="dlm-label">Quantité {ligne.article?.unite ? `(${ligne.article.unite})` : ''}</label>
                <input className="dlm-input dlm-number" type="text" inputMode="decimal"
                  value={draft.quantite}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => setDraft({ ...draft, quantite: parseFloat(e.target.value) || 0 })} />
              </div>
            </div>

            <div className="dlm-row2">
              <div className="dlm-field">
                <label className="dlm-label">Prix achat HT</label>
                <div className="dlm-input-wrap">
                  <input className="dlm-input dlm-number" type="text" inputMode="decimal"
                    value={draft.prixAchatHT}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => setDraft({ ...draft, prixAchatHT: parseFloat(e.target.value) || 0 })} />
                  <span className="dlm-suffix">€</span>
                </div>
              </div>
              <div className="dlm-field">
                <label className="dlm-label">Prix vente HT</label>
                <div className="dlm-input-wrap">
                  <input className="dlm-input dlm-number" type="text" inputMode="decimal"
                    value={draft.prixVenteHT}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => setDraft({ ...draft, prixVenteHT: parseFloat(e.target.value) || 0 })} />
                  <span className="dlm-suffix">€</span>
                </div>
              </div>
            </div>

            <div className="dlm-total-preview">
              Total : <strong>{formatEuros(draft.quantite * draft.prixVenteHT)}</strong>
            </div>

            <div className="dlm-actions">
              <button className="dlm-btn-cancel" onClick={() => setEditing(false)} type="button">Annuler</button>
              <button className="dlm-btn-suppr" onClick={() => { onSupprimer(ligne.id); setEditing(false); }} type="button">Supprimer</button>
              <button className="dlm-btn-valider" onClick={handleValider} type="button">✓ Valider</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
