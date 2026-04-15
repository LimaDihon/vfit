import { AdminShell } from "@/components/admin-shell";

const plans = [
  {
    name: "Online",
    features: ["Treinos online", "Check-in semanal", "Evolução"],
  },
  {
    name: "Presencial",
    features: ["Agenda presencial", "Treino individual", "Acompanhamento"],
  },
  {
    name: "Híbrido",
    features: ["Tudo do online", "Tudo do presencial", "Prioridade no suporte"],
  },
];

export default function PlansPage() {
  return (
    <AdminShell
      title="Controle de funcionalidades por plano"
      description="Estrutura pronta para ligar cada plano às funcionalidades do app quando o banco estiver ativo."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {[
          ["Planos ativos", "3"],
          ["Features mapeadas", "7"],
          ["Modelo atual", "Híbrido em destaque"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.16em] text-slate-500">{label}</p>
            <h3 className="mt-4 text-3xl font-black text-slate-950">{value}</h3>
          </article>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-950">{plan.name}</h2>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="rounded-2xl bg-slate-100 px-4 py-3 text-slate-700">
                    {feature}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
    </AdminShell>
  );
}
