import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { mockLeads } from "@/lib/mock-data";

export default function LeadsPage() {
  return (
    <AdminShell
      title="Leads capturados"
      description="Estrutura pronta para listar os cadastros da landing page e converter cada lead em aluna com plano ativo."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Novos leads", "12"],
          ["Contatados", "8"],
          ["Convertidos", "4"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.16em] text-slate-500">{label}</p>
            <h3 className="mt-4 text-4xl font-black text-slate-950">{value}</h3>
          </article>
        ))}
      </section>

      <div className="overflow-hidden rounded-[28px] bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-600">Nome</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-600">WhatsApp</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-600">Interesse</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-600">Status</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-600">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {mockLeads.map((lead) => (
                <tr key={lead.id}>
                  <td className="px-4 py-4 text-slate-900">{lead.name}</td>
                  <td className="px-4 py-4 text-slate-600">{lead.whatsapp}</td>
                  <td className="px-4 py-4 text-slate-600">{lead.interest}</td>
                  <td className="px-4 py-4 text-slate-600">{lead.status}</td>
                  <td className="px-4 py-4">
                    <Link href={`/admin/leads/${lead.id}/convert`} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                      Converter em aluna
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </AdminShell>
  );
}
