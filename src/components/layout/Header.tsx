
import { Button } from '../ui/Button';

interface HeaderProps {
  nomDevis: string;
  client: string;
  onNomChange: (val: string) => void;
  onClientChange: (val: string) => void;
  onNouveauDevis: () => void;
  onSauvegarder: () => void;
}

export function Header({
  nomDevis,
  client,
  onNomChange,
  onClientChange,
  onNouveauDevis,
  onSauvegarder,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <span className="header-logo">🏊</span>
        <span className="header-title">Chiffrage Piscine</span>
      </div>

      <div className="header-devis-info">
        <input
          className="header-input header-nom"
          value={nomDevis}
          onChange={(e) => onNomChange(e.target.value)}
          placeholder="Nom du chiffrage"
        />
        <input
          className="header-input header-client"
          value={client}
          onChange={(e) => onClientChange(e.target.value)}
          placeholder="Client"
        />
      </div>

      <div className="header-actions">
        <Button variant="ghost" size="sm" onClick={onSauvegarder}>
          Sauvegarder
        </Button>
        <Button variant="secondary" size="sm" onClick={onNouveauDevis}>
          + Nouveau
        </Button>
      </div>
    </header>
  );
}
