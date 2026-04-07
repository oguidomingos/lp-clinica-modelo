import { StarIcon } from "./Icons";

interface TestimonialProps {
  name: string;
  text: string;
  rating: number;
  date: string;
}

function Testimonial({ name, text, rating, date }: TestimonialProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
        ))}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-gray-700">&ldquo;{text}&rdquo;</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-900">{name}</span>
        <span className="text-xs text-gray-400">{date}</span>
      </div>
    </div>
  );
}

const testimonials: TestimonialProps[] = [
  {
    name: "Maria S.",
    text: "Fiz a infiltração no joelho e em poucos dias já estava caminhando sem dor. O doutor é muito atencioso e explicou tudo com calma.",
    rating: 5,
    date: "há 2 semanas",
  },
  {
    name: "Carlos R.",
    text: "Depois de meses sofrendo com dor no ombro, a infiltração resolveu. Procedimento rápido e praticamente indolor.",
    rating: 5,
    date: "há 1 mês",
  },
  {
    name: "Ana P.",
    text: "Excelente profissional. A clínica é muito bem equipada e o atendimento desde a recepção foi impecável. Recomendo!",
    rating: 5,
    date: "há 3 semanas",
  },
];

export default function SocialProof() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Depoimentos
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            O que nossos pacientes dizem
          </h2>
          <p className="mt-4 text-gray-600">
            Mais de 347 avaliações no Google com nota média de 4.9 estrelas.
          </p>
        </div>

        {/* Stats bar */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-8 rounded-2xl bg-primary/5 p-6">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-primary">4.9</p>
            <p className="text-sm text-gray-600">Nota no Google</p>
          </div>
          <div className="hidden h-12 w-px bg-gray-200 sm:block" />
          <div className="text-center">
            <p className="text-3xl font-extrabold text-primary">347+</p>
            <p className="text-sm text-gray-600">Avaliações</p>
          </div>
          <div className="hidden h-12 w-px bg-gray-200 sm:block" />
          <div className="text-center">
            <p className="text-3xl font-extrabold text-primary">30+</p>
            <p className="text-sm text-gray-600">Anos de experiência</p>
          </div>
          <div className="hidden h-12 w-px bg-gray-200 sm:block" />
          <div className="text-center">
            <p className="text-3xl font-extrabold text-primary">5.000+</p>
            <p className="text-sm text-gray-600">Pacientes atendidos</p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Testimonial key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
