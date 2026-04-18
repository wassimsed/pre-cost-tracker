import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LandingPage } from "@/components/landing/LandingPage";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { Toaster } from "@/components/ui/sonner";
import { loadProjects, saveProjects } from "@/lib/storage";
import type { Project } from "@/lib/types";

export const Route = createFileRoute("/")({
  component: Index,
});

type View = "landing" | "dashboard";

function Index() {
  const [view, setView] = useState<View>("landing");
  const [projects, setProjectsState] = useState<Project[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProjectsState(loadProjects());
    setHydrated(true);
  }, []);

  const setProjects = (p: Project[]) => {
    setProjectsState(p);
    saveProjects(p);
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-muted-foreground text-sm">Chargement…</div>
      </div>
    );
  }

  return (
    <>
      {view === "landing" ? (
        <LandingPage projects={projects} goDashboard={() => setView("dashboard")} />
      ) : (
        <Dashboard
          projects={projects}
          setProjects={setProjects}
          goLanding={() => setView("landing")}
        />
      )}
      <Toaster richColors position="top-right" />
    </>
  );
}
