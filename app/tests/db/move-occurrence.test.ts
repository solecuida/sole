import { describe, expect, it } from "vitest";
import {
  adminClient,
  anonClient,
  createCircleFor,
  createTestUser,
} from "./helpers";

const admin = adminClient();

async function setup() {
  const user = await createTestUser({ consents: true });
  const circleId = await createCircleFor(user.client, "Marta");
  return { user, circleId };
}

/** Siembra un recordatorio y su ocurrencia principal (más un aviso previo) del día `day`. */
async function seed(
  circleId: string,
  userId: string,
  day: string,
  fields: { kind?: string; freq?: string; status?: string } = {},
) {
  const freq = fields.freq ?? "once";
  const rule =
    freq === "once"
      ? { freq, date: day, times: ["09:00"], startDate: day }
      : { freq, times: ["09:00"], startDate: day };
  const reminder = await admin
    .from("reminders")
    .insert({
      circle_id: circleId,
      created_by: userId,
      kind: fields.kind ?? "errand",
      title: "Trámite de prueba",
      rule,
    } as never)
    .select("id")
    .single();
  if (reminder.error || !reminder.data) {
    throw new Error(`recordatorio: ${reminder.error?.message}`);
  }
  const reminderId = reminder.data.id;
  const base = {
    reminder_id: reminderId,
    circle_id: circleId,
    due_at: `${day}T12:00:00Z`,
    event_at: `${day}T12:00:00Z`,
    local_date: day,
  };
  const main = await admin
    .from("reminder_occurrences")
    .insert({ ...base, status: fields.status ?? "pending" } as never)
    .select("id")
    .single();
  const advance = await admin
    .from("reminder_occurrences")
    .insert({
      ...base,
      kind: "advance",
      advance_days: 1,
      due_at: `${day}T10:00:00Z`,
    } as never)
    .select("id")
    .single();
  if (main.error || !main.data || advance.error || !advance.data) {
    throw new Error(
      `ocurrencia: ${main.error?.message ?? advance.error?.message}`,
    );
  }
  return { reminderId, occurrenceId: main.data.id, advanceId: advance.data.id };
}

async function ruleOf(reminderId: string) {
  const { data } = await admin
    .from("reminders")
    .select("rule")
    .eq("id", reminderId)
    .single();
  return data?.rule as { date?: string; startDate?: string };
}

async function countOccurrences(reminderId: string) {
  const { count } = await admin
    .from("reminder_occurrences")
    .select("id", { count: "exact", head: true })
    .eq("reminder_id", reminderId);
  return count;
}

describe("RPC move_occurrence_to_tomorrow", () => {
  it("la cuidadora mueve un trámite atrasado: fecha nueva y ocurrencias borradas", async () => {
    const { user, circleId } = await setup();
    const s = await seed(circleId, user.userId, "2027-03-31");

    const { data, error } = await user.client.rpc(
      "move_occurrence_to_tomorrow",
      {
        p_occurrence: s.occurrenceId,
      },
    );
    expect(error).toBeNull();
    expect(data).toBe("2027-04-01");
    expect(await ruleOf(s.reminderId)).toMatchObject({
      date: "2027-04-01",
      startDate: "2027-04-01",
    });
    expect(await countOccurrences(s.reminderId)).toBe(0);
  });

  it("un familiar también puede", async () => {
    const { user, circleId } = await setup();
    const family = await createTestUser({ consents: true });
    await admin.from("circle_members").insert({
      circle_id: circleId,
      user_id: family.userId,
      role: "family",
      display_name: "Pedro",
    });
    const s = await seed(circleId, user.userId, "2027-05-10");
    const { data, error } = await family.client.rpc(
      "move_occurrence_to_tomorrow",
      { p_occurrence: s.occurrenceId },
    );
    expect(error).toBeNull();
    expect(data).toBe("2027-05-11");
  });

  it("una persona ajena al círculo recibe 42501 (la función lee la ocurrencia sin RLS y luego revisa el rol)", async () => {
    const { user, circleId } = await setup();
    const outsider = await createTestUser({ consents: true });
    const s = await seed(circleId, user.userId, "2027-05-12");
    const { error } = await outsider.client.rpc("move_occurrence_to_tomorrow", {
      p_occurrence: s.occurrenceId,
    });
    expect(error?.code).toBe("42501");
    expect(await ruleOf(s.reminderId)).toMatchObject({ date: "2027-05-12" });
    expect(await countOccurrences(s.reminderId)).toBe(2);
  });

  it("una ocurrencia que no existe da P0002", async () => {
    const { user } = await setup();
    const { error } = await user.client.rpc("move_occurrence_to_tomorrow", {
      p_occurrence: "00000000-0000-4000-8000-000000000000",
    });
    expect(error?.code).toBe("P0002");
  });

  it("anónimo no puede ejecutarla", async () => {
    const { user, circleId } = await setup();
    const s = await seed(circleId, user.userId, "2027-05-13");
    const { error } = await anonClient().rpc("move_occurrence_to_tomorrow", {
      p_occurrence: s.occurrenceId,
    });
    expect(error).not.toBeNull();
    expect(["42501", "28000"]).toContain(error?.code);
    expect(await countOccurrences(s.reminderId)).toBe(2);
  });

  it("un remedio de una sola vez da 22023", async () => {
    const { user, circleId } = await setup();
    const s = await seed(circleId, user.userId, "2027-05-14", {
      kind: "medication",
    });
    const { error } = await user.client.rpc("move_occurrence_to_tomorrow", {
      p_occurrence: s.occurrenceId,
    });
    expect(error?.code).toBe("22023");
  });

  it("algo que se repite (diario) da 22023", async () => {
    const { user, circleId } = await setup();
    const s = await seed(circleId, user.userId, "2027-05-15", {
      freq: "daily",
    });
    const { error } = await user.client.rpc("move_occurrence_to_tomorrow", {
      p_occurrence: s.occurrenceId,
    });
    expect(error?.code).toBe("22023");
  });

  it("algo ya hecho da 22023 y no se toca", async () => {
    const { user, circleId } = await setup();
    const s = await seed(circleId, user.userId, "2027-05-16", {
      status: "done",
    });
    const { error } = await user.client.rpc("move_occurrence_to_tomorrow", {
      p_occurrence: s.occurrenceId,
    });
    expect(error?.code).toBe("22023");
    expect(await ruleOf(s.reminderId)).toMatchObject({ date: "2027-05-16" });
  });

  it("un aviso previo (advance) no se puede mover: 22023", async () => {
    const { user, circleId } = await setup();
    const s = await seed(circleId, user.userId, "2027-05-17");
    const { error } = await user.client.rpc("move_occurrence_to_tomorrow", {
      p_occurrence: s.advanceId,
    });
    expect(error?.code).toBe("22023");
  });

  it("un círculo cerrado da P0001", async () => {
    const { user, circleId } = await setup();
    const s = await seed(circleId, user.userId, "2027-05-18");
    await admin
      .from("circles")
      .update({ closed_at: new Date().toISOString(), closed_reason: "otro" })
      .eq("id", circleId);
    const { error } = await user.client.rpc("move_occurrence_to_tomorrow", {
      p_occurrence: s.occurrenceId,
    });
    expect(error?.code).toBe("P0001");
    expect(error?.details).toBe("circle_closed");
  });
});
