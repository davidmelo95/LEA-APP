# LEA — Modelo Pedagógico Integral de Alfabetización Inicial y Evaluación Adaptativa

> **Versión:** 1.0 (Fase 1 — Fundamentos pedagógicos)
> **Fecha:** 2026-12-19 (UTC 2026-12-20)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md)
> **Documento complementario:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md)
> **Estado:** Marco pedagógico oficial para las Fases 2–10. No implica todavía cambios implementados en `src/`.

---

## 1. Fundamentos pedagógicos y alineación curricular mexicana

### 1.1. Alineación con SEP — Nueva Escuela Mexicana (Lenguajes, Fases 2 y 3)
LEA se alinea con el **Campo formativo Lenguajes** del Plan de Estudio 2022 (Acuerdo 14/08/22) y los **Programas Sintéticos de Estudio** (Acuerdo 08/08/23, ed. 2024):

- **Fase 2 (Preescolar, 3–5 años):**
  - *Comunicación oral* y escucha atenta de necesidades, ideas y saberes.
  - *Recursos y juegos del lenguaje*: rimas, adivinanzas, trabalenguas, retahílas y descubrimiento del significado de palabras nuevas por contexto.
  - *Narración de historias* con secuencia lógica y apoyo visual.
  - *Producciones gráficas dirigidas* y *representación gráfica de ideas*: exploración del nombre propio y otras palabras comunes, comparando sonidos, marcas gráficas y letras.
- **Fase 3 (1.º y 2.º de primaria, 6–8 años — foco principal: 6 años):**
  - *Lectura compartida en voz alta* (1.º): direccionalidad izquierda–derecha y arriba–abajo, correspondencia oralidad–escritura, preguntas sobre lo escuchado y verificación de información mediante relectura.
  - *Escritura colectiva / dictado* (1.º): espacios entre palabras, valor sonoro convencional de las letras y reconocimiento de palabras repetidas escritas igual.
  - *Uso de convenciones de la escritura* (1.º y 2.º): distinción entre letras, números y signos; mayúsculas y minúsculas; asociación de vocales y consonantes con sus sonidos; y en 2.º, **reconocer letras con sonidos diferentes (`c, g, x, r`) y sonidos equivalentes con letras distintas (`b/v`, `s/c/z`, `c/q/k`, `g/j`, `ll/y`)**.
  - *Escritura de nombres en la lengua materna* (2.º): comparación explícita de `c, s, z, b, v, h, g, j, i, y, ll, k, q, r, rr, w, x`.
  - *Experimentación con elementos sonoros* (1.º): rima, sonoridad, ritmo y semejanza gráfica entre palabras que riman.
  - *Apreciación de cuentos y rondas*: paratexto, anticipación, verificación y secuencia de personajes y hechos.
- **Principio rector SEP 2024** (*La enseñanza y el aprendizaje de la lectura y la escritura — Primaria Fase 3*, citando a Margarita Gómez Palacio y Delia Lerner): **leer** no es solo descifrar mecánicamente, sino interactuar con un texto y comprenderlo; **escribir** no es solo copiar trazos, sino representar significado con convencionalidad progresiva. Por ello LEA evita frases sin sentido construidas artificialmente solo para forzar sílabas.

### 1.2. Psicogénesis de la lengua escrita (Emilia Ferreiro y Ana Teberosky)
LEA respeta la evolución constructiva del sistema de escritura (Ferreiro y Teberosky, 1979):

