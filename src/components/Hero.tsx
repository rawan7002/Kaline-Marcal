import { ArrowRight, Sparkles, HeartHandshake, BookOpenCheck, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  return (
    <section
      id="topo"
      className="bg-organic-pattern relative overflow-hidden border-b border-sand-border/80 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Texto */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sage-soft bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-sage-dark shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-terracotta" />
            {siteConfig.subtitle}
          </div>

          <h1 className="font-display text-4xl leading-[1.12] font-medium tracking-tight text-sage-dark sm:text-5xl lg:text-[3.35rem]">
            Cada mente aprende em seu próprio ritmo — e com o olhar certo, ela{' '}
            <em className="text-terracotta italic">floresce</em>.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            <strong className="font-semibold text-ink">
              Avaliação e intervenção para aprendizagem e desenvolvimento infantil
            </strong>
            , unindo Neuropsicopedagogia Clínica, aplicação{' '}
            <strong className="font-semibold text-ink">ABA</strong> e orientações acolhedoras às
            famílias.
          </p>

          <p
            className="mt-3 text-2xl text-terracotta"
            style={{ fontFamily: 'var(--font-hand)' }}
          >
            “{siteConfig.tagline}”
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#agendamento"
              className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-cta)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark sm:text-base"
            >
              Agendar avaliação
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#quando-procurar"
              className="inline-flex items-center gap-2 rounded-full border border-sage/35 bg-white/80 px-6 py-3.5 text-sm font-semibold text-sage-dark transition-all duration-200 hover:border-sage hover:bg-sage-soft/50 sm:text-base"
            >
              Quando procurar ajuda?
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-sand-border pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-xs font-medium text-ink-muted">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-dark">
                <BookOpenCheck className="h-4 w-4" />
              </span>
              <span>Base científica & instrumentos validados</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-ink-muted">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta-soft text-terracotta-dark">
                <HeartHandshake className="h-4 w-4" />
              </span>
              <span>Escuta acolhedora para família e escola</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-ink-muted">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-honey-soft text-amber-800">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <span>Tobias Barreto - SE, região & online</span>
            </div>
          </div>
        </div>

        {/* Ilustração Editorial */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            {/* Moldura orgânica suave */}
            <div className="overflow-hidden rounded-[2.25rem] border border-sand-border bg-white p-3 shadow-[var(--shadow-card)] sm:p-4">
              <img
                src="/assets/hero-ilustracao.jpg"
                alt="Ilustração editorial lúdica sofisticada: livro aberto, blocos de madeira montessorianos, folhas botânicas e constelações cognitivas"
                className="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
              />
            </div>

            {/* Selo flutuante delicado */}
            <div className="animate-float-slow absolute -bottom-5 left-4 right-4 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-sand-border bg-linen/95 px-5 py-3.5 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:left-6 sm:right-auto">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-terracotta uppercase">
                  Olhar individualizado
                </p>
                <p className="font-display text-sm font-medium text-sage-dark">
                  Aprendizagem • Desenvolvimento Infantil • ABA • Famílias
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
