# SOLUCIÓN — versión larga

**Uso:** es la fuente para las secciones "solución", "propuesta de valor", "innovación" y "producto" de los formularios.
**Base:** FASE-1 (problemas), FASE-3 (MVP), FASE-4 (anti-burnout), resumidas y en lenguaje no técnico.
**Estado:** v1. Describe lo que **se va a construir**, no algo que ya existe; en una postulación se escribe siempre en futuro o como "prototipo en desarrollo". Nunca se presenta como producto terminado.

---

## 1. En una frase

**Sole es una app que organiza a toda la familia alrededor de quien necesita cuidado, para que el peso no caiga siempre sobre la misma persona.**

Versión para formularios con más espacio:
> Sole convierte el cuidado de una persona con demencia o dependencia en un trabajo de equipo. Reúne en un solo lugar a la familia (y a la cuidadora contratada, si la hay), reparte turnos y tareas, recuerda y registra la medicación, avisa a la persona de turno si algo sale de lo normal y genera un resumen de una página para llevar a la consulta médica. La cuidadora principal deja de ser la única que sabe todo y la única que responde a todo.

## 2. Qué hace (lo que las familias van a ver)

| Qué | Para qué problema | Qué cambia para la familia |
|---|---|---|
| **El círculo de cuidado:** la familia, la cuidadora contratada y, si se quiere, el profesional de salud, cada uno con su rol | La carga se concentra en una persona | "Dime si necesitas algo" se convierte en un círculo con nombres y responsabilidades |
| **Turnos de guardia** | Todas las alertas le llegan a todos, o solo a la misma persona | Cuando no te toca, puedes desconectarte de verdad. Los turnos sin cubrir quedan a la vista de todos |
| **Tablón de tareas** | "Alguien tiene que ir a buscar los remedios" | Las tareas tienen un dueño y todos ven qué falta |
| **Medicación:** horario, recordatorio a quien está de turno y confirmación | "¿Le diste la pastilla de las 3?" | Se sabe quién la dio y cuándo. Si un medicamento crítico no se confirma, se avisa |
| **Registro de 10 segundos y diario de relevo** | La información se pierde entre turnos y entre familiares | Cada cambio de turno parte con contexto: cómo durmió, cómo comió, qué pasó |
| **Zona segura** (con el consentimiento de la persona y la familia) | La angustia por las salidas sin aviso | Si la persona sale de su zona habitual, se avisa a quien está de turno, y si no responde, al siguiente |
| **Resumen diario** | El familiar que vive lejos no sabe cómo está su mamá o su papá | "Día tranquilo: salió a caminar, comió bien". Tranquilidad sin llamar cinco veces al día |
| **Informe de consulta de una página** | Al médico se llega "en blanco" | Un PDF con lo que pasó desde la última consulta, para el neurólogo, el geriatra o el Cesfam |
| **Estado del sistema siempre visible** | La falsa seguridad | La app muestra con honestidad qué está funcionando y qué no. Nunca promete más de lo que hace |
| **Cierre digno** | Cuando el cuidado termina | La app se silencia de inmediato, la familia puede llevarse su historia y nadie recibe recordatorios de medicación de quien ya no está |

## 3. Qué NO hace (y por qué eso importa)

- **No diagnostica, no detecta enfermedades, no predice nada ni reemplaza al equipo de salud.** Es una herramienta de organización familiar, no un dispositivo médico. Esta disciplina protege a las familias, evita promesas falsas y mantiene a Sole fuera de la regulación de dispositivos médicos del ISP.
- **No vigila a la persona cuidada a sus espaldas.** Todo se hace con consentimiento, que se revisa a medida que avanza la enfermedad.
- **No vende ni comparte los datos** de las familias, en ningún caso (FASE-5 §3.4).
- **No reemplaza a las personas.** Organiza el cuidado y conecta con apoyo humano (organizaciones, grupos de apoyo, programas de respiro), pero no acompaña duelos ni trata la depresión, y lo dice con claridad.

## 4. Qué tiene de innovador

1. **El foco en quien cuida, no en el paciente ni en el médico.** Las apps de salud existentes apuntan al paciente (recordatorios de pastillas) o al profesional (historia clínica). Sole apunta a la **coordinación entre familiares**, que es donde se genera la sobrecarga. *(Contrastar con un mapa de competencia chileno antes de afirmarlo en una postulación.)*
2. **El anti-agotamiento como diseño, no como contenido.** La app no manda artículos sobre el estrés de la cuidadora. Detecta señales simples en el uso (por ejemplo, que la misma persona cubra todos los turnos semana tras semana) y propone acciones de menos de un minuto: pedir relevo, traspasar la guardia o contactar a un grupo de apoyo.
3. **Diseñada para la ley chilena de datos desde el origen.** Cumple la Ley 21.719, vigente desde diciembre de 2026, con los datos de salud tratados como datos sensibles.
4. **Llega a las familias a través de quienes ya tienen su confianza:** organizaciones de cuidadoras y de familiares, y profesionales de salud. No a través de publicidad.

## 5. Estado actual (se actualiza en cada postulación)

| Hito | Estado a sept 2026 |
|---|---|
| Investigación y diseño del producto (FASE-1 a FASE-4) | ✅ Documentado |
| Arquitectura técnica y de seguridad (FASE-2) | ✅ Documentada |
| Sitio web y correo institucional (`solecuida.com`) | ✅ Operativos |
| Kit de entrevistas para Chile | ✅ Listo |
| Entrevistas a cuidadoras, profesionales y organizaciones | ⏳ Oct–nov 2026 |
| Prototipo navegable | ⬜ Pendiente |
| MVP para un piloto con 5–10 familias | ⬜ Pendiente (es lo que se financia con Semilla Inicia / Sercotec) |

## 6. Qué se haría con el financiamiento (bloque adaptable)

Para Sercotec (~$3,5 M) o Semilla Inicia (hasta $15 M), el uso natural del dinero es **llegar del diseño al piloto**:
1. Prototipo navegable y pruebas con cuidadoras.
2. Desarrollo del MVP acotado a lo esencial: círculo, turnos, medicación, registro, informe de consulta.
3. Piloto de 8 semanas con 5–10 familias, reclutadas junto a una organización aliada.
4. Asesoría legal en protección de datos (Ley 21.719) y constitución de la SpA.
5. Medición de resultados: círculos activos, cuántos familiares participan y si baja la concentración de tareas en la cuidadora principal.

El presupuesto por partidas va en `presupuesto-tipo.md` (pendiente).
