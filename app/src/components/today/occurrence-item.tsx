"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";
import { OccurrenceHeader } from "@/components/today/occurrence-header";
import { statusText } from "@/components/today/status-text";
import { Button } from "@/components/ui/button";
import { enqueueMark } from "@/lib/offline/outbox";
import {
  type MarkRequest,
  type MarkStatus,
  type NotDoneReason,
  REASON_LABELS,
  SNOOZE_OPTIONS,
  sendMark,
  sendMove,
} from "@/lib/today/mark";

export interface OccurrenceItemData {
  id: string;
  title: string;
  time: string;
  status: "pending" | "done" | "not_done" | "snoozed" | "skipped";
  overdue: boolean;
  notDoneReason: string | null;
  snoozedUntil: string | null;
  detail: string | null;
  /** Se puede pasar a mañana (de una sola vez y no es remedio). */
  movable?: boolean;
  /** Dónde, quién va, qué llevar y nota. No viene en la copia sin conexión. */
  facts?: {
    place: string | null;
    companion: string | null;
    bring: string | null;
    note: string | null;
  };
}

type Panel = "actions" | "reasons" | "snooze";

/** Avisa a la página que se guardó una marca (lo escucha MarkToast). */
export const MARKED_EVENT = "sole:marked";

export interface OccurrenceItemProps {
  item: OccurrenceItemData;
  /** El ícono del tipo de tarea, a la izquierda del título. */
  leading?: ReactNode;
  /** Etiqueta junto a la hora, por ejemplo «Importante». */
  badge?: string;
  /** Línea bajo el título, por ejemplo «Era a las 8:00». */
  note?: string;
  /** Título de la tarjeta, por ejemplo «Lo siguiente, en 40 minutos». */
  heading?: string;
  /** "next": la tarjeta verde de «Lo siguiente». */
  tone?: "default" | "next";
}

