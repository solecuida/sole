# Hoy por hora — plan de implementación

> **Para agentes:** se ejecuta tarea por tarea, con la compuerta del proyecto al final. Los pasos usan casillas (`- [ ]`).

**Objetivo:** que «Hoy» muestre el día en orden de hora, con «Lo siguiente», «Quedó pendiente», «Más tarde», «Hecho hoy» plegado y «Cuando puedas», con íconos por tipo, la casa según la hora y botones de píldora en toda la app.

**Arquitectura:** una función pura (`src/lib/today/day-plan.ts`) reparte los `TodayItem` que ya entrega `getToday` en grupos; la página los dibuja con componentes pequeños. Los botones y su lógica siguen en `OccurrenceItem`, que solo gana props opcionales de presentación.

**Stack:** Next.js 16 (App Router), Tailwind 4, lucide-react (ya instalado), Vitest, Playwright.

## Restricciones globales

- Diseño: `docs/superpowers/specs/2026-11-27-hoy-por-hora-design.md` y `design.md`.
- Un componente por archivo, máximo 300 líneas; `"use client"` solo en hojas con estado.
- Colores solo por token (prueba `design-system.test.ts`: ningún hex fuera de `globals.css` y `tokens.ts`).
- Texto en español de Chile, tuteo, sin reproches ni rojo para lo atrasado.
- Sin dependencias nuevas.
- No cambia la forma de la copia sin conexión (`OfflineSync`) ni la página `~offline`.
- Compuerta: `pnpm -C app typecheck && pnpm -C app lint && pnpm -C app test`, más `pnpm -C app test:e2e tests/e2e/today.spec.ts tests/e2e/a11y.spec.ts tests/e2e/offline-reload.spec.ts`.

---

### Tarea 1: `planDay`, `timeOfDay` y `relativeTime`

**Archivos:**
- Crear: `app/src/lib/today/day-plan.ts`
- Prueba: `app/tests/unit/day-plan.test.ts`

**Interfaces que produce:**
```ts
export interface PlanItem {
  source: "reminder" | "task";
  id: string;
  importance: "important" | "normal" | "whenever";
  time: string;            // "HH:MM" o "" (tareas)
  status: "pending" | "done" | "not_done" | "snoozed" | "skipped";
  overdue: boolean;        // del servidor: pendiente con hora ya pasada
  snoozedUntil: string | null; // "HH:MM"
}
export interface DayPlan<T extends PlanItem> {
  next: T | null; overdue: T[]; later: T[]; done: T[]; whenever: T[];
}
export function effectiveTime(item: PlanItem): string;
export function planDay<T extends PlanItem>(items: T[], nowLocal: string): DayPlan<T>;
export type TimeOfDay = "morning" | "afternoon" | "night";
export function timeOfDay(nowLocal: string): TimeOfDay;
export function relativeTime(time: string, nowLocal: string): string;
```

Reglas:
- `done`: estado `done`, `not_done` o `skipped` (de cualquier importancia), en orden de hora.
- `whenever`: tareas (`source === "task"`) y recordatorios `whenever` pendientes o pospuestos, en el orden recibido.
- Pendientes con hora (`pending` o `snoozed`, no `whenever`), por hora efectiva (`snoozedUntil` si está pospuesto; si no, `time`):
  - `overdue` si `status === "pending"` y `item.overdue`, o si `status === "snoozed"` y su hora efectiva es menor que `nowLocal`.
  - El primero que no está atrasado es `next`; el resto va a `later`.
- `timeOfDay`: 05:00 a 11:59 mañana; 12:00 a 19:59 tarde; el resto, noche.
- `relativeTime`: diferencia ≤ 0 → «ahora»; 1 → «en 1 minuto»; menos de 60 → «en N minutos»; si no, «a las HH:MM».

- [ ] **Paso 1: prueba que falla** — `tests/unit/day-plan.test.ts` con casos: antes del primer ítem (todo en `next`/`later`, nada atrasado), media mañana con un atrasado y un pospuesto a una hora pasada (ambos en `overdue`), pospuesto a una hora futura (en `later`, ordenado por `snoozedUntil`), noche con todo hecho (`next` null, todo en `done` ordenado), día vacío, solo tareas (todo en `whenever`), dos ítems a la misma hora (orden estable), y `timeOfDay`/`relativeTime` en sus bordes (04:59, 05:00, 11:59, 12:00, 19:59, 20:00; 0, 1, 40 y 60 minutos).
- [ ] **Paso 2:** `pnpm -C app test tests/unit/day-plan.test.ts` → falla (módulo no existe).
- [ ] **Paso 3:** implementar `day-plan.ts` según las reglas.
- [ ] **Paso 4:** la prueba pasa.

### Tarea 2: tokens de la casa y píldoras

**Archivos:**
- Modificar: `app/src/app/globals.css`, `app/src/lib/design/tokens.ts`, `app/tests/unit/design-system.test.ts` (solo si hace falta para tokens nuevos), `app/src/components/ui/button.tsx`, y cada archivo con `rounded-control` en un botón o en un enlace con forma de botón.

**Produce:** tokens `sceneSkyMorning`, `sceneSkyAfternoon`, `sceneSkyNight`, `sceneSun`, `sceneMoon`, `sceneRoof`, `sceneWall`, `sceneWindow`, `sceneGrass`, `sceneTree`, `sceneDoor` (→ `--scene-…`, clases `fill-scene-…`), y `--radius-pill: 999px` con `--radius-pill` en `@theme` (`rounded-pill`).

