import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ArrowLeft, ChevronDown, ChevronUp, Pencil, Printer, Trash2 } from "lucide-react";
import { FormulaBlock, VarianceText } from "@/components/shared/atoms";
import {
  budgetAt,
  computeProject,
  cuoAt,
  formatEuro,
  formatNumber,
} from "@/lib/calculations";
import type { Project } from "@/lib/types";

const CHART_COLORS = ["#3B82F6", "#8B5CF6", "#F59E0B", "#10B981", "#EC4899", "#14B8A6"];

interface Props {
  project: Project;
  onBack: () => void;
  onDelete: (id: string) => void;
}

export function ProjectAnalysis({ project, onBack, onDelete }: Props) {
  const t = computeProject(project);
  const [showFormulas, setShowFormulas] = useState(true);

  const allItems = [...t.directs, ...t.indirects];
  const barData = allItems.map((x) => ({ name: x.label, CRPR: x.CRPR, CPPR: x.CPPR }));
  const ecartData = allItems.map((x) => ({ name: x.label, ecart: x.ecart }));
  const pieData = allItems.map((x) => ({ name: x.label, value: x.CRPR }));

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary no-print"
      >
        <ArrowLeft className="h-4 w-4" /> Mes Projets
      </button>

      <div>
        <h1 className="text-3xl font-bold text-primary tracking-tight">{project.name}</h1>
        <p className="text-muted-foreground mt-1">{project.description}</p>
        <Badge variant="outline" className="mt-2">
          {new Date(project.createdAt).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </Badge>
      </div>

      {/* KPIs */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          title="CPPP"
          subtitle={`Production Prévue (${formatNumber(project.productionPrevue)} u.)`}
          value={formatEuro(t.CPPP)}
          formula="Qté Prévues × Coût Unitaire Préétabli"
        />
        <KpiCard
          title="CPPR"
          subtitle={`Production Réelle (${formatNumber(project.productionReelle)} u.)`}
          value={formatEuro(t.CPPR)}
          formula="Qté Réelles × Coût Unitaire Préétabli"
        />
        <KpiCard
          title="CRPR"
          subtitle="Coût Réel Production Réelle"
          value={formatEuro(t.CRPR)}
          formula="Qté Réelles consommées × Coût Réel"
        />
        <EcartCard ecart={t.ecartGlobal} />
      </div>

      {/* Formulas */}
      <Card className="shadow-md">
        <button
          onClick={() => setShowFormulas((v) => !v)}
          className="w-full flex items-center justify-between p-4 text-left"
        >
          <h3 className="font-semibold text-primary">📐 Formules appliquées dans ce projet</h3>
          {showFormulas ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {showFormulas && (
          <CardContent className="pt-0">
            <FormulaBlock>
{`Coût préétabli (MP)  = Quantité standard × Coût unitaire standard
Coût préétabli (MOD) = Heures préétablies × Taux horaire préétabli
Budget Standard(A)   = CF + (CV_unitaire × A)
CUO standard         = Budget Standard(An) / An
Coût indirect        = CUO standard × Nombre d'UO consommées
CPPP                 = Quantités Prévues × Coût Unitaire Préétabli
CPPR                 = Quantités Réelles × Coût Unitaire Préétabli
CRPR                 = Quantités réellement consommées × Coût Unitaire Réel
Écart Global         = CRPR − CPPR  → (−) Favorable / (+) Défavorable`}
            </FormulaBlock>
          </CardContent>
        )}
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="charts">
        <TabsList className="grid w-full grid-cols-3 max-w-xl">
          <TabsTrigger value="charts">Graphiques</TabsTrigger>
          <TabsTrigger value="tables">Tableaux détaillés</TabsTrigger>
          <TabsTrigger value="budget">Budget Flexible</TabsTrigger>
        </TabsList>

        <TabsContent value="charts" className="space-y-6 mt-5">
          <Card className="shadow-md">
            <CardContent className="p-6">
              <h3 className="font-semibold text-primary mb-4">
                Comparaison CRPR vs CPPR par élément de charge
              </h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" fontSize={11} stroke="#64748B" />
                    <YAxis
                      fontSize={11}
                      stroke="#64748B"
                      tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      formatter={(v: number, name: string, payload) => {
                        const item = payload?.payload as { CRPR: number; CPPR: number };
                        if (name === "CPPR" && item) {
                          const ecart = item.CRPR - item.CPPR;
                          return [
                            `${formatEuro(v)} (écart: ${formatEuro(ecart)})`,
                            name,
                          ];
                        }
                        return [formatEuro(v), name];
                      }}
                    />
                    <Legend />
                    <Bar dataKey="CRPR" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="CPPR" fill="#22334D" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold text-primary mb-4">
                  Écarts par élément (CRPR − CPPR)
                </h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ecartData} layout="vertical" margin={{ left: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis
                        type="number"
                        fontSize={11}
                        stroke="#64748B"
                        tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        fontSize={11}
                        stroke="#64748B"
                        width={100}
                      />
                      <Tooltip formatter={(v: number) => formatEuro(v)} />
                      <ReferenceLine x={0} stroke="#22334D" />
                      <Bar dataKey="ecart" radius={4}>
                        {ecartData.map((d, i) => (
                          <Cell
                            key={i}
                            fill={d.ecart < 0 ? "#16A34A" : d.ecart > 0 ? "#DC2626" : "#94A3B8"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold text-primary mb-4">
                  Répartition du CRPR par élément
                </h3>
                <div className="h-72 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        innerRadius={60}
                        outerRadius={95}
                        paddingAngle={2}
                        dataKey="value"
                        nameKey="name"
                      >
                        {pieData.map((_, i) => (
                          <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: number) => formatEuro(v)} />
                      <Legend
                        verticalAlign="bottom"
                        wrapperStyle={{ fontSize: 11 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center -mt-10">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      CRPR Total
                    </p>
                    <p className="font-bold text-primary">{formatEuro(t.CRPR)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tables" className="mt-5">
          <Card className="shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Élément</TableHead>
                    <TableHead>Nature UO</TableHead>
                    <TableHead className="text-right">UO/Qté Réelles</TableHead>
                    <TableHead className="text-right">Coût Réel/UO</TableHead>
                    <TableHead className="text-right">CRPR</TableHead>
                    <TableHead className="text-right">CPPR</TableHead>
                    <TableHead className="text-right">CPPP</TableHead>
                    <TableHead className="text-right">Écart</TableHead>
                    <TableHead>Sens</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {project.directCosts.map((d, i) => {
                    const c = t.directs[i];
                    return (
                      <TableRow key={d.id} className={i % 2 ? "bg-muted/20" : ""}>
                        <TableCell className="font-medium">{d.element}</TableCell>
                        <TableCell className="text-muted-foreground">{d.unite ?? "—"}</TableCell>
                        <TableCell className="text-right">{formatNumber(d.quantiteReelle)}</TableCell>
                        <TableCell className="text-right">{formatEuro(d.coutUnitaireReel)}</TableCell>
                        <TableCell className="text-right">{formatEuro(c.CRPR)}</TableCell>
                        <TableCell className="text-right">{formatEuro(c.CPPR)}</TableCell>
                        <TableCell className="text-right">{formatEuro(c.CPPP)}</TableCell>
                        <TableCell className="text-right">
                          <VarianceText value={c.ecart} />
                        </TableCell>
                        <TableCell>{senseBadge(c.ecart)}</TableCell>
                      </TableRow>
                    );
                  })}
                  {project.indirectCenters.map((ic, i) => {
                    const c = t.indirects[i];
                    return (
                      <TableRow
                        key={ic.id}
                        className={(project.directCosts.length + i) % 2 ? "bg-muted/20" : ""}
                      >
                        <TableCell className="font-medium">{ic.nom}</TableCell>
                        <TableCell className="text-muted-foreground">{ic.natureUO}</TableCell>
                        <TableCell className="text-right">
                          {formatNumber(ic.uoReellesConsommees)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatEuro(ic.coutUnitaireReelUO)}
                        </TableCell>
                        <TableCell className="text-right">{formatEuro(c.CRPR)}</TableCell>
                        <TableCell className="text-right">{formatEuro(c.CPPR)}</TableCell>
                        <TableCell className="text-right">{formatEuro(c.CPPP)}</TableCell>
                        <TableCell className="text-right">
                          <VarianceText value={c.ecart} />
                        </TableCell>
                        <TableCell>{senseBadge(c.ecart)}</TableCell>
                      </TableRow>
                    );
                  })}
                  <TableRow className="bg-primary text-primary-foreground font-bold">
                    <TableCell colSpan={4}>TOTAL</TableCell>
                    <TableCell className="text-right">{formatEuro(t.CRPR)}</TableCell>
                    <TableCell className="text-right">{formatEuro(t.CPPR)}</TableCell>
                    <TableCell className="text-right">{formatEuro(t.CPPP)}</TableCell>
                    <TableCell className="text-right">{formatEuro(t.ecartGlobal)}</TableCell>
                    <TableCell>{senseBadge(t.ecartGlobal)}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="budget" className="space-y-6 mt-5">
          {project.indirectCenters.map((ic) => (
            <FlexibleBudgetTable key={ic.id} center={ic} />
          ))}
          {project.indirectCenters.length === 0 && (
            <Card>
              <CardContent className="p-6 text-sm text-muted-foreground">
                Aucun centre d'analyse défini.
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 pt-4 no-print">
        <Button variant="outline" disabled>
          <Pencil className="h-4 w-4 mr-2" /> Modifier le projet
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              className="border-danger/40 text-danger hover:bg-danger/10 hover:text-danger"
            >
              <Trash2 className="h-4 w-4 mr-2" /> Supprimer
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer ce projet ?</AlertDialogTitle>
              <AlertDialogDescription>
                Cette action est irréversible. Toutes les données du projet « {project.name} »
                seront définitivement supprimées.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDelete(project.id)}
                className="bg-destructive hover:bg-destructive/90"
              >
                Supprimer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button variant="outline" onClick={() => window.print()}>
          <Printer className="h-4 w-4 mr-2" /> Imprimer / Exporter
        </Button>
      </div>
    </div>
  );
}

function senseBadge(v: number) {
  if (v < 0) return <Badge className="bg-success-bg text-success border-0">✓ Favorable</Badge>;
  if (v > 0) return <Badge className="bg-danger-bg text-danger border-0">✗ Défavorable</Badge>;
  return <Badge variant="outline">Neutre</Badge>;
}

function KpiCard({
  title,
  subtitle,
  value,
  formula,
}: {
  title: string;
  subtitle: string;
  value: string;
  formula: string;
}) {
  return (
    <Card className="shadow-md">
      <CardContent className="p-5">
        <p className="text-xs uppercase tracking-wider font-bold text-primary">{title}</p>
        <p className="text-[11px] text-muted-foreground mt-0.5">{subtitle}</p>
        <p className="mt-3 text-2xl font-bold text-primary">{value}</p>
        <p className="mt-2 text-[11px] text-muted-foreground italic">{formula}</p>
      </CardContent>
    </Card>
  );
}

function EcartCard({ ecart }: { ecart: number }) {
  const fav = ecart < 0;
  const bgCls = fav ? "bg-success-bg" : ecart > 0 ? "bg-danger-bg" : "bg-muted";
  const textCls = fav ? "text-success" : ecart > 0 ? "text-danger" : "text-muted-foreground";
  const label = fav ? "✓ FAVORABLE" : ecart > 0 ? "✗ DÉFAVORABLE" : "NEUTRE";
  return (
    <Card className={`shadow-md ${bgCls}`}>
      <CardContent className="p-5">
        <p className={`text-xs uppercase tracking-wider font-bold ${textCls}`}>Écart Global</p>
        <p className="mt-3 text-2xl font-bold text-foreground">{formatEuro(ecart)}</p>
        <Badge className={`mt-2 ${fav ? "bg-success" : ecart > 0 ? "bg-danger" : "bg-muted-foreground"} text-white border-0`}>
          {label}
        </Badge>
        <p className="mt-2 text-[11px] text-foreground/70 italic">Écart = CRPR − CPPR</p>
      </CardContent>
    </Card>
  );
}

function FlexibleBudgetTable({ center }: { center: import("@/lib/types").IndirectCenter }) {
  const An = center.activiteNormale;
  const reelle = center.uoReellesConsommees;
  const levels: { label: string; A: number; cls?: string }[] = [
    { label: "1 000", A: 1000 },
    { label: "2 000", A: 2000 },
    { label: "3 000", A: 3000 },
    { label: `An (${formatNumber(An)})`, A: An, cls: "bg-primary/10 text-primary font-semibold" },
    { label: `${formatNumber(An + 1000)}`, A: An + 1000 },
    { label: `Réelle (${formatNumber(reelle)})`, A: reelle, cls: "bg-blue-50 text-blue-900 font-semibold" },
  ];

  return (
    <Card className="shadow-md overflow-hidden">
      <CardContent className="p-6">
        <h3 className="font-semibold text-primary mb-2">Budget Flexible — {center.nom}</h3>
        <div className="mb-4">
          <FormulaBlock>
{`Budget Standard(A) = CF + (CV_unitaire × A)
CUO(A)             = Budget Standard(A) / A`}
          </FormulaBlock>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Activité (UO)</TableHead>
                {levels.map((l) => (
                  <TableHead key={l.label} className={`text-right ${l.cls ?? ""}`}>
                    {l.label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <BudgetRow
                label="Charges Fixes"
                values={levels.map(() => center.chargesFixes)}
                levels={levels}
              />
              <BudgetRow
                label="Charges Variables"
                values={levels.map((l) => center.chargesVariablesUnitaires * l.A)}
                levels={levels}
              />
              <BudgetRow
                label="Total Budget"
                values={levels.map((l) => budgetAt(center, l.A))}
                levels={levels}
                bold
              />
              <BudgetRow
                label="CUO"
                values={levels.map((l) => cuoAt(center, l.A))}
                levels={levels}
              />
              <BudgetRow
                label="Partie fixe du CUO"
                values={levels.map((l) => (l.A > 0 ? center.chargesFixes / l.A : 0))}
                levels={levels}
                decimals={2}
              />
              <BudgetRow
                label="Partie variable du CUO"
                values={levels.map(() => center.chargesVariablesUnitaires)}
                levels={levels}
                decimals={2}
              />
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

function BudgetRow({
  label,
  values,
  levels,
  bold,
  decimals = 0,
}: {
  label: string;
  values: number[];
  levels: { cls?: string }[];
  bold?: boolean;
  decimals?: number;
}) {
  return (
    <TableRow className={bold ? "font-bold" : ""}>
      <TableCell className="font-medium">{label}</TableCell>
      {values.map((v, i) => (
        <TableCell key={i} className={`text-right ${levels[i].cls ?? ""}`}>
          {decimals > 0 ? `${formatNumber(v, decimals)} €` : formatEuro(v)}
        </TableCell>
      ))}
    </TableRow>
  );
}
