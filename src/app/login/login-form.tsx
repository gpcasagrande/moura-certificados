"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOURA_ONE_URL } from "@/lib/brand";
import { Spinner } from "@/components/ui/misc";

/** Aceita apenas destinos na mesma origem (evita redirecionamento aberto, ex.: "/\\evil.com"). */
function safeNext(next: string | null): string {
  if (!next) return "/";
  try {
    const url = new URL(next, window.location.origin);
    return url.origin === window.location.origin ? url.pathname + url.search + url.hash : "/";
  } catch {
    return "/";
  }
}

const SSO_ERRORS: Record<string, string> = {
  "sso-expirado": "O acesso pelo Moura One expirou. Clique de novo em Certificados no Moura One.",
  "sso-reutilizado": "Este link de acesso já foi usado. Clique de novo em Certificados no Moura One.",
  "sso-papel": "Seu perfil no Moura One não tem acesso aos Certificados. Fale com um administrador.",
  "sso-invalido": "Não foi possível validar o acesso vindo do Moura One. Clique de novo em Certificados no Moura One.",
  "sso-nao-configurado": "A entrada pelo Moura One ainda não está configurada neste servidor.",
};

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(() => SSO_ERRORS[params.get("erro") ?? ""] ?? null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error ?? "Não foi possível entrar");
        setLoading(false);
        return;
      }
      router.replace(safeNext(params.get("next")));
      router.refresh();
    } catch {
      setError("Falha de conexão");
      setLoading(false);
    }
  }

  return (
    <>
      <p className="mt-2 text-sm text-muted">A equipe entra direto pelo Moura One, sem senha.</p>
      <a
        href={MOURA_ONE_URL}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-primary text-[15px] font-semibold text-white shadow-[0_1px_2px_rgb(11_21_48/0.18)] transition-[background,box-shadow,transform] hover:-translate-y-px hover:bg-primary-hover hover:shadow-[0_6px_16px_-6px_rgb(14_27_61/0.5)]"
      >
        Entrar pelo Moura One <ArrowUpRight className="size-4" />
      </a>
      {error && (
        <p role="alert" className="mt-4 rounded-[10px] border border-danger/25 bg-danger-soft px-3 py-2.5 text-[13px] text-danger">
          {error}
        </p>
      )}

      <div className="my-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
        <span className="h-px flex-1 bg-border" /> ou senha de emergência <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="password" className="block text-[13px] font-semibold text-foreground">
            Senha
          </label>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <Input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 bg-surface pl-9 pr-10 text-[15px]"
              aria-invalid={!!error}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-primary"
              aria-label={show ? "Ocultar senha" : "Mostrar senha"}
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>
        <Button type="submit" variant="secondary" size="lg" className="w-full" disabled={loading || !password}>
          {loading ? <Spinner /> : null}
          Entrar com a senha
        </Button>
      </form>
      <p className="mt-8 text-center text-xs text-muted">Sistema interno · acesso restrito à equipe Moura</p>
    </>
  );
}
