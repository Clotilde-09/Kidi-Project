import { Search, ShieldCheck, CalendarCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Recherchez",
    text: "Filtrez par ville, date et besoins. Parcourez des profils vérifiés en quelques secondes.",
  },
  {
    icon: ShieldCheck,
    title: "Vérifiez",
    text: "Chaque babysitter est contrôlée : identité, antécédents, références et expérience.",
  },
  {
    icon: CalendarCheck,
    title: "Réservez",
    text: "Choisissez votre garde, confirmez la date et profitez. Simple, rapide, serein.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Comment ça marche</span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
            Trouver la bonne personne, sereinement.
          </h2>
          <p className="mt-5 text-lg leading-[1.6] text-foreground/70">
            Une expérience pensée pour les parents occupés. Trois étapes seulement
            vous séparent de la tranquillité d'esprit.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative p-8 rounded-3xl bg-card border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-foreground/5 transition-all"
            >
              <span className="font-display text-6xl font-semibold text-primary/20 absolute top-6 right-8">
                {i + 1}
              </span>
              <div className="h-14 w-14 rounded-2xl bg-primary/12 flex items-center justify-center text-primary">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-3 text-base leading-[1.6] text-foreground/65">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}