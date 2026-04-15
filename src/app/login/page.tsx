import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { mockAuthUsers } from "@/lib/auth";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <section className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-300">Acesso VFit</p>
          <h1 className="text-4xl font-black sm:text-5xl">Entrar na plataforma da Veras</h1>
          <p className="max-w-xl text-lg leading-8 text-slate-300">
            Área pensada para alunas e administração. Quando o Supabase estiver conectado, este fluxo receberá autenticação real por perfil.
          </p>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.16em] text-rose-300">Perfis previstos</p>
            <div className="mt-4 space-y-3 text-slate-300">
              {mockAuthUsers.map((user) => (
                <div key={user.id} className="rounded-2xl bg-white/5 px-4 py-3">
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="text-sm">{user.email} · {user.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <Link href="/register" className="rounded-full border border-white/10 px-5 py-3">
              Criar conta
            </Link>
            <Link href="/" className="rounded-full border border-white/10 px-5 py-3">
              Voltar para a LP
            </Link>
          </div>
        </section>

        <div>
          <h2 className="mb-6 text-2xl font-bold">Entrar</h2>
          <AuthCard
            title="Login"
            subtitle="Acesse o sistema"
            buttonLabel="Entrar"
            helperText="Mock de interface pronto para receber autenticação real e redirecionamento por perfil."
          />
        </div>
      </div>
    </main>
  );
}
