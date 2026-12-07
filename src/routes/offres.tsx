import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";
import { offers, pageHead } from "@/lib/studio-data";
import { PageIntro } from "@/components/studio/shell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/offres")({
  head: () =>
    pageHead(
      "Nos offres",
      "Des formules adaptées aux mariages, marques, commerçants et événements. Chaque offre est personnalisable et sur devis.",
    ),
  component: Offers,
});

function Offers() {
  return (
    <>
      <PageIntro
        eyebrow="DES OFFRES PENSÉES POUR VOUS"
        title="Votre projet."
        accent="La bonne combinaison."
        description="Des packs indicatifs qui réunissent les essentiels. Chaque offre s'adapte à vos besoins et à votre budget, avec un devis personnalisé — sans tarif standard imposé."
      />
      <section className="container offers-grid reveal">
        {offers.map((o, i) => (
          <article key={o.name} className={"offer " + (i === 0 ? "offer-featured" : "")}>
            <span className="eyebrow">{i === 0 ? "NOS MOMENTS D'EXCEPTION" : `PACK 0${i + 1}`}</span>
            <h2>{o.name}</h2>
            <p>{o.description}</p>
            <ul>
              {o.items.map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
            <span className="offer-note">Sur devis — Personnalisable</span>
            <Button variant={i === 0 ? "secondary" : "outline"} asChild>
              <Link to="/contact" search={{ service: o.name }}>
                Demander un devis <ArrowUpRight />
              </Link>
            </Button>
          </article>
        ))}
      </section>
    </>
  );
}
