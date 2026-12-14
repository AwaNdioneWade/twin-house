import { Link } from "@tanstack/react-router";
import { ArrowUpRight, FileText, Play } from "lucide-react";
import type { projects } from "@/lib/studio-data";

function Cover({ project }: { project: (typeof projects)[number] }) {
  const cover = project.cover;
  if (cover?.kind === "video") {
    return (
      <div className="project-cover-video">
        <video src={cover.src} muted loop playsInline preload="metadata" />
        <span className="project-media-badge" aria-hidden="true">
          <Play size={14} /> Vidéo
        </span>
      </div>
    );
  }
  if (cover?.kind === "pdf") {
    return (
      <div className="project-cover-pdf">
        <img src={project.image} alt={cover.alt} loading="lazy" />
        <span className="project-media-badge">
          <FileText size={14} /> PDF
        </span>
      </div>
    );
  }
  const src = cover?.kind === "image" ? cover.src : project.image;
  const alt = cover?.kind === "image" ? cover.alt : project.title;
  return <img src={src} alt={alt} loading="lazy" />;
}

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
        <Cover project={project} />
        <span className={project.demo ? "demo-label" : "demo-label real-label"}>
          {project.demo
            ? "CONCEPT DE DÉMONSTRATION"
            : (project as any).placeholder
              ? "PROJET (EMPLACEMENT)"
              : "RÉALISATION"}
        </span>
        <span className="project-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
      <div className="project-caption">
        <div>
          <span className="eyebrow">
            {project.category}
            {project.featured ? " · À LA UNE" : ""}
          </span>
          <h3>{project.title}</h3>
          {showDescription && <p className="project-card-desc">{project.description}</p>}
        </div>
        <ArrowUpRight size={22} aria-hidden="true" />
      </div>
    </Link>
  );
}
