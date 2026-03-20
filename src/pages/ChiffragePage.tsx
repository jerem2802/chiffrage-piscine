import { useMemo } from 'react';
import type { Article } from '../types/article';
import type { Devis, LigneDevis, ForfaitMainOeuvre, ForfaitEscalier, LigneMainOeuvre } from '../types/devis';
import { calculerTotaux } from '../calculations/devis';
import { ArticleSearch } from '../features/search/ArticleSearch';
import { BassinCalculator } from '../features/bassin/BassinCalculator';
import { DevisTable } from '../features/devis/DevisTable';
import { DevisTotaux } from '../features/devis/DevisTotaux';
import { MainOeuvre } from '../features/devis/MainOeuvre';
import { EscalierForfait } from '../features/devis/EscalierForfait';
import { Card } from '../components/ui/Card';

interface ChiffragePageProps {
  devis: Devis;
  ajouterArticle: (article: Article, quantite?: number) => void;
  ajouterLigneLibre: () => void;
  modifierLigne: (id: string, champs: Partial<LigneDevis>) => void;
  supprimerLigne: (id: string) => void;
  updateMainOeuvre: (champs: Partial<ForfaitMainOeuvre>) => void;
  ajouterPosteMainOeuvre: () => void;
  modifierPosteMainOeuvre: (id: string, champs: Partial<LigneMainOeuvre>) => void;
  supprimerPosteMainOeuvre: (id: string) => void;
  updateEscalier: (champs: Partial<ForfaitEscalier>) => void;
}

export function ChiffragePage({
  devis,
  ajouterArticle,
  ajouterLigneLibre,
  modifierLigne,
  supprimerLigne,
  updateMainOeuvre,
  ajouterPosteMainOeuvre,
  modifierPosteMainOeuvre,
  supprimerPosteMainOeuvre,
  updateEscalier,
}: ChiffragePageProps) {
  const totaux = useMemo(
    () => calculerTotaux(devis.lignes, devis.mainOeuvre, devis.escalier, devis.tvaRate),
    [devis.lignes, devis.mainOeuvre, devis.escalier, devis.tvaRate]
  );

  return (
    <main className="chiffrage-page">
      <section className="section-search">
        <ArticleSearch onSelect={ajouterArticle} />
      </section>

      <div className="chiffrage-layout">
        <div className="chiffrage-main">
          <Card title="Lignes du chiffrage">
            <DevisTable
              lignes={devis.lignes}
              onModifier={modifierLigne}
              onSupprimer={supprimerLigne}
              onAjouterLigneLibre={ajouterLigneLibre}
            />
          </Card>

          <Card title="Options">
            <MainOeuvre
              mainOeuvre={devis.mainOeuvre}
              onUpdate={updateMainOeuvre}
              onAjouterPoste={ajouterPosteMainOeuvre}
              onModifierPoste={modifierPosteMainOeuvre}
              onSupprimerPoste={supprimerPosteMainOeuvre}
            />
            <EscalierForfait
              escalier={devis.escalier}
              onUpdate={updateEscalier}
            />
          </Card>
        </div>

        <aside className="chiffrage-aside">
          <DevisTotaux totaux={totaux} />
          <BassinCalculator />
        </aside>
      </div>
    </main>
  );
}
