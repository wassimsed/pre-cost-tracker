import { SectionBadge } from "@/components/shared/atoms";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const avantages = [
  "Évaluation rapide des coûts prévisionnels et réels de production",
  "Élaboration de devis préalables au lancement de fabrication",
  "Contrôle interne par comparaison entre objectifs prévus et réalisations",
  "Identification des anomalies : gaspillages, pannes, mauvaise utilisation",
  "Aide à la détermination du prix de vente d'un produit nouveau",
  "Instrument de motivation et de pilotage de la performance globale",
];

const limites = [
  "Rigidité contraignante due à la référence à un standard de production",
  "Peut être source de conflits avec le personnel (rythme, organisation)",
  "Exige une organisation rigoureuse et de nombreux moyens de contrôle",
  "Les standards doivent être régulièrement révisés pour rester pertinents",
];

export function Avantages() {
  return (
    <section id="avantages" className="bg-background py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SectionBadge>Analyse Critique</SectionBadge>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Avantages & Limites de la Méthode
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-5 rounded-lg bg-success-bg p-4">
              <CheckCircle className="h-6 w-6 text-success" />
              <h3 className="text-xl font-bold text-success">Avantages</h3>
            </div>
            <div className="space-y-3">
              {avantages.map((a) => (
                <Card key={a} className="shadow-sm">
                  <CardContent className="p-4 flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    <p className="text-sm leading-relaxed">{a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-5 rounded-lg bg-danger-bg p-4">
              <AlertTriangle className="h-6 w-6 text-danger" />
              <h3 className="text-xl font-bold text-danger">Limites</h3>
            </div>
            <div className="space-y-3">
              {limites.map((l) => (
                <Card key={l} className="shadow-sm">
                  <CardContent className="p-4 flex items-start gap-3">
                    <XCircle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
                    <p className="text-sm leading-relaxed">{l}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
