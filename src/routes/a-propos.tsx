import { createFileRoute, Link } from "@tanstack/react-router";
import { Store, Globe, ShoppingBag, ArrowUpRight } from "lucide-react";
import { PageIntro, ProjectCta } from "@/components/studio/shell";
import { pageHead } from "@/lib/studio-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/a-propos")({
  head: () =>
    pageHead(
      "À propos du studio",
      "TWIN HOUSE, studio créatif et digital au Sénégal : design graphique, identité visuelle, sites web et e-commerce pour particuliers et commerçants.",
    ),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro
        eyebrow="LE STUDIO"
        title="Deux regards."
        accent="Une vision commune."
        description="TWIN HOUSE est un studio créatif et digital basé au Sénégal. Vous avez une idée, aussi folle qu'elle soit ? Dites-la-nous : nous la rendons numérique. Nous accompagnons particuliers, futurs mariés, entrepreneurs et commerçants."
      />
      <section className="container about-layout reveal">
        <div className="about-mark" aria-hidden="true">
          <span>TWIN</span>
          <span>HOUSE</span>
        </div>
        <div>
          <span className="eyebrow">TWO MINDS. ONE VISION.</span>
          <h2>
            Créer du sens.
            <br />
            <em>Faire la différence.</em>
          </h2>
          <p>
            Nous croyons qu'une création réussie ne se contente pas d'être belle. Elle exprime une
            intention, raconte une histoire et crée un lien.
          </p>
          <p>
            En réunissant la communication visuelle et la conception web, nous imaginons des univers
            cohérents, du premier logo à la dernière interaction — accessibles aussi bien aux marques
            établies qu'aux petits commerces qui veulent grandir.
          </p>
          <Button asChild variant="outline">
            <Link to="/contact">Parlons de votre projet <ArrowUpRight /></Link>
          </Button>
        </div>
      </section>

      <section className="container section reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">POUR QUI NOUS CRÉONS</span>
            <h2>
              Des solutions pour
              <br />
              <em>chaque ambition.</em>
            </h2>
          </div>
        </div>
        <div className="merchant-solutions merchant-solutions-inline">
          <div className="merchant-solution">
            <Store size={20} strokeWidth={1.5} />
            <div>
              <strong>Petits commerçants</strong>
              <span>Une identité, une vitrine et une boutique en ligne adaptées à votre budget.</span>
            </div>
          </div>
          <div className="merchant-solution">
            <Globe size={20} strokeWidth={1.5} />
            <div>
              <strong>Entrepreneurs &amp; entreprises</strong>
              <span>Des sites professionnels qui inspirent confiance et présentent votre activité.</span>
            </div>
          </div>
          <div className="merchant-solution">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <div>
              <strong>Mariés &amp; particuliers</strong>
              <span>Invitations, albums et expériences digitales pour vos moments précieux.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container section section-tight-top reveal">
        <div className="section-heading">
          <h2>
            Notre manière
            <br />
            <em>de créer ensemble.</em>
          </h2>
        </div>
        <div className="values-grid">
          {[
            { title: "L'écoute", text: "Comprendre votre histoire, vos besoins et ce qui rend votre projet unique." },
            { title: "L'intention", text: "Définir une direction créative juste, cohérente et adaptée à votre public." },
            { title: "La création", text: "Donner forme à vos idées en associant soin graphique et qualité digitale." },
            { title: "Le détail", text: "Affiner chaque élément avec vous pour une expérience aboutie." },
          ].map((v, i) => (
            <div key={v.title}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
