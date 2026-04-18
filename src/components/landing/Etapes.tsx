import { SectionBadge, FormulaBlock } from "@/components/shared/atoms";
import { Card, CardContent } from "@/components/ui/card";
import { Package, BarChart3, Layers, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  num: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
  formula: string;
  extra?: React.ReactNode;
}

const steps: Step[] = [
  {
    num: "01",
    Icon: Package,
    title: "Charges Directes Préétablies",
    desc: "Les charges directes sont affectées directement à la production selon leur nature.",
    formula:
      "Coût préétabli (MP)  = Quantité standard × Coût unitaire standard\nCoût préétabli (MOD) = Heures préétablies × Taux horaire préétabli",
  },
  {
    num: "02",
    Icon: BarChart3,
    title: "Budget Flexible & Charges Indirectes",
    desc: "Pour les centres d'analyse, l'activité est exprimée en Unités d'Œuvre (UO). Le budget flexible sépare charges fixes et variables.",
    formula:
      "Budget Standard(A) = CF + (CV_unitaire × A)\nCUO standard       = Budget Standard(An) / An\nCoût indirect      = CUO standard × Nombre d'UO consommées",
  },
  {
    num: "03",
    Icon: Layers,
    title: "Trois Niveaux de Production",
    desc: "En fin de période, on distingue trois niveaux de coûts pour mesurer les dérives.",
    formula:
      "CPPP = Quantités Prévues  × Coût Unitaire Préétabli\nCPPR = Quantités Réelles  × Coût Unitaire Préétabli\nCRPR = Quantités Réellement consommées × Coût Réel",
  },
  {
    num: "04",
    Icon: TrendingDown,
    title: "Analyse des Écarts",
    desc: "L'écart global mesure la différence entre ce qui a réellement coûté et ce qui aurait dû coûter.",
    formula:
      "Écart Global = CRPR − CPPR\n  → Négatif = Favorable ✓ (économies réalisées)\n  → Positif = Défavorable ✗ (surcoût constaté)",
    extra: (
      <div className="flex gap-2 pt-2">
        <span className="rounded-full bg-success-bg text-success px-3 py-1 text-xs font-semibold">
          Favorable &lt; 0
        </span>
        <span className="rounded-full bg-danger-bg text-danger px-3 py-1 text-xs font-semibold">
          Défavorable &gt; 0
        </span>
      </div>
    ),
  },
];

export function Etapes() {
  return (
    <section id="etapes" className="bg-background py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SectionBadge>Méthodologie</SectionBadge>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Les 4 Étapes de Calcul
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {steps.map((s) => (
            <Card key={s.num} className="shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    {s.num}
                  </div>
                  <s.Icon className="h-7 w-7 text-primary/70" />
                  <h3 className="text-lg font-semibold text-primary">{s.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
                <FormulaBlock>{s.formula}</FormulaBlock>
                {s.extra}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
