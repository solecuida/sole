import { z } from "zod";
import { createSupabaseRouteClient } from "@/lib/supabase/server";
import { getSessionUserId } from "@/server/auth/session";
import { type ApiErrorCode, apiError, apiOk, readJson } from "@/server/http";

export const dynamic = "force-dynamic";

const bodySchema = z.object({ occurrenceId: z.uuid() });

/** Códigos de Postgres que lanza `move_occurrence_to_tomorrow` → código de la API. */
const RPC_ERRORS: Record<string, ApiErrorCode> = {
  "28000": "unauthorized",
  "42501": "forbidden",
  P0002: "not_found",
  P0001: "conflict",
  "22023": "validation_failed",
};

const MESSAGES: Partial<Record<ApiErrorCode, string>> = {
  forbidden: "No puedes cambiar ítems de este círculo.",
  not_found: "No encontramos ese ítem. Puede que ya no exista.",
  validation_failed:
    "Esto no se puede pasar a mañana. Puedes marcarlo como hecho o no hecho.",
};

// «Mañana»: pasa al día siguiente algo de una sola vez que quedó pendiente.
// La base revisa quién puede y qué se puede mover (nunca remedios ni lo que se repite).
export async function POST(request: Request): Promise<Response> {
  const supabase = createSupabaseRouteClient(request);
  const userId = await getSessionUserId(supabase);
  if (!userId) {
    return apiError("unauthorized");
  }
  const parsed = bodySchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return apiError("validation_failed");
  }

  const { data, error } = await supabase.rpc("move_occurrence_to_tomorrow", {
    p_occurrence: parsed.data.occurrenceId,
  });
  if (error || !data) {
    const code = RPC_ERRORS[error?.code ?? ""] ?? "internal";
    return apiError(code, MESSAGES[code]);
  }
  return apiOk({ date: data });
}
