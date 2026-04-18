import { FormulaBlock, SectionBadge } from "@/components/shared/atoms";
import { Card, CardContent } from "@/components/ui/card";

export function Documentation() {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <SectionBadge>Documentation</SectionBadge>
        <h1 className="text-3xl font-bold text-primary tracking-tight">
          Documentation — Méthode des Coûts Préétablis
        </h1>
        <p className="mt-2 text-muted-foreground">
          Référence rapide des concepts, terminologie et formules.
        </p>
      </div>

      <Section title="Définition (Plan Comptable Général)">
        <p>
          Un <strong>coût préétabli</strong> est un coût évalué <em>a priori</em>, soit pour
          faciliter certains traitements analytiques, soit pour permettre le contrôle de gestion
          par l'analyse des écarts.
        </p>
      </Section>

      <Section title="Les 3 types de coûts préétablis">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Coûts standards</strong> — calculés à partir d'une analyse à la fois technique
            et économique. Ils représentent une norme.
          </li>
          <li>
            <strong>Coûts budgétés</strong> — déterminés à partir d'un budget prévisionnel des
            charges.
          </li>
          <li>
            <strong>Coûts moyens prévisionnels</strong> — calculés à partir des coûts moyens de la
            période précédente.
          </li>
        </ul>
      </Section>

      <Section title="Terminologie">
        <ul className="list-disc list-inside space-y-1">
          <li><strong>Standard technique</strong> : norme de quantité (ex. 4 kg/produit)</li>
          <li><strong>Standard monétaire</strong> : norme de prix (ex. 6 000 DA/kg)</li>
          <li>
            <strong>Coût standard unitaire</strong> = Standard technique × Standard monétaire
          </li>
          <li><strong>Coût préétabli total</strong> = Coût standard × Quantité produite</li>
        </ul>
      </Section>

      <Section title="Les 4 étapes — Formules">
        <div className="space-y-4">
          <div>
            <p className="font-semibold mb-1">1. Charges directes préétablies</p>
            <FormulaBlock>
{`Coût préétabli (MP)  = Quantité standard × Coût unitaire standard
Coût préétabli (MOD) = Heures préétablies × Taux horaire préétabli`}
            </FormulaBlock>
          </div>
          <div>
            <p className="font-semibold mb-1">2. Budget flexible & charges indirectes</p>
            <FormulaBlock>
{`Budget Standard(A) = CF + (CV_unitaire × A)
CUO standard       = Budget Standard(An) / An
Coût indirect      = CUO standard × Nombre d'UO consommées`}
            </FormulaBlock>
          </div>
          <div>
            <p className="font-semibold mb-1">3. Trois niveaux de production</p>
            <FormulaBlock>
{`CPPP = Quantités Prévues  × Coût Unitaire Préétabli
CPPR = Quantités Réelles  × Coût Unitaire Préétabli
CRPR = Quantités Réellement consommées × Coût Réel`}
            </FormulaBlock>
          </div>
          <div>
            <p className="font-semibold mb-1">4. Analyse des écarts</p>
            <FormulaBlock>
{`Écart Global = CRPR − CPPR
  → Négatif = Favorable ✓ (économies réalisées)
  → Positif = Défavorable ✗ (surcoût constaté)`}
            </FormulaBlock>
          </div>
        </div>
      </Section>

      <Section title="Avantages">
        <ul className="list-disc list-inside space-y-1">
          <li>Évaluation rapide des coûts prévisionnels et réels</li>
          <li>Élaboration de devis préalables au lancement</li>
          <li>Contrôle interne par comparaison prévu/réalisé</li>
          <li>Identification des anomalies (gaspillages, pannes...)</li>
          <li>Aide à la détermination du prix de vente</li>
          <li>Pilotage de la performance globale</li>
        </ul>
      </Section>

      <Section title="Limites">
        <ul className="list-disc list-inside space-y-1">
          <li>Rigidité due à la référence au standard</li>
          <li>Source potentielle de conflits avec le personnel</li>
          <li>Exige une organisation rigoureuse</li>
          <li>Standards à réviser régulièrement pour rester pertinents</li>
        </ul>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-6">
        <h2 className="text-lg font-bold text-primary mb-3">{title}</h2>
        <div className="text-sm leading-relaxed text-foreground/85 space-y-2">{children}</div>
      </CardContent>
    </Card>
  );
}
