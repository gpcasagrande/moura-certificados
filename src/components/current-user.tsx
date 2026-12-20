"use client";

import { UserRound } from "lucide-react";
import { useEffect, useState } from "react";

export interface Me {
  name: string;
  email: string;
  role: string;
  via: "moura-one" | "senha";
}

export const ROLE_LABELS: Record<string, string> = { admin: "Administrador", gestor: "Gestor de Eventos" };

/** Quem está conectado (via Moura One ou senha de acesso). */
export function useMe(): Me | null {
  const [me, setMe] = useState<Me | null>(null);
  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Me | null) => alive && setMe(d))
      .catch((e) => console.error("[me] falha ao ler a sessão", e));
    return () => {
      alive = false;
    };
  }, []);
  return me;
}

/** Nome de quem está conectado, em linha (usado no topo do editor). */
export function CurrentUser() {
  const me = useMe();
  if (!me) return null;
  return (
    <span className="hidden items-center gap-1.5 text-[13px] text-muted sm:inline-flex" title={me.via === "moura-one" ? `${me.email} · entrou pelo Moura One` : "Entrou com a senha de acesso"} data-testid="current-user">
      <UserRound className="size-4" />
      {me.name}
    </span>
  );
}
