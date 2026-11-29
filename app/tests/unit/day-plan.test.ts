import { describe, expect, it } from "vitest";
import {
  effectiveTime,
  type PlanItem,
  planDay,
  relativeTime,
  timeOfDay,
} from "@/lib/today/day-plan";

let seq = 0;
function item(overrides: Partial<PlanItem> = {}): PlanItem {
  seq += 1;
  return {
    source: "reminder",
    id: `i${seq}`,
    importance: "normal",
    time: "08:00",
    status: "pending",
    overdue: false,
    snoozedUntil: null,
    ...overrides,
  };
}

const ids = (items: PlanItem[]) => items.map((entry) => entry.id);

describe("planDay", () => {
  it("antes del primer ítem: lo primero es «Lo siguiente» y el resto «Más tarde»", () => {
    const a = item({ id: "a", time: "08:00" });
    const b = item({ id: "b", time: "13:00", importance: "important" });
    const c = item({ id: "c", time: "20:00" });
    const plan = planDay([c, a, b], "06:30");
    expect(plan.next?.id).toBe("a");
    expect(ids(plan.later)).toEqual(["b", "c"]);
    expect(plan.overdue).toEqual([]);
    expect(plan.done).toEqual([]);
    expect(plan.whenever).toEqual([]);
  });

  it("a media mañana: lo atrasado va aparte, también lo pospuesto a una hora que ya pasó", () => {
    const late = item({ id: "late", time: "08:00", overdue: true });
    const snoozedPast = item({
      id: "snoozed-past",
      time: "09:00",
      status: "snoozed",
      snoozedUntil: "10:00",
    });
    const coming = item({ id: "coming", time: "12:00" });
    const plan = planDay([coming, snoozedPast, late], "11:20");
    expect(ids(plan.overdue)).toEqual(["late", "snoozed-past"]);
    expect(plan.next?.id).toBe("coming");
    expect(plan.later).toEqual([]);
  });

  it("lo pospuesto a una hora futura se ordena por esa hora", () => {
    const snoozed = item({
      id: "snoozed",
      time: "09:00",
      status: "snoozed",
      snoozedUntil: "15:30",
    });
    const lunch = item({ id: "lunch", time: "13:00" });
    const walk = item({ id: "walk", time: "17:00" });
    const plan = planDay([walk, snoozed, lunch], "11:00");
    expect(plan.next?.id).toBe("lunch");
    expect(ids(plan.later)).toEqual(["snoozed", "walk"]);
    expect(effectiveTime(snoozed)).toBe("15:30");
  });

  it("de noche con todo resuelto: no hay «Lo siguiente» y lo hecho va en orden de hora", () => {
    const night = item({ id: "night", time: "21:00", status: "done" });
    const morning = item({ id: "morning", time: "08:00", status: "not_done" });
    const skipped = item({ id: "skipped", time: "12:00", status: "skipped" });
    const plan = planDay([night, morning, skipped], "22:00");
    expect(plan.next).toBeNull();
    expect(ids(plan.done)).toEqual(["morning", "skipped", "night"]);
    expect(plan.overdue).toEqual([]);
    expect(plan.later).toEqual([]);
  });

  it("un día vacío no tiene nada", () => {
    expect(planDay([], "10:00")).toEqual({
      next: null,
      overdue: [],
      later: [],
      done: [],
      whenever: [],
    });
  });

  it("las tareas y lo de «Cuando puedas» van a su bandeja, salvo lo ya hecho", () => {
    const task = item({
      id: "task",
      source: "task",
      time: "",
      importance: "whenever",
    });
    const walk = item({ id: "walk", importance: "whenever", time: "09:00" });
    const snoozedWalk = item({
      id: "snoozed-walk",
      importance: "whenever",
      status: "snoozed",
      snoozedUntil: "10:00",
    });
    const doneWalk = item({
      id: "done-walk",
      importance: "whenever",
      status: "done",
    });
    const plan = planDay([task, walk, snoozedWalk, doneWalk], "12:00");
    expect(ids(plan.whenever)).toEqual(["task", "walk", "snoozed-walk"]);
    expect(ids(plan.done)).toEqual(["done-walk"]);
    expect(plan.next).toBeNull();
    expect(plan.overdue).toEqual([]);
  });

  it("dos ítems a la misma hora mantienen el orden recibido", () => {
    const first = item({ id: "first", time: "09:00" });
    const second = item({ id: "second", time: "09:00" });
    const plan = planDay([first, second], "08:00");
    expect(plan.next?.id).toBe("first");
    expect(ids(plan.later)).toEqual(["second"]);
  });

  it("lo que vence justo ahora es «Lo siguiente», no atrasado", () => {
    const now = item({ id: "now", time: "10:00" });
    const plan = planDay([now], "10:00");
    expect(plan.next?.id).toBe("now");
    expect(plan.overdue).toEqual([]);
  });
});

describe("timeOfDay", () => {
  it.each([
    ["04:59", "night"],
    ["05:00", "morning"],
    ["11:59", "morning"],
    ["12:00", "afternoon"],
    ["19:59", "afternoon"],
    ["20:00", "night"],
    ["00:00", "night"],
  ] as const)("%s es %s", (time, expected) => {
    expect(timeOfDay(time)).toBe(expected);
  });
});

describe("relativeTime", () => {
  it.each([
    ["10:00", "10:00", "ahora"],
    ["10:00", "10:30", "ahora"],
    ["10:01", "10:00", "en 1 minuto"],
    ["10:40", "10:00", "en 40 minutos"],
    ["10:59", "10:00", "en 59 minutos"],
    ["11:00", "10:00", "a las 11:00"],
    ["16:30", "10:00", "a las 16:30"],
  ] as const)("%s visto a las %s es «%s»", (time, now, expected) => {
    expect(relativeTime(time, now)).toBe(expected);
  });
});
