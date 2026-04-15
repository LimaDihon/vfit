import { AdminShell } from "@/components/admin-shell";
import { mockStudents } from "@/lib/mock-data";

export default function StudentsPage() {
  return (
    <AdminShell
      title="Base de alunas do VFit"
      description="Painel pensado para visualizar plano atual, status da jornada e próximos passos de acompanhamento."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Alunas ativas", "18"],
          ["Pausadas", "3"],
          ["Plano híbrido", "7"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.16em] text-slate-500">{label}</p>
            <h3 className="mt-4 text-4xl font-black text-slate-950">{value}</h3>
          </article>
        ))}
      </section>

      <div className="grid gap-6 md:grid-cols-3">
          {mockStudents.map((student) => (
            <article key={student.name} className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-950">{student.name}</h2>
              <p className="mt-4 text-slate-600">Plano: {student.plan}</p>
              <p className="mt-2 text-slate-600">Status: {student.status}</p>
              <p className="mt-2 text-slate-600">Etapa: {student.stage}</p>
              <button className="mt-6 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                Ver perfil
              </button>
            </article>
          ))}
        </div>
    </AdminShell>
  );
}
