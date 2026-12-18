import { ArrowUpRight } from 'lucide-react';
import { servicesList } from '../data/siteConfig';

const tagStyles = {
  sage: 'bg-sage-soft text-sage-dark',
  terracotta: 'bg-terracotta-soft text-terracotta-dark',
  honey: 'bg-honey-soft text-amber-900',
};

export function ServicosSection() {
  return (
    <section id="servicos" className="border-t border-sand-border/80 bg-white/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-terracotta uppercase">
              Áreas de Atuação
            </span>
            <h2 className="font-display mt-3 text-3xl font-medium text-sage-dark sm:text-4xl">
              Cuidado estruturado para cada etapa do aprender
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Do mapeamento inicial às sessões de estimulação e diálogo com a escola — cada plano é
            desenhado para a singularidade de quem aprende.
          </p>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {servicesList.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-sand-border bg-linen shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
            >
              <div className="overflow-hidden bg-sand/50 p-3 pb-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="aspect-[4/3] w-full rounded-[1.4rem] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                    {service.subtitle}
                  </span>
                  <h3 className="font-display mt-1.5 text-2xl font-medium leading-snug text-sage-dark">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${tagStyles[service.accent]}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#agendamento"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sage-dark transition-colors hover:text-terracotta"
                  >
                    Saber mais sobre este atendimento
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
