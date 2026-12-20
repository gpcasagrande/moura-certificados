"use client";

import { ArrowUpRight, FolderOpen, LogOut, Trash2, Upload } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/brand";
import { ROLE_LABELS, useMe } from "@/components/current-user";
import { logout } from "@/components/logout-button";
import { MOURA_ONE_URL } from "@/lib/brand";
import { cn } from "@/lib/utils/cn";

interface Props {
  onOpenTrash: () => void;
  onRestoreBackup: () => void;
  children: ReactNode;
}

const itemCls =
  "group relative flex w-full items-center gap-[11px] rounded-[9px] px-[13px] py-2.5 text-left text-sm text-[#c2cde6] transition-colors hover:bg-white/[0.06] hover:text-white [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:opacity-70 hover:[&_svg]:opacity-100";

/** Estrutura das telas de lista: barra lateral escura (padrão Moura One) + conteúdo. */
export function AppShell({ onOpenTrash, onRestoreBackup, children }: Props) {
  const me = useMe();
  const initial = (me?.name || "?").trim().charAt(0).toUpperCase();

  return (
    <div className="min-h-full lg:grid lg:grid-cols-[248px_1fr]">
      {/* Telas grandes: barra lateral fixa */}
      <aside className="moura-sidebar sticky top-0 hidden h-screen flex-col border-r border-white/[0.06] px-4 py-6 text-[#c2cde6] lg:flex">
        <div className="px-1.5 pt-1">
          <Link href="/" aria-label="Moura Certificados — projetos">
            <Wordmark onDark className="text-[21px]" />
          </Link>
          <p className="mt-[7px] text-[10.5px] text-[#8aa0c7]">Módulo do Moura One</p>
        </div>

        <nav className="mt-7 flex flex-col gap-0.5" aria-label="Navegação">
          <Link href="/" className={cn(itemCls, "bg-white/[0.08] font-semibold text-white [&_svg]:text-accent [&_svg]:opacity-100")} aria-current="page">
            <span aria-hidden className="absolute bottom-[7px] left-0 top-[7px] w-[3px] rounded-r bg-accent" />
            <FolderOpen /> Projetos
          </Link>
          <button type="button" className={itemCls} onClick={onOpenTrash} data-testid="open-trash">
            <Trash2 /> Lixeira
          </button>
          <button type="button" className={itemCls} onClick={onRestoreBackup}>
            <Upload /> Restaurar backup
          </button>
        </nav>

        <div className="mt-6 border-t border-white/10 pt-4">
          <a href={MOURA_ONE_URL} className={itemCls} data-testid="back-to-moura-one">
            <ArrowUpRight /> Voltar ao Moura One
          </a>
        </div>

        <div className="mt-auto border-t border-white/12 pt-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex size-[30px] shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary-hover">{initial}</span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[13px] font-semibold text-white" data-testid="current-user" title={me?.via === "moura-one" ? `${me.email} · entrou pelo Moura One` : "Entrou com a senha de acesso"}>
                {me?.name ?? ""}
              </p>
              <p className="text-[11px] text-[#9fb0d6]">{me ? (ROLE_LABELS[me.role] ?? me.role) : ""}</p>
            </div>
            <button type="button" onClick={logout} className="inline-flex size-[30px] items-center justify-center rounded-lg text-[#9fb0d6] transition-colors hover:bg-white/10 hover:text-red-300" aria-label="Sair" title="Sair">
              <LogOut className="size-[17px]" />
            </button>
          </div>
        </div>
      </aside>

      {/* Telas pequenas: faixa escura no topo com os mesmos atalhos */}
      <header className="moura-sidebar sticky top-0 z-20 flex h-14 items-center gap-1 px-4 text-[#c2cde6] lg:hidden">
        <Link href="/" aria-label="Moura Certificados — projetos" className="mr-auto">
          <Wordmark onDark className="text-[17px]" />
        </Link>
        <button type="button" onClick={onOpenTrash} className="rounded-lg p-2 hover:bg-white/10 hover:text-white" aria-label="Lixeira">
          <Trash2 className="size-[18px]" />
        </button>
        <a href={MOURA_ONE_URL} className="rounded-lg p-2 hover:bg-white/10 hover:text-white" aria-label="Voltar ao Moura One">
          <ArrowUpRight className="size-[18px]" />
        </a>
        <button type="button" onClick={logout} className="rounded-lg p-2 hover:bg-white/10 hover:text-white" aria-label="Sair">
          <LogOut className="size-[18px]" />
        </button>
      </header>

      <main className="min-w-0 px-4 py-6 sm:px-8 lg:px-11 lg:py-[34px]">{children}</main>
    </div>
  );
}
