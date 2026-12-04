import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { TrustBadges } from "@/components/trust/TrustBadges";

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Government Services", to: "/government-services" },
      { label: "Legal Rights", to: "/legal-rights" },
      { label: "Schemes", to: "/schemes" },
      { label: "Glossary", to: "/glossary" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Legal Knowledge Center", to: "/legal-knowledge" },
      { label: "Law Explorer", to: "/laws" },
      { label: "Complaint Templates", to: "/complaint-templates" },
      { label: "FAQs", to: "/faqs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Official Sources", to: "/official-sources" },
      { label: "Search", to: "/search" },
    ],
  },
  {
    title: "Legal & Policies",
    links: [
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Disclaimer", to: "/disclaimer" },
      { label: "Accessibility", to: "/accessibility" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", to: "/faqs" },
      { label: "Help & Contact", to: "/contact" },
      { label: "Accessibility Help", to: "/accessibility" },
      { label: "Login", to: "/login" },
    ],
  },
];

const SOCIALS = [
  { Icon: Twitter, label: "NyayaMate AI on X" },
  { Icon: Linkedin, label: "NyayaMate AI on LinkedIn" },
  { Icon: Facebook, label: "NyayaMate AI on Facebook" },
  { Icon: Instagram, label: "NyayaMate AI on Instagram" },
  { Icon: Youtube, label: "NyayaMate AI on YouTube" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.4fr_1.2fr]">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your trusted AI guide for legal rights and government services — simple, secure and
              always available.
            </p>
            <TrustBadges light className="mt-6" />
            <ul className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ Icon, label }) => (
                <li key={label}>
                  <a
                    href="#"
                    className="grid h-11 w-11 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-bold text-foreground">{col.title}</h3>
                <ul className="mt-4 space-y-1">
                  {col.links.map((l) => (
                    <li key={`${col.title}-${l.label}`}>
                      <Link
                        to={l.to}
                        className="inline-flex min-h-11 items-center text-sm text-secondary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold text-foreground">Newsletter</h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Get the latest guides and citizen updates.
            </p>
            <form className="mt-4 flex flex-col gap-2.5" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Your email address"
                className="min-h-11 rounded-lg border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button className="min-h-11 font-semibold">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} NyayaMate AI. All rights reserved.
          </p>
          <p className="max-w-xl text-center text-xs text-muted-foreground sm:text-right">
            NyayaMate AI provides informational guidance only and is not a government website.{" "}
            <Link to="/disclaimer" className="font-semibold text-secondary hover:underline">
              Read the full disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
