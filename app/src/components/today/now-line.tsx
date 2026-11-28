/** «Ahora, 12:40»: separa lo que ya pasó de lo que viene. */
export function NowLine({ time }: { time: string }) {
  return (
    <p className="flex items-center gap-3 text-base font-extrabold text-primary">
      <span>Ahora, {time}</span>
      <span
        aria-hidden="true"
        className="h-0.5 flex-1 rounded-pill bg-primary"
      />
    </p>
  );
}
