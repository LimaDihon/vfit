import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { mockLeads } from "@/lib/mock-data";

export default async function ConvertLeadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = mockLeads.find((item) => item.id === id);

  if (!lead) {
    notFound();
  }

  return (
    <AdminShell
      title={lead.name}
      description="Fluxo inicial para transformar um cadastro da landing page em uma aluna do VFit com plano ativo."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Origem", "Landing page VFit"],
          ["Interesse", lead.interest],
          ["Status", lead.status],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.16em] text-slate-500">{label}</p>
            <h3 className="mt-4 text-2xl font-bold text-slate-950">{value}</h3>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-[28px] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">Dados da lead</h2>
            <div className="mt-6 space-y-4 text-slate-700">
              <p><strong>Nome:</strong> {lead.name}</p>
              <p><strong>WhatsApp:</strong> {lead.whatsapp}</p>
              <p><strong>E-mail:</strong> {lead.email}</p>
              <p><strong>Interesse:</strong> {lead.interest}</p>
              <p><strong>Status:</strong> {lead.status}</p>
              <p><strong>Objetivo:</strong> {lead.goal}</p>
            </div>
          </article>

          <article className="rounded-[28px] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">Ativar como aluna</h2>
            <form className="mt-6 space-y-4">
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" defaultValue={lead.name} />
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" defaultValue={lead.email} />
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" defaultValue={lead.whatsapp} />
              <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-600" defaultValue={lead.interest}>
                <option>Online</option>
                <option>Presencial</option>
                <option>Híbrido</option>
              </select>
              <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-600" defaultValue="Ativa">
                <option>Ativa</option>
                <option>Pausada</option>
              </select>
              <textarea
                className="min-h-28 w-full rounded-2xl border border-slate-200 px-4 py-3"
                defaultValue="Plano definido, aguardando autenticação e liberação dos módulos do app."
              />
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="button" className="rounded-full bg-slate-950 px-6 py-3 font-semibold text-white">
                  Criar aluna
                </button>
                <Link href="/admin/leads" className="rounded-full border border-slate-300 px-6 py-3 text-center font-semibold text-slate-900">
                  Voltar para leads
                </Link>
              </div>
            </form>
          </article>
        </section>
    </AdminShell>
  );
}
