export interface Article {
  id: string;
  reference: string;
  designation: string;
  famille: string;
  sousFamille?: string;
  unite: string;
  fournisseur: string;
  prixPublicHT: number;
  remiseProPct: number;
  prixNetHT: number;
  margePct: number;
  prixVenteHT: number;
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
