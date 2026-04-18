import { TrendingUp, LayoutDashboard, PlusCircle, BookOpen, Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type DashView = "projects" | "new" | "analysis" | "docs";

interface Item {
  key: DashView | "home";
  label: string;
  Icon: LucideIcon;
}

const items: Item[] = [
  { key: "projects", label: "Mes Projets", Icon: LayoutDashboard },
  { key: "new", label: "Nouveau Projet", Icon: PlusCircle },
  { key: "docs", label: "Documentation", Icon: BookOpen },
  { key: "home", label: "Accueil", Icon: Home },
];

interface Props {
  current: DashView;
  onSelect: (k: DashView) => void;
  goLanding: () => void;
}

export function Sidebar({ current, onSelect, goLanding }: Props) {
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-sidebar text-sidebar-foreground sticky top-0 h-screen">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 font-bold text-lg">
          <TrendingUp className="h-6 w-6" />
          CostFlow
        </div>
        <p className="mt-1 text-xs opacity-60">Centre d'Analyse</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {items.map((it) => {
          const active = it.key !== "home" && current === it.key;
          return (
            <button
              key={it.key}
              onClick={() => (it.key === "home" ? goLanding() : onSelect(it.key as DashView))}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                ${active ? "bg-white/20 text-white" : "hover:bg-white/10 text-white/80 hover:text-white"}`}
            >
              <it.Icon className="h-4 w-4" />
              {it.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-sidebar-border">
        <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs opacity-80">
          v1.0 — ESI 2CS
        </span>
      </div>
    </aside>
  );
}

export function MobileTabBar({
  current,
  onSelect,
  goLanding,
}: Props) {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-sidebar text-sidebar-foreground border-t border-sidebar-border flex">
      {items.map((it) => {
        const active = it.key !== "home" && current === it.key;
        return (
          <button
            key={it.key}
            onClick={() => (it.key === "home" ? goLanding() : onSelect(it.key as DashView))}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium ${active ? "text-white" : "text-white/70"}`}
          >
            <it.Icon className="h-5 w-5" />
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
