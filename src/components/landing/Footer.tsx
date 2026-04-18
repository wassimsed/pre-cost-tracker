import { TrendingUp } from "lucide-react";

const links = [
  { label: "Introduction", href: "#introduction" },
  { label: "Étapes", href: "#etapes" },
  { label: "Exemple", href: "#exemple" },
  { label: "Avantages", href: "#avantages" },
  { label: "Tutoriel", href: "#tutoriel" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 items-center">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-6 w-6" />
          <div>
            <p className="font-bold text-lg">CostFlow</p>
            <p className="text-xs opacity-70">Méthode des Coûts Préétablis</p>
          </div>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:underline opacity-90">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="text-sm md:text-right opacity-90">ESI — 2CS SIT | Projet ASI</p>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-7xl mx-auto px-6 py-4 text-xs text-center opacity-70">
          © 2024 CostFlow. Conçu pour l'apprentissage de la comptabilité analytique.
        </p>
      </div>
    </footer>
  );
}
