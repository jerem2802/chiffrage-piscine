import { useState, useEffect, useCallback } from 'react';
import type { Devis } from '../types/devis';
import { chargerDevisRecents, supprimerDevisRecent } from '../storage/localStorage';
import { calculerTotaux } from '../calculations/devis';
import { formatEuros } from '../utils/format';

interface DevisListePageProps {
  onOuvrir: (devis: Devis) => void;
}

export function DevisListePage({ onOuvrir }: DevisListePageProps) {
  const [liste, setListe] = useState<Devis[]>([]);
  const [recherche, setRecherche] = useState('');

  const recharger = useCallback(() => {
    setListe(chargerDevisRecents());
  }, []);

  useEffect(() => {
    recharger();
  }, [recharger]);

  const handleSupprimer = (id: string) => {
    if (!confirm('Supprimer ce chiffrage ?')) return;
    supprimerDevisRecent(id);
    recharger();
  };

  const filtres = liste.filter((d) => {
    const q = recherche.toLowerCase();
    return (
      d.nom.toLowerCase().includes(q) ||
      d.client.toLowerCase().includes(q)
    );
  });

  return (
    <main className="devis-liste-page">
      <div className="devis-liste-header">
        <h2 className="devis-liste-titre">Chiffrages sauvegardés</h2>
        <input
          className="devis-liste-search"
          placeholder="Rechercher par nom ou client..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {filtres.length === 0 ? (
        <div className="devis-liste-empty">
          {liste.length === 0
            ? 'Aucun chiffrage sauvegardé. Utilisez le bouton « Sauvegarder » dans l\'onglet Chiffrage.'
            : 'Aucun résultat pour cette recherche.'}
        </div>
      ) : (
        <div className="devis-liste-table-wrapper">
          <table className="devis-liste-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Client</th>
                <th>Date</th>
                <th className="col-num">Lignes</th>
                <th className="col-num">Total HT</th>
                <th className="col-num">Total TTC</th>
                <th className="col-num">Marge</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtres.map((d) => {
                const totaux = calculerTotaux(d.lignes, d.mainOeuvre, d.escalier, d.tvaRate);
                const date = new Date(d.dateCreation).toLocaleDateString('fr-FR');
                return (
                  <tr key={d.id} className="devis-liste-row">
                    <td className="cell-nom">{d.nom || '—'}</td>
                    <td className="cell-client">{d.client || <span className="muted">—</span>}</td>
                    <td className="cell-date muted">{date}</td>
                    <td className="col-num muted">{d.lignes.length}</td>
                    <td className="col-num">{formatEuros(totaux.totalHT)}</td>
                    <td className="col-num cell-ttc">{formatEuros(totaux.totalTTC)}</td>
                    <td className="col-num cell-marge">{totaux.margeBrutePct.toFixed(1)} %</td>
                    <td className="cell-actions">
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => onOuvrir(d)}
                        title="Ouvrir ce chiffrage"
                      >
                        Ouvrir
                      </button>
                      <button
                        className="btn-icon-only btn-danger"
                        onClick={() => handleSupprimer(d.id)}
                        title="Supprimer"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
