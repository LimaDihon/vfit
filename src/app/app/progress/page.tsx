import { StudentShell } from "@/components/student-shell";

const progressItems = [
  ["Peso", "-2,8kg em 4 semanas"],
  ["Frequência", "9 treinos concluídos"],
  ["Energia", "Relato de mais disposição"],
];

export default function ProgressPage() {
  return (
    <StudentShell
      title="Evolução"
      description="Visão consolidada da jornada da aluna com indicadores e acompanhamento visual do progresso."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {progressItems.map(([label, value]) => (
          <article key={label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm text-slate-400">{label}</p>
            <h3 className="mt-4 text-3xl font-black">{value}</h3>
          </article>
        ))}
      </div>
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
        <h3 className="text-2xl font-bold">Linha de progresso</h3>
        <div className="mt-6 space-y-4 text-slate-300">
          <p>Semana 1 — retomada da rotina e adaptação.</p>
          <p>Semana 2 — aumento da frequência e melhora da disposição.</p>
          <p>Semana 3 — mais confiança e consistência nos treinos.</p>
          <p>Semana 4 — percepção clara de evolução física e mental.</p>
        </div>
      </div>
    </StudentShell>
  );
}
