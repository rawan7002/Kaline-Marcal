import { processSteps } from '../data/siteConfig';

export function ProcessoSection() {
  return (
    <section
      id="como-funciona"
      className="bg-organic-pattern-soft border-y border-sand-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-terracotta uppercase">
            Jornada de Cuidado
          </span>
          <h2 className="font-display mt-3 text-3xl font-medium text-sage-dark sm:text-4xl">
            Como funciona o acompanhamento?
          </h2>
          <p className="mt-4 text-base text-ink-muted">
            Um percurso transparente, acolhedor e sem pressa — para que a família saiba exatamente o
            que esperar em cada fase.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col rounded-[1.85rem] border border-sand-border bg-linen/95 p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-display flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-lg font-semibold text-sage-dark">
                  {step.number}
                </span>
                <span className="h-px flex-1 mx-4 border-t border-dashed border-sand-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-honey" />
              </div>

              <h3 className="font-display text-xl font-medium text-sage-dark">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
