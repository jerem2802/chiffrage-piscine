export type TypeFond = 'plat' | 'pente_douce' | 'pointe_diamant';

export interface DimensionsBassin {
  longueur: number;
  largeur: number;
  profondeurMini: number;
  profondeurMaxi: number;
  typeFond: TypeFond;
  securitePct: number; // pourcentage de majoration (ex: 10 pour 10%)
}

export interface SurfacesBassin {
  fond: number;
  paroisLongueur: number;
  paroisLargeur: number;
  totalBrute: number;
  totalMajoree: number;
}

export const TYPE_FOND_LABELS: Record<TypeFond, string> = {
  plat: 'Fond plat',
  pente_douce: 'Pente douce',
  pointe_diamant: 'Pointe de diamant',
};