- [ ] **Paso 1:** agregar los tokens de la casa en claro y oscuro (mismos hex en `globals.css` y `tokens.ts`; valores en la tabla de abajo) y mapearlos a `--color-scene-*` en `@theme`.
- [ ] **Paso 2:** agregar `--radius-pill` y cambiar `rounded-control` por `rounded-pill` en `Button` y en los enlaces o botones con forma de botón (`inline-flex min-h-12 … justify-center` o `items-center` con `border-2` y `font-bold`). No cambian: campos, casillas, tarjetas de elección (`cursor-pointer … gap-3`), `mfa-form` ni `skip-link`.
- [ ] **Paso 3:** `pnpm -C app test tests/unit/design-system.test.ts` pasa.

| Token | Claro | Oscuro |
|---|---|---|
| `--scene-sky-morning` | `#c7e7f7` | `#223b4a` |
| `--scene-sky-afternoon` | `#ffdfd0` | `#4a3127` |
| `--scene-sky-night` | `#1f2d4c` | `#1f2d4c` |
| `--scene-sun` | `#f7cc4b` | `#edbb64` |
| `--scene-moon` | `#ede5c7` | `#ede5c7` |
| `--scene-roof` | `#b36139` | `#77432b` |
| `--scene-wall` | `#ffffff` | `#3f4b44` |
| `--scene-window` | `#f6d476` | `#f1c45e` |
| `--scene-grass` | `#a4d76a` | `#1f4127` |
| `--scene-tree` | `#15632f` | `#397949` |
| `--scene-door` | `#004b2a` | `#0c2518` |

La casa es decorativa (`aria-hidden`); no lleva pares de contraste de texto.

### Tarea 3: componentes de Hoy

**Archivos (crear, en `app/src/components/today/`):** `kind-icon.tsx`, `day-scene.tsx`, `now-line.tsx`, `next-up.tsx`, `done-fold.tsx`, `mark-toast.tsx`. **Modificar:** `occurrence-item.tsx`.

**Consume:** `TimeOfDay`, `relativeTime` (tarea 1); tokens (tarea 2); `KIND_LABELS`, `IMPORTANCE_LABELS` de `@/lib/reminders/labels`.

- `KindIcon({ kind, size })`: ícono de lucide (`Pill`, `Soup`, `Footprints`, `CalendarCheck`, `FileText`, `Star`, `Circle`) en un cuadrado redondeado con su tinte (`bg-t-lime`, etc.), `aria-hidden`, más `<span className="sr-only">` con `KIND_LABELS[kind]`.
- `DaySceneHeader({ timeOfDay, longDate })`: `<h1>Hoy</h1>`, la fecha y la casa (SVG con clases `fill-scene-*`; cielo según `timeOfDay`; sol de día, luna de noche), en un bloque `rounded-card`.
- `NowLine({ time })`: «Ahora, 12:40» en `text-primary font-bold` con una línea `bg-primary` que llena el resto.
- `NextUp({ children, label })`: sección `aria-labelledby` con `<h2>Lo siguiente</h2>`, `label` («en 40 minutos»), y el `OccurrenceItem` en variante `tone="primary"`.
- `DoneFold({ count, children })`: `<details>` con `<summary>` «Hecho hoy (n)», mínimo 48 px de alto.
- `MarkToast()`: cliente. Escucha el evento `window` `"sole:marked"` y muestra «Listo, quedó anotado.» en `role="status"` durante 4 s.
- `OccurrenceItem`: props opcionales nuevas `leading?: ReactNode` (el ícono), `badge?: string` («Importante»), `tone?: "default" | "primary"`, `note?: string` («Era a las 8:00»). Al guardar una marca (`outcome.kind === "saved"` o en cola) despacha `window.dispatchEvent(new Event("sole:marked"))`. La etiqueta «Atrasado» se quita: lo atrasado ya está en su bandeja. Sin cambios de lógica.

- [ ] **Paso 1:** crear los componentes y adaptar `OccurrenceItem`.
- [ ] **Paso 2:** `pnpm -C app typecheck && pnpm -C app lint`.

### Tarea 4: la página Hoy y sus pruebas de navegador

**Archivos:** modificar `app/src/app/(app)/hoy/page.tsx` y `app/tests/e2e/today.spec.ts`.

- [ ] **Paso 1:** en la página, aplanar `today.groups` en una lista, calcular `nowLocal` con la zona del círculo (`format(new TZDate(now, tz), "HH:mm")`), llamar a `planDay` y dibujar, en orden: selector de persona, saludo, `DaySceneHeader`, avisos (bienvenida, avisos desactivados), `NowLine`, `NextUp`, «Quedó pendiente», «Más tarde», `DoneFold`, «Cuando puedas», `MarkToast`, y lo de siempre (avance, próximos días, consejo, encuesta). Cada sección con `aria-labelledby` y su `<h2>`. Si queda sobre 300 líneas, mover «Próximos días» y el avance a `components/today/day-extras.tsx`.
- [ ] **Paso 2:** en `today.spec.ts`, el primer caso pasa a esperar los encabezados «Quedó pendiente» y «Cuando puedas» y la etiqueta «Importante» en el remedio; después de marcar «Hecho» y «No se hizo», espera «Listo, quedó anotado.», abre «Hecho hoy» y comprueba ahí «Hecho ✓» y «No se hizo · Lo rechazó». El resto del caso (posponer, sin recarga, base de datos, axe) no cambia.
- [ ] **Paso 3:** `pnpm -C app test:e2e tests/e2e/today.spec.ts tests/e2e/a11y.spec.ts tests/e2e/offline-reload.spec.ts` pasa.
- [ ] **Paso 4:** compuerta completa; `docs/diseno/` al día si describe Hoy; commit «Ordenar Hoy por hora con el sistema Verde».
