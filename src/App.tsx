import { useState } from 'react';
import { Header } from './components/layout/Header';
import { ChiffragePage } from './pages/ChiffragePage';
import { DevisListePage } from './pages/DevisListePage';
import { useDevis } from './hooks/useDevis';
import type { Devis } from './types/devis';

type Onglet = 'chiffrage' | 'liste';

function App() {
  const [onglet, setOnglet] = useState<Onglet>('chiffrage');

  const {
    devis,
    updateMeta,
    nouveauDevis,
    chargerDevis,
    sauvegarder,
    ajouterArticle,
    ajouterLigneLibre,
    modifierLigne,
    supprimerLigne,
    updateMainOeuvre,
    ajouterPosteMainOeuvre,
    modifierPosteMainOeuvre,
    supprimerPosteMainOeuvre,
    updateEscalier,
  } = useDevis();

  const handleOuvrir = (d: Devis) => {
    chargerDevis(d);
    setOnglet('chiffrage');
  };

  return (
    <div className="app">
      <Header
        nomDevis={devis.nom}
        client={devis.client}
        onNomChange={(val) => updateMeta({ nom: val })}
        onClientChange={(val) => updateMeta({ client: val })}
        onNouveauDevis={nouveauDevis}
        onSauvegarder={sauvegarder}
      />

      <nav className="app-tabs">
        <button
          className={`tab-btn${onglet === 'chiffrage' ? ' tab-active' : ''}`}
          onClick={() => setOnglet('chiffrage')}
        >
          Chiffrage en cours
        </button>
        <button
          className={`tab-btn${onglet === 'liste' ? ' tab-active' : ''}`}
          onClick={() => setOnglet('liste')}
        >
          Mes chiffrages
        </button>
      </nav>

      {onglet === 'chiffrage' ? (
        <ChiffragePage
          devis={devis}
          ajouterArticle={ajouterArticle}
          ajouterLigneLibre={ajouterLigneLibre}
          modifierLigne={modifierLigne}
          supprimerLigne={supprimerLigne}
          updateMainOeuvre={updateMainOeuvre}
          ajouterPosteMainOeuvre={ajouterPosteMainOeuvre}
          modifierPosteMainOeuvre={modifierPosteMainOeuvre}
          supprimerPosteMainOeuvre={supprimerPosteMainOeuvre}
          updateEscalier={updateEscalier}
        />
      ) : (
        <DevisListePage onOuvrir={handleOuvrir} />
      )}
    </div>
  );
}

export default App;
