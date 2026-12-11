import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Mail, MapPin, CheckCircle, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/studio/shell";
import { services, offers, pageHead } from "@/lib/studio-data";
import { submitQuote } from "@/lib/quote.functions";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search["service"] === "string" ? { service: search["service"] } : {},
  head: () =>
    pageHead(
      "Contact & devis",
      "Parlez de votre projet à TWIN HOUSE. Demandez un devis personnalisé pour vos créations graphiques, votre site vitrine ou votre boutique e-commerce.",
    ),
  component: Contact,
});

function Contact() {
  const search = Route.useSearch();
  const submit = useServerFn(submitQuote);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const options = [
    ...services.map((s) => s.title),
    "Site vitrine",
    "Boutique e-commerce",
    "Site & expérience événementiels",
    ...offers.map((o) => o.name),
    "Digitalisation de mon commerce",
    "Autre projet",
  ];
  return (
    <>
      <PageIntro
        eyebrow="FAISONS CONNAISSANCE"
        title="Une idée en tête ?"
        accent="Même la plus folle."
        description="Une marque à révéler, un commerce à digitaliser, un événement à célébrer — ou une idée qui n'existe encore nulle part. Racontez-la-nous, nous la rendons numérique."
      />
      <section className="container contact-layout reveal">
        <aside>
          <h2>
            Tout commence
            <br />
            <em>par un échange.</em>
          </h2>
          <p>
            Partagez vos envies, vos objectifs et vos premières idées. Nous construirons avec vous
            une proposition adaptée — que vous soyez un particulier, une entreprise ou un petit
            commerçant.
          </p>
          <a className="contact-line" href="mailto:twinhouse002@gmail.com">
            <Mail size={20} />
            <span>
              <small>ÉCRIVEZ-NOUS</small>twinhouse002@gmail.com
            </span>
            <ArrowUpRight size={19} />
          </a>
          <div className="contact-line">
            <MapPin size={20} />
            <span>
              <small>NOTRE STUDIO</small>Sénégal — Créativité sans frontières
            </span>
          </div>
          <p className="contact-signature">Two minds. One vision.</p>
        </aside>
        {status === "success" ? (
          <div className="form-success" role="status">
            <CheckCircle size={44} />
            <h2>
              Votre projet est entre
              <br />
              <em>de bonnes mains.</em>
            </h2>
            <p>Votre demande a bien été enregistrée par TWIN HOUSE. Nous revenons vers vous rapidement.</p>
            <Button variant="outline" onClick={() => setStatus("idle")}>
              Envoyer une autre demande <ArrowUpRight />
            </Button>
          </div>
        ) : (
          <form
            className="quote-form"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              setStatus("sending");
              try {
                await submit({
                  data: {
                    name: String(form.get("name") ?? ""),
                    email: String(form.get("email") ?? ""),
                    service: String(form.get("service") ?? ""),
                    budget: String(form.get("budget") ?? ""),
                    message: String(form.get("message") ?? ""),
                  },
                });
                setStatus("success");
              } catch (err) {
                setError(
                  err instanceof Error ? err.message : "Votre demande n'a pas pu être envoyée.",
                );
                setStatus("error");
              }
            }}
          >
            <div className="form-row">
              <label>
                Votre nom *
                <input
                  name="name"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder="Votre nom ou celui de votre entreprise"
                />
              </label>
              <label>
                Votre e-mail *
                <input
                  name="email"
                  required
                  type="email"
                  maxLength={255}
                  autoComplete="email"
                  placeholder="vous@exemple.com"
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Votre projet *
                <select name="service" required defaultValue={search.service ?? ""}>
                  <option value="" disabled>
                    Choisir un service
                  </option>
                  {search.service && !options.includes(search.service) && (
                    <option>{search.service}</option>
                  )}
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label>
                Budget indicatif <span>(facultatif)</span>
                <input name="budget" maxLength={100} placeholder="Montant et devise" />
              </label>
            </div>
            <label>
              Racontez-nous votre idée *
              <textarea
                name="message"
                required
                maxLength={3000}
                rows={6}
                placeholder="Vos envies, vos objectifs, vos dates…"
              />
            </label>
            <p className="form-privacy">
              Les informations transmises sont utilisées pour traiter votre demande de devis.
            </p>
            {status === "error" && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" disabled={status === "sending"}>
              {status === "sending" ? (
                <>
                  Enregistrement… <LoaderCircle className="animate-spin" />
                </>
              ) : (
                <>
                  Envoyer ma demande <ArrowUpRight />
                </>
              )}
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
