import type { ReactNode } from "react";

/**
 * El bloque «Lo siguiente». Adentro el anillo de foco pasa al lima: el verde
 * de siempre no se vería sobre este fondo.
 */
export function NextUp({
  when,
  children,
}: {
  /** «en 40 minutos» o «a las 16:30». */
  when: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby="lo-siguiente"
      className="flex flex-col gap-3 rounded-card bg-next-surface p-5 text-next-fg [--focus:var(--accent)]"
    >
      <h2 id="lo-siguiente" className="text-lg font-bold text-accent">
        Lo siguiente, {when}
      </h2>
      <ul className="flex flex-col gap-3">{children}</ul>
    </section>
  );
}
