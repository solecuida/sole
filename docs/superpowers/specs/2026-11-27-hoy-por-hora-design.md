# Hoy por hora (paso 5, pieza 1)

Fecha: 2026-11-27. Aprobado por el fundador en la sesión del rediseño Verde.

El nuevo «Hoy» se construye en cuatro piezas, cada una con su diseño, plan y commit:

1. **Hoy por hora** (este documento): solo cambia cómo se ve; usa los datos que ya existen.
2. Cierre del día: anillo «5 de 6 hechas» y la semana día por día.
3. Mover lo atrasado a «Mañana», sin reproches.
4. Detalle de cada tarea: dónde, quién va, qué llevar y nota (columnas nuevas; la nota cifrada).

Referencia visual: `ronda3/app2.html` de https://claude.ai/artifact/HaNB8sxN7HS84o84ky9v9o y `design.md`.

## Decisiones

- **Revisión del fundador (2026-11-27):** las filas con tres botones grandes alargaban mucho el día. Lo pendiente con hora («Lo siguiente», «Quedó pendiente», «Más tarde») pasa a **tarjetas que se deslizan hacia el lado** (`pending-carousel.tsx`), con números arriba para saltar a cada una y flechas «anterior» y «siguiente»; cada tarjeta dice cuál es. «Hecho hoy» y «Cuando puedas» siguen abajo.
- **Pieza 2 hecha junto con esta:** el cierre del día (`day-close.tsx`) reemplaza la línea «Vas X de Y hoy»: anillo, «Lo hecho cuenta.» y la semana día por día (`progress.week.days` en `getToday`).

- El día se ordena por hora. Los grupos «Importante» y «Normal» desaparecen; lo importante lleva una etiqueta «Importante» en su fila.
- «Lo siguiente» es siempre lo próximo por hacer (pendiente y con hora igual o posterior a ahora). Lo atrasado va aparte, en «Quedó pendiente», con las opciones de siempre, sin rojo ni reproches.
- Lo pospuesto cuenta como pendiente a la hora hasta la que se pospuso.
- El día se arma en el servidor en cada carga (no hay reloj en el navegador). Si hace falta que «Ahora» avance sola, se agrega después.

## Qué se ve, de arriba abajo

1. **Cabecera con la casa.** «Hoy», la fecha larga y la casa dibujada en formas planas: de mañana (5:00 a 11:59), de tarde (12:00 a 19:59) o de noche (20:00 a 4:59), según la hora local del círculo. En modo oscuro, la casa de día usa los tonos oscuros del sistema. El saludo («Hola, …» y «Hoy acompañas a …») y el selector de persona, cuando hay más de una, se mantienen.
2. **«Ahora, 12:40».** Una línea verde con la hora local, que separa la cabecera del día. Lo atrasado queda antes en el tiempo y todo lo que sigue, después.
3. **«Lo siguiente».** Bloque verde (`--primary`) con la etiqueta «Lo siguiente», la hora relativa («en 40 minutos» si falta menos de una hora; «a las 16:30» si no), el ícono del tipo, el título, el detalle del remedio si lo hay, y los botones de `OccurrenceItem`. No aparece si no queda nada pendiente por venir.
4. **«Quedó pendiente».** Bandeja con fondo `--t-afternoon` y los atrasados en orden de hora, cada uno con «Era a las 8:00» y sus botones. No aparece si no hay atrasados.
5. **«Más tarde».** El resto de lo pendiente que viene (sin «Lo siguiente»), en orden de hora, con la hora a la izquierda. Cada fila: ícono del tipo en su tinte, título, hora, etiqueta «Importante» si corresponde, y los botones de `OccurrenceItem`.
6. **«Hecho hoy (n)».** `<details>` plegado con lo hecho y lo que no se hizo (con su motivo), en orden de hora.
7. **«Cuando puedas».** Bandeja con fondo `--t-morning` con los recordatorios de importancia «whenever» sin marcar y las tareas pasadas a hoy (con su enlace a Tareas), como hoy.
8. **Sin cambios, debajo:** «Vas X de Y hoy» y la semana, próximos días, consejo del día, microencuesta, avisos desactivados y bienvenida. Mantienen su lugar relativo.

