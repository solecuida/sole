import { describe, expect, it, vi } from "vitest";
import { sendMove } from "@/lib/today/mark";

const ID = "6f1d2c3b-4a5e-4f60-9a7b-8c9d0e1f2a3b";

describe("sendMove", () => {
  it("envía el ítem a /api/occurrences/move y avisa que quedó guardado", async () => {
    const fetchFn = vi.fn(async () => new Response("{}", { status: 200 }));
    expect(await sendMove(ID, fetchFn)).toEqual({ kind: "saved" });
    expect(fetchFn).toHaveBeenCalledWith(
      "/api/occurrences/move",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ occurrenceId: ID }),
      }),
    );
  });

  it("sin red responde «offline»", async () => {
    const fetchFn = vi.fn(async () => {
      throw new TypeError("sin red");
    });
    expect(await sendMove(ID, fetchFn)).toEqual({ kind: "offline" });
  });

  it("muestra el mensaje del servidor cuando no se puede mover", async () => {
    const fetchFn = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            error: { message: "Esto no se puede pasar a mañana." },
          }),
          { status: 422 },
        ),
    );
    expect(await sendMove(ID, fetchFn)).toEqual({
      kind: "error",
      status: 422,
      message: "Esto no se puede pasar a mañana.",
    });
  });
});
