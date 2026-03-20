import type { Article } from './article';

export interface LigneDevis {
  id: string;
  article: Article | null; // null pour ligne libre manuelle
  designation: string;     // utilisé si article null
  quantite: number;
  prixAchatHT: number;
  prixVenteHT: number;
  type: 'fourniture' | 'pose' | 'forfait';
  estManuelle: boolean;
}

export interface ForfaitMainOeuvre {
  actif: boolean;
  mode: 'poste' | 'forfait';
  lignes: LigneMainOeuvre[];
  forfaitTotal: number; // utilisé si mode === 'forfait'
}

export type UniteFacturation = 'h' | 'm2' | 'ml' | 'u' | 'forfait';

export const UNITES_FACTURATION: { value: UniteFacturation; label: string; suffixe: string }[] = [
  { value: 'h',      label: 'Taux horaire',    suffixe: 'h' },
  { value: 'm2',     label: 'Mètre carré',     suffixe: 'm²' },
  { value: 'ml',     label: 'Mètre linéaire',  suffixe: 'ml' },
  { value: 'u',      label: 'Unité',           suffixe: 'u' },
  { value: 'forfait',label: 'Forfait fixe',    suffixe: '€ HT' },
];

export interface LigneMainOeuvre {
  id: string;
  poste: string;
  unite: UniteFacturation;
  quantite: number;
  tauxUnitaire: number;
}

export interface ForfaitEscalier {
  actif: boolean;
  designation: string;
  montantHT: number;
}

export interface TotauxDevis {
  totalFournitureHT: number;
  totalPoseHT: number;
  totalHT: number;
  tvaRate: number;
  totalTVA: number;
  totalTTC: number;
  totalAchatHT: number;
  margebrute: number;
  margeBrutePct: number;
}

export interface Devis {
  id: string;
  nom: string;
  client: string;
  dateCreation: string;
  lignes: LigneDevis[];
  mainOeuvre: ForfaitMainOeuvre;
  escalier: ForfaitEscalier;
  tvaRate: number;
}
