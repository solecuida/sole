import type { ReactNode } from "react";
import type { OccurrenceItemData } from "@/components/today/occurrence-item";

/** La parte de arriba de una tarjeta de "Hoy": título, ícono, hora, etiquetas y notas. */
export function OccurrenceHeader({
  item,
  heading,
  leading,
  badge,
  note,
  onNext,
  overdue,
}: {
  item: OccurrenceItemData;
  heading?: string;
  leading?: ReactNode;
  badge?: string;
  note?: string;
  onNext: boolean;
  overdue: boolean;
}) {
  const muted = onNext ? "text-base" : "text-base text-fg-muted";
  const pill =
    "ml-2 rounded-pill border border-border-strong bg-surface px-2 py-0.5 text-sm font-bold text-fg";
  return (
    <>
      {heading ? (
        <p
          className={
            onNext
              ? "text-lg font-bold text-accent"
              : "text-lg font-bold text-fg"
          }
        >
          {heading}
        </p>
      ) : null}
      <div className="flex items-start gap-3">
        {leading}
        <div className="flex min-w-0 flex-col gap-1">
          <p className={muted}>
            <span className={onNext ? "font-bold" : "font-bold text-fg"}>
              {item.time}
            </span>
            {badge ? <span className={pill}>{badge}</span> : null}
            {overdue && !note ? (
              <span className={pill}>Quedó pendiente</span>
            ) : null}
          </p>
          <h3
            className={
              onNext
                ? "text-2xl font-extrabold text-next-fg"
                : "text-xl font-bold"
            }
          >
            {item.title}
          </h3>
          {note ? <p className={muted}>{note}</p> : null}
          {item.detail ? <p className={muted}>{item.detail}</p> : null}
        </div>
      </div>
    </>
  );
}
