import type { LigneDevis } from '../../types/devis';
import { DevisLine } from './DevisLine';
import { Button } from '../../components/ui/Button';

interface DevisTableProps {
  lignes: LigneDevis[];
  onModifier: (id: string, champs: Partial<LigneDevis>) => void;
  onSupprimer: (id: string) => void;
  onAjouterLigneLibre: () => void;
}

export function DevisTable({ lignes, onModifier, onSupprimer, onAjouterLigneLibre }: DevisTableProps) {
  if (lignes.length === 0) {
    return (
      <div className="devis-empty">
        <p>Aucun article. Recherchez un article ci-dessus ou ajoutez une ligne libre.</p>
        <Button variant="ghost" size="sm" onClick={onAjouterLigneLibre}>+ Ligne libre</Button>
      </div>
    );
  }

  return (
    <div className="devis-grid-wrapper">
      {/* En-têtes — desktop uniquement */}
      <div className="devis-grid-head">
        <div className="dg-col-desig">Désignation</div>
        <div className="dg-col-type">Type</div>
        <div className="dg-col-qte">Qté</div>
        <div className="dg-col-achat">P. achat HT</div>
        <div className="dg-col-vente">P. vente HT</div>
        <div className="dg-col-total">Total HT</div>
        <div className="dg-col-act"></div>
      </div>

      <div className="devis-grid-body">
        {lignes.map((ligne) => (
          <DevisLine key={ligne.id} ligne={ligne} onModifier={onModifier} onSupprimer={onSupprimer} />
        ))}
      </div>

      <div className="devis-table-footer">
        <Button variant="ghost" size="sm" onClick={onAjouterLigneLibre}>+ Ligne libre</Button>
      </div>
    </div>
  );
}
