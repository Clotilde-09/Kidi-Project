import { useState } from "react";
import { ArrowRight } from "lucide-react";

const columns = [
  {
    title: "Kidi",
    links: ["À propos", "Notre engagement", "Carrières", "Presse"],
  },
  {
    title: "Pour les parents",
    links: ["Trouver une garde", "Sécurité", "Tarifs", "Centre d'aide"],
  },
  {
    title: "Pour les babysitters",
    links: ["Devenir babysitter", "Guide de démarrage", "Ressources", "Communauté"],
  },
  {
    title: "Légal",
    links: ["Mentions légales", "Confidentialité", "CGU", "Cookies"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="relative bg-[#2D2424] text-[#FCF8F6] overflow-hidden">
      {/* giant watermark */}
      <span className="pointer-events-none select-none absolute -bottom-10 left-0 right-0 text-center font-display font-semibold text-[18vw] leading-none text-[#FCF8F6]/5">
        Kidi
      </span>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-10">
        <div className="grid lg:grid-cols-2 gap-12 pb-16 border-b border-[#FCF8F6]/15">
          {/* Newsletter */}
          <div className="max-w-md">
            <h3 className="font-display text-3xl font-semibold">The Parenting Edit</h3>
            <p className="mt-3 text-[#FCF8F6]/70 leading-[1.6]">
              Conseils, inspiration et nouveautés. Une lettre par mois, jamais plus.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex gap-2 p-2 rounded-2xl bg-[#FCF8F6]/10 border border-[#FCF8F6]/15"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse e-mail"
                className="flex-1 bg-transparent px-4 text-[#FCF8F6] placeholder:text-[#FCF8F6]/50 outline-none text-sm"
              />
              <button
                type="submit"
                className="h-12 px-5 inline-flex items-center justify-center rounded-xl bg-[#D48C70] text-[#FCF8F6] font-semibold hover:bg-[#D48C70]/85 transition-colors"
                aria-label="S'inscrire à la newsletter"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {columns.map((c) => (
              <div key={c.title}>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#FCF8F6]/60">{c.title}</h4>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-[#FCF8F6]/75 hover:text-[#FCF8F6] transition-colors">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-semibold">Kidi</span>
            <span className="text-sm text-[#FCF8F6]/50">© 2026</span>
          </div>
          <div className="flex items-center gap-5 text-sm text-[#FCF8F6]/70">
            <a href="#" className="hover:text-[#FCF8F6] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#FCF8F6] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#FCF8F6] transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}