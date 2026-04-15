import { StudentShell } from "@/components/student-shell";

const appointments = [
  {
    date: "Quinta · 07:00",
    title: "Treino presencial",
    detail: "Membros inferiores + mobilidade",
  },
  {
    date: "Sexta · 18:00",
    title: "Check-in semanal",
    detail: "Responder evolução e feedback da semana",
  },
  {
    date: "Segunda · 06:30",
    title: "Treino online",
    detail: "Sessão liberada no app",
  },
];

export default function SchedulePage() {
  return (
    <StudentShell
      title="Agenda"
      description="Calendário base com treinos, check-ins e compromissos da jornada dentro do VFit."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Treinos agendados", "2"],
          ["Check-ins", "1"],
          ["Próxima sessão", "Quinta 07:00"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.16em] text-rose-300">{label}</p>
            <h3 className="mt-4 text-2xl font-black text-white">{value}</h3>
          </article>
        ))}
      </section>

      <div className="space-y-4">
        {appointments.map((item) => (
          <article key={`${item.date}-${item.title}`} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm text-rose-300">{item.date}</p>
            <h3 className="mt-3 text-2xl font-bold">{item.title}</h3>
            <p className="mt-3 text-slate-300">{item.detail}</p>
          </article>
        ))}
      </div>
    </StudentShell>
  );
}
