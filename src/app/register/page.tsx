import Link from "next/link";
import { AuthCard } from "@/components/auth-card";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <section className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-300">Cadastro VFit</p>
          <h1 className="text-4xl font-black sm:text-5xl">Crie seu acesso à plataforma</h1>
          <p className="max-w-xl text-lg leading-8 text-slate-300">
            Base pronta para receber autenticação real via Supabase, com distinção entre acesso da Veras e acesso das alunas.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <Link href="/login" className="rounded-full border border-white/10 px-5 py-3">
              Já tenho conta
            </Link>
            <Link href="/" className="rounded-full border border-white/10 px-5 py-3">
              Voltar para a LP
            </Link>
          </div>
        </section>

        <div>
          <h2 className="mb-6 text-2xl font-bold">Cadastro inicial</h2>
          <AuthCard
            title="Cadastro"
            subtitle="Crie sua conta"
            buttonLabel="Criar conta"
            helperText="Assim que a autenticação real for ativada, esta tela fará o cadastro completo de admin e alunas."
            showName
          />
        </div>
      </div>
    </main>
  );
}
