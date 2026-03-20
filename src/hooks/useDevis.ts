import { useState, useCallback, useEffect } from 'react';
import type { Article } from '../types/article';
import type {
  Devis,
  LigneDevis,
  ForfaitMainOeuvre,
  ForfaitEscalier,
  LigneMainOeuvre,
} from '../types/devis';
import { genId } from '../utils/format';
import {
  sauvegarderDevisCourant,
  chargerDevisCourant,
  sauvegarderDevisRecent,
  chargerParametres,
} from '../storage/localStorage';
export { chargerDevisRecents, supprimerDevisRecent } from '../storage/localStorage';

const params = chargerParametres();

function devisVide(): Devis {
  return {
    id: genId(),
    nom: 'Nouveau chiffrage',
    client: '',
    dateCreation: new Date().toISOString(),
    lignes: [],
    mainOeuvre: {
      actif: false,
      mode: 'poste',
      lignes: [],
      forfaitTotal: 0,
    },
    escalier: {
      actif: false,
      designation: 'Forfait escalier',
      montantHT: 0,
    },
    tvaRate: params.tvaRate,
  };
}

export function useDevis() {
  const [devis, setDevis] = useState<Devis>(() => {
    return chargerDevisCourant() ?? devisVide();
  });

  // Auto-save à chaque modification
  useEffect(() => {
    sauvegarderDevisCourant(devis);
  }, [devis]);

  // --- Lignes ---

  const ajouterArticle = useCallback((article: Article, quantite = 1) => {
    const ligne: LigneDevis = {
      id: genId(),
      article,
      designation: article.designation,
      quantite,
      prixAchatHT: article.prixNetHT,
      prixVenteHT: article.prixVenteHT,
      type: 'fourniture',
      estManuelle: false,
    };
    setDevis((prev) => ({ ...prev, lignes: [...prev.lignes, ligne] }));
  }, []);

  const ajouterLigneLibre = useCallback(() => {
    const ligne: LigneDevis = {
      id: genId(),
      article: null,
      designation: '',
      quantite: 1,
      prixAchatHT: 0,
      prixVenteHT: 0,
      type: 'fourniture',
      estManuelle: true,
    };
    setDevis((prev) => ({ ...prev, lignes: [...prev.lignes, ligne] }));
  }, []);

  const modifierLigne = useCallback(
    (id: string, champs: Partial<LigneDevis>) => {
      setDevis((prev) => ({
        ...prev,
        lignes: prev.lignes.map((l) => (l.id === id ? { ...l, ...champs } : l)),
      }));
    },
    []
  );

  const supprimerLigne = useCallback((id: string) => {
    setDevis((prev) => ({
      ...prev,
      lignes: prev.lignes.filter((l) => l.id !== id),
    }));
  }, []);

  // --- Main d'œuvre ---

  const updateMainOeuvre = useCallback(
    (champs: Partial<ForfaitMainOeuvre>) => {
      setDevis((prev) => ({
        ...prev,
        mainOeuvre: { ...prev.mainOeuvre, ...champs },
      }));
    },
    []
  );

  const ajouterPosteMainOeuvre = useCallback(() => {
    const ligne: LigneMainOeuvre = {
      id: genId(),
      poste: '',
      unite: 'h',
      quantite: 0,
      tauxUnitaire: params.tauxHoraireDefaut,
    };
    setDevis((prev) => ({
      ...prev,
      mainOeuvre: {
        ...prev.mainOeuvre,
        lignes: [...prev.mainOeuvre.lignes, ligne],
      },
    }));
  }, []);

  const modifierPosteMainOeuvre = useCallback(
    (id: string, champs: Partial<LigneMainOeuvre>) => {
      setDevis((prev) => ({
        ...prev,
        mainOeuvre: {
          ...prev.mainOeuvre,
          lignes: prev.mainOeuvre.lignes.map((l) =>
            l.id === id ? { ...l, ...champs } : l
          ),
        },
      }));
    },
    []
  );

  const supprimerPosteMainOeuvre = useCallback((id: string) => {
    setDevis((prev) => ({
      ...prev,
      mainOeuvre: {
        ...prev.mainOeuvre,
        lignes: prev.mainOeuvre.lignes.filter((l) => l.id !== id),
      },
    }));
  }, []);

  // --- Escalier ---

  const updateEscalier = useCallback((champs: Partial<ForfaitEscalier>) => {
    setDevis((prev) => ({
      ...prev,
      escalier: { ...prev.escalier, ...champs },
    }));
  }, []);

  // --- Gestion devis ---

  const nouveauDevis = useCallback(() => {
    setDevis(devisVide());
  }, []);

  const chargerDevis = useCallback((d: Devis) => {
    setDevis(d);
  }, []);

  const sauvegarder = useCallback(() => {
    sauvegarderDevisRecent(devis);
  }, [devis]);

  const updateMeta = useCallback(
    (champs: Partial<Pick<Devis, 'nom' | 'client' | 'tvaRate'>>) => {
      setDevis((prev) => ({ ...prev, ...champs }));
    },
    []
  );

  return {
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
    nouveauDevis,
    chargerDevis,
    sauvegarder,
    updateMeta,
  };
}
