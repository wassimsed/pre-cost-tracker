import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, X, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import type { DirectCost, IndirectCenter, Project } from "@/lib/types";
import {
  budgetAt,
  computeProject,
  cuoAt,
  formatEuro,
  formatNumber,
} from "@/lib/calculations";
import { uid } from "@/lib/storage";
import { FormulaBlock, VarianceBadge } from "@/components/shared/atoms";

interface Props {
  onCreate: (p: Project) => void;
  onCancel: () => void;
}

const STEPS = [
  "Infos générales",
  "Charges directes",
  "Centres d'analyse",
  "Consommations réelles",
  "Récapitulatif",
];

const blankDirect = (): DirectCost => ({
  id: uid("dc"),
  element: "",
  unite: "",
  quantiteStandard: 0,
  coutUnitaireStandard: 0,
  quantiteReelle: 0,
  coutUnitaireReel: 0,
});

const blankCenter = (): IndirectCenter => ({
  id: uid("ic"),
  nom: "",
  natureUO: "",
  chargesFixes: 0,
  chargesVariablesUnitaires: 0,
  activiteNormale: 0,
  uoStandardParUnite: 0,
  uoReellesConsommees: 0,
  coutUnitaireReelUO: 0,
});

export function NewProjectWizard({ onCreate, onCancel }: Props) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [productionNormale, setPN] = useState<number | "">("");
  const [productionPrevue, setPP] = useState<number | "">("");
  const [productionReelle, setPR] = useState<number | "">("");

  const [directs, setDirects] = useState<DirectCost[]>([
    { ...blankDirect(), element: "Matières premières", unite: "kg" },
    { ...blankDirect(), element: "Main-d'œuvre directe (MOD)", unite: "h" },
  ]);
  const [centers, setCenters] = useState<IndirectCenter[]>([blankCenter()]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const project: Project = useMemo(
    () => ({
      id: uid("proj"),
      name: name || "Nouveau projet",
      description,
      createdAt: new Date().toISOString(),
      productionNormale: Number(productionNormale) || 0,
      productionPrevue: Number(productionPrevue) || 0,
      productionReelle: Number(productionReelle) || 0,
      directCosts: directs,
      indirectCenters: centers,
    }),
    [name, description, productionNormale, productionPrevue, productionReelle, directs, centers],
  );

  const validateStep = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!name.trim()) e.name = "Nom requis";
      if (!productionNormale) e.pn = "Requis";
      if (!productionPrevue) e.pp = "Requis";
      if (!productionReelle) e.pr = "Requis";
    }
    if (step === 1) {
      directs.forEach((d, i) => {
        if (!d.element.trim()) e[`d-${i}-el`] = "Nom requis";
        if (!d.quantiteStandard) e[`d-${i}-qs`] = "Requis";
        if (!d.coutUnitaireStandard) e[`d-${i}-cs`] = "Requis";
      });
    }
    if (step === 2) {
      centers.forEach((c, i) => {
        if (!c.nom.trim()) e[`c-${i}-nom`] = "Requis";
        if (!c.natureUO.trim()) e[`c-${i}-nat`] = "Requis";
        if (!c.activiteNormale) e[`c-${i}-an`] = "Requis";
        if (!c.uoStandardParUnite) e[`c-${i}-us`] = "Requis";
        if (!c.uoReellesConsommees) e[`c-${i}-ur`] = "Requis";
        if (!c.coutUnitaireReelUO) e[`c-${i}-cr`] = "Requis";
      });
    }
    if (step === 3) {
      directs.forEach((d, i) => {
        if (!d.quantiteReelle) e[`d-${i}-qr`] = "Requis";
        if (!d.coutUnitaireReel) e[`d-${i}-cr`] = "Requis";
      });
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep()) setStep((s) => Math.min(s + 1, STEPS.length - 1));
    else toast.error("Veuillez compléter les champs requis.");
  };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const handleCreate = () => {
    onCreate(project);
    toast.success("Projet créé avec succès !");
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-primary">Nouveau projet</h1>
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Étape {step + 1} / {STEPS.length} — <strong>{STEPS[step]}</strong>
          </span>
          <span>{Math.round(progress)} %</span>
        </div>
        <Progress value={progress} className="mt-2 h-2" />
        <div className="mt-3 hidden md:flex justify-between text-[11px] text-muted-foreground">
          {STEPS.map((s, i) => (
            <span key={s} className={i === step ? "font-bold text-primary" : ""}>
              {i + 1}. {s}
            </span>
          ))}
        </div>
      </div>

      {step === 0 && (
        <Card className="shadow-md">
          <CardContent className="p-6 space-y-4">
            <Field label="Nom du projet *" error={errors.name}>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex: Société LMB — Octobre"
              />
            </Field>
            <Field label="Description">
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Bref contexte du projet..."
              />
            </Field>
            <div className="grid sm:grid-cols-3 gap-4">
              <NumField
                label="Production normale *"
                suffix="unités"
                value={productionNormale}
                onChange={setPN}
                error={errors.pn}
                placeholder="5000"
              />
              <NumField
                label="Production prévue *"
                suffix="unités"
                value={productionPrevue}
                onChange={setPP}
                error={errors.pp}
                placeholder="4500"
              />
              <NumField
                label="Production réelle *"
                suffix="unités"
                value={productionReelle}
                onChange={setPR}
                error={errors.pr}
                placeholder="4200"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <div className="space-y-4">
          {directs.map((d, i) => (
            <Card key={d.id} className="shadow-md">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Élément #{i + 1}</Badge>
                  {directs.length > 1 && (
                    <button
                      onClick={() => setDirects((arr) => arr.filter((_, j) => j !== i))}
                      className="text-danger hover:bg-danger/10 rounded p-1"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="Élément *" error={errors[`d-${i}-el`]}>
                    <Input
                      value={d.element}
                      onChange={(e) =>
                        setDirects((arr) =>
                          arr.map((x, j) => (j === i ? { ...x, element: e.target.value } : x)),
                        )
                      }
                      placeholder="ex: Matières premières"
                    />
                  </Field>
                  <Field label="Unité">
                    <Input
                      value={d.unite ?? ""}
                      onChange={(e) =>
                        setDirects((arr) =>
                          arr.map((x, j) => (j === i ? { ...x, unite: e.target.value } : x)),
                        )
                      }
                      placeholder="ex: kg, heure"
                    />
                  </Field>
                  <NumField
                    label="Quantité standard / unité *"
                    value={d.quantiteStandard || ""}
                    onChange={(v) =>
                      setDirects((arr) =>
                        arr.map((x, j) =>
                          j === i ? { ...x, quantiteStandard: Number(v) || 0 } : x,
                        ),
                      )
                    }
                    error={errors[`d-${i}-qs`]}
                    placeholder="4"
                  />
                  <NumField
                    label="Coût unitaire standard *"
                    suffix="€"
                    value={d.coutUnitaireStandard || ""}
                    onChange={(v) =>
                      setDirects((arr) =>
                        arr.map((x, j) =>
                          j === i ? { ...x, coutUnitaireStandard: Number(v) || 0 } : x,
                        ),
                      )
                    }
                    error={errors[`d-${i}-cs`]}
                    placeholder="40"
                  />
                </div>
                <div className="rounded-lg bg-muted/40 p-3 text-sm">
                  <p className="font-semibold text-primary">
                    Coût std unitaire = {formatNumber(d.quantiteStandard, 2)} ×{" "}
                    {formatNumber(d.coutUnitaireStandard, 2)} ={" "}
                    {formatEuro(d.quantiteStandard * d.coutUnitaireStandard)}/unité
                  </p>
                  <p className="text-xs text-muted-foreground italic mt-1">
                    Formule : Coût préétabli = Quantité standard × Coût unitaire standard
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
          <Button
            variant="outline"
            onClick={() => setDirects((arr) => [...arr, blankDirect()])}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" /> Ajouter un élément
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          {centers.map((c, i) => {
            const bs = budgetAt(c, c.activiteNormale);
            const cuo = cuoAt(c, c.activiteNormale);
            return (
              <Card key={c.id} className="shadow-md">
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Centre #{i + 1}</Badge>
                    {centers.length > 1 && (
                      <button
                        onClick={() => setCenters((arr) => arr.filter((_, j) => j !== i))}
                        className="text-danger hover:bg-danger/10 rounded p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field label="Nom du centre *" error={errors[`c-${i}-nom`]}>
                      <Input
                        value={c.nom}
                        onChange={(e) =>
                          setCenters((arr) =>
                            arr.map((x, j) => (j === i ? { ...x, nom: e.target.value } : x)),
                          )
                        }
                        placeholder="ex: Centre Fabrication"
                      />
                    </Field>
                    <Field label="Nature de l'UO *" error={errors[`c-${i}-nat`]}>
                      <Input
                        value={c.natureUO}
                        onChange={(e) =>
                          setCenters((arr) =>
                            arr.map((x, j) =>
                              j === i ? { ...x, natureUO: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="ex: Heure-machine"
                      />
                    </Field>
                    <NumField
                      label="Charges Fixes totales *"
                      suffix="€"
                      value={c.chargesFixes || ""}
                      onChange={(v) =>
                        setCenters((arr) =>
                          arr.map((x, j) =>
                            j === i ? { ...x, chargesFixes: Number(v) || 0 } : x,
                          ),
                        )
                      }
                      placeholder="150000"
                    />
                    <NumField
                      label="Charges Variables / UO *"
                      suffix="€"
                      value={c.chargesVariablesUnitaires || ""}
                      onChange={(v) =>
                        setCenters((arr) =>
                          arr.map((x, j) =>
                            j === i
                              ? { ...x, chargesVariablesUnitaires: Number(v) || 0 }
                              : x,
                          ),
                        )
                      }
                      placeholder="10"
                    />
                    <NumField
                      label="Activité normale An (UO) *"
                      value={c.activiteNormale || ""}
                      onChange={(v) =>
                        setCenters((arr) =>
                          arr.map((x, j) =>
                            j === i ? { ...x, activiteNormale: Number(v) || 0 } : x,
                          ),
                        )
                      }
                      error={errors[`c-${i}-an`]}
                      placeholder="5000"
                    />
                    <NumField
                      label="UO standard / unité produite *"
                      value={c.uoStandardParUnite || ""}
                      onChange={(v) =>
                        setCenters((arr) =>
                          arr.map((x, j) =>
                            j === i ? { ...x, uoStandardParUnite: Number(v) || 0 } : x,
                          ),
                        )
                      }
                      error={errors[`c-${i}-us`]}
                      placeholder="1"
                    />
                    <NumField
                      label="UO réellement consommées *"
                      value={c.uoReellesConsommees || ""}
                      onChange={(v) =>
                        setCenters((arr) =>
                          arr.map((x, j) =>
                            j === i ? { ...x, uoReellesConsommees: Number(v) || 0 } : x,
                          ),
                        )
                      }
                      error={errors[`c-${i}-ur`]}
                      placeholder="4000"
                    />
                    <NumField
                      label="Coût unitaire réel de l'UO *"
                      suffix="€"
                      value={c.coutUnitaireReelUO || ""}
                      onChange={(v) =>
                        setCenters((arr) =>
                          arr.map((x, j) =>
                            j === i ? { ...x, coutUnitaireReelUO: Number(v) || 0 } : x,
                          ),
                        )
                      }
                      error={errors[`c-${i}-cr`]}
                      placeholder="40"
                    />
                  </div>
                  <div className="rounded-lg bg-muted/40 p-3 text-sm space-y-1">
                    <p className="font-semibold text-primary">
                      Budget Standard(An) = {formatNumber(c.chargesFixes)} + (
                      {formatNumber(c.chargesVariablesUnitaires)} × {formatNumber(c.activiteNormale)}
                      ) = {formatEuro(bs)}
                    </p>
                    <p className="font-semibold text-primary">
                      CUO standard = {formatEuro(bs)} / {formatNumber(c.activiteNormale)} ={" "}
                      {formatEuro(cuo)}/UO
                    </p>
                    <p className="text-xs text-muted-foreground italic">
                      Formule : CUO standard = Budget Standard(An) / An
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          <Button
            variant="outline"
            onClick={() => setCenters((arr) => [...arr, blankCenter()])}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" /> Ajouter un centre
          </Button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          {directs.map((d, i) => (
            <Card key={d.id} className="shadow-md">
              <CardContent className="p-5 space-y-3">
                <h3 className="font-semibold text-primary">{d.element || `Élément #${i + 1}`}</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <NumField
                    label={`Quantité réellement consommée * ${d.unite ? `(${d.unite})` : ""}`}
                    value={d.quantiteReelle || ""}
                    onChange={(v) =>
                      setDirects((arr) =>
                        arr.map((x, j) =>
                          j === i ? { ...x, quantiteReelle: Number(v) || 0 } : x,
                        ),
                      )
                    }
                    error={errors[`d-${i}-qr`]}
                  />
                  <NumField
                    label="Coût unitaire réel *"
                    suffix="€"
                    value={d.coutUnitaireReel || ""}
                    onChange={(v) =>
                      setDirects((arr) =>
                        arr.map((x, j) =>
                          j === i ? { ...x, coutUnitaireReel: Number(v) || 0 } : x,
                        ),
                      )
                    }
                    error={errors[`d-${i}-cr`]}
                  />
                </div>
                <div className="rounded-lg bg-muted/40 p-3 text-sm">
                  <p className="font-semibold text-primary">
                    CRPR = {formatNumber(d.quantiteReelle)} × {formatNumber(d.coutUnitaireReel, 2)}{" "}
                    = {formatEuro(d.quantiteReelle * d.coutUnitaireReel)}
                  </p>
                  <p className="text-xs text-muted-foreground italic mt-1">
                    Formule : CRPR = Quantités réellement consommées × Coût unitaire réel
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
          <p className="text-xs text-muted-foreground italic">
            Les consommations réelles des centres d'analyse ont été saisies à l'étape précédente.
          </p>
        </div>
      )}

      {step === 4 && <Recap project={project} />}

      <div className="flex justify-between gap-3 pt-4">
        {step === 0 ? (
          <Button variant="outline" onClick={onCancel}>
            Annuler
          </Button>
        ) : (
          <Button variant="outline" onClick={prev}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Précédent
          </Button>
        )}
        {step < STEPS.length - 1 ? (
          <Button onClick={next}>
            Suivant <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleCreate}>
            <Check className="h-4 w-4 mr-2" /> Créer le projet
          </Button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium">{label}</Label>
      {children}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}

function NumField({
  label,
  value,
  onChange,
  suffix,
  error,
  placeholder,
}: {
  label: string;
  value: number | "";
  onChange: (v: number | "") => void;
  suffix?: string;
  error?: string;
  placeholder?: string;
}) {
  return (
    <Field label={label} error={error}>
      <div className="relative">
        <Input
          type="number"
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
          className={suffix ? "pr-12" : ""}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
    </Field>
  );
}

function Recap({ project }: { project: Project }) {
  const t = computeProject(project);
  const rows = [...t.directs, ...t.indirects];
  return (
    <Card className="shadow-md">
      <CardContent className="p-6 space-y-5">
        <div>
          <h2 className="text-xl font-bold text-primary">{project.name}</h2>
          {project.description && (
            <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
          )}
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <RecapStat label="Normale" value={formatNumber(project.productionNormale)} />
          <RecapStat label="Prévue" value={formatNumber(project.productionPrevue)} />
          <RecapStat label="Réelle" value={formatNumber(project.productionReelle)} />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Élément</TableHead>
              <TableHead className="text-right">CRPR</TableHead>
              <TableHead className="text-right">CPPR</TableHead>
              <TableHead className="text-right">CPPP</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.label}</TableCell>
                <TableCell className="text-right">{formatEuro(r.CRPR)}</TableCell>
                <TableCell className="text-right">{formatEuro(r.CPPR)}</TableCell>
                <TableCell className="text-right">{formatEuro(r.CPPP)}</TableCell>
              </TableRow>
            ))}
            <TableRow className="bg-primary/5 font-bold">
              <TableCell>TOTAL</TableCell>
              <TableCell className="text-right">{formatEuro(t.CRPR)}</TableCell>
              <TableCell className="text-right">{formatEuro(t.CPPR)}</TableCell>
              <TableCell className="text-right">{formatEuro(t.CPPP)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div
          className={`rounded-xl p-5 text-center ${
            t.ecartGlobal < 0 ? "bg-success-bg" : t.ecartGlobal > 0 ? "bg-danger-bg" : "bg-muted"
          }`}
        >
          <p className="text-xs uppercase tracking-wider font-bold">Écart Global</p>
          <p className="text-3xl font-bold mt-1">{formatEuro(t.ecartGlobal)}</p>
          <div className="mt-2">
            <VarianceBadge value={t.ecartGlobal} large />
          </div>
        </div>
        <FormulaBlock>
{`Écart Global = CRPR − CPPR = ${formatEuro(t.CRPR)} − ${formatEuro(t.CPPR)} = ${formatEuro(t.ecartGlobal)}`}
        </FormulaBlock>
      </CardContent>
    </Card>
  );
}

function RecapStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-muted/40 py-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold text-primary">{value}</p>
    </div>
  );
}