| Nivel de conceptualización | Qué comprende / produce la niña | Rol de LEA |
|---|---|---|
| **Presilábico** | Diferencia dibujo de texto, aún sin correspondencia sonoro-gráfica; lee apoyándose en la imagen. | Oralidad, vocabulario ilustrado, sonidos cotidianos, reconocimiento de vocales, nombre y juegos de escucha sin exigir decodificación. |
| **Silábico** | Relaciona cada segmento escrito (a veces una letra o vocal) con una sílaba oral. | Conciencia silábica (contar y separar sílabas reales), familias silábicas (`ma, me, mi, mo, mu`) y unión de sílabas en palabras conocidas. |
| **Silábico-alfabético** | Alterna correspondencias por sílaba y por fonema; puede omitir letras en sílabas cerradas o trabadas. | Correspondencia grafema–fonema clara, sílabas `CV` → `VC` / `CVC` → `CCV`, construcción de palabras con apoyo visual y escritura guiada tolerante a tilde. |
| **Alfabético** | Asigna sistemáticamente un grafema a cada fonema, aunque aún consolida la ortografía convencional. | Lectura de oraciones naturales, comprensión literal e inferencial sencilla, escritura autónoma progresiva y **ortografía contextualizada** (`b/v`, `c/s/z`, `g/j`, `h`, `ü`, `ñ`, tildes). |

### 1.3. Desarrollo de la conciencia fonológica y transparencia asimétrica del español
La investigación en alfabetización inicial en español respalda la progresión desde unidades grandes hacia pequeñas:
**conciencia léxica (palabras) → conciencia silábica → conciencia intrasilábica (rima / ataque) → conciencia fonémica**.

Además, el español es un sistema **asimétrico**:
- **Lectura (grafema → fonema):** altamente transparente (pocas ambigüedades: `c`, `g`, `x`, `r`, `y`, `h`).
- **Escritura (fonema → grafema):** más opaca debido a correspondencias múltiples (`/b/ → b/v`, `/s/ → s/c/z`, `/k/ → c/qu/k`, `/x/ → j/g`, `/ʝ/ → ll/y`, `h` muda).

**Consecuencia pedagógica directa:** LEA nunca debe pedir a la niña deducir *solo por el oído* una distinción ortográfica (`b/v`, `s/c/z`, `g/j`, `ll/y`, `h`).

---

## 2. Perfil evolutivo y principios de experiencia infantil

1. **Prelectora autónoma (foco: 6 años):** toda actividad se entiende mediante **instrucción hablada clara + ilustración inequívoca** sin depender de leer textos de menú largos.
2. **Bienestar sin castigos:** cero penalizaciones, vidas, pérdida de estrellas ni pantallas frustrantes; el error es información pedagógica, no un fallo personal.
3. **Motivación sana (sin azar compulsivo):** las estrellas históricas (`totalStarsEarned`) son independientes del saldo (`spentStars`); el sistema `dispenser` entrega variedad equilibrada sin mecánicas de azar compulsivo.
4. **Respeto a ritmos y diversidad:** no se presupone que una niña de 6 años domine todas las consonantes o que carezca de experiencia lectora; el motor adaptativo y el modo estudio permiten reforzar o avanzar según evidencia real.
5. **Español mexicano cercano:** todo ejemplo, cuento y consigna parte de referentes cotidianos comprensibles en México.

---

## 3. Progresión educativa flexible de 18 habilidades

Esta secuencia es **orientativa y combinable**, **no** una escalera rígida: la niña **no** necesita dominar las 27 letras antes de leer palabras simples con `M, P, S, L`, pero **tampoco** se le exige leer de forma autónoma grafías o sílabas que aún no ha practicado.

