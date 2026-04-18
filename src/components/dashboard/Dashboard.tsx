import { useState } from "react";
import { Sidebar, MobileTabBar, type DashView } from "./Sidebar";
import { ProjectsList } from "./ProjectsList";
import { NewProjectWizard } from "./NewProjectWizard";
import { ProjectAnalysis } from "./ProjectAnalysis";
import { Documentation } from "./Documentation";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { toast } from "sonner";
import type { Project } from "@/lib/types";

interface Props {
  projects: Project[];
  setProjects: (p: Project[]) => void;
  goLanding: () => void;
}

export function Dashboard({ projects, setProjects, goLanding }: Props) {
  const [view, setView] = useState<DashView>("projects");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = projects.find((p) => p.id === selectedId) ?? null;

  const titles: Record<DashView, string> = {
    projects: "Mes Projets",
    new: "Nouveau Projet",
    analysis: selected?.name ?? "Analyse",
    docs: "Documentation",
  };

  const openProject = (id: string) => {
    setSelectedId(id);
    setView("analysis");
  };

  const handleCreate = (p: Project) => {
    setProjects([...projects, p]);
    setSelectedId(p.id);
    setView("analysis");
  };

  const handleDelete = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
    setSelectedId(null);
    setView("projects");
    toast.success("Projet supprimé");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        current={view}
        onSelect={(k) => {
          setView(k);
          if (k !== "analysis") setSelectedId(null);
        }}
        goLanding={goLanding}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-card shadow-sm border-b border-border flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold text-primary truncate">{titles[view]}</h1>
          <Button onClick={() => setView("new")} size="sm" className="hidden sm:inline-flex">
            <PlusCircle className="h-4 w-4 mr-2" /> Nouveau Projet
          </Button>
        </header>
        <main className="flex-1 p-6 pb-24 lg:pb-6">
          {view === "projects" && (
            <ProjectsList
              projects={projects}
              openProject={openProject}
              newProject={() => setView("new")}
            />
          )}
          {view === "new" && (
            <NewProjectWizard onCreate={handleCreate} onCancel={() => setView("projects")} />
          )}
          {view === "analysis" && selected && (
            <ProjectAnalysis
              project={selected}
              onBack={() => setView("projects")}
              onDelete={handleDelete}
            />
          )}
          {view === "analysis" && !selected && (
            <p className="text-muted-foreground">Aucun projet sélectionné.</p>
          )}
          {view === "docs" && <Documentation />}
        </main>
      </div>
      <MobileTabBar
        current={view}
        onSelect={(k) => {
          setView(k);
          if (k !== "analysis") setSelectedId(null);
        }}
        goLanding={goLanding}
      />
    </div>
  );
}
