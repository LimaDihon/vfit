import { StudentShell } from "@/components/student-shell";

const messages = [
  {
    title: "Dúvidas sobre treino",
    detail: "Envie dúvidas sobre execução, adaptação e rotina semanal.",
  },
  {
    title: "Ajustes no plano",
    detail: "Solicite mudanças conforme sua fase, energia e disponibilidade.",
  },
  {
    title: "Suporte motivacional",
    detail: "Espaço para reforçar constância, clareza e continuidade do processo.",
  },
];

export default function SupportPage() {
  return (
    <StudentShell
      title="Suporte"
      description="Canal pensado para dar apoio à aluna durante a jornada, com orientação, ajustes e acompanhamento próximo."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Canal principal", "Suporte VFit"],
          ["Prazo médio", "Até 24h"],
          ["Status", "Atendimento ativo"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.16em] text-rose-300">{label}</p>
            <h3 className="mt-4 text-2xl font-black text-white">{value}</h3>
          </article>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <article className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
          <h3 className="text-2xl font-bold">Canais de suporte</h3>
          <div className="mt-6 space-y-4">
            {messages.map((message) => (
              <div key={message.title} className="rounded-2xl bg-white/5 px-5 py-4">
                <p className="text-lg font-semibold text-white">{message.title}</p>
                <p className="mt-2 text-slate-300">{message.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
          <h3 className="text-2xl font-bold">Abrir atendimento</h3>
          <div className="mt-6 space-y-4">
            <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Assunto" />
            <textarea className="min-h-40 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Descreva sua dúvida ou necessidade" />
            <button className="w-full rounded-full bg-rose-600 px-6 py-3 font-semibold text-white">
              Enviar para suporte
            </button>
          </div>
        </article>
      </div>
    </StudentShell>
  );
}
