import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageIntro, ProjectCta } from "@/components/studio/shell";
import { ProjectCard } from "@/components/studio/project-card";
import { categories, projects, pageHead } from "@/lib/studio-data";

export const Route = createFileRoute("/realisations")({
  head: () =>
    pageHead(
      "Nos réalisations",
      "Découvrez l'univers TWIN HOUSE à travers des concepts de démonstration : invitations, albums, logos, graphisme, sites web et e-commerce.",
    ),
  component: Realisations,
});

function Realisations() {
  const [category, setCategory] = useState("Tout voir");
  const filtered = projects
    .filter((p) => category === "Tout voir" || p.category === category)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return (
    <>
      <PageIntro
        eyebrow="NOTRE UNIVERS CRÉATIF"
        title="Des idées qui prennent"
        accent="forme."
        description="Découvrez nos réalisations et nos concepts : chaque projet indique clairement s'il s'agit d'une réalisation ou d'un concept de démonstration."
      />
      <section className="container gallery-section reveal">
        <div className="gallery-filters" aria-label="Filtrer les réalisations">
          {categories.map((c) => (
            <Button
              key={c}
              variant={c === category ? "default" : "ghost"}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>
        <div className="gallery-legend">
          <span>
            <i className="legend-dot real" /> Réalisation / projet
          </span>
          <span>
            <i className="legend-dot demo" /> Concept de démonstration (exemple visuel)
          </span>
        </div>
        <div className="projects-grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} showDescription />
          ))}
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
