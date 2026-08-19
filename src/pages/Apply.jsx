import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import StepProgress from "@/components/apply/StepProgress";
import StepProfile from "@/components/apply/StepProfile";
import StepExperience from "@/components/apply/StepExperience";
import StepAvailability from "@/components/apply/StepAvailability";
import StepReview from "@/components/apply/StepReview";

const steps = ["Profil", "Expérience", "Disponibilité", "Vérification"];

export default function Apply() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState({});

  const update = (patch) => setData((d) => ({ ...d, ...patch }));

  if (done) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-5">
        <div className="max-w-lg text-center">
          <div className="h-20 w-20 mx-auto rounded-full bg-accent/20 flex items-center justify-center text-accent-foreground">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="mt-8 font-display text-4xl font-semibold text-foreground">
            Bienvenue chez Kidi.
          </h1>
          <p className="mt-4 text-lg leading-[1.6] text-foreground/70">
            Votre candidature a bien été reçue. Notre équipe va la vérifier et
            reviendra vers vous sous 48h.
          </p>
          <a
            href="/"
            className="mt-8 inline-flex h-12 px-7 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition-transform"
          >
            Retour à l'accueil
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-28 pb-20">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Le parcours carrière
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
            Devenez babysitter Kidi
          </h1>
          <p className="mt-4 text-base leading-[1.6] text-foreground/65">
            Une candidature en quelques étapes, pensée pour vous valoriser.
          </p>
        </div>

        <div className="mt-10">
          <StepProgress current={step} steps={steps} />
        </div>

        <div className="mt-10 p-6 sm:p-9 rounded-3xl bg-card border border-border shadow-xl shadow-foreground/5">
          {step === 0 && <StepProfile data={data} update={update} />}
          {step === 1 && <StepExperience data={data} update={update} />}
          {step === 2 && <StepAvailability data={data} update={update} />}
          {step === 3 && <StepReview data={data} />}

          <div className="mt-9 flex items-center justify-between">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="h-12 px-5 inline-flex items-center gap-2 rounded-full text-foreground/70 hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Retour
              </button>
            ) : (
              <a href="/" className="h-12 px-5 inline-flex items-center text-foreground/50 hover:text-foreground text-sm">
                Annuler
              </a>
            )}

            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="h-12 px-7 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition-transform"
              >
                Continuer <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={() => setDone(true)}
                className="h-12 px-7 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition-transform"
              >
                Soumettre ma candidature <Check className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}