| # | Habilidad | Fase SEP orientativa | Nivel Ferreiro | Prerrequisitos blandos | Estado / área LEA | Criterio de dominio orientativo |
|---:|---|---|---|---|---|---|
| 1 | Comprensión oral y vocabulario | Fase 2 | Presilábico | Ninguno | Cuentos narrados, bancos orales (`elefante` + ilustraciones) | Asocia palabra escuchada con dibujo correcto en ≥ 80 % de ítems nuevos. |
| 2 | Reconocimiento de sonidos cotidianos | Fase 2 | Presilábico | Escucha atenta | `logica` (`soundSeq`) y estímulos auditivos | Distingue y ordena secuencias sonoras sencillas. |
| 3 | Conciencia de palabras (léxica) | Fase 2–3 (1.º) | Presilábico | Comprensión oral | `phraseRead` acompañada, `SentenceComposer` | Reconoce espacios y cuenta/ordena palabras en frases breves. |
| 4 | Reconocimiento de vocales | Fase 2–3 (1.º) | Presilábico–Silábico | Habla/escucha | `abc` (`A,E,I,O,U`), `escritura` (vocales) | Identifica mayúscula, minúscula y sonido vocálico sin ayuda. |
| 5 | Conciencia silábica oral | Fase 2–3 (1.º) | Silábico | Comprensión oral | `phonological` (`syllableCount`, `initialSound` oral, rimas) | Segmenta/cuenta golpes de voz y reconoce misma sílaba oral o rima. |
| 6 | Correspondencia letra–sonido | Fase 3 (1.º) | Silábico–Alfabético | Vocales + conciencia silábica | `abc` (27 letras, separando **nombre** vs **sonido**) | Asocia letra con su sonido en ejemplos conocidos, sabiendo casos con 2 sonidos (`c, g`). |
| 7 | Reconocimiento y formación de sílabas simples (`CV`) | Fase 3 (1.º) | Silábico–Alfabético | Vocales + consonante core | `mono` *(se renombrará visiblemente en Fase 4)*: `M,P,S,L,T,N,D` → `F,B,V,R,J,Ñ` | Distingue sílabas de una familia al oírlas y al verlas. |
| 8 | Unión de sílabas | Fase 3 (1.º) | Silábico–Alfabético | ≥ 1–2 familias `CV` | `silabas` (`buildWord`, `monoComplete`) | Reconstruye palabras bisílabas reales (`ma-má`, `me-sa`, `pa-to`). |
| 9 | Lectura de palabras conocidas | Fase 3 (1.º) | Alfabético | Familias requeridas dominadas | `silabas`, `memorama` palabra–imagen (`DECODABLE_WORDS`) | Lee y asocia palabra escrita con dibujo sin pista de audio automática. |
| 10 | Separación de palabras en sílabas | Fase 3 (1.º–2.º) | Silábico–Alfabético | Conciencia silábica + lectura inicial | `silabas`, `phonological` (`syllableCount`) | Divide palabras respetando límites silábicos reales (diptongos, hiatos, dígrafos). |
| 11 | Sílabas de mayor complejidad (`VC`, `CVC`, `CCV`) | Fase 3 (1.º–2.º) | Alfabético | `CV` consolidadas | `INV`, `PL`, `TR`, `BR` + revisión Fase 4 | Reconoce sílabas inversas, cerradas y trabadas reales sin confundir subcadenas. |
| 12 | Dígrafos y correspondencias ortográficas | Fase 3 (2.º) | Alfabético | `CV` y consonantes frecuentes | `CH`, `C/QU`, `G/GU`, `GÜ`, `LL/Y`, `RR`, `H`, `X` | Distingue dígrafos indivisibles y reconoce múltiples sonidos de `c, g, x`. |
| 13 | Lectura de frases breves | Fase 3 (1.º–2.º) | Alfabético | Palabras decodificables del texto | `silabas` (`phraseRead`), `SentenceComposer` | Decodifica oraciones naturales cuyas sílabas ya fueron enseñadas. |
| 14 | Comprensión literal | Fase 3 (1.º–2.º) | Alfabético | Frases breves o escucha guiada | `phraseRead`, `cuentos` | Responde quién/qué/dónde con evidencia directa en el texto o narración. |
| 15 | Escritura guiada (trazado y copia dirigida) | Fase 2–3 (1.º) | Presilábico–Silábico | Coordinación motriz inicial | `escritura` (`WritingTraceGame`, `TRACE_GUIDES`) | Traza vocales, letras, números, sílabas y palabras respetando direccionalidad. |
| 16 | Escritura autónoma progresiva | Fase 3 (1.º–2.º) | Silábico–Alfabético → Alfabético | Correspondencia letra–sonido | `escritura` (`WritingWordsGame`: `word`→`blank`→`sentence`) | Escribe palabras/oraciones con modelo ausente (tilde tolerada, `ñ`/`ü` estrictas). |
| 17 | Ortografía inicial contextualizada | Fase 3 (2.º) | Alfabético | Lectura y escritura de palabras conocidas | Fase 4–5 (actividades específicas `b/v`, `c/s/z`, `g/j`, `h`, `ü`, tildes) | Elige/recupera la grafía convencional **con contexto visual y modelo previo**. |
| 18 | Lectura comprensiva de textos breves | Fase 3 (2.º) | Alfabético | Comprensión literal + fluidez inicial | `cuentos` (16 historias, lectura vs escucha) | Extrae sentido global e inferencias sencillas y verifica sus respuestas. |

