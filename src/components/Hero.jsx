import { Search, Calendar, MapPin } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* soft ambient blobs */}
      <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -right-20 h-96 w-96 rounded-full bg-accent/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-accent" />
              La confiance avant tout
            </span>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-foreground">
              La garde d'enfants,
              <br />
              <span className="text-primary italic">repensée</span> avec le cœur.
            </h1>
            <p className="mt-6 text-lg leading-[1.6] text-foreground/70">
              Nous connectons des babysitters d'exception aux familles qui en ont
              besoin. Vérifiées, passionnées, et faites pour vos enfants.
            </p>

            {/* Search bar */}
            <div className="mt-9 p-2 rounded-3xl bg-card border border-border shadow-xl shadow-foreground/5 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-secondary/50 transition-colors">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <div className="flex-1 text-left">
                  <div className="text-xs text-foreground/50 font-medium">Où</div>
                  <input
                    type="text"
                    placeholder="Votre ville"
                    className="w-full bg-transparent text-sm font-medium text-foreground placeholder:text-foreground/40 outline-none"
                  />
                </div>
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-secondary/50 transition-colors">
                <Calendar className="h-5 w-5 text-primary shrink-0" />
                <div className="flex-1 text-left">
                  <div className="text-xs text-foreground/50 font-medium">Quand</div>
                  <input
                    type="text"
                    placeholder="Date souhaitée"
                    className="w-full bg-transparent text-sm font-medium text-foreground placeholder:text-foreground/40 outline-none"
                  />
                </div>
              </div>
              <button className="h-14 px-7 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground font-semibold hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/25 transition-all">
                <Search className="h-5 w-5" />
                <span className="sm:hidden lg:inline">Rechercher</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground/60">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> +1 200 babysitters vérifiées</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Note moyenne 4,9/5</span>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-foreground/10 aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              <Image
                src="https://media.base44.com/images/public/6a7de9205225895fd5de7f12/8867b98f4_generated_2ee936a8.png"
                alt="Babysitter et enfant partageant un moment créatif"
                className="w-full h-full"
                fittingType="fill"
              />
            </div>
            {/* floating badge */}
            <div className="absolute -bottom-5 -left-5 sm:bottom-6 sm:left-6 bg-card rounded-2xl shadow-xl p-4 border border-border max-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent-foreground font-display font-semibold">✓</div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Vérifiée</div>
                  <div className="text-xs text-foreground/60">Antécédents contrôlés</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}