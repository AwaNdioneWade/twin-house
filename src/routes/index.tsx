import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Heart,
  Image,
  PenTool,
  Monitor,
  BookOpen,
  Store,
  ShoppingBag,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCta, TextLink } from "@/components/studio/shell";
import { ProjectCard } from "@/components/studio/project-card";
import { services, projects, pageHead, studioImage, weddingImage } from "@/lib/studio-data";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Studio créatif & digital au Sénégal",
      "TWIN HOUSE accompagne particuliers, mariés et commerçants : invitations numériques, branding, sites vitrines et e-commerce.",
    ),
  component: Index,
});

const icons = [Heart, Image, PenTool, Sparkles, Monitor, BookOpen];

function Index() {
  return (
    <>
      <section className="home-hero">
        <img
          className="hero-image"
          src={studioImage.url}
          alt="Composition de créations TWIN HOUSE : identité visuelle et expériences digitales"
          fetchPriority="high"
        />
        <div className="hero-content reveal">
          <span className="eyebrow hero-eyebrow">
            <span /> DEUX EXPERTISES. UNE MÊME AMBITION.
          </span>
          <h1>TWIN HOUSE</h1>
          <div className="hero-signature">CREATIVE &amp; DIGITAL STUDIO</div>
          <h2>
            Two minds.
            <br />
            <em>One vision.</em>
          </h2>
          <p>
            Vous avez une idée, même la plus folle ?
            <br className="desktop-break" /> Racontez-la-nous. Nous la rendons numérique.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link to="/services">
                Découvrir nos services <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/realisations">
                Voir nos réalisations <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="hero-location">
            <span /> BASÉ AU SÉNÉGAL — CRÉATIVITÉ SANS FRONTIÈRES
          </div>
        </div>
        <div className="hero-bottom">
          <span>VOUS L'IMAGINEZ, MÊME L'IMPENSABLE. NOUS LE RENDONS NUMÉRIQUE.</span>
          <a href="#creations" aria-label="Découvrir nos créations">
            <ArrowDown size={18} />
          </a>
        </div>
        <span className="hero-demo">COMPOSITION DE DÉMONSTRATION</span>
      </section>

      <div className="expertise-strip" aria-label="Domaines d'expertise">
        <span>DESIGN GRAPHIQUE</span>
        <Sparkles aria-hidden="true" />
        <span>INVITATIONS NUMÉRIQUES</span>
        <Sparkles aria-hidden="true" />
        <span>IDENTITÉ VISUELLE</span>
        <Sparkles aria-hidden="true" />
        <span>SITES WEB &amp; E-COMMERCE</span>
        <Sparkles aria-hidden="true" />
        <span>ALBUMS &amp; SOUVENIRS</span>
      </div>

      <section className="manifesto-band reveal">
        <div className="container manifesto-inner">
          <span className="eyebrow">NOTRE PROMESSE</span>
          <p className="manifesto-text">
            Vous nous confiez votre idée, <em>même la plus folle.</em>
            <br />
            Nous la rendons numérique.
          </p>
        </div>
      </section>

      <section id="creations" className="container section reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / NOS CRÉATIONS</span>
            <h2>
              Nos créations prennent
              <br />
              <em>vie.</em>
            </h2>
          </div>
          <div className="heading-aside">
            <p>
              Découvrez un aperçu de notre univers créatif : des identités visuelles aux expériences
              digitales, nous donnons vie à vos idées.
            </p>
            <TextLink to="/realisations">Découvrir toutes nos réalisations</TextLink>
          </div>
        </div>
        <div className="projects-grid home-projects">
          {[
            "invitation-mariage-video",
            "album-mariage-demo",
            "identite-ndeya-traiteur",
            "affiches-ouli-pizza",
            "maison-mere-menage-site",
            "boutique-mode",
          ]
            .map((id) => projects.find((p) => p.id === id))
            .filter((p): p is (typeof projects)[number] => Boolean(p))
            .map((p) => (
              <ProjectCard key={p.id} project={p} showDescription />
            ))}
        </div>
        <div className="section-cta-row">
          <Button asChild size="lg">
            <Link to="/realisations">
              Découvrir toutes nos réalisations <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>

      <section className="container section section-tight-top reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">02 / NOS EXPERTISES</span>
            <h2>
              Vos idées. Notre créativité.
              <br />
              <em>Des possibilités infinies.</em>
            </h2>
          </div>
          <div className="heading-aside">
            <p>
              Nous réunissons le beau et l'utile pour créer des univers visuels et digitaux qui font
              la différence.
            </p>
            <TextLink to="/services">Explorer tous nos services</TextLink>
          </div>
        </div>
        <div className="service-preview-grid">
          {services.map((s, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <Link
                key={s.slug}
                to="/services/$service"
                params={{ service: s.slug }}
                className="service-preview"
              >
                <div className="service-preview-top">
                  <Icon size={25} strokeWidth={1.4} />
                  <span>0{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.subtitle}</p>
                <ArrowUpRight className="service-link-arrow" size={20} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="featured-band reveal" id="petits-commercants">
        <div className="container featured-layout">
          <div className="featured-media">
            <img
              src={services.find((s) => s.slug === "branding")?.image}
              alt="Concept de démonstration : identité visuelle et supports pour un commerce"
              loading="lazy"
            />
            <span className="demo-label">CONCEPT DE DÉMONSTRATION</span>
          </div>
          <div>
            <span className="eyebrow">POUR LES PETITS COMMERÇANTS</span>
            <h2>
              Votre commerce mérite aussi
              <br />
              <em>sa place sur Internet.</em>
            </h2>
            <p>
              Vous avez une boutique, un commerce ou une petite entreprise ? Nous vous aidons à
              développer votre présence digitale grâce à des solutions adaptées à votre activité et
              à votre budget. Du logo à la boutique en ligne, TWIN HOUSE vous accompagne pour faire
              grandir votre marque.
            </p>
            <div className="merchant-solutions">
              <div className="merchant-solution">
                <Store size={20} strokeWidth={1.5} />
                <div>
                  <strong>Donner une identité à son commerce</strong>
                  <span>Logo, identité visuelle et affiches.</span>
                </div>
              </div>
              <div className="merchant-solution">
                <Globe size={20} strokeWidth={1.5} />
                <div>
                  <strong>Présenter son activité</strong>
                  <span>Site vitrine et catalogue numérique.</span>
                </div>
              </div>
              <div className="merchant-solution">
                <ShoppingBag size={20} strokeWidth={1.5} />
                <div>
                  <strong>Vendre sur Internet</strong>
                  <span>Boutique e-commerce et présentation des produits.</span>
                </div>
              </div>
            </div>
            <div className="hero-actions">
              <Button asChild size="lg">
                <Link to="/contact" search={{ service: "Digitalisation de mon commerce" }}>
                  Digitalisons votre commerce <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/realisations">
                  Voir des exemples <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <div className="commerce-examples">
              <span className="eyebrow">EXEMPLES DE BOUTIQUES (CONCEPTS)</span>
              <div className="commerce-tags">
                <Link to="/realisations/$projet" params={{ projet: "boutique-mode" }}>
                  Vêtements
                </Link>
                <Link to="/realisations/$projet" params={{ projet: "boutique-cosmetiques" }}>
                  Cosmétiques
                </Link>
                <Link to="/realisations/$projet" params={{ projet: "boutique-alimentaire" }}>
                  Alimentaire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container section reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">03 / DES SERVICES QUI SE VOIENT</span>
            <h2>
              Des créations pensées
              <br />
              <em>pour marquer les esprits.</em>
            </h2>
          </div>
          <TextLink to="/services">Voir tous les services</TextLink>
        </div>
        <div className="showcase-grid">
          {[
            {
              s: services[0],
              note: "Maquette mobile — concept de démonstration",
              cta: "Créer mon invitation",
            },
            {
              s: services[1],
              note: "Aperçu d'album — concept de démonstration",
              cta: "Créer mon album",
            },
            {
              s: services[2],
              note: "Identité sur supports — concept de démonstration",
              cta: "Concevoir mon logo",
            },
            {
              s: services[3],
              note: "Affiche en situation — concept de démonstration",
              cta: "Créer mon affiche",
            },
            {
              s: services[4],
              note: "Aperçu web — concept de démonstration",
              cta: "Créer ma boutique en ligne",
            },
          ]
            .flatMap(({ s, note, cta }) => (s ? [{ s, note, cta }] : []))
            .map(({ s, note, cta }) => (
              <article key={s.slug} className="showcase-card">
                <Link
                  to="/services/$service"
                  params={{ service: s.slug }}
                  className="showcase-media"
                >
                  <img src={s.image} alt={`${s.title} — ${note}`} loading="lazy" />
                  <span className="demo-label">{note}</span>
                </Link>
                <div className="showcase-body">
                  <span className="eyebrow">{s.title}</span>
                  <h3>{s.subtitle}</h3>
                  <p>{s.description}</p>
                  <Link className="showcase-cta" to="/contact" search={{ service: s.title }}>
                    {cta} <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
        </div>
      </section>

      <section className="featured-band reveal">
        <div className="container featured-layout">
          <div className="featured-media">
            <img
              src={weddingImage.url}
              alt="Exemple d'invitation numérique de mariage"
              loading="lazy"
            />
            <span className="demo-label">CONCEPT DE DÉMONSTRATION</span>
          </div>
          <div>
            <span className="eyebrow">VOS MOMENTS D'EXCEPTION</span>
            <h2>
              Une belle histoire mérite
              <br />
              <em>une belle invitation.</em>
            </h2>
            <p>
              Une invitation interactive, un site de mariage, un album de souvenirs : chaque détail
              devient le reflet de votre histoire.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link to="/services/$service" params={{ service: "invitations" }}>
                Imaginer votre expérience <ArrowUpRight />
              </Link>
            </Button>
            <small>Visuel de démonstration</small>
          </div>
        </div>
      </section>

      <ProjectCta />
    </>
  );
}
