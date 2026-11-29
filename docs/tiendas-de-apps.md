# Tiendas de apps: qué ya cumple Sole y qué falta

Sole es una PWA y **no hay plan de ir a tiendas** (ver `blueprints/sole-prototipo/blueprint.md` §1, no-objetivos). Este documento existe para que, si algún día se decide, el camino ya esté recorrido en lo que se pueda hacer sin cambiar la planificación.

Origen: revisión del 2026-11-29 del repositorio público [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) (versión 2.5.4), una guía para evitar rechazos en App Store y Google Play. Sus fuentes oficiales se citan abajo. Lo que solo afirma ese repositorio y no se pudo confirmar en la fuente oficial va con `[VERIFICAR]`.

**Qué no se instaló y por qué.** El repositorio trae un revisor automático y un instalador que lo engancha a Claude Code. El revisor solo lee proyectos nativos (Xcode, Android, Expo, Flutter, Capacitor); con Sole respondería «NOT CHECKED». Se instala el día en que exista un proyecto para tienda: `bash ~/repositories/app-store-compliance/agent-os/hooks/app-store-compliance-guard.sh "<carpeta de la app nativa>"`.

## 1. Lo que Sole ya cumple

| Regla | Fuente | Dónde está en Sole |
|---|---|---|
| Borrar la cuenta desde la app, de verdad (no solo desactivarla) | Apple 5.1.1(v) — https://developer.apple.com/app-store/review/guidelines/ · Google — https://support.google.com/googleplay/android-developer/answer/13327111 | «Cuenta» → «Borrar mi cuenta»; borrado real a los 7 días (`purge_user`, `src/server/account/lifecycle.ts`) |
| Página web pública para pedir el borrado sin abrir la app, con nombre de la app, pasos, qué se borra y qué queda | Google — misma fuente | `web/borrar-cuenta.html` (2026-11-29) |
| Política de privacidad publicada y enlazada dentro de la app | Apple 5.1.1(i) · Google User Data — https://support.google.com/googleplay/android-developer/answer/10144311 `[VERIFICAR]` que esa URL sea la de Datos del usuario | «Cuenta» y los consentimientos enlazan `solecuida.com/privacidad.html` |
| Lista de terceros que reciben datos | Base de la declaración de datos (punto 3) | «Quién más recibe datos» en `web/privacidad.html` |
| Sin pagos dentro de la app | Apple 3.1 · Google Play Billing | Sole es gratis: no aplica nada de cobros |
| Cuenta de prueba para quien revisa | Apple 2.1 | Existe la entrada con correo y contraseña (sin depender del enlace por correo) |
| La app no se bloquea en vertical | WCAG 2.1, criterio 1.3.4 — https://www.w3.org/WAI/WCAG21/Understanding/orientation.html | Se quitó `orientation: "portrait"` de `app/src/app/manifest.ts` (2026-11-29) |
| Sin publicidad ni rastreo entre apps | Apple 5.1.2 · App Tracking Transparency | No hay publicidad; Vercel Analytics solo en la web, sin cookies |

## 2. Lo que se puede ir dejando listo (sin cambiar el plan)

- [ ] **Plazos de los respaldos.** En `web/borrar-cuenta.html` falta decir en cuánto tiempo una cuenta borrada desaparece de los respaldos (Supabase, el respaldo nocturno propio) y de los registros de Sentry y Resend. Google pide declarar lo que se conserva y por cuánto.
- [ ] **Plazo de respuesta por correo** para quien pide el borrado sin poder entrar (depende de la Ley 21.719, ya pendiente en `PENDIENTES.md`).
- [ ] **Probar el borrado completo** en un teléfono: borrar, esperar los 7 días (o correr el trabajo diario), comprobar que no queda la cuenta ni la sesión, y que entrar de nuevo no la revive. Es la prueba que exige la lista del repositorio.
- [ ] **Revisar la app en horizontal** ahora que gira: «Hoy», el calendario y la vista grande de la persona cuidada.
- [ ] **Turnstile en la revisión.** Si un revisor de tienda no pasa la verificación de Cloudflare, la app se rechaza por «no se puede entrar». Anotar en las notas para revisión que la cuenta de prueba entra con contraseña.

## 3. Borrador de la declaración de datos

