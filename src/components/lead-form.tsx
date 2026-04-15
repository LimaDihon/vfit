"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

type FormState = {
  fullName: string;
  whatsapp: string;
  email: string;
  interest: "online" | "presencial" | "ambos";
  goal: string;
};

const initialState: FormState = {
  fullName: "",
  whatsapp: "",
  email: "",
  interest: "online",
  goal: "",
};

export function LeadForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    if (!supabase) {
      setStatus("error");
      setMessage("Configure as variáveis do Supabase para ativar a captação.");
      return;
    }

    const { error } = await supabase.from("leads").insert({
      full_name: form.fullName,
      whatsapp: form.whatsapp,
      email: form.email || null,
      interest: form.interest,
      goal: form.goal || null,
    });

    if (error) {
      setStatus("error");
      setMessage("Não foi possível enviar agora. Tente novamente em instantes.");
      return;
    }

    setStatus("success");
    setMessage("Cadastro enviado com sucesso. A Veras vai te chamar em breve.");
    setForm(initialState);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <input
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 placeholder:text-slate-400"
        placeholder="Nome completo"
        value={form.fullName}
        onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))}
        required
      />
      <input
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 placeholder:text-slate-400"
        placeholder="WhatsApp"
        value={form.whatsapp}
        onChange={(event) => setForm((prev) => ({ ...prev, whatsapp: event.target.value }))}
        required
      />
      <input
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 placeholder:text-slate-400"
        placeholder="E-mail"
        type="email"
        value={form.email}
        onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
      />
      <select
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-500 outline-none"
        value={form.interest}
        onChange={(event) =>
          setForm((prev) => ({
            ...prev,
            interest: event.target.value as FormState["interest"],
          }))
        }
      >
        <option value="online">Quero atendimento online</option>
        <option value="presencial">Quero atendimento presencial</option>
        <option value="ambos">Quero entender os dois</option>
      </select>
      <textarea
        className="min-h-32 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none placeholder:text-slate-400"
        placeholder="Conte seu objetivo e sua maior dificuldade hoje"
        value={form.goal}
        onChange={(event) => setForm((prev) => ({ ...prev, goal: event.target.value }))}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-slate-950 px-6 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "Enviando..." : "Quero entrar para o VFit"}
      </button>
      {message ? (
        <p className={`text-sm ${status === "success" ? "text-emerald-600" : "text-rose-600"}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
