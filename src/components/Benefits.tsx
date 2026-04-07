import { CheckCircleIcon, ShieldIcon, ClockIcon } from "./Icons";
import type { ReactNode } from "react";

interface BenefitCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay: string;
}

function BenefitCard({ icon, title, description, delay }: BenefitCardProps) {
  return (
    <div
      className="animate-fade-up rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
      style={{ animationDelay: delay }}
    >
      <div className="mb-4 inline-flex rounded-xl bg-accent-light p-3 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-gray-900">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>
    </div>
  );
}

const benefits: Omit<BenefitCardProps, "delay">[] = [
  {
    icon: <ClockIcon className="h-7 w-7" />,
    title: "Alívio rápido da dor",
    description:
      "O procedimento leva poucos minutos e muitos pacientes sentem melhora significativa já nas primeiras horas após a aplicação.",
  },
  {
    icon: <ShieldIcon className="h-7 w-7" />,
    title: "Procedimento seguro",
    description:
      "Realizado em ambiente clínico com técnica guiada, a infiltração tem baixíssimo risco de complicações quando feita por especialista.",
  },
  {
    icon: <CheckCircleIcon className="h-7 w-7" />,
    title: "Sem necessidade de cirurgia",
    description:
      "Tratamento conservador que pode evitar ou adiar a necessidade de procedimentos cirúrgicos em muitos casos.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Retorno rápido às atividades",
    description:
      "Diferente de cirurgias, a infiltração permite que você volte à rotina normal em pouco tempo, sem afastamento prolongado.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Tratamento personalizado",
    description:
      "Cada paciente recebe uma avaliação completa para definir o tipo e local exato da infiltração, garantindo os melhores resultados.",
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Benefícios
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Por que escolher a infiltração articular?
          </h2>
          <p className="mt-4 text-gray-600">
            Conheça as vantagens desse procedimento moderno e eficaz para o
            tratamento de dores articulares.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={benefit.title}
              {...benefit}
              delay={`${index * 100}ms`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
