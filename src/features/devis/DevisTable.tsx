
import type { LigneDevis } from '../../types/devis';
import { DevisLine } from './DevisLine';
import { Button } from '../../components/ui/Button';

interface DevisTableProps {
  lignes: LigneDevis[];
  onModifier: (id: string, champs: Partial<LigneDevis>) => void;
  onSupprimer: (id: string) => void;
  onAjouterLigneLibre: () => void;
}

export function DevisTable({
  lignes,
  onModifier,
  onSupprimer,
  onAjouterLigneLibre,
}: DevisTableProps) {
  if (lignes.length === 0) {
    return (
      <div className="devis-empty">
        <p>Aucun article. Recherchez un article ci-dessus ou ajoutez une ligne libre.</p>
        <Button variant="ghost" size="sm" onClick={onAjouterLigneLibre}>
          + Ligne libre
        </Button>
      </div>
    );
  }

  return (
    <div className="devis-table-wrapper">
      <table className="devis-table">
        <thead>
          <tr>
            <th className="col-designation">Désignation</th>
            <th className="col-type">Type</th>
            <th className="col-unite">Unité</th>
            <th className="col-qte">Qté</th>
            <th className="col-achat">P. achat HT</th>
            <th className="col-vente">P. vente HT</th>
            <th className="col-total">Total HT</th>
            <th className="col-actions"></th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((ligne) => (
            <DevisLine
              key={ligne.id}
              ligne={ligne}
              onModifier={onModifier}
              onSupprimer={onSupprimer}
            />
          ))}
        </tbody>
      </table>
      <div className="devis-table-footer">
        <Button variant="ghost" size="sm" onClick={onAjouterLigneLibre}>
          + Ligne libre
        </Button>
      </div>
    </div>
  );
}
