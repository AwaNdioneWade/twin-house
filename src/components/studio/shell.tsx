import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/services", label: "Services" },
  { to: "/realisations", label: "Réalisations" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="TWIN HOUSE — Accueil">
        <img
          src="/logo.png"
          alt="Logo TWIN HOUSE"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/favicon.png";
          }}
        />
        <span>
          <strong>TWIN HOUSE</strong>
          <small>CREATIVE &amp; DIGITAL STUDIO</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Navigation principale">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            activeProps={{ className: "active-nav" }}
            activeOptions={{ exact: true }}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <Button asChild className="header-cta">
        <Link to="/contact">
          Demander un devis <ArrowUpRight />
        </Link>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="mobile-menu-button"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </Button>
      {open && (
        <nav className="mobile-nav" aria-label="Navigation mobile">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand">
            TWIN HOUSE<span>®</span>
          </div>
          <p>Two minds. One vision.</p>
        </div>
        <div>
          <span className="eyebrow">CRÉONS QUELQUE CHOSE ENSEMBLE</span>
          <a href="mailto:twinhouse002@gmail.com">
            twinhouse002@gmail.com <ArrowUpRight size={20} />
          </a>
          <p>Studio créatif &amp; digital — Sénégal</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} TWIN HOUSE. Tous droits réservés.</span>
        <Link to="/contact">Contact</Link>
        <span>Design avec intention. Création avec passion.</span>
      </div>
    </footer>
  );
}

export function ProjectCta() {
  return (
    <section className="project-cta">
      <span className="eyebrow">ET SI ON DONNAIT VIE À VOTRE IDÉE ?</span>
      <h2>
        Votre prochain chapitre
        <br />
        commence <em>avec nous.</em>
      </h2>
      <div className="cta-actions">
        <Button asChild size="lg" variant="secondary">
          <Link to="/contact">
            Demander un devis <ArrowUpRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="cta-outline-light">
          <a href="mailto:twinhouse002@gmail.com">
            Nous écrire <ArrowUpRight />
          </a>
        </Button>
      </div>
    </section>
  );
}

export function PageIntro({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
}) {
  return (
    <section className="page-intro container reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h1>
        {title} <em>{accent}</em>
      </h1>
      <p>{description}</p>
    </section>
  );
}

export function TextLink({
  to,
  children,
}: {
  to: "/" | "/services" | "/realisations" | "/a-propos" | "/offres" | "/contact";
  children: React.ReactNode;
}) {
  return (
    <Button variant="link" asChild>
      <Link to={to}>
        {children}
        <ArrowRight />
      </Link>
    </Button>
  );
}
