import { MapPinIcon, PhoneIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-12 text-gray-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-lg font-bold text-white">
              Clínica Ortopédica de Taguatinga
            </h3>
            <p className="text-sm leading-relaxed">
              Especialistas em ortopedia e infiltração articular com mais de 30
              anos de experiência, cuidando da sua saúde e qualidade de vida.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold text-white">Contato</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 shrink-0" />
                (61) 99999-9999
              </li>
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" />
                QS 01, Rua 210, Lote 30, Sala 201 — Taguatinga, DF
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold text-white">Horário</h3>
            <ul className="space-y-1 text-sm">
              <li>Segunda a Sexta: 8h — 18h</li>
              <li>Sábado: 8h — 12h</li>
              <li>Domingo: Fechado</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-xs">
          <p>
            &copy; {new Date().getFullYear()} Clínica Ortopédica de Taguatinga.
            Todos os direitos reservados.
          </p>
          <p className="mt-2 text-gray-500">
            Este site não substitui uma consulta médica. Procure sempre um
            especialista. Responsável técnico: Dr. [Nome] — CRM/DF 00000.
          </p>
        </div>
      </div>
    </footer>
  );
}
