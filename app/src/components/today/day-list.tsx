import Link from "next/link";
import type { ReactNode } from "react";
import { DoneFold } from "@/components/today/done-fold";
import { KindIcon } from "@/components/today/kind-icon";
import { MarkToast } from "@/components/today/mark-toast";
import { NextUp } from "@/components/today/next-up";
import { NowLine } from "@/components/today/now-line";
import {
  OccurrenceItem,
  type OccurrenceItemData,
} from "@/components/today/occurrence-item";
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

function Group({
  id,
  title,
  tint,
  children,
}: {
  id: string;
  title: string;
  tint?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`flex flex-col gap-3 ${tint ? `rounded-card p-3 ${tint}` : ""}`}
    >
      <h2 id={id} className={`text-xl font-bold ${tint ? "px-2 pt-1" : ""}`}>
        {title}
      </h2>
      <ul className="flex flex-col gap-3">{children}</ul>
    </section>
  );
}

function Row({ item, note }: { item: DayItem; note?: string }) {
  return (
    <OccurrenceItem
      key={`${item.id}-${item.status}`}
      item={item}
      note={note}
      leading={<KindIcon kind={item.kind} />}
      badge={
        item.importance === "important"
          ? IMPORTANCE_LABELS.important
          : undefined
      }
    />
  );
}

/** El día en orden: lo siguiente, lo pendiente, lo de más tarde, lo hecho y lo sin hora. */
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
  return (
    <>
      <NowLine time={nowLocal} />
      <MarkToast />

      {next ? (
        <NextUp when={relativeTime(effectiveTime(next), nowLocal)}>
          <OccurrenceItem
            key={`${next.id}-${next.status}`}
            item={next}
            tone="next"
            leading={<KindIcon kind={next.kind} size="lg" />}
            badge={
              next.importance === "important"
                ? IMPORTANCE_LABELS.important
                : undefined
            }
          />
        </NextUp>
      ) : null}

      {overdue.length > 0 ? (
        <Group
          id="quedo-pendiente"
          title="Quedó pendiente"
          tint="bg-t-afternoon"
        >
          {overdue.map((item) => (
            <Row
              key={`${item.id}-${item.status}`}
              item={item}
              note={`Era a las ${effectiveTime(item)}`}
            />
          ))}
        </Group>
      ) : null}

      {later.length > 0 ? (
        <Group id="mas-tarde" title="Más tarde">
          {later.map((item) => (
            <Row key={`${item.id}-${item.status}`} item={item} />
          ))}
        </Group>
      ) : null}

      {done.length > 0 ? (
        <DoneFold count={done.length}>
          {done.map((item) => (
            <Row key={`${item.id}-${item.status}`} item={item} />
          ))}
        </DoneFold>
      ) : null}

      {whenever.length > 0 ? (
        <Group id="cuando-puedas" title="Cuando puedas" tint="bg-t-morning">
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
              <Row
                key={`${item.id}-${item.status}`}
                item={{ ...item, overdue: false }}
              />
            ),
          )}
        </Group>
      ) : null}
    </>
  );
}