/** Un ítem de "Hoy": se resuelve con un toque y se puede corregir. */
export function OccurrenceItem({
  item,
  leading,
  badge,
  note,
  heading,
  tone = "default",
}: OccurrenceItemProps) {
  const onNext = tone === "next";
  const router = useRouter();
  const [status, setStatus] = useState(item.status);
  const [reason, setReason] = useState(item.notDoneReason);
  const [panel, setPanel] = useState<Panel>("actions");
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [queued, setQueued] = useState(false);

  const resolved = status !== "pending" && !editing;
  const overdue = item.overdue && status === "pending";

  async function mark(
    next: MarkStatus,
    extra: { reason?: NotDoneReason; snoozeMinutes?: number } = {},
  ) {
    const previous = { status, reason };
    const request: MarkRequest = {
      occurrenceId: item.id,
      status: next,
      ...extra,
      // Clave nueva por cada marca: un reintento no la duplica.
      idempotencyKey: crypto.randomUUID(),
      via: "app",
    };
    // Optimista: el cambio se ve de inmediato y se revierte si falla.
    setStatus(next);
    setReason(extra.reason ?? null);
    setPanel("actions");
    setEditing(false);
    setNotice(null);
    setQueued(false);
    setBusy(true);
    const outcome = await sendMark(request);
    setBusy(false);
    if (outcome.kind === "saved") {
      window.dispatchEvent(new Event(MARKED_EVENT));
      router.refresh();
      return;
    }
    if (outcome.kind === "offline") {
      try {
        // Sin señal: queda guardada en el teléfono con su misma clave.
        await enqueueMark(request);
        setQueued(true);
        window.dispatchEvent(new Event(MARKED_EVENT));
        return;
      } catch {
        // Sin IndexedDB (modo privado) no se puede guardar: se avisa abajo.
      }
    }
    setStatus(previous.status);
    setReason(previous.reason);
    setNotice(
      outcome.kind === "offline"
        ? "No hay conexión y no pudimos guardarlo en tu teléfono. Prueba de nuevo."
        : outcome.message,
    );
  }

  // «Mañana» solo en lo que quedó pendiente y es de una sola vez (nunca remedios).
  const canMove = Boolean(item.movable && note && overdue);

  async function moveToTomorrow() {
    setNotice(null);
    setBusy(true);
    const outcome = await sendMove(item.id);
    setBusy(false);
    if (outcome.kind === "saved") {
      window.dispatchEvent(new Event(MARKED_EVENT));
      router.refresh();
      return;
    }
    setNotice(
      outcome.kind === "offline"
        ? "Para pasarlo a mañana se necesita conexión. Prueba de nuevo."
        : outcome.message,
    );
  }

  return (
    <li
      className={
        onNext
          ? "flex flex-col gap-3 rounded-card bg-next-surface p-5 text-next-fg [--focus:var(--accent)]"
          : "flex flex-col gap-3 rounded-card border border-border bg-surface-raised p-4"
      }
    >
      <OccurrenceHeader
        item={item}
        heading={heading}
        leading={leading}
        badge={badge}
        note={note}
        onNext={onNext}
        overdue={overdue}
      />

      {resolved ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            className={`text-lg font-bold ${onNext ? "text-next-fg" : status === "done" ? "text-success" : "text-fg-muted"}`}
          >
            {statusText(status, item, reason)}
          </p>
          {status !== "skipped" ? (
            <Button
              variant={onNext ? "onNext" : "ghost"}
              aria-label={`Cambiar ${item.title}`}
              onClick={() => setEditing(true)}
            >
              Cambiar
            </Button>
          ) : null}
        </div>
      ) : null}

      {!resolved && panel === "actions" ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Button
            variant={onNext ? "accent" : "primary"}
            pending={busy}
            aria-label={`Hecho: ${item.title}`}
            onClick={() => mark("done")}
          >
            Hecho
          </Button>
          <Button
            variant={onNext ? "onNext" : "secondary"}
            aria-label={`No se hizo: ${item.title}`}
            onClick={() => setPanel("reasons")}
          >
            No se hizo
          </Button>
          <Button
            variant={onNext ? "onNext" : "secondary"}
            aria-label={`Posponer: ${item.title}`}
            onClick={() => setPanel("snooze")}
          >
            Posponer
          </Button>
          {canMove ? (
            <Button
              variant={onNext ? "onNext" : "secondary"}
              pending={busy}
              aria-label={`Pasar a mañana: ${item.title}`}
              onClick={moveToTomorrow}
            >
              Mañana
            </Button>
          ) : null}
        </div>
      ) : null}

      {!resolved && panel === "reasons" ? (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-lg font-bold">¿Qué pasó?</legend>
          {Object.entries(REASON_LABELS).map(([value, label]) => (
            <Button
              key={value}
              variant={onNext ? "onNext" : "secondary"}
              onClick={() =>
                mark("not_done", { reason: value as NotDoneReason })
              }
            >
              {label}
            </Button>
          ))}
          <Button
            variant={onNext ? "onNext" : "ghost"}
            onClick={() => setPanel("actions")}
          >
            Volver
          </Button>
        </fieldset>
      ) : null}

      {!resolved && panel === "snooze" ? (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-lg font-bold">
            ¿Cuánto lo posponemos?
          </legend>
          {SNOOZE_OPTIONS.map(({ minutes, label }) => (
            <Button
              key={minutes}
              variant={onNext ? "onNext" : "secondary"}
              onClick={() => mark("snoozed", { snoozeMinutes: minutes })}
            >
              {label}
            </Button>
          ))}
          <Button
            variant={onNext ? "onNext" : "ghost"}
            onClick={() => setPanel("actions")}
          >
            Volver
          </Button>
        </fieldset>
      ) : null}

      <div aria-live="polite">
        {queued ? (
          <p className={onNext ? "text-base" : "text-base text-fg-muted"}>
            Guardado sin conexión · se enviará cuando vuelva la señal
          </p>
        ) : null}
        {notice ? (
          <p
            className={
              onNext ? "text-base font-bold" : "text-base font-bold text-danger"
            }
          >
            {notice}
          </p>
        ) : null}
      </div>
    </li>
  );
}
