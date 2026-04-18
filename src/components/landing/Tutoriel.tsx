import { SectionBadge } from "@/components/shared/atoms";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FolderPlus, Calculator, BarChart2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface S {
  num: string;
  Icon: LucideIcon;
  title: string;
  text: string;
}

const cards: S[] = [
  {
    num: "01",
    Icon: FolderPlus,
    title: "Créer un Projet",
    text: "Accédez au Centre d'Analyse et créez un nouveau projet. Donnez-lui un nom, renseignez votre production normale, prévue et réelle.",
  },
  {
    num: "02",
    Icon: Calculator,
    title: "Saisir vos Données",
    text: "Renseignez vos standards (charges directes et indirectes), les centres d'analyse avec leurs Unités d'Œuvre, puis les consommations réelles.",
  },
  {
    num: "03",
    Icon: BarChart2,
    title: "Analyser les Résultats",
    text: "L'application calcule automatiquement CRPR, CPPR, CPPP et l'Écart Global. Visualisez les graphiques interactifs : vert = favorable, rouge = défavorable.",
  },
];

export function Tutoriel({ goDashboard }: { goDashboard: () => void }) {
  return (
    <section id="tutoriel" className="bg-card py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SectionBadge>Guide d'utilisation</SectionBadge>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Comment utiliser CostFlow ?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Trois étapes simples pour analyser vos coûts préétablis
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <Card
              key={c.num}
              className="shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
            >
              <CardContent className="p-7">
                <div className="flex items-center justify-between mb-4">
                  <c.Icon className="h-10 w-10 text-primary" />
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary tracking-wider">
                    {c.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" onClick={goDashboard} className="px-8">
            Accéder au Centre d'Analyse →
          </Button>
        </div>
      </div>
    </section>
  );
}
