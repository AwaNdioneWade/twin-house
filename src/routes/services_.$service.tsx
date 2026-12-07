import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";
import { services, pageHead } from "@/lib/studio-data";
import { PageIntro } from "@/components/studio/shell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services_/$service")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.service);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Expertise",
      loaderData?.description ?? "Les expertises créatives et digitales TWIN HOUSE.",
    ),
  component: Service,
});

function Service() {
  const s = Route.useLoaderData();
  const ctaLabel: Record<string, string> = {
    invitations: "Créer mon invitation",
    albums: "Créer mon album",
    branding: "Concevoir mon logo",
    graphisme: "Créer mon affiche",
    web: "Créer mon site / ma boutique",
    edition: "Demander un devis",
  };
  return (
    <>
      <PageIntro
        eyebrow="NOS SERVICES"
        title={s.title}
        accent="sur mesure."
        description={s.description}
      />
      <section className="container detail-layout reveal">
        <div className="detail-media">
          <img src={s.image} alt={`${s.title} — concept de démonstration`} />
          <span className="demo-label">CONCEPT DE DÉMONSTRATION</span>
        </div>
        <div>
          <h2>{s.subtitle}</h2>
          <ul className="detail-list">
            {s.items.map((item) => (
              <li key={item}>
                <Check size={17} />
                {item}
              </li>
            ))}
          </ul>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link to="/contact" search={{ service: s.title }}>
                {ctaLabel[s.slug] ?? "Demander un devis"} <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact" search={{ service: s.title }}>
                Demander un devis <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {s.solutions && (
        <section className="container section section-tight-top reveal">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DES SOLUTIONS ADAPTÉES</span>
              <h2>
                Un site pensé
                <br />
                <em>pour votre activité.</em>
              </h2>
            </div>
          </div>
          <div className="web-solutions-grid">
            {s.solutions.map((sol) => (
              <article key={sol.name} className="web-solution-card">
                <h3>{sol.name}</h3>
                <p>{sol.description}</p>
                <ul>
                  {sol.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
                {sol.features && (
                  <div className="solution-features">
                    <span className="eyebrow">FONCTIONNALITÉS CLÉS</span>
                    <ul>
                      {sol.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <Link className="showcase-cta" to="/contact" search={{ service: sol.name }}>
                  Demander un devis <ArrowUpRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
