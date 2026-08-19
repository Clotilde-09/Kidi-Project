const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

export default function StepAvailability({ data, update }) {
  const toggle = (d) => {
    const days = data.days || [];
    update({
      days: days.includes(d) ? days.filter((x) => x !== d) : [...days, d],
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-sm font-medium text-foreground/70">Vos jours de disponibilité</span>
        <div className="mt-3 flex flex-wrap gap-2">
          {days.map((d) => {
            const active = data.days?.includes(d);
            return (
              <button
                key={d}
                type="button"
                onClick={() => toggle(d)}
                className={`h-12 w-16 rounded-2xl text-sm font-semibold transition-all ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground/70 hover:bg-secondary/70"
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="text-sm font-medium text-foreground/70">Type de garde</span>
        <div className="mt-3 grid sm:grid-cols-3 gap-3">
          {["Régulière", "Occasionnelle", "Urgente"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => update({ type: t })}
              className={`h-14 rounded-2xl border text-sm font-medium transition-all ${
                data.type === t
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-foreground/70 hover:border-foreground/30"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-foreground/70">Présentez-vous en quelques mots</span>
        <textarea
          value={data.bio}
          onChange={(e) => update({ bio: e.target.value })}
          rows={4}
          className="kidi-input mt-2 resize-none"
          placeholder="Pourquoi devenir babysitter chez Kidi ?"
        />
      </label>
    </div>
  );
}