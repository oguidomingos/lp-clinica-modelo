import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-gray-900 sm:text-lg">
          {question}
        </span>
        <ChevronDownIcon
          className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-200 ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-gray-600 sm:text-base">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

const faqs = [
  {
    question: "O que é a infiltração articular?",
    answer:
      "A infiltração articular é um procedimento minimamente invasivo em que o médico aplica medicamentos diretamente na articulação afetada (joelho, ombro, quadril, etc.) utilizando uma agulha fina. O objetivo é reduzir a inflamação e aliviar a dor de forma rápida e localizada.",
  },
  {
    question: "A infiltração dói?",
    answer:
      "O procedimento causa um leve desconforto, semelhante a uma picada de agulha, mas é muito bem tolerado pela maioria dos pacientes. Em muitos casos, aplicamos anestesia local antes da infiltração para minimizar qualquer desconforto.",
  },
  {
    question: "Quanto tempo dura o efeito da infiltração?",
    answer:
      "O efeito varia de acordo com o tipo de medicamento utilizado e a condição tratada. Em geral, o alívio pode durar de algumas semanas a vários meses. Infiltrações com ácido hialurônico, por exemplo, podem ter efeito de 6 a 12 meses.",
  },
  {
    question: "Quais articulações podem ser tratadas?",
    answer:
      "As articulações mais comumente tratadas são joelho, ombro, quadril, tornozelo, punho e cotovelo. Nosso especialista avaliará seu caso e indicará a melhor abordagem para a sua condição específica.",
  },
  {
    question: "Quantas sessões são necessárias?",
    answer:
      "Muitos pacientes sentem melhora significativa já na primeira sessão. Dependendo da condição, podem ser recomendadas de 1 a 3 sessões, com intervalos de algumas semanas entre elas.",
  },
  {
    question: "Existe alguma contraindicação?",
    answer:
      "A infiltração é contraindicada em casos de infecção local na articulação, alergia conhecida aos medicamentos utilizados, ou alterações graves de coagulação. Tudo isso é avaliado na consulta antes do procedimento.",
  },
  {
    question: "A infiltração é coberta pelo plano de saúde?",
    answer:
      "Sim, a maioria dos planos de saúde cobre o procedimento de infiltração articular quando há indicação médica. Recomendamos verificar diretamente com sua operadora as condições de cobertura.",
  },
  {
    question: "Como agendar uma avaliação?",
    answer:
      "Você pode agendar sua avaliação gratuita diretamente pelo WhatsApp clicando no botão verde nesta página. Nossa equipe responderá em minutos para encontrar o melhor horário para você.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Dúvidas frequentes
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Perguntas sobre infiltração articular
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white px-6 shadow-sm">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
