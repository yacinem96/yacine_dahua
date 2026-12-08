import type { Dictionary } from "@/i18n";

/** Les étapes d'une installation : une vraie séquence, d'où la numérotation. */
export function Process({ t }: { t: Dictionary }) {
  const steps = t.process.steps;

  return (
    <section aria-labelledby="process-title">
      <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-24">
        <h2 id="process-title" className="font-title max-w-2xl text-title">
          {t.process.title}
        </h2>

        {/* role="list" : Safari retire la sémantique de liste quand list-style vaut none.
            Le numéro affiché est masqué : la liste ordonnée annonce déjà la position. */}
        <ol role="list" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-lg font-bold text-white tabular-nums"
                >
                  {i + 1}
                </span>
                {/* Le câble qui relie une étape à la suivante */}
                {i < steps.length - 1 && (
                  <span className="hidden h-0.5 flex-1 bg-ink/15 lg:block" aria-hidden="true" />
                )}
              </div>
              <h3 className="mt-5 text-xl font-bold leading-snug">{step.title}</h3>
              <p className="mt-2 max-w-[22rem] leading-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