---

## 4. Criterios de estructura curricular y nomenclatura

### 4.1. Apartado «Monosílabos» (`src/data/levels.ts:101-103`)
- **Error conceptual diagnosticado:** el área `id: 'mono'` se titula **«Monosílabos»**, pero enseña **familias silábicas** (`ma · me · mi · mo · mu`, `pa · pe · pi · po · pu`, etc.). Un *monosílabo* es una **palabra completa de una sola sílaba** (*sol, pan, mar, miel, tren*).
- **Decisión para la Fase 4 (`F4.1`):** renombrar la etiqueta visible a una denominación pedagógicamente exacta y clara para niños (por ejemplo **«Familias silábicas»** o **«Sílabas»**, diferenciándola del área `'silabas'` → ej. **«Formar palabras»** / **«Palabras y frases»**), **conservando intactos `id: 'mono'`, `id: 'silabas'` y todos los IDs de niveles y progreso**. El impacto en los MP3 que mencionan *«Monosílabos»* se registrará para la **Fase 8**.

### 4.2. Organización de familias silábicas (`F4.3`)
- Separar conceptualmente: **sílabas simples (`CV`)**, **sílabas inversas (`VC`)**, **cerradas (`CVC`)**, **trabadas (`CCV`)**, **dígrafos (`ch, ll, rr, qu, gu`)** y **casos ortográficos especiales (`ce/ci`, `ge/gi`, `z`, `güe/güi`, `h`, `x`, `k`, `y`)**.
- No mezclar arbitrariamente `C` (`ca,co,cu`) con `QU` (`que,qui`) ni `G` (`ga,go,gu`) con `GU` (`gue,gui`) sin explicarlo explícitamente.
- No incluir `CH` ni `LL` como letras del abecedario; el abecedario conserva sus **27 letras**.
- No forzar 5 sílabas artificiales por consonante cuando falten ejemplos infantiles naturales.

### 4.3. Ruta guiada, Práctica libre y Estudiar por temas
- Se mantienen las tres entradas existentes (`Mi aventura`, práctica libre y `Estudiar por temas` en `topicStudy.ts`).
- **Continuidad de foco (`AGENTS.md`):** al continuar una sesión o practicar una familia/sílaba específica, LEA **permanece en el contenido elegido** y no salta arbitrariamente a otra área por recomendación global.

---

## 5. Distinción obligatoria de modalidades de lectura y escritura

