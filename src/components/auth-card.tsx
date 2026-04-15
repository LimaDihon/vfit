type AuthCardProps = {
  title: string;
  subtitle: string;
  buttonLabel: string;
  helperText: string;
  showName?: boolean;
};

export function AuthCard({
  title,
  subtitle,
  buttonLabel,
  helperText,
  showName = false,
}: AuthCardProps) {
  void title;
  void subtitle;
  return (
    <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur">
      <div className="space-y-4">
        {showName ? (
          <input
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400"
            placeholder="Seu nome"
          />
        ) : null}
        <input
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400"
          placeholder="E-mail"
        />
        <input
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400"
          placeholder="Senha"
          type="password"
        />
        <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-300">
          <option>Entrar como aluna</option>
          <option>Entrar como admin</option>
        </select>
        <button className="w-full rounded-full bg-rose-600 px-6 py-4 font-semibold text-white transition hover:bg-rose-700">
          {buttonLabel}
        </button>
      </div>
      <p className="mt-4 text-sm text-slate-400">{helperText}</p>
    </section>
  );
}
