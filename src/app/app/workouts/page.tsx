import { StudentShell } from "@/components/student-shell";

const workouts = [
  {
    title: "Treino A — Inferiores",
    focus: "Glúteos e pernas",
    status: "Disponível hoje",
  },
  {
    title: "Treino B — Superiores",
    focus: "Costas, braços e postura",
    status: "Próximo da semana",
  },
  {
    title: "Treino C — Cardio + Core",
    focus: "Resistência e abdômen",
    status: "Complementar",
  },
];

export default function WorkoutsPage() {
  return (
    <StudentShell
      title="Treinos"
      description="Aqui a aluna visualiza os treinos liberados pelo plano ativo e entende o foco de cada sessão."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Treinos liberados", "3"],
          ["Foco da semana", "Inferiores + cardio"],
          ["Status", "Rotina ativa"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.16em] text-rose-300">{label}</p>
            <h3 className="mt-4 text-2xl font-black text-white">{value}</h3>
          </article>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {workouts.map((workout) => (
          <article key={workout.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm text-rose-300">{workout.status}</p>
            <h3 className="mt-4 text-2xl font-bold">{workout.title}</h3>
            <p className="mt-4 text-slate-300">{workout.focus}</p>
            <button className="mt-6 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950">
              Ver treino
            </button>
          </article>
        ))}
      </div>
    </StudentShell>
  );
}
