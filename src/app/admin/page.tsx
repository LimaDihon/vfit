import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";

const leads = [
  {
    name: "Ana Paula",
    interest: "Online",
    status: "Novo lead",
  },
  {
    name: "Mariana Costa",
    interest: "Presencial",
    status: "Contato realizado",
  },
  {
    name: "Juliana Alves",
    interest: "Híbrido",
    status: "Convertida em aluna",
  },
];

export default function AdminPage() {
  return (
    <AdminShell
      title="Painel da Veras"
      description="Aqui a Veras gerencia leads, converte alunas, define planos e acompanha a operação do VFit."
    >
      <section className="grid gap-6 md:grid-cols-3">
          {[
            ["Leads do mês", "24"],
            ["Alunas ativas", "18"],
            ["Planos híbridos", "7"],
          ].map(([label, value]) => (
            <article key={label} className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <h2 className="mt-4 text-4xl font-black text-slate-950">{value}</h2>
            </article>
          ))}
        </section>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <Link href="/admin/leads" className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-0.5">
            <h2 className="text-2xl font-bold text-slate-950">Leads</h2>
            <p className="mt-3 text-slate-600">Ver cadastros da LP e converter em alunas.</p>
          </Link>
          <Link href="/admin/students" className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-0.5">
            <h2 className="text-2xl font-bold text-slate-950">Alunas</h2>
            <p className="mt-3 text-slate-600">Acompanhar status, plano e jornada das alunas.</p>
          </Link>
          <Link href="/admin/plans" className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-0.5">
            <h2 className="text-2xl font-bold text-slate-950">Planos</h2>
            <p className="mt-3 text-slate-600">Gerenciar recursos liberados por plano.</p>
          </Link>
          <Link href="/" className="rounded-3xl bg-slate-950 p-6 text-white shadow-sm transition hover:-translate-y-0.5">
            <h2 className="text-2xl font-bold">Landing page</h2>
            <p className="mt-3 text-slate-300">Voltar para a LP principal do VFit.</p>
          </Link>
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-950">Leads capturados</h2>
              <p className="mt-2 text-slate-600">Base inicial para o fluxo LP → lead → aluna → plano.</p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Nome</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Interesse</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {leads.map((lead) => (
                  <tr key={lead.name}>
                    <td className="px-4 py-4 text-slate-900">{lead.name}</td>
                    <td className="px-4 py-4 text-slate-600">{lead.interest}</td>
                    <td className="px-4 py-4 text-slate-600">{lead.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
    </AdminShell>
  );
}
