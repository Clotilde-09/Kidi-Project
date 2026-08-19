export default function StepProfile({ data, update }) {
  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Prénom">
          <input
            value={data.firstName}
            onChange={(e) => update({ firstName: e.target.value })}
            className="kidi-input"
            placeholder="Amélie"
          />
        </Field>
        <Field label="Nom">
          <input
            value={data.lastName}
            onChange={(e) => update({ lastName: e.target.value })}
            className="kidi-input"
            placeholder="Durand"
          />
        </Field>
      </div>
      <Field label="Adresse e-mail">
        <input
          type="email"
          value={data.email}
          onChange={(e) => update({ email: e.target.value })}
          className="kidi-input"
          placeholder="amelie@email.com"
        />
      </Field>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Téléphone">
          <input
            value={data.phone}
            onChange={(e) => update({ phone: e.target.value })}
            className="kidi-input"
            placeholder="06 12 34 56 78"
          />
        </Field>
        <Field label="Ville">
          <input
            value={data.city}
            onChange={(e) => update({ city: e.target.value })}
            className="kidi-input"
            placeholder="Lyon"
          />
        </Field>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground/70">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}