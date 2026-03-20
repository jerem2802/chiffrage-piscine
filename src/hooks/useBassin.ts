import { useState } from 'react';
import type { DimensionsBassin, SurfacesBassin } from '../types/bassin';
import { calculerSurfaces } from '../calculations/bassin';
import { chargerParametres } from '../storage/localStorage';

const params = chargerParametres();

const DIMENSIONS_DEFAUT: DimensionsBassin = {
  longueur: 0,
  largeur: 0,
  profondeurMini: 0,
  profondeurMaxi: 0,
  typeFond: 'plat',
  securitePct: params.securiteSurfacePct,
};

export function useBassin() {
  const [dimensions, setDimensions] = useState<DimensionsBassin>(DIMENSIONS_DEFAUT);
  const [surfaces, setSurfaces] = useState<SurfacesBassin | null>(null);

  function updateDimension<K extends keyof DimensionsBassin>(
    key: K,
    value: DimensionsBassin[K]
  ) {
    setDimensions((prev) => ({ ...prev, [key]: value }));
  }

  function calculer() {
    const s = calculerSurfaces(dimensions);
    setSurfaces(s);
  }

  function reset() {
    setDimensions(DIMENSIONS_DEFAUT);
    setSurfaces(null);
  }

  return { dimensions, updateDimension, calculer, surfaces, reset };
}
