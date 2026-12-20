import { Suspense } from "react";
import { Wordmark } from "@/components/brand";
import { LoginForm } from "./login-form";

/** Tela de acesso no padrão do Moura One: painel navy à esquerda, formulário à direita. */
export default function LoginPage() {
  return (
    <main className="grid min-h-full lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <section className="moura-hero relative hidden flex-col justify-between overflow-hidden px-[52px] py-14 text-white lg:flex">
        <Wordmark onDark className="text-[34px]" />
        <div className="max-w-[440px]">
          <span aria-hidden className="block h-[3px] w-14 rounded-full bg-accent shadow-[0_0_14px_rgb(0_194_184/0.6)]" />
          <h2 className="mt-10 text-[34px] font-semibold leading-[1.15] tracking-[-0.025em]">Certificados prontos em minutos</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#b8c4dc]">
            Importe a arte e a lista de participantes, ajuste os campos e gere todos os PDFs de uma vez, com o mesmo resultado que aparece na tela.
          </p>
          <p className="mt-9 inline-flex items-center gap-2.5 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#dbe3f2]">
            <span aria-hidden className="size-2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(0_194_184/0.18)]" />
            Módulo do Moura One
          </p>
        </div>
        <p className="text-xs text-[#8296bd]">Sistema interno · Moura Agência de Relações Públicas</p>
      </section>

      <section className="flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-[348px]">
          <div className="mb-8 lg:hidden">
            <Wordmark className="text-[26px]" />
          </div>
          <p className="eyebrow">Acesso da equipe</p>
          <h1 className="mt-3 text-[24px] font-semibold tracking-[-0.02em] text-foreground">Entrar nos Certificados</h1>
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
