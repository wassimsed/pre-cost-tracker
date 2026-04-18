import type { DirectCost, IndirectCenter, Project } from "./types";

export const EUR_TO_DA_RATE = 150;

export function eurToDa(value: number, rate = EUR_TO_DA_RATE): number {
  return Math.round(value * rate);
}

export function formatDA(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? "−" : "";
  const abs = Math.abs(rounded);
  // French: non-breaking space as thousands separator
  const str = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${sign}${str}\u00A0DA`;
}

export function formatNumber(value: number, decimals = 0): string {
  const fixed = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  const [intPart, decPart] = fixed.split(".");
  const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return decPart ? `${withSep},${decPart}` : withSep;
}

export interface DirectComputed {
  id: string;
  label: string;
  CRPR: number;
  CPPR: number;
  CPPP: number;
  ecart: number;
  coutStandardUnitaire: number;
}

export interface IndirectComputed {
  id: string;
  label: string;
  natureUO: string;
  budgetStandard: number;
  CUO: number;
  CRPR: number;
  CPPR: number;
  CPPP: number;
  ecart: number;
}

export function computeDirect(d: DirectCost, project: Project): DirectComputed {
  const CPPR = d.quantiteStandard * project.productionReelle * d.coutUnitaireStandard;
  const CPPP = d.quantiteStandard * project.productionPrevue * d.coutUnitaireStandard;
  const CRPR = d.quantiteReelle * d.coutUnitaireReel;
  return {
    id: d.id,
    label: d.element,
    CRPR,
    CPPR,
    CPPP,
    ecart: CRPR - CPPR,
    coutStandardUnitaire: d.quantiteStandard * d.coutUnitaireStandard,
  };
}

export function computeIndirect(c: IndirectCenter, project: Project): IndirectComputed {
  const budgetStandard = c.chargesFixes + c.chargesVariablesUnitaires * c.activiteNormale;
  const CUO = c.activiteNormale > 0 ? budgetStandard / c.activiteNormale : 0;
  const CPPR = c.uoStandardParUnite * project.productionReelle * CUO;
  const CPPP = c.uoStandardParUnite * project.productionPrevue * CUO;
  const CRPR = c.uoReellesConsommees * c.coutUnitaireReelUO;
  return {
    id: c.id,
    label: c.nom,
    natureUO: c.natureUO,
    budgetStandard,
    CUO,
    CRPR,
    CPPR,
    CPPP,
    ecart: CRPR - CPPR,
  };
}

export interface ProjectTotals {
  CRPR: number;
  CPPR: number;
  CPPP: number;
  ecartGlobal: number;
  directs: DirectComputed[];
  indirects: IndirectComputed[];
}

export function computeProject(project: Project): ProjectTotals {
  const directs = project.directCosts.map((d) => computeDirect(d, project));
  const indirects = project.indirectCenters.map((c) => computeIndirect(c, project));
  const all = [...directs, ...indirects];
  const CRPR = all.reduce((s, x) => s + x.CRPR, 0);
  const CPPR = all.reduce((s, x) => s + x.CPPR, 0);
  const CPPP = all.reduce((s, x) => s + x.CPPP, 0);
  return { CRPR, CPPR, CPPP, ecartGlobal: CRPR - CPPR, directs, indirects };
}

export function budgetAt(c: IndirectCenter, A: number): number {
  return c.chargesFixes + c.chargesVariablesUnitaires * A;
}

export function cuoAt(c: IndirectCenter, A: number): number {
  if (A === 0) return 0;
  return budgetAt(c, A) / A;
}