Si el día no tiene nada, se ve el mensaje actual («Hoy no hay nada pendiente…»).

### Íconos y colores por tipo

| Tipo (`reminder_kind`) | Ícono (lucide-react) | Tinte |
|---|---|---|
| `medication` | `Pill` | `--t-lime` |
| `food` | `Soup` | `--t-peach` |
| `activity` | `Footprints` | `--t-sand` |
| `appointment` | `CalendarCheck` | `--t-blue` |
| `errand` | `FileText` | `--t-lilac` |
| `important_date` | `Star` | `--t-sand` |
| `custom` | `Circle` | `--surface-raised` con borde `--border` |

El ícono es decorativo (`aria-hidden`): el tipo se anuncia en texto oculto para lectores de pantalla («Remedio», etc., de `KIND_LABELS`).

## Cómo se construye

- **`src/lib/today/day-plan.ts`**: función pura `planDay(items, now)` que recibe los `TodayItem` de todos los grupos y la hora actual, y la hora local `HH:MM`, y devuelve `{ next, overdue, later, done, whenever }`. `later` excluye `next`. También `timeOfDay(localTime)` → `"morning" | "afternoon" | "night"` y `relativeTime(time, nowLocal)`. No importa nada de `server`.
- **`src/server/today/today.ts`**: sin cambios de forma; sigue entregando `groups`.
- **`src/app/(app)/hoy/page.tsx`**: arma el plan con `planDay` y dibuja los componentes. Debe quedar bajo 300 líneas; si no, las secciones de abajo pasan a un componente.
- **Componentes nuevos** (`src/components/today/`, uno por archivo, Server Components salvo donde haya estado): `day-scene.tsx` (cabecera con la casa), `next-up.tsx`, `kind-icon.tsx`, `timeline-row.tsx`, `now-line.tsx`, `done-fold.tsx` y `mark-toast.tsx` (cliente: el aviso «Listo, quedó anotado.» con `role="status"`, porque al marcar, lo hecho se va al pliegue y no debe sentirse como que desapareció). Los botones siguen en `occurrence-item.tsx` (cliente); se le agrega una variante visual para ir sobre el bloque verde sin cambiar su lógica.
- **Tokens**: se agregan `--scene-*` para la casa (cielo de mañana, de tarde y de noche, sol, luna, techo, muro, ventana, pasto, árbol, puerta), en claro y oscuro, en `globals.css` y `tokens.ts`. Los tintes por tipo ya existen.
- **Píldoras en toda la app**: token `--radius-pill: 999px` en `@theme` (`rounded-pill`). Los botones y los enlaces con forma de botón pasan de `rounded-control` a `rounded-pill`; los campos de texto, las casillas y las tarjetas no cambian.
- **Sin conexión**: `OfflineSync` y la copia que guarda mantienen su forma actual.

## Pruebas

- Unitarias de `planDay`, `timeOfDay` y `relativeTime` con relojes fijos: antes del primer ítem, a media mañana con atrasados y pospuestos, de noche con todo hecho, un día vacío, solo tareas sin hora, y ítems a la misma hora.
- Contraste de los tokens nuevos en la prueba de diseño (texto `--fg` sobre cada tinte ya está cubierto).
- Pruebas de navegador de Hoy: se ajustan a la nueva estructura sin bajar lo que exigen, y se revisa la accesibilidad (axe) en claro y en oscuro.
- Compuerta completa (`typecheck`, `lint`, `test`) y `test:e2e` de Hoy antes del commit.

## Fuera de esta pieza

El cierre del día, «Mañana», y el detalle (dónde, quién va, qué llevar, nota) son las piezas 2, 3 y 4.
