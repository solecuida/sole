"use client";

import { useEffect, useState } from "react";
import { MARKED_EVENT } from "@/components/today/occurrence-item";

/**
 * Al marcar algo, la tarea se va a «Hecho hoy». Este aviso confirma que quedó
 * anotada, también para quien usa lector de pantalla.
 */
export function MarkToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      setVisible(true);
      clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), 4000);
    };
    window.addEventListener(MARKED_EVENT, show);
    return () => {
      window.removeEventListener(MARKED_EVENT, show);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div role="status" aria-live="polite">
      {visible ? (
        <p className="rounded-card bg-success-bg p-4 text-lg font-bold text-success">
          Listo, quedó anotado.
        </p>
      ) : null}
    </div>
  );
}
