"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signup, type AuthFormState } from "@/app/(auth)/actions";

const initialState: AuthFormState = { error: null };

export default function SignupPage() {
  const [state, formAction, pending] = useActionState(signup, initialState);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-16">
      <h1 className="text-center text-2xl font-bold">Créer un compte</h1>

      <form action={formAction} className="flex flex-col gap-4">
        <input
          name="username"
          type="text"
          required
          placeholder="Pseudo"
          className="rounded-xl border-2 border-zinc-200 px-4 py-2.5 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="rounded-xl border-2 border-zinc-200 px-4 py-2.5 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          name="password"
          type="password"
          required
          minLength={6}
          placeholder="Mot de passe"
          className="rounded-xl border-2 border-zinc-200 px-4 py-2.5 dark:border-zinc-700 dark:bg-zinc-900"
        />

        {state.error && <p className="text-sm text-rose-600">{state.error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="rounded-2xl bg-emerald-600 px-6 py-2.5 font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {pending ? "Création..." : "S'inscrire"}
        </button>
      </form>

      <p className="text-center text-sm text-zinc-500">
        Déjà un compte ?{" "}
        <Link href="/login" className="font-semibold text-emerald-600">
          Connecte-toi
        </Link>
      </p>
    </div>
  );
}
