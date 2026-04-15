import { StudentShell } from "@/components/student-shell";

const checkins = [
  "Como foi sua energia nesta semana?",
  "Você conseguiu manter a rotina combinada?",
  "Teve alguma dificuldade com alimentação, treino ou disposição?",
  "Qual pequena vitória você teve nos últimos dias?",
];

export default function CheckinsPage() {
  return (
    <StudentShell
      title="Check-ins"
      description="Espaço para registrar sensação, constância e evolução semanal de forma simples e acolhedora."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Próximo check-in", "Sexta-feira"],
          ["Última resposta", "Há 6 dias"],
          ["Status", "Pendente"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.16em] text-rose-300">{label}</p>
            <h3 className="mt-4 text-2xl font-black text-white">{value}</h3>
          </article>
        ))}
      </section>

      <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
        <h3 className="text-2xl font-bold">Check-in da semana</h3>
        <div className="mt-6 space-y-4">
          {checkins.map((question) => (
            <div key={question} className="rounded-2xl bg-white/5 p-5 text-slate-200">
              {question}
            </div>
          ))}
        </div>
        <button className="mt-8 rounded-full bg-rose-600 px-6 py-3 font-semibold text-white">
          Responder check-in
        </button>
      </div>
    </StudentShell>
  );
}
