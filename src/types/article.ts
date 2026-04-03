export interface Article {
  id: string;
  reference: string;
  designation: string;
  famille: string;
  familleLabel: string;
  familleColor: string;
  sousFamille?: string;
  unite: string;
  fournisseur: string;
  prixPublicHT: number | null;
  remiseProPct: number | null;
  prixNetHT: number;
  margePct: number;
  prixVenteHT: number;
  searchText?: string;
  aliases?: string[];
  notes?: string;
}

export type FamilleArticle =
  | 'liner'
  | 'coque'
  | 'beton'
  | 'filtration'
  | 'pompe'
  | 'traitement'
  | 'accessoire'
  | 'escalier'
  | 'autre';
