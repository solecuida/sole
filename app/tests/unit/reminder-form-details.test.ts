import { describe, expect, it } from "vitest";
import {
  defaultFormValues,
  reminderFormSchema,
  toReminderInput,
} from "@/lib/reminders/form";

const base = {
  ...defaultFormValues("2026-11-27"),
  title: "Control",
  times: ["09:00"],
  place: "  Cesfam, sala 4 ",
  companion: " Andrés ",
  bring: " Carnet ",
  note: " Llegar temprano ",
};

describe("detalles del recordatorio", () => {
  it("pasa los cuatro valores recortados en un trámite", () => {
    const input = toReminderInput({ ...base, kind: "appointment" });
    expect(input).toMatchObject({
      place: "Cesfam, sala 4",
      companion: "Andrés",
      bring: "Carnet",
      note: "Llegar temprano",
    });
  });

  it("los deja vacíos en un medicamento", () => {
    const input = toReminderInput({ ...base, kind: "medication" });
    expect(input).toMatchObject({
      place: "",
      companion: "",
      bring: "",
      note: "",
    });
  });

  it("rechaza un lugar de 161 caracteres", () => {
    const result = reminderFormSchema.safeParse({
      ...base,
      place: "a".repeat(161),
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe("El lugar es muy largo.");
  });
});
