import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TrendingUp, Menu, X } from "lucide-react";

interface Props {
  goDashboard: () => void;
}

const links = [
  { label: "Introduction", href: "#introduction" },
  { label: "Étapes de Calcul", href: "#etapes" },
  { label: "Exemple Pratique", href: "#exemple" },
  { label: "Avantages & Limites", href: "#avantages" },
];

export function Navbar({ goDashboard }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-card shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-bold text-primary">
          <TrendingUp className="h-6 w-6" />
          <span className="text-lg tracking-tight">CostFlow</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" asChild size="sm">
            <a href="#tutoriel">Tutoriel</a>
          </Button>
          <Button onClick={goDashboard} size="sm">
            Centre d'Analyse →
          </Button>
        </div>
        <button
          className="md:hidden p-2 text-primary"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-card px-4 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-muted-foreground hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" asChild size="sm" className="flex-1">
              <a href="#tutoriel" onClick={() => setOpen(false)}>
                Tutoriel
              </a>
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onClick={() => {
                setOpen(false);
                goDashboard();
              }}
            >
              Centre →
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