| Modalidad | Qué se le presenta a la niña | Requisitos previos | Qué evidencia acredita | Ejemplo en LEA |
|---|---|---|---|---|
| **Comprensión oral / Escucha guiada** | Audio narrado + ilustraciones; no exige leer el texto. | Ninguno (solo vocabulario cotidiano o explicado). | **Comprensión oral**, **no** lectura autónoma. | Cuentos narrados, palabras solo orales (`elefante` por `fan`). |
| **Lectura acompañada (`read_with_me`)** | Texto visible con apoyo de voz sincronizada o por toque. | Reconocimiento inicial de letras/palabras. | Familiarización y direccionalidad; **no** decodificación autónoma. | Frases guiadas, seguimiento de cuentos. |
| **Lectura autónoma / Decodificación** | Palabra u oración escrita **sin lectura automática del objetivo**. | **Todas** las sílabas reales del texto deben pertenecer a las familias ya enseñadas/dominadas (verificado en el texto real, no solo en metadatos). | **Decodificación** y/o **comprensión lectora**. | `DECODABLE_WORDS`, `phraseRead` (`read_comprehend`). |
| **Escritura guiada (trazado)** | Modelo visual tenue + guía de direccionalidad/flechas. | Ninguno / motricidad inicial. | Motricidad y conocimiento de forma de letra (**no** equivale a saber leer o escribir sin modelo). | `WritingTraceGame` (`TRACE_GUIDES`). |
| **Escritura autónoma inicial** | Imagen/audio y espacios de escritura sin mostrar el texto completo. | Correspondencia grafema–fonema de las palabras pedidas. | Producción escrita inicial (tilde tolerada con enseñanza amable; `ñ≠n`, `ü≠u` estrictas). | `WritingWordsGame` (`word`, `blank`, `sentence`). |
| **Ortografía contextualizada** | Palabra conocida con modelo previo y contexto visual/semántico. | Etapa alfabética consolidada. | **Ortografía convencional** (`b/v`, `c/s/z`, `g/j`, `h`, `ü`, tildes). | Ejercicios específicos a incorporar/refinar en Fases 4–5. |

---

## 6. Política de apoyos pedagógicos (Anexo O) y prevención de sesgos

LEA implementa ayudas independientes por perfil y materia en `src/engine/learningAids.ts`:
- **Canal auditivo (`audio`):** `independent` (*Sin ayuda extra*, predeterminado) · `adaptive` (*Si se atasca*, errores ≥ 2) · `guided` (*Acompañamiento continuo*).
- **Canal visual (`visual`):** `minimal` (*Mínimas*) · `onDemand` (*Solo al pedir ayuda*) · `adaptive` (*Si se equivoca*, errores ≥ 2, predeterminado) · `guided` (*Guía reforzada*, errores ≥ 1).

**Frontera estricta (no negociable):**
- **Estímulo e instrucción esencial** (nunca se eliminan con «Sin ayuda extra»): la pregunta hablada, el sonido/sílaba que constituye el objeto del ejercicio, la narración del cuento, la retroalimentación tras responder y el modelo tenue en trazado.
- **Ayuda opcional** (controlada por el adulto): pistas visuales, demostraciones, conteo acumulado hablado, resaltado extra de apoyo o repetición automática de guía.
- **Regla de evaluación:** todo acierto obtenido con pista o demostración se registra como **`assistedCorrect`**, **nunca** como dominio autónomo de primer intento (`firstTryCorrect`).

---

## 7. Modelo de evaluación y separación de evidencias adaptativas (diseño para Fase 7)

### 7.1. Diagnóstico del estado actual
En `src/engine/adaptive.ts:94` y `src/types/lea.ts:210`, `ItemCategory` agrupa 15 categorías amplias (`letter`, `phoneme`, `vowel`, `syllable`, `syllableFamily`, `word`, `phrase`, `number`, `mathAdd`, `mathSub`, `writing`, `memory`, `puzzle`, `logic`, `story`), y `computeBlendedMastery` pondera 72 % desempeño reciente y 28 % histórico.

**Limitación:** no distingue si un fallo/acierto en `abc`, `mono`, `silabas`, `escritura` o `cuentos` provino de una habilidad auditiva, visual, silábica escrita, de decodificación, ortográfica o de comprensión.

