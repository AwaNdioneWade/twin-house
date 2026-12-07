import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services, pageHead } from "@/lib/studio-data";
import { PageIntro, ProjectCta } from "@/components/studio/shell";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Nos services",
      "Invitations numériques, branding, graphisme, sites vitrines, e-commerce et contenus digitaux : des solutions créatives adaptées à votre projet.",
    ),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro
        eyebrow="NOS EXPERTISES"
        title="De l'idée"
        accent="à l'expérience."
        description="Un studio, deux expertises complémentaires. Des créations graphiques et digitales pensées pour vos marques, vos commerces et vos moments importants."
      />

      <section className="container section-tight-top reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">SOLUTIONS WEB</span>
            <h2>
              Des sites pensés
              <br />
              <em>pour vos objectifs.</em>
            </h2>
          </div>
        </div>
        <div className="web-solutions-grid">
          {services.find((s) => s.slug === "web")?.solutions?.map((sol) => (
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

      <section className="container services-list">
        {services.map((s, i) => (
          <Link
            className="service-detail-preview reveal"
            key={s.slug}
            to="/services/$service"
            params={{ service: s.slug }}
          >
            <div className="service-media">
              <img src={s.image} alt={`${s.title} — concept de démonstration`} loading="lazy" />
              <span className="demo-label">CONCEPT DE DÉMONSTRATION</span>
            </div>
            <div>
              <span className="eyebrow">
                0{i + 1} / {i < 2 ? "SERVICE PHARE" : "EXPERTISE"}
              </span>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <span className="service-discover">
                Découvrir cette expertise <ArrowUpRight />
              </span>
              <div className="service-quick-ctas">
                <span className="quick-cta">Demander un devis</span>
              </div>
            </div>
          </Link>
        ))}
      </section>
      <ProjectCta />
    </>
  );
}
