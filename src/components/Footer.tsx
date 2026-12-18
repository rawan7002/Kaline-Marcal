import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand-border bg-sage-dark text-sage-soft">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/logo-simbolo.jpg"
              alt={`Símbolo ${siteConfig.brandName}`}
              className="h-12 w-12 rounded-2xl border border-white/20 object-cover"
            />
            <div>
              <p className="font-display text-xl font-medium text-white">{siteConfig.brandName}</p>
              <p className="text-xs tracking-[0.12em] text-honey uppercase">
                Neuropsicopedagoga Clínica • Aplicadora ABA
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 text-honey" />
              {siteConfig.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <Instagram className="h-4 w-4 text-honey" />
              {siteConfig.instagram}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-sage-soft/80 sm:flex-row">
          <p>
            © {year} {siteConfig.brandName} — Neuropsicopedagogia. Todos os direitos reservados.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>

      {/* Botão flutuante discreto de WhatsApp */}
      <a
        href="#agendamento"
        aria-label="Agendar conversa pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-terracotta px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow-cta)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Agendar</span>
      </a>
    </footer>
  );
}
