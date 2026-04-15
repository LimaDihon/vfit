import Link from "next/link";
import { LeadForm } from "@/components/lead-form";

const plans = [
  {
    name: "Online",
    description:
      "Treinos, check-ins e evolução com acompanhamento remoto para mulheres que querem constância na vida real.",
    features: ["Treino online", "Check-in semanal", "Acompanhamento pelo app"],
  },
  {
    name: "Presencial",
    description:
      "Atendimento próximo, correção técnica e evolução acompanhada presencialmente com a Veras.",
    features: ["Agenda presencial", "Treino individual", "Evolução guiada"],
  },
  {
    name: "Híbrido",
    description:
      "O melhor dos dois mundos para alunas que querem suporte ampliado e experiência mais completa.",
    features: ["Online + presencial", "Prioridade no suporte", "Plano mais completo"],
  },
];

const steps = [
  "Escolha o tipo de atendimento ideal para sua fase.",
  "Preencha seu cadastro e conte seus objetivos.",
  "Entre para o VFit e receba seu plano.",
  "Acesse suas funcionalidades conforme o plano ativo.",
];

const testimonials = [
  {
    name: "Juliana, 34 anos",
    text: "Voltei a treinar sem me sentir perdida. O acompanhamento me deu direção e constância.",
  },
  {
    name: "Mariana, 41 anos",
    text: "Pela primeira vez senti que meu plano respeitava minha rotina real e meu momento.",
  },
  {
    name: "Camila, 29 anos",
    text: "O VFit me ajudou a enxergar evolução além da balança. Hoje me sinto mais forte e confiante.",
  },
];

const faqItems = [
  {
    question: "O VFit é só para emagrecimento?",
    answer: "Não. O acompanhamento pode focar em autoestima, constância, condicionamento, saúde e recomposição corporal.",
  },
  {
    question: "Funciona para quem está voltando agora?",
    answer: "Sim. O projeto foi pensado justamente para mulheres que querem recomeçar com acolhimento, direção e estratégia.",
  },
  {
    question: "O que muda entre online e presencial?",
    answer: "O plano define a forma de acompanhamento e as funcionalidades liberadas dentro do app.",
  },
];

export default function Home() {
  return (
    <main className="bg-[#fcfaf7] text-slate-900">
      <section className="bg-[radial-gradient(circle_at_top,_rgba(244,63,94,0.12),_transparent_35%),linear-gradient(to_bottom,#fff7f9,white_55%)]">
        <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center px-6 py-16 lg:px-8">
          <div className="mb-14 flex items-center justify-between gap-4 rounded-full border border-rose-100 bg-white/80 px-5 py-3 shadow-sm backdrop-blur">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-500">VFit</p>
              <p className="text-sm text-slate-500">By Veras Personal</p>
            </div>
            <div className="hidden gap-3 sm:flex">
              <a href="#planos" className="text-sm font-medium text-slate-600">Planos</a>
              <a href="#captura" className="text-sm font-medium text-slate-600">Cadastro</a>
              <Link href="/register" className="text-sm font-medium text-slate-600">Criar conta</Link>
              <Link href="/login" className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">Entrar</Link>
            </div>
          </div>
          <div className="max-w-3xl space-y-8">
            <span className="inline-flex rounded-full bg-rose-100 px-4 py-1 text-sm font-semibold text-rose-700">
              VFit by Veras Personal
            </span>
            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Transforme seu corpo, sua rotina e sua autoestima com acompanhamento personalizado.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Treinos online e presenciais para mulheres que querem emagrecer, ganhar confiança e voltar a se escolher com método, apoio e constância.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#captura"
                className="rounded-full bg-rose-600 px-8 py-4 text-center font-semibold text-white transition hover:bg-rose-700"
              >
                Quero atendimento online
              </a>
              <a
                href="#planos"
                className="rounded-full border border-slate-300 px-8 py-4 text-center font-semibold text-slate-900 transition hover:border-slate-900"
              >
                Quero atendimento presencial
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            "Mulheres em transformação que querem voltar a cuidar de si.",
            "Pós-parto, pós-sedentarismo ou rotina quebrada por excesso de demandas.",
            "Quem quer uma jornada com acolhimento, direção e constância real.",
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <p className="text-lg font-medium leading-8 text-slate-700">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="planos" className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-300">Planos</p>
            <h2 className="text-3xl font-black sm:text-5xl">Escolha o plano ideal para sua fase.</h2>
            <p className="text-lg leading-8 text-slate-300">
              Cada plano ativa funcionalidades específicas dentro do VFit para acompanhar sua evolução do jeito certo.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.name} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="mt-4 leading-7 text-slate-300">{plan.description}</p>
                <div className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-200">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">Como funciona</p>
            <h2 className="text-3xl font-black text-slate-950 sm:text-5xl">
              Da captura ao acompanhamento, tudo conectado.
            </h2>
            <p className="text-lg leading-8 text-slate-600">
              A lead entra pela landing page, vira aluna dentro do sistema e recebe acesso ao que faz sentido para o plano contratado.
            </p>
          </div>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={step} className="flex gap-4 rounded-3xl border border-slate-200 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-600 font-bold text-white">
                  {index + 1}
                </div>
                <p className="text-lg leading-7 text-slate-700">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-lg leading-8 text-slate-700">“{item.text}”</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-rose-500">{item.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="captura" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">Captação</p>
            <h2 className="text-3xl font-black text-slate-950 sm:text-5xl">
              Comece seu recomeço com o VFit.
            </h2>
            <p className="text-lg leading-8 text-slate-600">
              Preencha seus dados para solicitar atendimento online ou presencial. Essa captação vai alimentar o app, onde a Veras ativa seu plano e libera suas funcionalidades.
            </p>
          </div>

          <LeadForm />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">Perguntas frequentes</p>
            <h2 className="text-3xl font-black text-slate-950 sm:text-5xl">
              Tudo o que você precisa saber para entrar no VFit.
            </h2>
            <p className="text-lg leading-8 text-slate-600">
              A proposta é simples: acompanhamento com direção, acolhimento e um plano coerente com sua realidade.
            </p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <article key={item.question} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-slate-950">{item.question}</h3>
                <p className="mt-4 leading-7 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
