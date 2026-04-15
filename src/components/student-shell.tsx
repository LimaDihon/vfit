import Link from "next/link";

const navItems = [
  { href: "/app", label: "Dashboard" },
  { href: "/app/profile", label: "Perfil" },
  { href: "/app/workouts", label: "Treinos" },
  { href: "/app/checkins", label: "Check-ins" },
  { href: "/app/progress", label: "Evolução" },
  { href: "/app/schedule", label: "Agenda" },
  { href: "/app/support", label: "Suporte" },
];

export function StudentShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="rounded-[28px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.25)] lg:sticky lg:top-8 lg:h-fit">
          <p className="text-sm uppercase tracking-[0.2em] text-rose-300">VFit</p>
          <h1 className="mt-3 text-3xl font-black">Área da aluna</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Navegação base para acompanhar treinos, check-ins, evolução e rotina dentro do app.
          </p>
          <nav className="mt-8 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950"
          >
            Voltar para a LP
          </Link>
        </aside>

        <section className="space-y-8">
          <header className="rounded-[32px] border border-white/10 bg-gradient-to-r from-white/10 to-white/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.2em] text-rose-300">Painel</p>
            <h2 className="mt-3 text-4xl font-black">{title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{description}</p>
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
