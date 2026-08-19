import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Trouver une garde", href: "#sitters" },
  { label: "Comment ça marche", href: "#how" },
  { label: "Sécurité", href: "#trust" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/60 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2">
            {/* Remplacez src par le chemin de votre logo */}
            <img src="/logo.svg" alt="Kidi" className="h-9 w-9 rounded-full bg-primary/15 hidden" />
            <span className="font-display text-3xl font-semibold tracking-tight text-foreground">
              Kidi
            </span>
          </a>

          {/* Center nav */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="#login"
              className="px-4 h-11 inline-flex items-center text-sm font-medium text-foreground/80 hover:text-foreground transition-colors rounded-full"
            >
              Connexion
            </a>
            <a
              href="#register"
              className="px-4 h-11 inline-flex items-center text-sm font-medium text-foreground hover:bg-secondary transition-colors rounded-full"
            >
              Inscription
            </a>
            <a
              href="#career"
              className="px-5 h-11 inline-flex items-center text-sm font-semibold text-primary-foreground bg-primary rounded-full hover:scale-105 hover:shadow-lg hover:shadow-primary/25 transition-all"
            >
              Devenir babysitter
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden h-11 w-11 inline-flex items-center justify-center rounded-full hover:bg-secondary transition-colors"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="px-5 py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-foreground/80 py-2"
              >
                {l.label}
              </a>
            ))}
            <div className="h-px bg-border my-1" />
            <a href="#login" onClick={() => setOpen(false)} className="text-base font-medium text-foreground/80 py-2">
              Connexion
            </a>
            <a href="#register" onClick={() => setOpen(false)} className="text-base font-medium text-foreground py-2">
              Inscription
            </a>
            <a
              href="#career"
              onClick={() => setOpen(false)}
              className="mt-2 h-12 inline-flex items-center justify-center text-base font-semibold text-primary-foreground bg-primary rounded-full"
            >
              Devenir babysitter
            </a>
          </div>
        </div>
      )}
    </header>
  );
}