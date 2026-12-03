"use client";

import { useActionState } from "react";
import { BackgroundFx } from "@/components/ui/BackgroundFx";
import { unlockManual, type UnlockState } from "./actions";

/** Tela de senha do manual de um cliente. */
export function PasswordGate({ slug, cliente }: { slug: string; cliente: string }) {
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlockManual.bind(null, slug), {});

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#0a0810] p-4">
      <BackgroundFx />
      <form
        action={action}
        className="glass relative z-10 w-full max-w-sm rounded-3xl p-8 text-white"
      >
        <p className="text-sm text-white/60">Manual da marca</p>
        <h1 className="mt-1 font-display text-5xl font-bold uppercase italic leading-none">{cliente}</h1>
        <label htmlFor="senha" className="mt-8 block text-sm text-white/70">
          Senha de acesso
        </label>
        <input
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 outline-none focus:border-white/40"
        />
        {state.error && (
          <p role="alert" className="mt-3 text-sm text-[#ffb4b4]">
            {state.error}
          </p>
        )}
        <button
          disabled={pending}
          className="mt-6 w-full rounded-xl bg-white py-3 font-medium text-ink transition-opacity disabled:opacity-60"
        >
          {pending ? "Conferindo…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
