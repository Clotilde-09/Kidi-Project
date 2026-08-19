import { ShieldCheck, BadgeCheck, HeartHandshake } from "lucide-react";
import { Image } from "@/components/ui/image";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Antécédents vérifiés",
    text: "Chaque profil passe par un contrôle d'identité et de casier judiciaire rigoureux.",
  },
  {
    icon: BadgeCheck,
    title: "Références validées",
    text: "Nous contactons les anciennes familles pour garantir la qualité de chaque garde.",
  },
  {
    icon: HeartHandshake,
    title: "Le standard Kidi",
    text: "Bien plus qu'une plateforme : une communauté de professionnelles passionnées.",
  },
];

const testimonials = [
  {
    name: "Sophie M.",
    role: "Maman de 2 enfants",
    quote: "J'ai trouvé une babysitter formidable en une soirée. Le processus est si rassurant.",
  },
  {
    name: "Thomas & Léa",
    role: "Parents",
    quote: "Les vérifications nous ont donné une confiance totale. On recommande les yeux fermés.",
  },
  {
    name: "Nadia K.",
    role: "Maman solo",
    quote: "Enfin un service pensé pour nous. Serein, élégant, et vraiment humain.",
  },
];

export default function TrustCircle() {
  return (
    <section id="trust" className="py-24 sm:py-32 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl shadow-foreground/10 aspect-[3/2]">
              <Image
                src="https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png"
                alt="Mains d'une babysitter tenant la main d'un enfant"
                className="w-full h-full"
                fittingType="fill"
              />
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Le cercle de confiance</span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
              La sécurité, au cœur de tout.
            </h2>
            <p className="mt-5 text-lg leading-[1.6] text-foreground/70">
              Confier son enfant est un acte intime. Nous bâtissons la confiance
              par la transparence et la rigueur.
            </p>

            <div className="mt-10 space-y-6">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <div className="h-12 w-12 shrink-0 rounded-2xl bg-accent/15 flex items-center justify-center text-accent-foreground">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-1 text-base leading-[1.6] text-foreground/65">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="p-7 rounded-3xl bg-card border border-border hover:shadow-lg hover:shadow-foreground/5 transition-all"
            >
              <div className="flex gap-1 text-primary text-lg">★★★★★</div>
              <blockquote className="mt-4 text-lg leading-[1.6] text-foreground/80 font-display">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-display font-semibold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-foreground/60">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}