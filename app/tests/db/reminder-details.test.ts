import { beforeAll, describe, expect, it } from "vitest";
import {
  adminClient,
  createCircleFor,
  createTestUser,
  type TestUser,
} from "./helpers";

const RULE = { freq: "daily", times: ["08:00"], startDate: "2026-11-27" };
const DETAILS = {
  place_enc: "v1.lugar",
  companion_enc: "v1.acompanante",
  bring_enc: "v1.llevar",
  note_enc: "v1.nota",
};
type DetailColumn = keyof typeof DETAILS;

let caregiver: TestUser;
let family: TestUser;
let stranger: TestUser;
let circleId: string;
let reminderId: string;

beforeAll(async () => {
  [caregiver, family, stranger] = await Promise.all([
    createTestUser({ consents: true }),
    createTestUser({ consents: true }),
    createTestUser({ consents: true }),
  ]);
  circleId = await createCircleFor(caregiver.client, "Marta");
  await createCircleFor(stranger.client, "Otra");
  const member = await adminClient().from("circle_members").insert({
    circle_id: circleId,
    user_id: family.userId,
    role: "family",
    display_name: "Pedro",
  });
  expect(member.error).toBeNull();
});

describe("detalle cifrado de recordatorios", () => {
  it("la cuidadora inserta los cuatro campos", async () => {
    const { data, error } = await caregiver.client
      .from("reminders")
      .insert({
        circle_id: circleId,
        created_by: caregiver.userId,
        kind: "appointment",
        title: "Control",
        rule: RULE,
        ...DETAILS,
      })
      .select("id, place_enc, companion_enc, bring_enc, note_enc")
      .single();
    expect(error).toBeNull();
    expect(data).toMatchObject(DETAILS);
    reminderId = data?.id ?? "";
  });

  it("la cuidadora actualiza los cuatro campos", async () => {
    const next = {
      place_enc: "v1.otro-lugar",
      companion_enc: "v2.otra-persona",
      bring_enc: "v1.otra-cosa",
      note_enc: "v1.otra-nota",
    };
    const { data, error } = await caregiver.client
      .from("reminders")
      .update(next)
      .eq("id", reminderId)
      .select("place_enc, companion_enc, bring_enc, note_enc");
    expect(error).toBeNull();
    expect(data).toEqual([next]);
  });

  it("rechaza un valor sin el prefijo v<n>.", async () => {
    for (const column of Object.keys(DETAILS) as DetailColumn[]) {
      const upd = await caregiver.client
        .from("reminders")
        .update({ ...DETAILS, [column]: "texto plano" })
        .eq("id", reminderId);
      expect(upd.error?.code).toBe("23514");
      const ins = await caregiver.client.from("reminders").insert({
        circle_id: circleId,
        created_by: caregiver.userId,
        kind: "activity",
        title: "Paseo",
        rule: RULE,
        ...DETAILS,
        [column]: "texto plano",
      });
      expect(ins.error?.code).toBe("23514");
    }
  });

  it("un familiar las lee, pero no las puede actualizar", async () => {
    const read = await family.client
      .from("reminders")
      .select("place_enc, note_enc")
      .eq("id", reminderId)
      .single();
    expect(read.data).toEqual({
      place_enc: "v1.otro-lugar",
      note_enc: "v1.otra-nota",
    });

    const upd = await family.client
      .from("reminders")
      .update({ place_enc: "v1.hackeado" })
      .eq("id", reminderId)
      .select("id");
    expect(upd.data ?? []).toEqual([]);
    const after = await adminClient()
      .from("reminders")
      .select("place_enc")
      .eq("id", reminderId)
      .single();
    expect(after.data?.place_enc).toBe("v1.otro-lugar");
  });

  it("una persona ajena no ve el recordatorio", async () => {
    const read = await stranger.client
      .from("reminders")
      .select("id, place_enc")
      .eq("id", reminderId);
    expect(read.error).toBeNull();
    expect(read.data).toEqual([]);
  });
});
