import { useState } from 'react';
import { Menu, X, CalendarHeart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const navLinks = [
  { href: '#quando-procurar', label: 'Quando procurar' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-border/80 bg-linen/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#topo" className="group flex items-center gap-3">
          <img
            src="/assets/logo-simbolo.jpg"
            alt={`Símbolo ${siteConfig.brandName}`}
            className="h-11 w-11 rounded-2xl border border-sand-border object-cover shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="font-display block text-xl font-medium text-sage-dark">
              {siteConfig.brandName}
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.14em] text-terracotta uppercase">
              Neuropsicopedagoga • ABA
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-sage-dark"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#agendamento"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-cta)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark"
          >
            <CalendarHeart className="h-4 w-4" />
            Agendar conversa
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand-border bg-white text-sage-dark lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-sand-border bg-linen px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-base font-medium text-ink transition-colors hover:bg-sand"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#agendamento"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-cta)]"
            >
              <CalendarHeart className="h-4 w-4" />
              Agendar primeira conversa
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
