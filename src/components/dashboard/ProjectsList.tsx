import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import type { Project } from "@/lib/types";
import { computeProject, formatEuro, formatNumber } from "@/lib/calculations";
import { VarianceBadge } from "@/components/shared/atoms";

interface Props {
  projects: Project[];
  openProject: (id: string) => void;
  newProject: () => void;
}

export function ProjectsList({ projects, openProject, newProject }: Props) {
  const totals = projects.map((p) => ({ p, t: computeProject(p) }));
  const centers = projects.reduce((s, p) => s + p.indirectCenters.length, 0);
  const best = totals.length
    ? totals.reduce((b, x) => (x.t.ecartGlobal < b.t.ecartGlobal ? x : b)).t.ecartGlobal
    : 0;

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <Kpi label="Projets actifs" value={projects.length.toString()} />
        <Kpi label="Centres d'analyse" value={centers.toString()} />
        <Kpi
          label="Meilleur écart"
          value={formatEuro(best)}
          extra={
            <Badge className="bg-success-bg text-success border-0 mt-1">
              {best < 0 ? "Favorable" : best > 0 ? "Défavorable" : "—"}
            </Badge>
          }
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {totals.map(({ p, t }) => (
          <Card
            key={p.id}
            onClick={() => openProject(p.id)}
            className="shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
          >
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-primary">{p.name}</h3>
                <Badge variant="outline" className="text-[10px]">
                  {new Date(p.createdAt).toLocaleDateString("fr-FR")}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{p.description}</p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <Stat label="Normale" value={formatNumber(p.productionNormale)} />
                <Stat label="Prévue" value={formatNumber(p.productionPrevue)} />
                <Stat label="Réelle" value={formatNumber(p.productionReelle)} />
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  {p.directCosts.length + p.indirectCenters.length} éléments de charge
                </span>
                <VarianceBadge value={t.ecartGlobal} />
              </div>
            </CardContent>
          </Card>
        ))}

        <button
          onClick={newProject}
          className="rounded-xl border-2 border-dashed border-border p-10 flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
        >
          <PlusCircle className="h-10 w-10 mb-3" />
          <p className="font-semibold">Créer un nouveau projet</p>
          <p className="text-xs mt-1">Démarrer une nouvelle analyse</p>
        </button>
      </div>

      <div className="lg:hidden pb-20">
        <Button onClick={newProject} className="w-full">
          <PlusCircle className="h-4 w-4 mr-2" /> Nouveau projet
        </Button>
      </div>
    </div>
  );
}

function Kpi({ label, value, extra }: { label: string; value: string; extra?: React.ReactNode }) {
  return (
    <Card className="shadow-md">
      <CardContent className="p-5">
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          {label}
        </p>
        <p className="mt-2 text-2xl font-bold text-primary">{value}</p>
        {extra}
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-muted/50 py-2">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-primary">{value}</p>
    </div>
  );
}
