import Link from "next/link";

const navItems = [
  { href: "/admin", label: "Visão geral" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/students", label: "Alunas" },
  { href: "/admin/plans", label: "Planos" },
];

export function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f7f4ef] text-slate-900">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-8 lg:h-fit">
          <p className="text-sm uppercase tracking-[0.24em] text-rose-500">VFit Admin</p>
          <h1 className="mt-3 text-3xl font-black">Painel Veras</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Controle central para leads, alunas, planos e evolução do produto.
          </p>

          <nav className="mt-8 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
          >
            Ver landing page
          </Link>
        </aside>

        <section className="space-y-8">
          <header className="rounded-[32px] bg-slate-950 p-8 text-white shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-rose-300">Administração</p>
            <h2 className="mt-3 text-4xl font-black">{title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{description}</p>
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
