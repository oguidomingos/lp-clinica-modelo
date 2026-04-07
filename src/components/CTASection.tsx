import { WhatsAppIcon } from "./Icons";

const WHATSAPP_URL =
  "https://wa.me/5561999999999?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20infiltra%C3%A7%C3%A3o%20articular.";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/5" />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-yellow-400/20 px-4 py-1.5 text-sm font-semibold text-yellow-200">
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.828a1 1 0 101.415-1.414L11 9.586V6z" clipRule="evenodd" />
          </svg>
          Vagas limitadas esta semana
        </div>

        <h2 className="text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
          Não deixe a dor controlar sua vida
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
          Agende agora sua avaliação gratuita e descubra se a infiltração
          articular é o tratamento ideal para você.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-pulse-soft mt-8 inline-flex items-center gap-3 rounded-xl bg-whatsapp px-10 py-5 text-xl font-bold text-white shadow-xl transition-colors hover:bg-whatsapp-dark focus:outline-none focus:ring-2 focus:ring-whatsapp focus:ring-offset-2 focus:ring-offset-primary"
        >
          <WhatsAppIcon className="h-7 w-7" />
          Agendar minha avaliação gratuita
        </a>

        <p className="mt-6 text-sm text-white/60">
          Atendimento de segunda a sexta, das 8h às 18h. Resposta em minutos.
        </p>
      </div>
    </section>
  );
}