### 7.2. Las 13 dimensiones separadas de evidencia lingüística (objetivo Fase 7)
Para retrocompatibilidad, **no se borrará ni romperá `ItemCategory` existente**; en la Fase 7 se añadirá una capa/campo aditivo opcional (`evidenceDimension` o equivalente) que separe:

1. `auditory_recognition` — Reconocimiento auditivo puro (sin texto clave).
2. `visual_recognition` — Reconocimiento visual de formas, letras o palabras globales.
3. `letter_id` — Identificación del nombre y forma (mayúscula/minúscula) de la letra.
4. `grapheme_phoneme` — Correspondencia grafema–fonema (incl. dígrafos).
5. `syllable_recognition` — Reconocimiento de sílaba (indicando además si fue oral o escrita).
6. `syllable_segmentation` — Separación y conteo real de sílabas.
7. `decoding` — Decodificación escrita autónoma (`DECODABLE_WORDS`).
8. `autonomous_reading` — Lectura autónoma de oraciones/textos breves sin voz automática.
9. `oral_comprehension` — Comprensión de historias/frases escuchadas.
10. `reading_comprehension` — Comprensión de texto leído por la niña.
11. `writing_production` — Escritura guiada o autónoma (distinguiendo trazado de producción).
12. `orthography` — Ortografía convencional (`b/v`, `c/s/z`, `g/j`, `h`, `ñ`, `ü`, tildes).
13. `vocabulary` — Significado y uso léxico contextualizado (`es-MX`).

### 7.3. Reglas de higiene evaluativa
- **Atribución exacta:** un error se imputa **únicamente** a la dimensión realmente evaluada (nunca imputar un fallo de `b/v` o `s/z` en escucha a «ortografía»).
- **Protección contra errores de catálogo:** si un ítem tenía ambigüedad lingüística conocida (como los 28 `practice_initial_*` de Fase 0), sus registros previos se marcarán en la migración de Fase 7 como **históricos / no concluyentes** para el cálculo de debilidades, **sin borrar el historial, estrellas ni premios de la niña**.
- **Antimemorización:** un mismo ejemplo acertado repetidamente en la misma posición no consolida dominio; se exige evidencia en **múltiples ítems, posiciones y distractores distintos** (`recentMastery` + cobertura de ejemplos).
- **Distractores informativos, no trampas:** cada distractor evalúa una distinción clara acorde al nivel; nunca puede ser una segunda respuesta lingüísticamente válida según la consigna.

---

## 8. Variedad pedagógica efectiva y criterios transversales

### 8.1. Alternancia inteligente dentro del objetivo elegido
En una sesión focalizada (ej. familia `M`: `ma, me, mi, mo, mu`), el planificador alterna tipos de interacción compatibles con el nivel previo:
`reconocimiento` · `asociación` · `escucha` · `observación` · `segmentación` · `construcción` · `lectura` · `comprensión` · `escritura` · `recuperación`.
**Regla:** nunca sacrificar corrección lingüística ni saltar de familia temática únicamente por buscar variedad.

### 8.2. Criterios lingüísticos transversales en áreas no lectoras
- **Matemáticas (`numeros`, `sumas`, `restas`):** nombres de números y consignas claras en `es-MX`, sin términos ambiguos ni pistas verbales contradictorias; mantener intacta la progresión numérica y el respeto al Anexo O.
- **Lógica y clasificación (`logica`):** categorías comprensibles para 4–8 años en México, una sola respuesta correcta inequívoca en «El diferente» y consignas directas.
- **Memorama y rompecabezas (`memorama`, `rompecabezas`):** unicidad garantizada de parejas (sin dos cartas válidas para la misma asociación escrita u oral) y nombres temáticos correctos.
- **Cuentos (`cuentos`):** coherencia narrativa, ortografía impecable, léxico mexicano natural, correspondencia texto–imagen y etiqueta honesta de *escucha guiada* vs *lectura acompañada* vs *lectura autónoma*.

---

