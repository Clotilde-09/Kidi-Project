import { Sparkles, Clock, Wallet, Users } from "lucide-react";
import { Image } from "@/components/ui/image";

const perks = [
  {
    icon: Wallet,
    title: "Des revenus justes",
    text: "Fixez vos tarifs, encaissez en toute sécurité, sans intermédiaire caché.",
  },
  {
    icon: Clock,
    title: "Une liberté totale",
    text: "Choisissez vos gardes, vos horaires et les familles qui vous correspondent.",
  },
  {
    icon: Users,
    title: "Une communauté",
    text: "Rejoignez un réseau de professionnelles reconnues et soutenues par Kidi.",
  },
];

export default function CareerPath() {
  return (
    <section id="career" className="py-24 sm:py-32 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl shadow-foreground/10 aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              <Image
                src="https://media.base44.com/images/public/6a7de9205225895fd5de7f12/89ec7fde7_generated_27330bcd.png"
                alt="Babysitter professionnelle"
                className="w-full h-full"
                fittingType="fill"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 sm:bottom-6 sm:right-6 bg-card rounded-2xl shadow-xl p-4 border border-border">
              <div className="flex items-center gap-2 text-accent-foreground">
                <Sparkles className="h-5 w-5" />
                <span className="text-sm font-semibold text-foreground">+1 200 gardes ce mois</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Le parcours carrière</span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
              Lancez votre carrière dans la garde d'enfants.
            </h2>
            <p className="mt-5 text-lg leading-[1.6] text-foreground/70">
              Faites de votre passion un métier valorisé. Kidi vous accompagne à
              chaque étape, de la candidature à votre première famille.
            </p>

            <div className="mt-10 space-y-6">
              {perks.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/12 flex items-center justify-center text-primary">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-1 text-base leading-[1.6] text-foreground/65">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#apply"
              className="mt-10 inline-flex h-14 px-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-base font-semibold hover:scale-105 hover:shadow-lg hover:shadow-primary/25 transition-all"
            >
              Devenir babysitter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}