import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, pageHead } from "@/lib/studio-data";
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

function Project() {
  const p = Route.useLoaderData();
  return (
    <>
      <PageIntro
        eyebrow={`${p.category} — CONCEPT DE DÉMONSTRATION`}
        title={p.title}
        accent=""
        description={p.description}
      />
      <section className="container case-study reveal">
        <div className="detail-media">
          <img src={p.image} alt={`${p.title} — concept de démonstration`} />
          <span className="demo-label">CONCEPT DE DÉMONSTRATION</span>
        </div>
        <div className="case-copy">
          <div>
            <span className="eyebrow">L'INTENTION</span>
            <h2>
              Le détail au service
              <br />
              <em>de l'émotion.</em>
            </h2>
            <p>
              Cette création de démonstration explore une direction visuelle et les supports qui
              pourraient l'accompagner. Elle est présentée comme un concept d'inspiration, et non
              comme une réalisation pour un client réel.
            </p>
          </div>
          <div>
            <span className="eyebrow">LES PISTES CRÉATIVES</span>
            <ul className="detail-list">
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <Button asChild>
              <Link to="/contact" search={{ service: p.category }}>
                Créer mon projet <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <Button variant="link" asChild>
          <Link to="/realisations">
            <ArrowLeft /> Toutes les créations
          </Link>
        </Button>
      </section>
    </>
  );
}