Es lo que se llena en Google Play («Seguridad de los datos») y en Apple («Etiquetas de privacidad»). El repositorio la marca como la primera causa de rechazo: tiene que calzar con lo que la app hace de verdad, incluidos los servicios de terceros. Se arma desde `web/privacidad.html`; revisar contra el código antes de enviarla.

| Dato | Categoría aproximada en las tiendas | Para qué | ¿Opcional? | ¿Se comparte con terceros? |
|---|---|---|---|---|
| Correo, nombre para mostrar, zona horaria | Información personal | Cuenta y avisos | No | Resend (envía correos); Supabase y Vercel procesan por encargo |
| Bitácora (ánimo, sueño, alimentación, notas) | Salud y estado físico | Funcionamiento | Sí (permiso aparte) | No; notas cifradas |
| Nombre e indicación de medicamentos | Salud y estado físico | Recordatorios | Sí (permiso aparte) | No; cifrados |
| Contactos importantes | Contactos | Tenerlos a mano | Sí | No; notas cifradas |
| Respuestas de bienestar de quien cuida | Salud y estado físico | Funcionamiento | Sí | No |
| Dirección de avisos del navegador | Identificadores del dispositivo | Avisos | Sí | No (va al servicio de avisos del navegador) `[VERIFICAR]` cómo lo clasifica cada tienda |
| Eventos de uso con seudónimo | Actividad en la app | Investigación del piloto | Sí | No |
| Errores técnicos | Diagnóstico | Arreglar fallas | No | Sentry, sin datos personales |
| Señales del navegador para Turnstile | Diagnóstico / seguridad | Frenar abusos | No | Cloudflare |
| Huella irreconocible de correo o IP | Seguridad | Límites de intentos | No | No |

Con las tiendas: todo viaja cifrado en tránsito (HTTPS) y la persona puede pedir el borrado (puntos 1 y 2).

## 4. Riesgos grandes, para cuando se decida ir a tiendas

No se resuelven con código; se anotan para no descubrirlos tarde.

1. **Categoría salud y tipo de cuenta.** Según el repositorio, desde el 30-09-2026 Google pide **cuenta de organización con número D-U-N-S** a las apps de salud (https://support.google.com/googleplay/android-developer/answer/10788890) `[VERIFICAR]` en la fuente si una app de organización del cuidado, sin datos clínicos, cae en «salud». Apple 5.1.1(ix) pide que los servicios de salud los envíe una persona jurídica. Hoy el responsable es una persona natural.
2. **Cuenta personal nueva en Google.** Exige una prueba cerrada con al menos 12 personas durante 14 días seguidos antes de publicar (según el repositorio) `[VERIFICAR]` en la ayuda de Play Console.
3. **iPhone: Apple 4.2.** Apple rechaza una web metida en una cáscara sin valor nativo. Los avisos nativos serían ese valor, y coinciden con el motivo que el plan da para ir a tiendas («si los avisos en iPhone no alcanzan»).
4. **Android: verificación del desarrollador.** Según el repositorio, la verificación de identidad empieza en todo el mundo en enero de 2027, también para apps instaladas fuera de Play `[VERIFICAR]`.
5. **Android: camino barato.** Una PWA se puede publicar en Play envuelta como TWA (Trusted Web Activity); el repositorio no lo cubre. Revisar cuando toque.

## 5. Plantilla de notas para quien revisa (adaptada del repositorio)

Para pegar en «Notas para la revisión» de cada tienda, en inglés o español según el formulario:

```
Qué es Sole: una app gratuita para organizar el cuidado diario de un familiar en Chile
(recordatorios, bitácora, calendario y bienestar de quien cuida). No es un servicio de
salud: no diagnostica ni da consejo médico, y no pide diagnósticos ni dosis.

Cuenta de prueba: <correo> / <contraseña>. Entrar con «Entrar con contraseña».
La cuenta ya tiene un círculo de cuidado con datos de ejemplo.
(Esa cuenta todavía no existe: crearla con datos inventados el día del envío.)

Dónde está cada cosa:
- Hoy: pantalla de inicio.
- Borrar la cuenta: Cuenta → Borrar mi cuenta (también en solecuida.com/borrar-cuenta.html).
- Política de privacidad: Cuenta → Política de privacidad, al final.
- Vista de la persona cuidada: menú → Persona cuidada → crear enlace.

Servicios externos: Supabase (datos), Vercel (alojamiento), Resend (correo),
Sentry (errores), Cloudflare Turnstile (anti-robots).
Contacto: hola@solecuida.com
```
