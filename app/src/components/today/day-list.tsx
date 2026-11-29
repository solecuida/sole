import Link from "next/link";
import type { ReactNode } from "react";
import { DoneFold } from "@/components/today/done-fold";
import { KindIcon } from "@/components/today/kind-icon";
import { MarkToast } from "@/components/today/mark-toast";
import { NowLine } from "@/components/today/now-line";
import {
  OccurrenceItem,
  type OccurrenceItemData,
} from "@/components/today/occurrence-item";
import { PendingCarousel } from "@/components/today/pending-carousel";
import { IMPORTANCE_LABELS } from "@/lib/reminders/labels";
import type { Database } from "@/lib/supabase/database.types";
import {
  type DayPlan,
  effectiveTime,
  type PlanItem,
  relativeTime,
} from "@/lib/today/day-plan";

export type DayItem = OccurrenceItemData &
  PlanItem & { kind: Database["public"]["Enums"]["reminder_kind"] };

const badgeOf = (item: DayItem) =>
  item.importance === "important" ? IMPORTANCE_LABELS.important : undefined;

/**
 * El día: lo pendiente con hora en tarjetas que se pasan hacia el lado (lo
 * siguiente, lo que quedó pendiente y lo de más tarde), lo hecho plegado y lo
 * de «cuando puedas» en su bandeja.
 */
export function DayList({
  plan,
  nowLocal,
  circleId,
}: {
  plan: DayPlan<DayItem>;
  nowLocal: string;
  circleId: string;
}) {
  const { next, overdue, later, done, whenever } = plan;
  const cards: ReactNode[] = [];
  if (next) {
    cards.push(
      <OccurrenceItem
        key={`${next.id}-${next.status}`}
        item={next}
        tone="next"
        heading={`Lo siguiente, ${relativeTime(effectiveTime(next), nowLocal)}`}
        leading={<KindIcon kind={next.kind} size="lg" />}
        badge={badgeOf(next)}
      />,
    );
  }
  for (const item of overdue) {
    cards.push(
      <OccurrenceItem
        key={`${item.id}-${item.status}`}
        item={item}
        heading="Quedó pendiente"
        note={`Era a las ${effectiveTime(item)}`}
        leading={<KindIcon kind={item.kind} size="lg" />}
        badge={badgeOf(item)}
      />,
    );
  }
  for (const item of later) {
    cards.push(
      <OccurrenceItem
        key={`${item.id}-${item.status}`}
        item={item}
        heading="Más tarde"
        leading={<KindIcon kind={item.kind} size="lg" />}
        badge={badgeOf(item)}
      />,
    );
  }

  return (
    <>
      <NowLine time={nowLocal} />
      <MarkToast />

      {cards.length > 0 ? (
        <section
          aria-labelledby="por-hacer"
          className="flex min-w-0 flex-col gap-3"
        >
          <h2 id="por-hacer" className="text-xl font-bold">
            Por hacer hoy ({cards.length})
          </h2>
          <PendingCarousel count={cards.length}>{cards}</PendingCarousel>
        </section>
      ) : null}

      {done.length > 0 ? (
        <DoneFold count={done.length}>
          {done.map((item) => (
            <OccurrenceItem
              key={`${item.id}-${item.status}`}
              item={item}
              leading={<KindIcon kind={item.kind} />}
              badge={badgeOf(item)}
            />
          ))}
        </DoneFold>
      ) : null}

      {whenever.length > 0 ? (
        <section
          aria-labelledby="cuando-puedas"
          className="flex flex-col gap-3 rounded-card bg-t-morning p-3"
        >
          <h2 id="cuando-puedas" className="px-2 pt-1 text-xl font-bold">
            Cuando puedas
          </h2>
          <ul className="flex flex-col gap-3">
            {whenever.map((item) =>
              item.source === "task" ? (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 rounded-card border border-border bg-surface-raised p-4"
                >
                  <p className="text-base text-fg-muted">Tarea</p>
                  <p className="text-lg font-bold">{item.title}</p>
                  <Link
                    href={`/tareas?c=${circleId}`}
                    className="inline-flex min-h-12 items-center font-bold"
                  >
                    Ver en Tareas
                  </Link>
                </li>
              ) : (
                // Lo de «cuando puedas» nunca queda atrasado.
                <OccurrenceItem
                  key={`${item.id}-${item.status}`}
                  item={{ ...item, overdue: false }}
                  leading={<KindIcon kind={item.kind} />}
                  badge={badgeOf(item)}
                />
              ),
            )}
          </ul>
        </section>
      ) : null}
    </>
  );
}
