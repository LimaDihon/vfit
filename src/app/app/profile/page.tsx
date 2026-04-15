import { StudentShell } from "@/components/student-shell";

const profileItems = [
  ["Nome", "Juliana Alves"],
  ["Plano", "Híbrido"],
  ["Objetivo principal", "Emagrecimento com constância e autoestima"],
  ["Fase atual", "Semana 4 de evolução"],
  ["Maior foco", "Organizar rotina e manter frequência"],
];

export default function ProfilePage() {
  return (
    <StudentShell
      title="Perfil"
      description="Espaço para concentrar os dados principais da aluna, objetivo atual e contexto da jornada dentro do VFit."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Plano", "Híbrido"],
          ["Check-in", "Sexta-feira"],
          ["Meta do mês", "Constância e emagrecimento"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.16em] text-rose-300">{label}</p>
            <h3 className="mt-4 text-2xl font-black text-white">{value}</h3>
          </article>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <article className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
          <h3 className="text-2xl font-bold">Dados principais</h3>
          <div className="mt-6 space-y-4">
            {profileItems.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white/5 px-5 py-4">
                <p className="text-sm text-slate-400">{label}</p>
                <p className="mt-2 text-lg text-white">{value}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
          <h3 className="text-2xl font-bold">Ajustes rápidos</h3>
          <div className="mt-6 space-y-4 text-slate-300">
            <div className="rounded-2xl bg-white/5 px-5 py-4">Atualizar dados pessoais</div>
            <div className="rounded-2xl bg-white/5 px-5 py-4">Revisar objetivo do mês</div>
            <div className="rounded-2xl bg-white/5 px-5 py-4">Atualizar foto de progresso</div>
            <div className="rounded-2xl bg-white/5 px-5 py-4">Ver plano ativo</div>
          </div>
        </article>
      </div>
    </StudentShell>
  );
}
