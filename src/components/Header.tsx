import { WhatsAppIcon } from "./Icons";

const WHATSAPP_URL =
  "https://wa.me/5561999999999?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20infiltra%C3%A7%C3%A3o%20articular.";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-primary-dark/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 text-white">
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
          </svg>
          <div>
            <span className="text-sm font-bold leading-none sm:text-base">
              Clínica Ortopédica
            </span>
            <span className="block text-xs text-white/60">Taguatinga - DF</span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
          <a href="#beneficios" className="transition-colors hover:text-white">
            Benefícios
          </a>
          <a href="#faq" className="transition-colors hover:text-white">
            Dúvidas
          </a>
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark focus:outline-none focus:ring-2 focus:ring-whatsapp focus:ring-offset-2 focus:ring-offset-primary-dark"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Agendar</span>
        </a>
      </div>
    </header>
  );
}
