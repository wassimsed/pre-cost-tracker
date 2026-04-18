import { Button } from "@/components/ui/button";

interface Props {
  goDashboard: () => void;
  stats: { projects: number; centers: number; bestEcart: number };
}

import { formatEuro } from "@/lib/calculations";

export function Hero({ goDashboard, stats }: Props) {
  return (
    <section
      id="top"
      className="relative pt-16 min-h-[90vh] flex items-center"
      style={{
        background:
          "linear-gradient(135deg, #22334D 0%, #1e3a5f 60%, #2a4a7a 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <div className="relative max-w-5xl mx-auto px-6 py-24 text-center text-white">
        <div className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs font-medium tracking-wider uppercase mb-6">
          FP&A Toolkit • Comptabilité Analytique
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
          Maîtrisez la <span className="text-blue-300">Méthode des Coûts Préétablis</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-blue-100/90 max-w-3xl mx-auto leading-relaxed">
          Un outil interactif pour analyser les écarts, visualiser vos budgets et piloter la
          performance — inspiré des grands logiciels FP&A comme Pigment et Anaplan.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/40 bg-transparent text-white hover:bg-white/10"
          >
            <a href="#tutoriel">Voir le Tutoriel</a>
          </Button>
          <Button
            size="lg"
            onClick={goDashboard}
            className="bg-white text-primary hover:bg-white/90"
          >
            Commencer l'Analyse →
          </Button>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm">
          <div className="rounded-full border border-white/20 bg-white/5 px-4 py-2 backdrop-blur">
            <span className="font-semibold">{stats.projects}</span> Projets actifs
          </div>
          <div className="rounded-full border border-white/20 bg-white/5 px-4 py-2 backdrop-blur">
            <span className="font-semibold">{stats.centers}</span> Centres d'analyse
          </div>
          <div className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 backdrop-blur text-emerald-200">
            Écart global : <span className="font-semibold">{formatEuro(stats.bestEcart)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
