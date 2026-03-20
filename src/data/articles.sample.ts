/**
 * Catalogue produits — Fournisseur : Aqua Fermeture
 *
 * Source : articles.json
 * prixVenteHT initialisé = prixNetHT (à ajuster par ligne dans le chiffrage)
 */

import type { Article } from '../types/article';
import rawData from './articles.json';

interface RawArticle {
  id: string;
  family: string;
  subFamily?: string;
  reference: string;
  designation: string;
  unit: string;
  pricePublicHt: number;
  discountPct: number;
  priceNetHt: number;
  notes?: string;
}

export const ARTICLES_SAMPLE: Article[] = (rawData as RawArticle[]).map((a) => ({
  id: a.id,
  reference: a.reference ?? '',
  designation: a.designation,
  famille: a.family.toLowerCase(),
  sousFamille: a.subFamily,
  unite: a.unit,
  fournisseur: 'Aqua Fermeture',
  prixPublicHT: a.pricePublicHt,
  remiseProPct: a.discountPct,
  prixNetHT: a.priceNetHt,
  margePct: 0,
  prixVenteHT: a.priceNetHt,
  notes: a.notes,
}));
