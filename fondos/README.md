# FONDOS PÚBLICOS Y NO DILUTIVOS — HOJA DE RUTA

**Documento operativo — v0.1**
**Fecha:** 26 de septiembre de 2026
**Estado:** Punto de partida. Se actualiza cada vez que abre o cierra una convocatoria.
**Regla madre:** solo dinero que **no cede participación**. Las rondas con inversionistas son otro frente (FASE-5) y no se mezclan aquí.

---

## 0. Punto de partida (la foto honesta)

| Variable | Hoy | Consecuencia para postular |
|---|---|---|
| Región | Metropolitana (Santiago) | Convocatorias regionales RM de Corfo y Sercotec |
| Equipo | Fundador único | Debilidad en la evaluación de "equipo" (Corfo pondera capacidades complementarias). Se compensa con asesores declarados y alianzas con organizaciones |
| Dedicación | Parcial y así seguirá hasta que haya financiamiento o tracción real: contrato de trabajo + boletas de honorarios | **Descarta Start-Up Chile** (espera fundadores full-time presentes en el programa; abre aprox. 2 veces al año, así que vuelve cuando cambie la dedicación). No descarta Sercotec ni Semilla Inicia |
| Situación tributaria | Inicio de actividades solo en **2ª categoría** (honorarios) | **Sigue siendo elegible para Sercotec Capital Semilla**, que solo excluye la 1ª categoría |
| Empresa | No constituida | Correcto por ahora (ver §2 y [constitucion-legal.md](constitucion-legal.md)) |
| Producto | Idea + sitio web; sin MVP | Etapa "idea validada → prototipo". Ignite, Expande y similares quedan fuera |
| Evidencia | Kit de entrevistas listo; **0 entrevistas registradas** en `seguimiento-entrevistas.csv` | **Es el cuello de botella real.** Todo evaluador pregunta "¿cómo sabes que el problema existe?" |

---

## 1. La secuencia (por qué el orden importa)

Los fondos tienen requisitos que se contradicen entre sí, así que el orden en que se postula decide cuáles quedan disponibles:

- **Sercotec** exige *no* tener inicio de actividades en 1ª categoría al postular. Si ganas, exige hacerlo *después* de abierta la convocatoria.
- **Región Plateada (BID Lab)** exige una empresa constituida con *al menos un año* de operación.

Encadenados, no chocan:

```
2026 T4        2027 T1-T2                 2027 T2-T3               2028 T2-T3
evidencia  →   Sercotec Capital Semilla → constituir SpA      →   Región Plateada
+ material     RM (persona natural)       (si ganas, es el         (SpA con ≥ 1 año)
base           + Semilla Inicia RM        requisito de cobro;      + Semilla Expande
               (persona natural)          si no, igual se hace)      si hay ventas
```

**La constitución de la SpA es un hito de la hoja de ruta, no un trámite a hacer "ya".** Constituir hoy nos haría perder Sercotec 2027 sin ganar nada a cambio: ningún fondo abierto en los próximos meses lo exige.

---

## 2. Hoja de ruta

### Ahora → diciembre 2026: la evidencia y el material
1. **Entrevistas.** Ejecutar el [kit](../KIT-Validacion-Entrevistas-Chile.md). Mínimo realista para postular: 15 a 20 cuidadoras, 3 a 5 profesionales y 1 o 2 organizaciones.
2. **Cartas de apoyo.** Pedirlas a Corporación Alzheimer Chile, COPRAD o Movimiento Yo Cuido (FASE-4 §1.3, paso 4). Una carta de una organización pesa más que cualquier párrafo.
3. **Material base.** Redactar una sola vez los bloques que piden todos los formularios (ver `material-base/`).
4. ~~Revisar el contrato de trabajo.~~ ✅ Revisado (26-sep-2026): no hay impedimento para desarrollar actividades comerciales propias fuera del horario laboral.
5. **Opcional, bajo costo:** ITU AI for Good Innovation Factory. Cierre informado: 23-nov-2026, pendiente de confirmar. Solo si la IA es parte real de la propuesta; si no, se descarta sin culpa.

### Enero → junio 2027: primeras postulaciones
6. **Sercotec Capital Semilla Emprende RM** ($3,5 M). En 2026 abrió el 29-abr y cerró el 13-may. Hay que tener todo listo para marzo.
7. **Corfo Semilla Inicia RM** (hasta $15 M, cofinancia el 75%). Se postula como persona natural. Hay que vigilar las aperturas regionales.
8. **MIT Solve**: el ciclo suele cerrar en mayo; revisar si hay desafío de cuidado o envejecimiento.

### Mediados 2027 →: formalización y fondos mayores
9. Constituir la SpA (ver [constitucion-legal.md](constitucion-legal.md)).
10. Decidir la dedicación: ¿el financiamiento conseguido alcanza para reducir o dejar el empleo?
11. Con dedicación exclusiva, Start-Up Chile vuelve a estar sobre la mesa (Build o Ignite).
12. Con un año de SpA: Región Plateada (BID Lab).

---

## 3. Estructura de esta carpeta

```
fondos/
├── README.md               ← este documento: foto actual + secuencia + hoja de ruta
├── catastro.md             ← cada fondo evaluado: requisitos, montos, fechas, go/no-go
├── constitucion-legal.md   ← cuándo y cómo constituir (SpA), y qué revisar antes
├── material-base/          ← bloques reutilizables para cualquier formulario
└── postulaciones/
    └── AAAA-MM-nombre-fondo/   ← una carpeta por postulación concreta
```

## 4. Pendientes transversales

- **Adaptar las FASE-1 a FASE-4 al contexto chileno.** Hoy asumen España (AFAs, GDPR, cifras españolas). El KIT de entrevistas tiene la tabla de equivalencias (§0). ✅ La FASE-5 ya fue reescrita para Chile (v2.0, 26-sep-2026).
- **Alcance del proyecto:** ¿Alzheimer o cuidadoras en general? Región Plateada y los fondos sociales premian el enfoque amplio en quienes cuidan.
