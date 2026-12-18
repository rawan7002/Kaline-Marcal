import { useMemo, useState } from 'react';
import { MessageCircle, MapPin, Clock, Sparkles, X, Instagram } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface AgendamentoSectionProps {
  selectedSigns: string[];
  onClearSigns: () => void;
}

const ageOptions = ['Primeira Infância (2–5 anos)', 'Infantil (6–11 anos)', 'Orientação à Família / Escola'];
const modeOptions = ['Presencial (Tobias Barreto - SE)', 'Online', 'Ainda estou em dúvida'];
const goalOptions = [
  'Avaliação Neuropsicopedagógica',
  'Intervenção Clínica / Aplicação ABA',
  'Orientação para Família ou Escola',
];

export function AgendamentoSection({ selectedSigns, onClearSigns }: AgendamentoSectionProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState(ageOptions[0]);
  const [mode, setMode] = useState(modeOptions[0]);
  const [goal, setGoal] = useState(goalOptions[0]);

  const messageText = useMemo(() => {
    const greeting = name.trim()
      ? `Olá, Kaline! Meu nome é ${name.trim()}.`
      : 'Olá, Kaline! Tudo bem?';

    const lines = [
      greeting,
      `Gostaria de conversar sobre ${goal.toLowerCase()} para ${age.toLowerCase()}.`,
      `Preferência de atendimento: ${mode}.`,
    ];

    if (selectedSigns.length > 0) {
      lines.push(`Principais sinais que observei: ${selectedSigns.join('; ')}.`);
    }

    lines.push('Podemos ver os horários disponíveis para a primeira conversa?');
    return lines.join('\n');
  }, [name, age, mode, goal, selectedSigns]);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(messageText)}`;

  return (
    <section id="agendamento" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-sand-border bg-white shadow-[var(--shadow-card)] lg:grid lg:grid-cols-12">
          {/* Coluna Esquerda: Boas-vindas */}
          <div className="bg-sage-dark flex flex-col justify-between p-8 text-linen sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold tracking-wider text-honey uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Agendamento Inteligente
              </span>
              <h2 className="font-display mt-5 text-3xl font-medium leading-tight text-white sm:text-4xl">
                Vamos dar o primeiro passo com leveza?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-sage-soft sm:text-base">
                Monte sua mensagem ao lado em poucos cliques e fale diretamente pelo WhatsApp.
                Respondemos com carinho e transparência sobre disponibilidade e funcionamento.
              </p>
            </div>

            <div className="mt-10 space-y-4 border-t border-white/15 pt-7 text-sm text-sage-soft">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-honey" />
                <span>{siteConfig.location}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-honey" />
                <span>{siteConfig.schedule}</span>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-honey" />
                <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
              </div>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-honey" />
                <span>{siteConfig.instagram}</span>
              </a>
            </div>
          </div>

          {/* Coluna Direita: Construtor interativo */}
          <div className="p-8 sm:p-10 lg:col-span-7">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="parent-name"
                  className="block text-xs font-bold tracking-wider text-sage-dark uppercase"
                >
                  Seu nome (opcional)
                </label>
                <input
                  id="parent-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Mariana, mãe do Lucas"
                  className="mt-2 w-full rounded-2xl border border-sand-border bg-linen px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-subtle focus:border-sage"
                />
              </div>

              <div>
                <span className="block text-xs font-bold tracking-wider text-sage-dark uppercase">
                  Para quem é o atendimento?
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ageOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAge(opt)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                        age === opt
                          ? 'bg-sage text-white shadow-xs'
                          : 'border border-sand-border bg-linen text-ink-muted hover:border-sage/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold tracking-wider text-sage-dark uppercase">
                  O que você busca neste momento?
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {goalOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setGoal(opt)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                        goal === opt
                          ? 'bg-terracotta text-white shadow-xs'
                          : 'border border-sand-border bg-linen text-ink-muted hover:border-terracotta/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold tracking-wider text-sage-dark uppercase">
                  Modalidade preferida
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {modeOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMode(opt)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                        mode === opt
                          ? 'bg-sage-soft text-sage-dark ring-1 ring-sage/40'
                          : 'border border-sand-border bg-linen text-ink-muted hover:border-sage/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {selectedSigns.length > 0 && (
                <div className="rounded-2xl border border-terracotta/25 bg-terracotta-soft/40 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-terracotta-dark uppercase">
                      Sinais selecionados ({selectedSigns.length})
                    </span>
                    <button
                      type="button"
                      onClick={onClearSigns}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-terracotta-dark cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      Limpar
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {selectedSigns.join(' • ')}
                  </p>
                </div>
              )}

              {/* Prévia da mensagem */}
              <div className="rounded-2xl border border-sand-border bg-linen p-4">
                <span className="block text-[11px] font-bold tracking-wider text-ink-subtle uppercase">
                  Prévia da sua mensagem
                </span>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-muted">
                  {messageText}
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-terracotta px-7 py-4 text-base font-semibold text-white shadow-[var(--shadow-cta)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark"
              >
                <MessageCircle className="h-5 w-5" />
                Enviar mensagem no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