## 9. Validación del marco con 10 casos borde reales de LEA (`F1.5`)

Esta tabla comprueba que [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) y este modelo resuelven sin ambigüedad los casos reales detectados en Fase 0 antes de iniciar la **Fase 2**:

| # | Caso real en LEA | Conflicto actual | Resolución según Estándar + Modelo | Dimensión / fase que lo ejecuta |
|---:|---|---|---|---|
| 1 | `vela` ↔ `bebé` (`practice_initial_vela`) | Pregunta «misma sílaba» mezclando `ve` y `be`. | Separar consigna: válida **solo** como *«misma sílaba al escuchar»* (oral `/be/`); **inválida** como *«misma sílaba escrita»*. | `syllable_recognition` (Fases 3 y 5.3) |
| 2 | `saca` ↔ `zapato` (`practice_initial_saca`) | Pregunta «misma sílaba» mezclando `sa` y `za`. | Por seseo mexicano suenan igual (`/sa/`). No mezclar en ortografía escrita ni penalizar en escucha; reformular consigna o regenerar distractor. | `phonology` vs `orthography` (Fases 3 y 5.3) |
| 3 | `cose` ↔ `koala` (`practice_initial_cose`) | Pregunta «misma sílaba» mezclando `co` y `ko`. | Mismo fonema `/k/`, grafías distintas. Jamás presentar como misma sílaba escrita. | `phonology` vs `orthography` (Fases 3 y 5.3) |
| 4 | `miel` | Riesgo de extraer `mi` como subcadena. | Segmentación real: **`miel`** (monosílabo con diptongo). **No** pertenece a la sílaba independiente `mi`. | `syllable_segmentation` (Fases 2 y 3.11) |
| 5 | `elefante` (`e-le-fan-te`) | Única palabra oral en `WORDS` (`fan` no enseñada). | Conservar ID histórico y uso en **comprensión oral** y `ALPHABET` (vocal `E`), fuera de `DECODABLE_WORDS`. No extraer `fa`. | `oral_comprehension` (Fases 2 y 4) |
| 6 | `elote` (`e-lo-te`) | Riesgo de tratar `el` como sílaba inicial. | Segmentación real: **`e-lo-te`**. Sílaba inicial = **`e`**, no `el`. | `syllable_segmentation` (Fases 2 y 3.12) |
| 7 | `pupusa` | Regionalismo centroamericano usado en `pu`. | **No** sustituir mecánicamente por `gordita` (otro alimento y rompe `pu`). Elegir vocablo mexicano infantil con `pu` y preservar ID histórico. | `vocabulary` (Fase 2 Lote V02) |
| 8 | `cometa` vs `papalote` | Posible ambigüedad astro vs juguete. | Inspeccionar SVG en Fase 2/6: juguete volador → **`papalote`**; cuerpo celeste → **`cometa`**. | `vocabulary` + arte (Fases 2 y 6) |
| 9 | `enchufe` vs `contacto` / `clavija` | En México nombran piezas distintas. | Decidir **tras ver el dibujo real**: placa en pared = `contacto`; conector con patitas = `clavija`. | `vocabulary` + arte (Fases 2 y 6) |
| 10 | `yoyó` → `yoyo` y `papa` vs `papá` | Tilde oxítona inusual en México y par mínimo acentual. | `yoyo` sin tilde en `es-MX` (DAMER/FundéuRAE). `papa` y `papá` conservan entradas distintas; en escritura inicial la tilde de `papá` se muestra siempre y se tolera omitirla, salvo ejercicio específico de ortografía. | `orthography` + `writing_production` (Fases 2, 3 y 4.2) |

---

## 10. Puerta de salida de la Fase 1

Con [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) y este documento aprobados como marco editorial y técnico, la **Fase 2** (`F2.0` + lotes `V01`–`V15`) puede auditar de forma trazable las **617 palabras únicas** sin improvisar criterios ni perder compatibilidad.
