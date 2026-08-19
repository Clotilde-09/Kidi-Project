import { Check } from "lucide-react";

export default function StepReview({ data }) {
  const rows = [
    ["Nom complet", `${data.firstName || ""} ${data.lastName || ""}`.trim()],
    ["E-mail", data.email],
    ["Téléphone", data.phone],
    ["Ville", data.city],
    ["Expérience", data.experience],
    ["Spécialités", (data.skills || []).join(", ")],
    ["Tarif", data.rate],
    ["Disponibilités", (data.days || []).join(", ")],
    ["Type de garde", data.type],
  ].filter(([, v]) => v);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-secondary/50 border border-border p-6">
        <h3 className="font-display text-xl font-semibold text-foreground">Récapitulatif</h3>
        <dl className="mt-4 divide-y divide-border">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3">
              <dt className="text-sm text-foreground/60">{k}</dt>
              <dd className="text-sm font-medium text-foreground text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" required className="mt-1 h-5 w-5 accent-[#D48C70]" />
        <span className="text-sm text-foreground/70 leading-[1.6]">
          J'accepte que Kidi vérifie mon identité et mes antécédents, et je certifie
          l'exactitude des informations fournies.
        </span>
      </label>
    </div>
  );
}