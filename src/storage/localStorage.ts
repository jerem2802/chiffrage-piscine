import type { Devis } from '../types/devis';

const KEYS = {
  DEVIS_COURANT: 'chiffrage_devis_courant',
  DEVIS_RECENTS: 'chiffrage_devis_recents',
  PARAMETRES: 'chiffrage_parametres',
} as const;

const MAX_RECENTS = 200;

// --- Devis courant ---

export function sauvegarderDevisCourant(devis: Devis): void {
  try {
    localStorage.setItem(KEYS.DEVIS_COURANT, JSON.stringify(devis));
  } catch {
    console.warn('Impossible de sauvegarder le devis courant');
  }
}

export function chargerDevisCourant(): Devis | null {
  try {
    const raw = localStorage.getItem(KEYS.DEVIS_COURANT);
    return raw ? (JSON.parse(raw) as Devis) : null;
  } catch {
    return null;
  }
}

// --- Devis récents ---

export function sauvegarderDevisRecent(devis: Devis): void {
  try {
    const existants = chargerDevisRecents();
    const filtres = existants.filter((d) => d.id !== devis.id);
    const mis_a_jour = [devis, ...filtres].slice(0, MAX_RECENTS);
    localStorage.setItem(KEYS.DEVIS_RECENTS, JSON.stringify(mis_a_jour));
  } catch {
    console.warn('Impossible de sauvegarder dans les récents');
  }
}

export function supprimerDevisRecent(id: string): void {
  try {
    const existants = chargerDevisRecents();
    localStorage.setItem(KEYS.DEVIS_RECENTS, JSON.stringify(existants.filter((d) => d.id !== id)));
  } catch {
    console.warn('Impossible de supprimer le devis');
  }
}

export function chargerDevisRecents(): Devis[] {
  try {
    const raw = localStorage.getItem(KEYS.DEVIS_RECENTS);
    return raw ? (JSON.parse(raw) as Devis[]) : [];
  } catch {
    return [];
  }
}

// --- Paramètres ---

export interface Parametres {
  tvaRate: number;
  securiteSurfacePct: number;
  tauxHoraireDefaut: number;
}

export const PARAMETRES_DEFAUT: Parametres = {
  tvaRate: 10, // TVA piscine 10%
  securiteSurfacePct: 10,
  tauxHoraireDefaut: 45,
};

export function sauvegarderParametres(params: Parametres): void {
  try {
    localStorage.setItem(KEYS.PARAMETRES, JSON.stringify(params));
  } catch {
    console.warn('Impossible de sauvegarder les paramètres');
  }
}

export function chargerParametres(): Parametres {
  try {
    const raw = localStorage.getItem(KEYS.PARAMETRES);
    return raw ? { ...PARAMETRES_DEFAUT, ...(JSON.parse(raw) as Partial<Parametres>) } : PARAMETRES_DEFAUT;
  } catch {
    return PARAMETRES_DEFAUT;
  }
}
