# Diseño: Sole (sistema Verde)

El sistema fijo de Sole, para la app (`app/`) y la web (`web/`). Toda pantalla nueva y todo rediseño parte de aquí. Se cambia a propósito y por escrito: este archivo es la regla.

Elegido por el fundador el 2026-11-27 tras cuatro vueltas de propuestas (valen `ronda3/web.html` y `ronda3/app2.html` de https://claude.ai/artifact/HaNB8sxN7HS84o84ky9v9o). Muestra de los dos modos: https://claude.ai/artifact/XVbo6988A3sZgFYMqJLiQy.

## Sistema
- Género: moderno y minimalista, por bloques (como las apps por secciones: Fitia, Airbnb).
- Tema: propio, «Verde» (vibra: «moderno, cálido, por bloques, seguro, legible»).
- Ejes: claro y oscuro / sans grotesca / cálido · postura: decidida.
- Descartado: neumorfismo, crema con terracota, las tipografías y la estética de carta.
- Imágenes: nada de fotos reales. En la primera versión, íconos por tipo de tarea y la casa dibujada en formas planas de la paleta; después se reemplazan por imágenes y videos hechos con IA.

## Tokens
Los nombres son los de la app. Fuente de verdad: `app/src/app/globals.css` y `app/src/lib/design/tokens.ts` (mismos hex; una prueba lo exige). El oscuro se activa con `prefers-color-scheme: dark`.

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--background` | `#f4f8f1` | `#0f1712` | fondo de página |
| `--surface` | `#dfedd9` | `#17221c` | bloques suaves, paneles, pantalla |
| `--surface-raised` | `#ffffff` | `#212e26` | tarjetas sobre `surface`, filas de tarea, campos |
| `--fg` | `#041b0f` | `#ebf1e6` | títulos y texto principal |
| `--fg-body` | `#193124` | `#d2dbce` | texto corrido |
| `--fg-muted` | `#3e5345` | `#b6c2b3` | texto secundario |
| `--fg-subtle` | `#516356` | `#9ba99b` | pistas, metadatos |
| `--primary` | `#004b2a` | `#7cd591` | botón principal, enlaces, «Ahora» |
| `--primary-fg` | `#f7faf1` | `#0f1712` | texto sobre primario |
| `--primary-hover` | `#00391d` | `#9ee6a0` | hover del principal |
| `--accent` | `#b0e562` | `#b4e373` | lima: «Listo», íconos destacados, detalles sobre la banda |
| `--accent-fg` | `#041b0f` | `#0f1712` | texto sobre lima |
| `--band` | `#002a16` | `#0e2b1b` | bandas verde profundo, contacto, pie; «Lo siguiente» en oscuro |
| `--band-fg` | `#f4f8f1` | `#ebf1e6` | texto sobre banda |
| `--border` | `#ccd9c5` | `#2f3c34` | divisores decorativos |
| `--border-strong` | `#5c6e61` | `#829184` | bordes de campos y controles (≥ 3:1) |
| `--focus` | `#004b2a` | `#b4e373` | anillo de foco, 3 px |
| `--success` / `--success-bg` | `#0b5d2a` / `#d1f0c1` | `#7cd591` / `#1c3422` | hecho, confirmaciones |
| `--warning` / `--warning-bg` | `#7e4f04` / `#fae6bb` | `#edbb64` / `#3c2e14` | atención, atrasos |
| `--danger` / `--danger-bg` | `#a12721` / `#ffdedb` | `#f49286` / `#462623` | errores, borrar, emergencia |
| `--info` / `--info-bg` | `#1a5b82` / `#d6ecf9` | `#88bfe6` / `#1d3343` | información |

Tintes por tipo de tarea y momento del día (fondo de ícono o bloque, siempre con `--fg` encima):

| Token | Claro | Oscuro | Tipo |
|---|---|---|---|
| `--t-lime` | `#d8f3ba` | `#31401d` | medicamento |
| `--t-blue` | `#c7e7f7` | `#223b4a` | cita, control |
| `--t-peach` | `#ffdcc8` | `#4b3122` | comida |
| `--t-sand` | `#f3e7ce` | `#3f3726` | actividad |
| `--t-lilac` | `#e8e0f9` | `#3b3448` | trámite |
| `--t-morning` / `--t-afternoon` / `--t-night` | `#e0f4c9` / `#ffdfd0` / `#cfebec` | `#303d20` / `#4a3127` / `#213d42` | mañana, tarde, noche |

Contraste medido (WCAG): texto principal 16,7:1 en claro y 15,9:1 en oscuro; todo texto ≥ 4,5:1 sobre su fondo; texto sobre tintes ≥ 9,7:1; bordes de campos y foco ≥ 3:1.

## Tipo
- Gabarito (`next/font/google` en la app, Google Fonts en la web), pesos 400, 700 y 800. Una sola familia.
- Base 18 px (`html { font-size: 112.5% }`); escala 18 / 20 / 24 / 30 / 36 px, y en la web títulos grandes hasta 96 px. Interlineado 1.5 en texto; 1.0 a 1.1 en títulos.
- Títulos en 800, color `--fg`, `letter-spacing: -0.02em`, `text-wrap: balance`. Etiquetas en 700, tamaño de texto o un paso menor, nunca en mayúsculas espaciadas.
- Persona cuidada (F12): títulos ≥ 28 px, uno o dos botones por pantalla.

## Forma
- Espaciado base 4 px: 4, 8, 12, 16, 24, 32, 48 (la web suma 64, 96 y 128 entre secciones).
- Radios: 32 px bloques grandes, 24 px tarjetas y bloques de la pantalla, 20 px filas de tarea, 12 px campos e íconos, completo (999 px) para botones, chips e insignias.
- Plana: los bloques se separan por color, no por sombra. Solo los diálogos y avisos flotantes llevan `0 8px 24px rgb(0 0 0 / 0.18)`, y solo en claro; en oscuro llevan un anillo de 1 px `--border-strong` y la profundidad es un tono más claro.
- En oscuro, las tarjetas siempre más claras que su fondo.

## Controles
- Principal: relleno `--primary`, texto `--primary-fg`, píldora, alto mínimo 52 px (48 px dentro de la pantalla de la app).
- Secundario: contorno de 2 px en `--fg`, sin relleno, misma forma y alto.
- Acción sobre verde: relleno `--accent` con `--accent-fg` («Listo»).
- Campos: borde de 2 px `--border-strong`, radio 12 px, alto 52 px.
- Toques de 48 × 48 px como mínimo. Foco visible al instante: 3 px `--focus`, separado 3 px.

## Movimiento
- Tranquilo: 150 ms `ease-out`, solo `opacity` y `transform`; al presionar, `scale(0.98)`. Con `prefers-reduced-motion: reduce` nada se anima.

## Logo
- Círculo `--primary` con una «S» `--primary-fg` en Gabarito 800, junto a «Sole» en `--fg`.

## Exportaciones
Los tokens viven en `app/src/app/globals.css` y `app/src/lib/design/tokens.ts`; la web copia los mismos valores en su hoja de estilos. Bloques para Tailwind u otros formatos se agregan aquí si se piden.
