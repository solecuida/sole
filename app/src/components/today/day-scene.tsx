import type { TimeOfDay } from "@/lib/today/day-plan";

const SKY: Record<TimeOfDay, string> = {
  morning: "fill-scene-sky-morning",
  afternoon: "fill-scene-sky-afternoon",
  night: "fill-scene-sky-night",
};

const MOMENT: Record<TimeOfDay, string> = {
  morning: "mañana",
  afternoon: "tarde",
  night: "noche",
};

/**
 * La cabecera del día: «Hoy», la fecha y la casa según la hora. El título de
 * la página sigue siendo el saludo («Hola, …»), en la página.
 */
export function DayScene({
  timeOfDay,
  longDate,
}: {
  timeOfDay: TimeOfDay;
  longDate: string;
}) {
  const night = timeOfDay === "night";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end overflow-hidden rounded-card bg-surface">
      <div className="flex flex-col gap-1 p-5">
        <p className="text-4xl font-extrabold leading-none tracking-tight text-fg">
          Hoy
        </p>
        <p className="text-lg text-fg-body">{longDate}</p>
        <p className="sr-only">Es de {MOMENT[timeOfDay]}.</p>
      </div>
      <svg
        viewBox="0 0 150 120"
        className="h-28 w-36"
        aria-hidden="true"
        focusable="false"
      >
        <rect className={SKY[timeOfDay]} width="150" height="120" />
        <circle
          className={night ? "fill-scene-moon" : "fill-scene-sun"}
          cx="118"
          cy="30"
          r="14"
        />
        <path
          className="fill-scene-grass"
          d="M0 100c30-9 55-8 80-3s50 5 70-2v25H0z"
        />
        <path className="fill-scene-wall" d="M32 104V66l38-28 38 28v38z" />
        <path
          className="fill-scene-roof"
          d="M22 70l48-38 48 38-7 7-41-33-41 33z"
        />
        <rect
          className="fill-scene-door"
          x="61"
          y="78"
          width="18"
          height="26"
          rx="3"
        />
        <rect
          className="fill-scene-window"
          x="40"
          y="74"
          width="15"
          height="14"
          rx="3"
        />
        <rect
          className="fill-scene-window"
          x="85"
          y="74"
          width="15"
          height="14"
          rx="3"
        />
        <path
          className="fill-scene-tree"
          d="M118 104c0-15 7-25 16-25s16 10 16 25z"
        />
      </svg>
    </div>
  );
}
