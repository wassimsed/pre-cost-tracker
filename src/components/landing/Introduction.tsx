import { SectionBadge } from "@/components/shared/atoms";

export function Introduction() {
  return (
    <section id="introduction" className="bg-card py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SectionBadge>Fondamentaux</SectionBadge>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Introduction à la Méthode des Coûts Préétablis
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 text-base leading-relaxed text-foreground/80">
            <p>
              Le <strong className="text-primary">Plan Comptable Général</strong> définit un coût
              préétabli comme un coût évalué a priori, soit pour faciliter certains traitements
              analytiques, soit pour permettre le contrôle de gestion par l'analyse des écarts.
            </p>
            <p>
              Il s'agit d'établir <em>a priori</em>, sur la base d'une activité normale, des coûts
              prévisionnels normaux en vue de calculer <em>a posteriori</em> des écarts entre coûts
              réels constatés et coûts préétablis.
            </p>
            <p>
              Les <strong className="text-primary">coûts standards</strong> sont calculés à partir
              d'une analyse à la fois technique et économique. Ils représentent une norme — un
              objectif de référence — permettant à l'entreprise de mesurer sa performance et
              d'identifier les sources de dérive.
            </p>
          </div>
          <div className="space-y-3">
            <Row
              color="bg-blue-50 border-blue-200 text-blue-900"
              code="CPPP"
              title="Coût Préétabli de la Production Prévue"
              formula="Quantités Prévues × Coût Unitaire Préétabli"
            />
            <Row
              color="bg-indigo-50 border-indigo-200 text-indigo-900"
              code="CPPR"
              title="Coût Préétabli de la Production Réelle"
              formula="Quantités Réelles × Coût Unitaire Préétabli"
            />
            <Row
              color="bg-purple-50 border-purple-200 text-purple-900"
              code="CRPR"
              title="Coût Réel de la Production Réelle"
              formula="Quantités Réelles consommées × Coût Unitaire Réel"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  color,
  code,
  title,
  formula,
}: {
  color: string;
  code: string;
  title: string;
  formula: string;
}) {
  return (
    <div className={`rounded-xl border p-5 ${color}`}>
      <div className="flex items-center gap-3 mb-2">
        <span className="rounded-md bg-white/70 px-2 py-0.5 text-xs font-bold tracking-wider">
          {code}
        </span>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="font-mono text-sm opacity-80">{formula}</p>
    </div>
  );
}
