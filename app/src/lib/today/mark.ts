// Forma de una marca ("Hecho", "No se hizo", "Posponer") tal como viaja a
// POST /api/occurrences/mark. La comparten "Hoy" y la cola sin conexión.

export type MarkStatus = "done" | "not_done" | "snoozed";
export type NotDoneReason = "rechazo" | "no_habia" | "otro";

export interface MarkRequest {
  occurrenceId: string;
  status: MarkStatus;
  reason?: NotDoneReason;
  snoozeMinutes?: number;
  idempotencyKey: string;
  via: "app" | "push" | "offline_sync";
}

export const REASON_LABELS: Record<NotDoneReason, string> = {
  rechazo: "Lo rechazó",
  no_habia: "No había",
  otro: "Otro",
};

export const SNOOZE_OPTIONS = [
  { minutes: 30, label: "30 minutos" },
  { minutes: 60, label: "1 hora" },
  { minutes: 120, label: "2 horas" },
] as const;

export type MarkOutcome =
  | { kind: "saved" }
  /** Sin red: quien llama decide si la guarda para después. */
  | { kind: "offline" }
  | { kind: "error"; status: number; message: string };

/** Envía una marca. Nunca lanza. */
async function post(
  url: string,
  body: unknown,
  fetchFn: typeof fetch,
): Promise<MarkOutcome> {
  let response: Response;
  try {
    response = await fetchFn(url, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return { kind: "offline" };
  }
  if (response.ok) {
    return { kind: "saved" };
  }
  let message = "No pudimos guardar. Prueba de nuevo.";
  try {
    const json = await response.json();
    if (typeof json?.error?.message === "string") {
      message = json.error.message;
    }
  } catch {
    // Respuesta sin cuerpo JSON: se usa el mensaje por defecto.
  }
  return { kind: "error", status: response.status, message };
}

export function sendMark(
  mark: MarkRequest,
  fetchFn: typeof fetch = fetch,
): Promise<MarkOutcome> {
  return post("/api/occurrences/mark", mark, fetchFn);
}

/**
 * «Mañana»: pasa al día siguiente algo de una sola vez que quedó pendiente.
 * Nunca se ofrece en remedios ni en lo que se repite (lo revisa la base).
 */
export function sendMove(
  occurrenceId: string,
  fetchFn: typeof fetch = fetch,
): Promise<MarkOutcome> {
  return post("/api/occurrences/move", { occurrenceId }, fetchFn);
}
