/**
 * Catalogue produits — Fournisseur : Aqua Fermeture
 * Source : articles.json
 */

import type { Article } from '../types/article';
import rawData from './articles.json';

interface RawArticle {
  id: string;
  familyKey: string;
  familyLabel: string;
  familyColor: string;
  subFamily?: string;
  reference: string;
  designation: string;
  unit: string;
  pricePublicHt: number | null;
  discountPct: number | null;
  priceNetHt: number;
  searchText?: string;
  aliases?: string[];
  notes?: string;
}

export const ARTICLES_SAMPLE: Article[] = (rawData as RawArticle[]).map((a) => ({
  id: a.id,
  reference: a.reference ?? '',
  designation: a.designation,
  famille: a.familyKey,
  familleLabel: a.familyLabel,
  familleColor: a.familyColor,
  sousFamille: a.subFamily,
  unite: a.unit,
  fournisseur: 'Aqua Fermeture',
  prixPublicHT: a.pricePublicHt,
  remiseProPct: a.discountPct,
  prixNetHT: a.priceNetHt,
  margePct: 0,
  prixVenteHT: a.priceNetHt,
  searchText: a.searchText,
  aliases: a.aliases,
  notes: a.notes,
}));
