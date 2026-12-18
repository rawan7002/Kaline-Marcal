import { GraduationCap, Heart, Compass, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const pillars = [
  {
    icon: GraduationCap,
    title: 'Neuropsicopedagogia Clínica & Aplicação ABA',
    text: 'Atuação fundamentada em evidências para avaliação e intervenção na aprendizagem, funções executivas e desenvolvimento infantil.',
  },
  {
    icon: Heart,
    title: 'Acolhimento sem rótulos',
    text: 'Mais do que olhar para a dificuldade, valorizamos as potencialidades e respeitamos a forma única de cada criança aprender e se desenvolver.',
  },
  {
    icon: Compass,
    title: 'Clínica & orientações a famílias',
    text: 'Parceria próxima com pais, responsáveis e escolas, transformando cada avanço clínico em mais leveza e segurança no cotidiano.',
  },
];

export function SobreSection() {
  return (
    <section id="sobre" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Ilustração Editorial na seção Sobre */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-[2.5rem] border border-sand-border bg-white p-3.5 shadow-[var(--shadow-card)]">
              <div className="overflow-hidden rounded-[1.85rem]">
                <img
                  src="/assets/hero-ilustracao.jpg"
                  alt="Universo lúdico sofisticado da aprendizagem: livro aberto, blocos montessorianos de madeira e constelações cognitivas"
                  className="aspect-[4/3.5] w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 pb-1 pt-3.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-terracotta" />
                  <span className="text-xs font-semibold text-sage-dark">
                    {siteConfig.registration}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-sand-border bg-sand/75 px-5 py-4 text-center">
              <p
                className="text-2xl leading-snug text-terracotta"
                style={{ fontFamily: 'var(--font-hand)' }}
              >
                “Aprender não é preencher um molde, é descobrir caminhos possíveis.”
              </p>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="lg:col-span-7">
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-terracotta uppercase">
            Sobre a Profissional
          </span>
          <h2 className="font-display mt-3 text-3xl font-medium text-sage-dark sm:text-4xl">
            Olá, eu sou {siteConfig.brandName}
          </h2>
          <p className="mt-2 text-sm font-semibold text-terracotta">{siteConfig.registration}</p>

          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            Dedico meu trabalho clínico à{' '}
            <strong className="font-semibold text-ink">
              avaliação e intervenção para aprendizagem e desenvolvimento infantil
            </strong>
            , integrando a Neuropsicopedagogia Clínica à Análise do Comportamento Aplicada (ABA).
            Acredito que cada criança floresce quando encontra ciência, sensibilidade e uma família
            bem orientada caminhando ao seu lado.
          </p>

          <div className="mt-8 space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-2xl border border-sand-border bg-white/80 p-4 shadow-xs"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage-soft text-sage-dark">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-sage-dark">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
