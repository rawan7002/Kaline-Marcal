import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/siteConfig';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="border-t border-sand-border/80 bg-white/60 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-terracotta uppercase">
            Dúvidas Frequentes
          </span>
          <h2 className="font-display mt-3 text-3xl font-medium text-sage-dark sm:text-4xl">
            Perguntas comuns das famílias
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Respostas diretas para te deixar mais tranquila antes da primeira conversa.
          </p>
        </div>

        <div className="mt-10 space-y-3.5">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-3xl border transition-colors ${
                  isOpen
                    ? 'border-sage/35 bg-linen shadow-[var(--shadow-soft)]'
                    : 'border-sand-border bg-white hover:border-sage/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-medium text-sage-dark">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-terracotta transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
