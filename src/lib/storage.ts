import type { Project } from "./types";

const KEY = "costflow_projects";

const MOCK: Project[] = [
  {
    id: "proj-lmb-001",
    name: "Société LMB — Septembre",
    description:
      "Analyse des écarts de production pour le mois de septembre. Production de moteurs électriques.",
    createdAt: "2024-09-30T10:00:00Z",
    productionNormale: 5000,
    productionPrevue: 4500,
    productionReelle: 4200,
    directCosts: [
      {
        id: "dc-001",
        element: "Matières premières",
        unite: "kg",
        quantiteStandard: 4,
        coutUnitaireStandard: 40,
        quantiteReelle: 16500,
        coutUnitaireReel: 40,
      },
      {
        id: "dc-002",
        element: "Main-d'œuvre directe (MOD)",
        unite: "h",
        quantiteStandard: 1,
        coutUnitaireStandard: 140,
        quantiteReelle: 4000,
        coutUnitaireReel: 145,
      },
    ],
    indirectCenters: [
      {
        id: "ic-001",
        nom: "Centre Fabrication",
        natureUO: "Heure-machine",
        chargesFixes: 150000,
        chargesVariablesUnitaires: 10,
        activiteNormale: 5000,
        uoStandardParUnite: 1,
        uoReellesConsommees: 4000,
        coutUnitaireReelUO: 40,
      },
      {
        id: "ic-002",
        nom: "Centre Montage",
        natureUO: "Heure-ouvrier",
        chargesFixes: 80000,
        chargesVariablesUnitaires: 20,
        activiteNormale: 2000,
        uoStandardParUnite: 0.4,
        uoReellesConsommees: 2000,
        coutUnitaireReelUO: 50,
      },
    ],
  },
  {
    id: "proj-tempo-002",
    name: "Société TEMPO — Assemblage",
    description: "Analyse du centre d'assemblage. Activité normale de 4 000 heures-ouvriers.",
    createdAt: "2024-10-15T09:00:00Z",
    productionNormale: 4000,
    productionPrevue: 3500,
    productionReelle: 3200,
    directCosts: [
      {
        id: "dc-003",
        element: "Matières premières",
        unite: "kg",
        quantiteStandard: 5,
        coutUnitaireStandard: 30,
        quantiteReelle: 17000,
        coutUnitaireReel: 32,
      },
      {
        id: "dc-004",
        element: "Main-d'œuvre directe (MOD)",
        unite: "h",
        quantiteStandard: 1.5,
        coutUnitaireStandard: 120,
        quantiteReelle: 5000,
        coutUnitaireReel: 125,
      },
    ],
    indirectCenters: [
      {
        id: "ic-003",
        nom: "Centre Assemblage",
        natureUO: "Heure-ouvrier",
        chargesFixes: 200000,
        chargesVariablesUnitaires: 45,
        activiteNormale: 4000,
        uoStandardParUnite: 1,
        uoReellesConsommees: 3200,
        coutUnitaireReelUO: 100,
      },
    ],
  },
];

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadProjects(): Project[] {
  if (!isBrowser()) return MOCK;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      window.localStorage.setItem(KEY, JSON.stringify(MOCK));
      return MOCK;
    }
    return JSON.parse(raw) as Project[];
  } catch {
    return MOCK;
  }
}

export function saveProjects(projects: Project[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(KEY, JSON.stringify(projects));
}

export function uid(prefix = "id"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}-${Date.now().toString(36)}`;
}
