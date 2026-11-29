import {
  CalendarCheck,
  Circle,
  FileText,
  Footprints,
  type LucideIcon,
  Pill,
  Soup,
  Star,
} from "lucide-react";
import { KIND_LABELS } from "@/lib/reminders/labels";
import type { Database } from "@/lib/supabase/database.types";

type Kind = Database["public"]["Enums"]["reminder_kind"];

const ICONS: Record<Kind, { icon: LucideIcon; tint: string }> = {
  medication: { icon: Pill, tint: "bg-t-lime" },
  food: { icon: Soup, tint: "bg-t-peach" },
  activity: { icon: Footprints, tint: "bg-t-sand" },
  appointment: { icon: CalendarCheck, tint: "bg-t-blue" },
  errand: { icon: FileText, tint: "bg-t-lilac" },
  important_date: { icon: Star, tint: "bg-t-sand" },
  custom: { icon: Circle, tint: "bg-surface border border-border" },
};

/** El ícono de un tipo de tarea en su color. El tipo se anuncia como texto. */
export function KindIcon({
  kind,
  size = "md",
}: {
  kind: Kind;
  size?: "md" | "lg";
}) {
  const { icon: Icon, tint } = ICONS[kind];
  const box = size === "lg" ? "size-12 rounded-[14px]" : "size-10 rounded-xl";
  return (
    <span className={`grid shrink-0 place-items-center text-fg ${box} ${tint}`}>
      <Icon
        aria-hidden="true"
        className={size === "lg" ? "size-6" : "size-5"}
      />
      <span className="sr-only">{KIND_LABELS[kind]}</span>
    </span>
  );
}
