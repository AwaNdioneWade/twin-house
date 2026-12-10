import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { projects, pageHead, type ProjectMedia } from "@/lib/studio-data";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/studio/shell";

export const Route = createFileRoute("/realisations_/$projet")({
  loader: ({ params }) => {
    const p = projects.find((p) => p.id === params.projet);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Création",
      loaderData?.description ?? "Les créations du studio TWIN HOUSE.",
    ),
  component: Project,
});

function MediaItem({ media }: { media: ProjectMedia }) {
  if (media.kind === "video") {
    return (
      <div className="media-frame media-video">
        <video src={media.src} controls playsInline preload="metadata" />
      </div>
    );
  }
  if (media.kind === "pdf") {
    return (
      <a className="media-frame media-pdf" href={media.src} target="_blank" rel="noreferrer">
        <FileText size={28} />
        <span>{media.label ?? "Voir le document (PDF)"}</span>
        <ArrowUpRight size={16} />
      </a>
    );
  }
  return (
    <div className="media-frame">
      <img src={media.src} alt={media.alt} loading="lazy" />
    </div>
  );
}

function Project() {
  const p = Route.useLoaderData();
  return (
    <>
      <PageIntro
        eyebrow={p.demo ? `${p.category} — CONCEPT DE DÉMONSTRATION` : p.category}
        title={p.title}
        accent=""
        description={p.description}
      />
      <section className="container case-study reveal">
        <div className="detail-media">
          {p.cover?.kind === "video" ? (
            <video src={p.cover.src} controls playsInline preload="metadata" />
          ) : p.cover?.kind === "pdf" ? (
            <a className="media-pdf-hero" href={p.cover.src} target="_blank" rel="noreferrer">
              <FileText size={40} />
              <span>{p.cover.label ?? "Ouvrir le document (PDF)"}</span>
            </a>
          ) : (
            <img src={p.cover?.kind === "image" ? p.cover.src : p.image} alt={p.title} />
          )}
          {p.demo && <span className="demo-label">CONCEPT DE DÉMONSTRATION</span>}
        </div>
        <div className="case-copy">
          <div>
            <span className="eyebrow">{p.demo ? "L'INTENTION" : "LE PROJET"}</span>
            <h2>
              Le détail au service
              <br />
              <em>de l'émotion.</em>
            </h2>
            <p>
              {p.demo
                ? "Cette création de démonstration explore une direction visuelle et les supports qui pourraient l'accompagner. Elle est présentée comme un concept d'inspiration."
                : "Une réalisation TWIN HOUSE, conçue sur mesure pour répondre à un besoin réel avec une identité soignée et cohérente."}
            </p>
          </div>
          <div>
            <span className="eyebrow">{p.demo ? "LES PISTES CRÉATIVES" : "CE QUI A ÉTÉ RÉALISÉ"}</span>
            <ul className="detail-list">
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <Button asChild>
              <Link to="/contact" search={{ service: p.category }}>
                Créer un projet similaire <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>

        {p.media && p.media.length > 0 && (
          <div className="project-gallery">
            <span className="eyebrow">APERÇU DU PROJET</span>
            <div className="project-gallery-grid">
              {p.media.map((m, i) => (
                <MediaItem key={i} media={m} />
              ))}
            </div>
          </div>
        )}

        <Button variant="link" asChild>
          <Link to="/realisations">
            <ArrowLeft /> Toutes les créations
          </Link>
        </Button>
      </section>
    </>
  );
}
