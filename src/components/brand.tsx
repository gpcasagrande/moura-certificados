import { cn } from "@/lib/utils/cn";

/**
 * Marca "moura certificados" no mesmo estilo do "moura one": "moura" em
 * Plus Jakarta Sans 800 e o nome do módulo em ciano.
 */
export function Wordmark({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-[0.28em] font-[family-name:var(--font-brand)] font-extrabold leading-none tracking-[-0.02em]", className)}>
      <span className={onDark ? "text-white" : "text-primary-hover"}>moura</span>
      <span className="text-accent">certificados</span>
    </span>
  );
}
