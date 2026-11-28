import type { OccurrenceItemData } from "@/components/today/occurrence-item";
import { type NotDoneReason, REASON_LABELS } from "@/lib/today/mark";

/** Cómo quedó un ítem: «Hecho ✓», «No se hizo · Lo rechazó», «Pospuesto hasta las 15:30». */
export function statusText(
  status: OccurrenceItemData["status"],
  item: OccurrenceItemData,
  reason: string | null,
): string | null {
  switch (status) {
    case "done":
      return "Hecho ✓";
    case "not_done": {
      const label = REASON_LABELS[reason as NotDoneReason];
      return label ? `No se hizo · ${label}` : "No se hizo";
    }
    case "snoozed":
      return item.snoozedUntil
        ? `Pospuesto hasta las ${item.snoozedUntil}`
        : "Pospuesto";
    case "skipped":
      return "No aplica";
    default:
      return null;
  }
}
