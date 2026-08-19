export default function StepProgress({ current, steps }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2 sm:gap-3">
          <div
            className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
              i < current
                ? "bg-accent text-accent-foreground"
                : i === current
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-foreground/40"
            }`}
          >
            {i < current ? "✓" : i + 1}
          </div>
          <span
            className={`hidden sm:block text-sm font-medium ${
              i === current ? "text-foreground" : "text-foreground/40"
            }`}
          >
            {s}
          </span>
          {i < steps.length - 1 && (
            <div
              className={`w-8 sm:w-12 h-px ${i < current ? "bg-accent" : "bg-border"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}