# Prueba de avisos en teléfonos reales

Es la primera condición del juicio del 29 de noviembre de 2026 (`.court/20261129-174130/VEREDICTO.md`): ver con tus propios ojos que el aviso de un remedio llega a un teléfono de verdad, a la hora. Hasta ahora, las pruebas automáticas usan un envío simulado.

Hazla en dos teléfonos: tu Android y un iPhone de alguien cercano. Cada parte toma unos 15 minutos. La parte C se hace un día después.

## Antes de empezar

- La app está en línea y sana: https://app.solecuida.com/api/health muestra `"status":"ok"` (revisado el 30-11-2026).
- En el iPhone, el sistema tiene que ser iOS 16.4 o superior (Ajustes → General → Información → «Versión de iOS» `[VERIFICAR]` el nombre del menú).

## A. Instalar y activar los avisos

**Android (Chrome)**

1. Abre https://app.solecuida.com en Chrome y entra con tu correo.
2. Menú de los tres puntos → «Agregar a la pantalla principal» o «Instalar app» `[VERIFICAR]` el nombre exacto.
3. Abre Sole desde el ícono nuevo, no desde Chrome.
4. Ve a la pantalla **Avisos** y toca **Activar avisos**. Cuando el teléfono pregunte, toca «Permitir».
5. Cómo saber que quedó bien: la pantalla dice «Avisos activos ✓».

**iPhone (Safari)**

1. Abre https://app.solecuida.com en **Safari** (en Chrome para iPhone no funciona).
2. Botón de compartir (el cuadrado con la flecha) → «Agregar a pantalla de inicio».
3. Cierra Safari y abre Sole desde el ícono nuevo. Si no se abre desde el ícono, los avisos no funcionan en iPhone.
4. Entra con el correo, ve a **Avisos** y toca **Activar avisos** → «Permitir».
5. Cómo saber que quedó bien: la pantalla dice «Avisos activos ✓».

## B. Aviso de prueba (inmediato)

1. En **Avisos**, toca **Probar aviso**.
2. Bloquea el teléfono y espera hasta un minuto.
3. Cómo saber que quedó bien: aparece el aviso en la pantalla bloqueada.

Si no llega:
- Revisa que el teléfono no esté en «No molestar» o en un modo de concentración.
- En Android: Ajustes → Aplicaciones → Chrome → Batería → «Sin restricciones» `[VERIFICAR]` el nombre del menú.
- Si sigue sin llegar, anota el mensaje que mostró la pantalla y avísale a Claude: probablemente faltan o están mal las claves de avisos (`NEXT_PUBLIC_VAPID_PUBLIC_KEY` y `VAPID_PRIVATE_KEY`) en Vercel.

## C. Aviso de un recordatorio real (lo que importa)

La parte B prueba que el teléfono recibe avisos. Esta prueba que **Sole avisa sola, a la hora**, sin que nadie toque nada.

1. Crea un recordatorio de remedio para **dentro de 10 minutos**, con un nombre de prueba («Prueba de aviso»).
2. Cierra la app del todo (sácala también de las apps recientes) y bloquea el teléfono.
3. Anota la hora a la que llega el aviso.
4. Repítelo al día siguiente en la mañana, con el teléfono toda la noche sin abrir Sole. Así se prueba el caso de la cuidadora de Puente Alto: el aviso de las 7 de la mañana.

Si el de la parte B llega pero este no, el problema está en los avisos programados de la base de producción. En el SQL Editor de Supabase (proyecto de la app) pega lo que dice `docs/lanzamiento.md`, sección «Primer despliegue», pasos «Comprueba que los avisos programados corren» y «Comprueba que los avisos llegan a la app».

## D. Resultados

Completa esta tabla. Es la evidencia que pidió el jurado y sirve para la carta y para las organizaciones.

| Fecha | Teléfono y sistema | B: prueba llegó | C: recordatorio, hora pedida | C: hora en que llegó | Notas |
|---|---|---|---|---|---|
| | Android ___ | | | | |
| | iPhone ___ (iOS ___) | | | | |
| | Android, aviso de la mañana | | | | |
| | iPhone, aviso de la mañana | | | | |

## E. Después: unos días con alguien que cuida

Cuando la tabla tenga los cuatro avisos llegando a la hora, pídele a la tía Sole o a otra persona cercana que cuida que use Sole unos días. Al final, pregúntale tres cosas y anota sus palabras, no un resumen:

1. ¿Qué te sirvió?
2. ¿Qué te molestó o no entendiste?
3. ¿Se lo recomendarías a alguien que cuida? ¿Por qué?
