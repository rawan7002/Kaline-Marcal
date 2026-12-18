import { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { audienceTabs, signsByAudience, type AudienceKey } from '../data/siteConfig';

interface SinaisSectionProps {
  selectedSigns: string[];
  onToggleSign: (title: string) => void;
}

export function SinaisSection({ selectedSigns, onToggleSign }: SinaisSectionProps) {
  const [activeTab, setActiveTab] = useState<AudienceKey>('aprendizagem');
  const currentSigns = signsByAudience[activeTab];

  return (
    <section id="quando-procurar" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-terracotta uppercase">
            Sinais de Atenção
          </span>
          <h2 className="font-display mt-3 text-3xl font-medium text-sage-dark sm:text-4xl">
            Quando procurar uma neuropsicopedagoga?
          </h2>
          <p className="mt-4 text-base text-ink-muted">
            Selecione o perfil abaixo e clique nos sinais que fazem parte da sua rotina hoje. Eles
            já podem ir preenchidos na sua primeira mensagem para a Kaline.
          </p>
        </div>

        {/* Abas de público */}
        <div className="mt-9 flex flex-wrap justify-center gap-2.5">
          {audienceTabs.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-sage text-white shadow-[var(--shadow-soft)]'
                    : 'border border-sand-border bg-white text-ink-muted hover:border-sage/40 hover:text-sage-dark'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-sand text-ink-muted'
                  }`}
                >
                  {tab.age}
                </span>
              </button>
            );
          })}
        </div>

        {/* Cards interativos */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {currentSigns.map((sign) => {
            const isSelected = selectedSigns.includes(sign.title);
            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => onToggleSign(sign.title)}
                className={`group flex flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-terracotta bg-terracotta-soft/45 shadow-[var(--shadow-soft)]'
                    : 'border-sand-border bg-white hover:-translate-y-0.5 hover:border-sage/40 hover:shadow-[var(--shadow-soft)]'
                }`}
              >
                <div>
                  <div className="mb-3.5 flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-medium leading-snug text-sage-dark">
                      {sign.title}
                    </h3>
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? 'border-terracotta bg-terracotta text-white'
                          : 'border-sand-border bg-linen text-transparent group-hover:border-sage/50'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">{sign.description}</p>
                </div>

                <span
                  className={`mt-4 inline-block text-xs font-semibold ${
                    isSelected ? 'text-terracotta-dark' : 'text-ink-subtle group-hover:text-sage'
                  }`}
                >
                  {isSelected ? 'Selecionado para conversa' : 'Clique para marcar este sinal'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Barra dinâmica de acolhimento */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-sand-border bg-sand/70 px-6 py-5 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-terracotta shadow-xs sm:flex">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              {selectedSigns.length > 0 ? (
                <>
                  <p className="font-semibold text-sage-dark">
                    Você marcou {selectedSigns.length}{' '}
                    {selectedSigns.length === 1 ? 'sinal importante' : 'sinais importantes'}.
                  </p>
                  <p className="text-sm text-ink-muted">
                    Eles já foram adicionados ao seu resumo de agendamento abaixo para facilitar nossa
                    primeira conversa.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-sage-dark">
                    Identificou algum desses sinais no dia a dia?
                  </p>
                  <p className="text-sm text-ink-muted">
                    Você não precisa ter certeza ou um diagnóstico pronto — uma escuta cuidadosa já
                    traz muita clareza.
                  </p>
                </>
              )}
            </div>
          </div>

          <a
            href="#agendamento"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sage-dark"
          >
            Conversar com a Kaline
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
