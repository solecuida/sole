import type { ReactNode } from "react";

/** Lo hecho hoy, plegado: se abre con un toque. */
export function DoneFold({
  count,
  children,
}: {
  count: number;
  children: ReactNode;
}) {
  return (
    <details className="group rounded-card bg-surface">
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-card px-5 text-lg font-bold text-fg">
        <span>Hecho hoy ({count})</span>
        <span
          aria-hidden="true"
          className="text-fg-muted transition-transform duration-150 ease-out group-open:rotate-180"
        >
          ▾
        </span>
      </summary>
      <ul className="flex flex-col gap-3 px-3 pb-3">{children}</ul>
    </details>
  );
}
