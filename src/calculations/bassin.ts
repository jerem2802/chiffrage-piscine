import type { DimensionsBassin, SurfacesBassin, TypeFond } from '../types/bassin';

/**
 * Calcule la longueur développée du fond selon le type.
 * Pour pente douce et pointe de diamant, le fond est incliné
 * donc sa longueur réelle est > longueur horizontale.
 */
function longueurFondReelle(
  longueur: number,
  profMini: number,
  profMaxi: number,
  typeFond: TypeFond
): number {
  if (typeFond === 'plat') return longueur;

  const deltaProf = profMaxi - profMini;

  if (typeFond === 'pente_douce') {
    // Pente sur toute la longueur
    return Math.sqrt(longueur ** 2 + deltaProf ** 2);
  }

  if (typeFond === 'pointe_diamant') {
    // Deux pentes symétriques depuis le milieu
    const demi = longueur / 2;
    return 2 * Math.sqrt(demi ** 2 + deltaProf ** 2);
  }

  return longueur;
}

/**
 * Calcule la hauteur moyenne des parois pour les murs de longueur.
 */
function hauteurMoyenneParois(profMini: number, profMaxi: number): number {
  return (profMini + profMaxi) / 2;
}

/**
 * Calcule toutes les surfaces d'un bassin.
 */
export function calculerSurfaces(dim: DimensionsBassin): SurfacesBassin {
  const { longueur, largeur, profondeurMini, profondeurMaxi, typeFond, securitePct } = dim;

  const longFondReelle = longueurFondReelle(longueur, profondeurMini, profondeurMaxi, typeFond);
  const fond = longFondReelle * largeur;

  // Parois de longueur (2 murs) : hauteur moyenne × longueur × 2
  const hautMoy = hauteurMoyenneParois(profondeurMini, profondeurMaxi);
  const paroisLongueur = 2 * longueur * hautMoy;

  // Parois de largeur (2 murs) : hauteur mini × largeur + hauteur maxi × largeur
  // (un petit bout et un grand bout)
  const paroisLargeur = largeur * profondeurMini + largeur * profondeurMaxi;

  const totalBrute = fond + paroisLongueur + paroisLargeur;
  const totalMajoree = totalBrute * (1 + securitePct / 100);

  return {
    fond: round2(fond),
    paroisLongueur: round2(paroisLongueur),
    paroisLargeur: round2(paroisLargeur),
    totalBrute: round2(totalBrute),
    totalMajoree: round2(totalMajoree),
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
