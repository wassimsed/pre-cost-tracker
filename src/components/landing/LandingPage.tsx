import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Introduction } from "./Introduction";
import { Etapes } from "./Etapes";
import { Exemple } from "./Exemple";
import { Avantages } from "./Avantages";
import { Tutoriel } from "./Tutoriel";
import { Footer } from "./Footer";
import type { Project } from "@/lib/types";
import { computeProject } from "@/lib/calculations";

interface Props {
  goDashboard: () => void;
  projects: Project[];
}

export function LandingPage({ goDashboard, projects }: Props) {
  const totals = projects.map(computeProject);
  const centers = projects.reduce((s, p) => s + p.indirectCenters.length, 0);
  const bestEcart = totals.length
    ? totals.reduce((min, t) => (t.ecartGlobal < min ? t.ecartGlobal : min), totals[0].ecartGlobal)
    : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar goDashboard={goDashboard} />
      <main>
        <Hero
          goDashboard={goDashboard}
          stats={{ projects: projects.length, centers, bestEcart }}
        />
        <Introduction />
        <Etapes />
        <Exemple />
        <Avantages />
        <Tutoriel goDashboard={goDashboard} />
      </main>
      <Footer />
    </div>
  );
}
