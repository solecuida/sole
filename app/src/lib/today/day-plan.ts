// Reparte los ítems de "Hoy" en el orden del día: lo siguiente, lo que quedó
// pendiente, lo que viene más tarde, lo hecho y lo de "cuando puedas".
// Función pura: no consulta nada y recibe la hora local ya calculada.

export interface PlanItem {
  source: "reminder" | "task";
  id: string;
  importance: "important" | "normal" | "whenever";
  /** Hora local `HH:MM`, o "" en las tareas sin hora. */
  time: string;
  status: "pending" | "done" | "not_done" | "snoozed" | "skipped";
  /** Del servidor: pendiente y con su hora ya pasada. */
  overdue: boolean;
  /** Hora local `HH:MM` hasta la que está pospuesto. */
  snoozedUntil: string | null;
}

export interface DayPlan<T extends PlanItem> {
  next: T | null;
  overdue: T[];
  later: T[];
  done: T[];
  whenever: T[];
}

export type TimeOfDay = "morning" | "afternoon" | "night";

const RESOLVED = new Set<PlanItem["status"]>(["done", "not_done", "skipped"]);

/** La hora que cuenta: la del pospuesto, si lo está; si no, la suya. */
export function effectiveTime(item: PlanItem): string {
  return item.status === "snoozed" && item.snoozedUntil
    ? item.snoozedUntil
    : item.time;
}

function minutes(time: string): number {
  const [hours, mins] = time.split(":").map(Number);
  return hours * 60 + mins;
}

// sort es estable: a la misma hora se respeta el orden recibido.
function byTime<T extends PlanItem>(items: T[]): T[] {
  return [...items].sort((a, b) =>
    effectiveTime(a).localeCompare(effectiveTime(b)),
  );
}

export function planDay<T extends PlanItem>(
  items: T[],
  nowLocal: string,
): DayPlan<T> {
  const done: T[] = [];
  const whenever: T[] = [];
  const overdue: T[] = [];
  const coming: T[] = [];

  for (const item of items) {
    if (RESOLVED.has(item.status)) {
      done.push(item);
    } else if (item.source === "task" || item.importance === "whenever") {
      whenever.push(item);
    } else if (
      item.status === "pending" ? item.overdue : effectiveTime(item) < nowLocal
    ) {
      overdue.push(item);
    } else {
      coming.push(item);
    }
  }

  const [next = null, ...later] = byTime(coming);
  return {
    next,
    overdue: byTime(overdue),
    later,
    done: byTime(done),
    whenever,
  };
}

export function timeOfDay(nowLocal: string): TimeOfDay {
  const hour = Number(nowLocal.slice(0, 2));
  if (hour >= 5 && hour < 12) {
    return "morning";
  }
  if (hour >= 12 && hour < 20) {
    return "afternoon";
  }
  return "night";
}

/** «ahora», «en 40 minutos» o «a las 16:30». */
export function relativeTime(time: string, nowLocal: string): string {
  const diff = minutes(time) - minutes(nowLocal);
  if (diff <= 0) {
    return "ahora";
  }
  if (diff === 1) {
    return "en 1 minuto";
  }
  if (diff < 60) {
    return `en ${diff} minutos`;
  }
  return `a las ${time}`;
}
