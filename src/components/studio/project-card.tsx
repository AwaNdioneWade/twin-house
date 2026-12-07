import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { projects } from "@/lib/studio-data";
export function ProjectCard({
  project,
  showDescription = false,
}: {
  project: (typeof projects)[number];
  showDescription?: boolean;
}) {
  return (
    <Link to="/realisations/$projet" params={{ projet: project.id }} className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} — concept de démonstration TWIN HOUSE`}
          loading="lazy"
        />
        {project.demo && <span className="demo-label">CONCEPT DE DÉMONSTRATION</span>}
        <span className="project-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
      <div className="project-caption">
        <div>
          <span className="eyebrow">{project.category}</span>
          <h3>{project.title}</h3>
          {showDescription && <p className="project-card-desc">{project.description}</p>}
        </div>
        <ArrowUpRight size={22} aria-hidden="true" />
      </div>
    </Link>
  );
}
