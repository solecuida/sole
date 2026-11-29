interface Count {
  done: number;
  total: number;
}

interface DayCount extends Count {
  date: string;
}

interface DayCloseProps {
  day: Count;
  week: Count & { days: DayCount[] };
  today: string;
}

const DAY_NAMES = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];
const DAY_INITIALS = ["L", "M", "M", "J", "V", "S", "D"];

const RING_RADIUS = 31.5;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

function ratio(count: Count): number {
  if (count.total <= 0) return 0;
  return Math.min(1, Math.max(0, count.done / count.total));
}

function daySummary(name: string, d: DayCount): string {
  return d.total === 0
    ? `${name}: sin tareas`
    : `${name}: ${d.done} de ${d.total}`;
}

export function DayClose({ day, week, today }: DayCloseProps) {
  if (day.total === 0 && week.total === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-card bg-surface p-5 flex items-center gap-4">
        <svg
          width="72"
          height="72"
          viewBox="0 0 72 72"
          aria-hidden="true"
          className="shrink-0"
        >
          <g transform="rotate(-90 36 36)" fill="none" strokeWidth="9">
            <circle
              cx="36"
              cy="36"
              r={RING_RADIUS}
              className="stroke-surface-raised"
            />
            <circle
              cx="36"
              cy="36"
              r={RING_RADIUS}
              className="stroke-success"
              strokeLinecap="round"
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={RING_LENGTH * (1 - ratio(day))}
            />
          </g>
        </svg>
        <div>
          <p className="text-xl text-fg">
            <strong className="font-extrabold">
              Vas {day.done} de {day.total} hoy.
            </strong>
          </p>
          <p className="text-fg-muted">Lo hecho cuenta.</p>
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-bold">Esta semana</h2>
        <p className="text-fg-muted" aria-hidden="true">
          {week.done} de {week.total} hechas
        </p>
        <p className="sr-only">
          Esta semana: {week.done} de {week.total}.
        </p>
      </div>

      <ul
        aria-label="Lo hecho cada día de esta semana"
        className="grid grid-cols-7 gap-2 items-end"
      >
        {week.days.map((d, i) => {
          const isToday = d.date === today;
          const isFutureEmpty = d.total === 0 && d.date > today;
          const barClass = isFutureEmpty
            ? "border-2 border-dashed border-border bg-transparent"
            : "bg-surface-raised";
          return (
            <li key={d.date} className="flex flex-col items-center gap-1">
              <span className="sr-only">
                {daySummary(DAY_NAMES[i] ?? "", d)}
              </span>
              <span
                className="text-xs font-extrabold tabular-nums h-4"
                aria-hidden="true"
              >
                {d.total > 0 ? `${d.done}/${d.total}` : ""}
              </span>
              <div
                aria-hidden="true"
                className={`relative h-[88px] w-full overflow-hidden rounded-[10px] ${barClass} ${
                  isToday
                    ? "outline outline-2 outline-offset-2 outline-primary"
                    : ""
                }`}
              >
                {d.total > 0 ? (
                  <div
                    className="absolute inset-x-0 bottom-0 bg-success"
                    style={{ height: `${Math.round(ratio(d) * 100)}%` }}
                  />
                ) : null}
              </div>
              <span
                aria-hidden="true"
                className={`text-sm font-bold ${isToday ? "text-primary" : "text-fg-muted"}`}
              >
                {DAY_INITIALS[i]}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
