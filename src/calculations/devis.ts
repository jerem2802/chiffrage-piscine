import type {
  LigneDevis,
  ForfaitMainOeuvre,
  ForfaitEscalier,
  TotauxDevis,
} from '../types/devis';

export function calculerTotalLigne(ligne: LigneDevis): number {
  return round2(ligne.quantite * ligne.prixVenteHT);
}

export function calculerTotalAchatLigne(ligne: LigneDevis): number {
  return round2(ligne.quantite * ligne.prixAchatHT);
}

export function calculerTotalMainOeuvre(mo: ForfaitMainOeuvre): number {
  if (!mo.actif) return 0;
  if (mo.mode === 'forfait') return mo.forfaitTotal;
  return round2(
    mo.lignes.reduce((sum, l) =>
      sum + (l.unite === 'forfait' ? l.tauxUnitaire : l.quantite * l.tauxUnitaire), 0)
  );
}

export function calculerTotaux(
  lignes: LigneDevis[],
  mainOeuvre: ForfaitMainOeuvre,
  escalier: ForfaitEscalier,
  tvaRate: number
): TotauxDevis {
  const lignesFourniture = lignes.filter((l) => l.type === 'fourniture');
  const lignesPose = lignes.filter((l) => l.type === 'pose');

  const totalFournitureHT = round2(
    lignesFourniture.reduce((sum, l) => sum + calculerTotalLigne(l), 0)
  );

  let totalPoseHT = round2(
    lignesPose.reduce((sum, l) => sum + calculerTotalLigne(l), 0)
  );
  totalPoseHT += calculerTotalMainOeuvre(mainOeuvre);

  const totalEscalier = escalier.actif ? escalier.montantHT : 0;

  const totalHT = round2(totalFournitureHT + totalPoseHT + totalEscalier);
  const totalTVA = round2(totalHT * (tvaRate / 100));
  const totalTTC = round2(totalHT + totalTVA);

  const totalAchatHT = round2(
    lignes.reduce((sum, l) => sum + calculerTotalAchatLigne(l), 0)
  );
  const margebrute = round2(totalHT - totalAchatHT);
  const margeBrutePct = totalHT > 0 ? round2((margebrute / totalHT) * 100) : 0;

  return {
    totalFournitureHT,
    totalPoseHT,
    totalHT,
    tvaRate,
    totalTVA,
    totalTTC,
    totalAchatHT,
    margebrute,
    margeBrutePct,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
