# Muestra: neumorfismo accesible para Sole

Dos páginas para abrir en el navegador (no tocan nada del sitio ni de la app):

- `portada-web.html`: la portada con su texto real.
- `app-hoy.html`: la pantalla «Hoy» de la app, en un celular de 390 px (tareas con «Hecho / No se pudo / Posponer», atrasado, hecho, sugerencia, próximos días, un campo de texto y la barra de navegación).

## Cómo se mantiene accesible

Las sombras (una clara y una oscura) dan el relieve, pero nunca son lo único que comunica algo:

- Todo botón, enlace-botón, campo y tarjeta-control lleva un **borde de 2 px** de 3:1 o más.
- **Pulsado:** la sombra se hunde, el botón baja 2 px y la etiqueta se subraya. Lo mismo para «página actual» (hundido + subrayado + peso/color) y «Hecho» (hundido + texto «Hecho ✓»).
- **Foco de teclado:** anillo de 3 px oscuro con un halo del color del fondo, para que se vea sobre el relieve.
- Tamaños grandes: web a 20 px; app a 18 px (igual que hoy, con Atkinson Hyperlegible); botones de 56 px de alto (mínimo 48 px).
- Respeta `prefers-reduced-motion`.

## Paleta propuesta (modo claro)

Es la misma familia cálida de hoy (papel, tinta, terracota). Cambia el fondo: el neumorfismo necesita una base un poco más oscura que el papel `#faf6ef`, porque la sombra clara (blanco) tiene que alcanzar a verse. El acento se oscurece un paso para que siga cumpliendo sobre el nuevo fondo.

| Token | Hex | Uso |
|---|---|---|
| fondo | `#f0e8da` | base (antes `#faf6ef`) |
| hueco | `#e6dccb` | zonas hundidas (antes `#f4ede1`) |
| tinta | `#241f1a` | texto (igual que hoy) |
| tinta suave | `#52483c` | texto secundario (antes `#5f5548`) |
| tinta tenue | `#5e5242` | notas, etiquetas (antes `#726556`) |
| acento | `#86492a` | enlaces, botón primario (antes `#9c5b34`) |
| borde de control | `#80705c` | bordes de botones y campos (antes `#726556`) |
| foco | `#6e3a1e` | anillo de foco |
| éxito / fondo éxito | `#2a6335` / `#dfeadb` | |
| aviso / fondo aviso | `#6e4a00` / `#f3e4bf` | |
| sombra clara / oscura | `#ffffff` / `#c9bba3` | solo relieve (adorno) |

## Razones de contraste (fórmula de luminancia relativa de WCAG 2.x, calculadas con un script)

| Par | Colores | Razón | Mínimo | Resultado |
|---|---|---|---|---|
| Tinta / fondo | `#241f1a` / `#f0e8da` | 13.42:1 | 4.5 | cumple |
| Tinta / hueco | `#241f1a` / `#e6dccb` | 12.03:1 | 4.5 | cumple |
| Tinta suave / fondo | `#52483c` / `#f0e8da` | 7.34:1 | 4.5 | cumple |
| Tinta suave / hueco | `#52483c` / `#e6dccb` | 6.58:1 | 4.5 | cumple |
| Tinta tenue / fondo | `#5e5242` / `#f0e8da` | 6.25:1 | 4.5 | cumple |
| Tinta tenue / hueco | `#5e5242` / `#e6dccb` | 5.60:1 | 4.5 | cumple |
| Acento (texto, enlaces) / fondo | `#86492a` / `#f0e8da` | 5.75:1 | 4.5 | cumple |
| Acento / hueco | `#86492a` / `#e6dccb` | 5.15:1 | 4.5 | cumple |
| Blanco / acento (botón primario) | `#ffffff` / `#86492a` | 7.00:1 | 4.5 | cumple |
| Éxito / fondo | `#2a6335` / `#f0e8da` | 5.88:1 | 4.5 | cumple |
| Éxito / fondo éxito | `#2a6335` / `#dfeadb` | 5.77:1 | 4.5 | cumple |
| Aviso / fondo | `#6e4a00` / `#f0e8da` | 6.53:1 | 4.5 | cumple |
| Aviso / fondo aviso | `#6e4a00` / `#f3e4bf` | 6.30:1 | 4.5 | cumple |
| Borde de control / fondo | `#80705c` / `#f0e8da` | 3.93:1 | 3 | cumple |
| Borde de control / hueco | `#80705c` / `#e6dccb` | 3.52:1 | 3 | cumple |
| Anillo de foco / fondo | `#6e3a1e` / `#f0e8da` | 7.55:1 | 3 | cumple |
| Borde acento / fondo | `#86492a` / `#f0e8da` | 5.75:1 | 3 | cumple |
| Sombra clara / fondo | `#ffffff` / `#f0e8da` | 1.22:1 | — | adorno, no comunica nada |
| Sombra oscura / fondo | `#c9bba3` / `#f0e8da` | 1.55:1 | — | adorno, no comunica nada |

Los dos últimos pares muestran el problema del neumorfismo puro: las sombras solas no llegan ni a 2:1. Por eso el borde de 2 px y los cambios de texto/subrayado son obligatorios.

## Qué cambiaría en los archivos reales si se aprueba

1. `web/assets/estilo.css`: reemplazar `--papel`, `--papel-hueco`, `--tinta-suave`, `--tinta-tenue`, `--acento`, `--linea-fuerte` por la paleta de arriba; agregar `--luz`, `--sombra`, `--relieve`, `--hundido`; dar relieve a `.carta`, `.bifurcacion__via`, `.recursos li`; hundido a `.nota`, `.destacado`, `.bitacora`, `.compromisos li`; botón con borde de 2 px y estado `:active`. Mantener las fuentes y el grano de papel (revisar que el grano no quite contraste).
2. `app/src/app/globals.css` y `app/src/lib/design/tokens.ts` (deben quedar idénticos; hay una prueba que lo exige): nuevos valores de `background`, `surface`, `fgMuted`, `fgSubtle`, `primary`, `primaryHover` (por definir, algo más oscuro que `#86492a`), `borderStrong`, `focus`; sumar tokens de sombra. Añadir los pares nuevos a `contrastPairs` para que la prueba los vigile.
3. Componentes de la app (`ui/button`, tarjetas de `OccurrenceItem`, `TipCard`, `QuickNav`): cambiar `border border-border bg-surface` por `shadow-relieve`; los botones conservan `border-2 border-border-strong`; el estado resuelto usa `shadow-hundido`.
4. Modo oscuro: no está en la muestra. El neumorfismo oscuro es más difícil (la sombra clara casi no se ve); habría que hacer una muestra aparte antes de aprobarlo. Mientras tanto se mantendría la paleta oscura actual.
5. Después de aplicar: revisar con zoom 200 %, modo de contraste alto de Windows (las sombras desaparecen: los bordes de 2 px deben seguir marcando cada control) y prueba con teclado.
