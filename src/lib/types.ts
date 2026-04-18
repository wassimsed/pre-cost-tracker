export interface DirectCost {
  id: string;
  element: string;
  unite?: string;
  quantiteStandard: number;
  coutUnitaireStandard: number;
  quantiteReelle: number;
  coutUnitaireReel: number;
}

export interface IndirectCenter {
  id: string;
  nom: string;
  natureUO: string;
  chargesFixes: number;
  chargesVariablesUnitaires: number;
  activiteNormale: number;
  uoStandardParUnite: number;
  uoReellesConsommees: number;
  coutUnitaireReelUO: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  productionNormale: number;
  productionPrevue: number;
  productionReelle: number;
  directCosts: DirectCost[];
  indirectCenters: IndirectCenter[];
}
