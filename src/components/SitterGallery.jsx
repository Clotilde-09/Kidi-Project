import { Star, MapPin } from "lucide-react";
import { Image } from "@/components/ui/image";

const sitters = [
  {
    name: "Amélie",
    tag: "Éducatrice de jeunes enfants",
    img: "https://media.base44.com/images/public/6a7de9205225895fd5de7f12/24ae285c3_generated_205c5754.png",
    city: "Lyon",
    rate: "18€/h",
    rating: 5.0,
  },
  {
    name: "Inès",
    tag: "Nounou diplômée, 6 ans d'expérience",
    img: "https://media.base44.com/images/public/6a7de9205225895fd5de7f12/4b12e047f_generated_40b609ea.png",
    city: "Paris",
    rate: "20€/h",
    rating: 4.9,
  },
  {
    name: "Clara",
    tag: "Aide-soignante pédiatrique",
    img: "https://media.base44.com/images/public/6a7de9205225895fd5de7f12/24ae285c3_generated_205c5754.png",
    city: "Bordeaux",
    rate: "17€/h",
    rating: 5.0,
  },
];

export default function SitterGallery() {
  return (
    <section id="sitters" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Vitrine de talents</span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
              Des professionnelles, pas de simples annonces.
            </h2>
            <p className="mt-5 text-lg leading-[1.6] text-foreground/70">
              Chaque babysitter est présentée comme ce qu'elle est vraiment :
              une passionnée au service de vos enfants.
            </p>
          </div>
          <a
            href="#sitters"
            className="hidden sm:inline-flex h-12 px-6 items-center justify-center rounded-full border border-foreground/15 text-foreground font-medium hover:border-primary hover:text-primary transition-colors"
          >
            Tout voir
          </a>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {sitters.map((s) => (
            <article
              key={s.name}
              className="group rounded-3xl overflow-hidden bg-card border border-border hover:shadow-2xl hover:shadow-foreground/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={s.img}
                  alt={s.name}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  fittingType="fill"
                />
                <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-background/85 backdrop-blur text-sm font-semibold text-foreground">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  {s.rating.toFixed(1)}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-foreground">{s.name}</h3>
                <p className="mt-1 text-sm text-foreground/60">{s.tag}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm text-foreground/70">
                    <MapPin className="h-4 w-4 text-primary" /> {s.city}
                  </span>
                  <span className="font-display text-xl font-semibold text-foreground">{s.rate}</span>
                </div>
                <button className="mt-6 w-full h-12 rounded-2xl bg-primary/10 text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors">
                  Voir le profil
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}