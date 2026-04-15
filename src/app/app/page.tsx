import { StudentShell } from "@/components/student-shell";

const modules = [
  {
    title: "Plano ativo",
    value: "Híbrido",
    description: "Acesso liberado para treinos, evolução, agenda e suporte.",
  },
  {
    title: "Próximo check-in",
    value: "Sexta-feira",
    description: "Atualize seu progresso e mantenha a constância da semana.",
  },
  {
    title: "Evolução",
    value: "+4 semanas",
    description: "Histórico de progresso, fotos e registros centralizados.",
  },
];

export default function StudentDashboardPage() {
  return (
    <StudentShell
      title="Seu painel VFit"
      description="Aqui a aluna acompanha o plano ativo, treinos, evolução e próximas ações dentro da jornada com a Veras."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {modules.map((module) => (
          <article key={module.title} className="rounded-[28px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.16em] text-rose-300">{module.title}</p>
            <h2 className="mt-4 text-3xl font-black">{module.value}</h2>
            <p className="mt-4 leading-7 text-slate-300">{module.description}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
          <h3 className="text-2xl font-bold">Funcionalidades liberadas</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 text-slate-300">
            <div className="rounded-2xl bg-white/5 px-4 py-4">Treinos personalizados</div>
            <div className="rounded-2xl bg-white/5 px-4 py-4">Check-in semanal</div>
            <div className="rounded-2xl bg-white/5 px-4 py-4">Evolução com fotos e registros</div>
            <div className="rounded-2xl bg-white/5 px-4 py-4">Agenda e suporte</div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
          <h3 className="text-2xl font-bold">Próximos passos</h3>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>Atualizar check-in da semana</p>
            <p>Confirmar presença no treino presencial</p>
            <p>Enviar nova foto de evolução</p>
            <p>Revisar metas do mês</p>
          </div>
          <div className="mt-8 rounded-2xl bg-rose-500/10 px-5 py-4 text-sm text-rose-200">
            Seu plano está ativo e pronto para liberar toda a jornada dentro do app.
          </div>
        </div>
      </section>
    </StudentShell>
  );
}
