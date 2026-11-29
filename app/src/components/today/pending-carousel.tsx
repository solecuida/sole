"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

/**
 * Las tareas pendientes como tarjetas que se pasan hacia el lado. Arriba, un
 * número por tarjeta para saltar a ella, y flechas para quien no desliza o usa
 * teclado. Cada tarjeta es un <li> (lo pone OccurrenceItem).
 */
export function PendingCarousel({
  count,
  children,
}: {
  count: number;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  // Al marcar una tarjeta, sale del carrusel: el índice no puede quedar fuera.
  useEffect(() => {
    setCurrent((index) => Math.min(index, Math.max(count - 1, 0)));
  }, [count]);

  const onScroll = useCallback(() => {
    const list = track.current;
    if (!list) {
      return;
    }
    const cards = Array.from(list.children) as HTMLElement[];
    const left = list.scrollLeft;
    let nearest = 0;
    for (const [index, card] of cards.entries()) {
      const distance = Math.abs(card.offsetLeft - list.offsetLeft - left);
      const best = Math.abs(cards[nearest].offsetLeft - list.offsetLeft - left);
      if (distance < best) {
        nearest = index;
      }
    }
    setCurrent(nearest);
  }, []);

  function go(index: number) {
    const list = track.current;
    const card = list?.children[index] as HTMLElement | undefined;
    if (!list || !card) {
      return;
    }
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    list.scrollTo({
      left: card.offsetLeft - list.offsetLeft,
      behavior: smooth ? "smooth" : "auto",
    });
    setCurrent(index);
  }

  const arrow =
    "inline-flex size-12 items-center justify-center rounded-pill border-2 border-border-strong bg-surface-raised text-fg disabled:opacity-40";

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      {count > 1 ? (
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={arrow}
            aria-label="Tarjeta anterior"
            disabled={current === 0}
            onClick={() => go(current - 1)}
          >
            <ChevronLeft aria-hidden="true" className="size-6" />
          </button>
          <ol className="flex flex-1 flex-wrap justify-center gap-2">
            {Array.from({ length: count }, (_, i) => i).map((index) => (
              <li key={index}>
                <button
                  type="button"
                  aria-label={`Tarjeta ${index + 1} de ${count}`}
                  aria-current={index === current ? "true" : undefined}
                  onClick={() => go(index)}
                  className="inline-flex size-12 items-center justify-center rounded-pill border-2 border-border-strong bg-surface-raised text-lg font-bold text-fg aria-[current=true]:border-primary aria-[current=true]:bg-primary aria-[current=true]:text-primary-fg"
                >
                  {index + 1}
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            className={arrow}
            aria-label="Tarjeta siguiente"
            disabled={current >= count - 1}
            onClick={() => go(current + 1)}
          >
            <ChevronRight aria-hidden="true" className="size-6" />
          </button>
        </div>
      ) : null}
      <ul
        ref={track}
        onScroll={onScroll}
        className="flex w-full min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [&>li]:relative [&>li]:w-full [&>li]:shrink-0 [&>li]:snap-start"
      >
        {children}
      </ul>
    </div>
  );
}
