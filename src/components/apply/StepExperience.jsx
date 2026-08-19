const experiences = ["Moins d'1 an", "1 à 3 ans", "3 à 5 ans", "Plus de 5 ans"];

export default function StepExperience({ data, update }) {
  return (
    <div className="space-y-5">
      <div>
        <span className="text-sm font-medium text-foreground/70">Votre expérience</span>
        <div className="mt-3 grid sm:grid-cols-2 gap-3">
          {experiences.map((exp) => (
            <button
              key={exp}
              type="button"
              onClick={() => update({ experience: exp })}
              className={`h-14 px-5 rounded-2xl border text-left text-sm font-medium transition-all ${
                data.experience === exp
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-foreground/70 hover:border-foreground/30"
              }`}
            >
              {exp}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="text-sm font-medium text-foreground/70">Vos spécialités</span>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Nourrissons", "Jeunes enfants", "Aide aux devoirs", "Activités créatives", "Sorties", "Repas"].map((tag) => {
            const active = data.skills?.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  const skills = data.skills || [];
                  update({
                    skills: active
                      ? skills.filter((s) => s !== tag)
                      : [...skills, tag],
                  });
                }}
                className={`px-4 h-10 rounded-full text-sm font-medium transition-all ${
                  active
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-foreground/70 hover:bg-secondary/70"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-foreground/70">Tarif horaire souhaité</span>
        <input
          value={data.rate}
          onChange={(e) => update({ rate: e.target.value })}
          className="kidi-input mt-2"
          placeholder="18€"
        />
      </label>
    </div>
  );
}