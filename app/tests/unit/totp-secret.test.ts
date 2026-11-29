import { describe, expect, it } from "vitest";
import { groupSecret, normalizeSecret } from "@/lib/admin/totp-secret";

describe("clave del autenticador", () => {
  it("agrupa de a 4 caracteres", () => {
    expect(groupSecret("ABCDEFGHIJKLMNOP")).toBe("ABCD EFGH IJKL MNOP");
  });
  it("deja el último grupo corto sin espacio final", () => {
    expect(groupSecret("ABCDEFGHIJ")).toBe("ABCD EFGH IJ");
  });
  it("no agrupa dos veces ni deja espacios sueltos", () => {
    expect(groupSecret("abcd efgh")).toBe("ABCD EFGH");
    expect(groupSecret("")).toBe("");
  });
  it("normaliza a la clave sin espacios", () => {
    expect(normalizeSecret("abcd efgh-ijkl")).toBe("ABCDEFGHIJKL");
  });
});
