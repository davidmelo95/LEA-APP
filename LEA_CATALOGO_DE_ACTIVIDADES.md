# LEA — Catálogo Integral de Actividades (`es-MX`)

> **Versión:** 1.0 (cierre de Fase 5 `F5.1`–`F5.12`)
> **Fecha:** 2026-12-20
> **Rama:** `feat/auditoria-linguistica-pedagogica` (sin fusionar a `main`)
> **Documentos relacionados:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) · [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)

Este documento cumple **§18** de la especificación maestra: documenta cada familia de actividades real implementada en LEA con sus **14 atributos pedagógicos obligatorios**, las correcciones aplicadas en **Fase 5 (`F5.1`–`F5.12`)** y los pendientes explícitos delegados a **Fase 6** (ilustraciones) y **Fase 8** (grabaciones de Muse).

**Regla lingüística rectora:** las 12 familias operan bajo el estándar mexicano `es-MX`, distinguen explícitamente evaluación fonológica frente a evaluación ortográfica, preservan identificadores históricos (`mono`, `silabas`, `WORDS` `501`, `DECODABLE_PHRASES` `311`, `165` niveles, `32` mundos, `320` tesoros) y nunca reproducen grabaciones antiguas que contradigan un texto nuevo (§40).

---

## Resumen ejecutivo de métricas verificadas al cierre de Fase 5

| Métrica | Histórico preservado | Activo `es-MX` (Fase 5) | Cambio clave de Fase 5 |
|---|---:|---:|---|
| `WORDS` / `DECODABLE_WORDS` | `501` / `500` | `421` / `420` | Sin cambios (base Fase 2) |
| `SYLLABLE_FAMILIES` / sílabas | `20` / `100` | `20` / `100` | Sin cuotas artificiales |
| `PHONOLOGICAL_EXERCISES` | `1,147` (pre-F2) | **`980`** | `0` conflictos `practice_initial_*`, `73/73` rimas consonantes |
| `DECODABLE_PHRASES` / `ACTIVE_DECODABLE_PHRASES` | `311` | **`310`** | Exclusión activa de `phrase_exp_dame_pomo` (`F5.5`) |
| `getControlledPhrasePool` / `getGuidedSentences` | `284` (`GUIDED_SENTENCE_SYLLABLES`) | **`283`** | Excluida `phrase_exp_dame_pomo` preservando IDs |
| `WRITING_EXERCISES` (`word`/`blank`/`sentence`) | `1,105` (pre-F2) | **`1,024`** (`394`/`311`/`319`) | `-2` por exclusión de `phrase_exp_dame_pomo` (`F5.6`) |
| `TRACE_GUIDES` | `503` (pre-F2) | **`468`** | Áreas táctiles PR #28 intactas |
| `UNIQUE_IMAGE_GALLERY` (Lógica / Memorama) | `532` (pre-F5) | **`472`** | `-60` verbos/adjetivos/abstractos/números sin clip (`F5.10`) |
| `EXPANDED_CLASSIFY_GROUPS` | `8` grupos | **`8` grupos** depurados | Etiquetas capitalizadas y sin falsos miembros (`F5.10`) |
| `INTERACTIVE_STORIES` / páginas / preguntas | `16` / `45` / `24` | `16` / `45` / `24` | Rigor astronómico, título `cuentos_lv_6` y modalidad (`F5.8`) |
| `MOTIVATIONAL_PHRASES` | `255` | `255` | 100 % verificadas limpias en `es-MX` (`F5.12`) |
| `buildFullAudioCatalog()` | `3,852` | `3,850` grabadas / **`2` pendientes §40** | Visibilidad honesta de `extra_37117591.mp3` y `extra_8817d11a.mp3` |

---

## 1. Abecedario y vocales (`abcExplore`, `abcFind`, `abcPicture`, `abcBubbles`, `abcCase`) — `F5.1`

- **Archivos:** [src/games/LiteracyGames.tsx](src/games/LiteracyGames.tsx), [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts), [src/data/curriculum.ts](src/data/curriculum.ts).
- **Habilidad:** reconocimiento visual y auditivo de las **27 letras oficiales RAE/ASALE** (incluye `Ñ`, sin `CH` ni `LL`), distinción entre **nombre de letra** y **sonido habitual**, correspondencia mayúscula–minúscula (`abcCase`) y asociación inicial letra–palabra ilustrada (`abcPicture`).
- **Prerrequisitos:** `skill_01_oral_vocab` y `skill_04_vowels` (ver [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md)); `abcExplore` no exige prerrequisitos.
- **Estímulo visual/auditivo:** cuadrícula blanca de 27 tarjetas (`9×3` horizontal) en `abcExplore`/`abcFind`; burbujas flotantes en `abcBubbles`; tarjeta mayúscula grande + minúsculas en `abcCase`; ilustraciones con etiqueta en `abcPicture`. Clips `abc_{key}.mp3`, `sel_{key}.mp3` e `inst_abc_explore.mp3` / `inst_abc_picture.mp3`.
- **Acción infantil:** tocar la letra o dibujo pedido (o explorar libremente en `abcExplore`).
- **Corrección:** coincidencia exacta por `entry.key` (27 letras únicas).
- **Distractores:** muestreados de `ALPHABET` acotado por `tier <= difficulty` o `allowedLetters` en estudio estricto (`strictStudyTargets`).
- **Ayudas:** resaltado dorado tras error o botón *Ayuda* según perfil `learningAids`; audio esencial siempre disponible.
- **Evidencia adaptativa:** registra acierto/error por `entry.key` (`firstTry`, `assisted`, `confusedWith`). La separación fina entre nombre, grafema y fonema se implementará en **Fase 7**.
- **Dificultad:** `1` (vocales + `M, P, S, L`), `2–5` (expansión gradual hasta las 27 letras; 3–5 opciones).
- **Manejo de error:** vibración visual suave + elogio/pista no punitiva (`pickMotivationalPhrase`) + reintento inmediato.
- **Ambigüedades resueltas / estado:** en Fase 4 (`F4.2`) se enriqueció `ALPHABET` con `officialName`, `soundKind`, `phonemesEsMx` y `orthographicNote`. **`abc_y`** conserva temporalmente `word: 'Yoyó'` por **§40** (5 MP3 vigentes) con bandera `revisar_fase8_oxitona_yoyo`.
- **Vocabulario:** 27 palabras ancla de `ALPHABET`. Banderas `es-MX` Fase 8 en `Ñ` (`Ñandú`), `W` (`Waffle`) y `Y` (`Yoyó` → `Yoyo`).
- **Consigna:** `Toca cualquier letra para escuchar su nombre y su palabra.`, `Selecciona la X de ...`, `Escucha la letra y toca el dibujo que empieza con ella.`, `Encuentra la minúscula de la letra X`.
- **Ilustración:** 27 claves de `ILLUSTRATION_CATALOG` (`missing: []`). Auditoría estética fina en **Fase 6**.

---

## 2. Reconocimiento de familias silábicas (`monoListen`, `monoBubbles`, `monoComplete`) — `F5.2`

- **Archivos:** [src/games/LiteracyGames.tsx](src/games/LiteracyGames.tsx), [src/components/MonoSelectorHub.tsx](src/components/MonoSelectorHub.tsx), [src/engine/syllablePractice.ts](src/engine/syllablePractice.ts), [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts).
- **Habilidad:** reconocimiento auditivo, visual y posicional de las **100 sílabas** distribuidas en **20 familias** (`CV`, dígrafos, reglas ortográficas `C/QU` y `G/GU`, inversas `VC`, trabadas `CCV`).
- **Prerrequisitos:** `skill_04_vowels` y conciencia silábica oral; progresión dentro del área `id: 'mono'` (*Familias silábicas*).
- **Estímulo visual/auditivo:** rotación entre estilo aislado (`listen`), burbujas (`monoBubbles`), elección por dibujo (`imageChoice`), completar hueco (`complete`) y posición en palabra oral (`listenPosition`). Clips `sil_{clean}.mp3` e `inst_mono_listen.mp3` / `inst_mono_complete.mp3` / `inst_catch.mp3`.
- **Acción infantil:** tocar la sílaba, burbuja o dibujo correcto.
- **Corrección:** coincidencia exacta con `target.syllable`. En `complete`, solo se muestran por escrito sílabas previamente dominadas (Anexo M).
- **Distractores:** `generateSyllableChoices` filtra homófonos `es-MX` mediante `comparePhonological` (p. ej. no enfrenta `ba` contra `va` ni `sa` contra `za` en escucha) y preserva un mínimo de 3 opciones.
- **Ayudas:** botón *Escuchar*, pistas graduales según `learningAids` (`visual` y `audio` independientes por perfil).
- **Evidencia adaptativa:** registra por `target.syllable` y guarda `practiceExampleIds` (ventana de 8 sesiones) para evitar monotonía sin salir de la familia seleccionada.
- **Dificultad:** `1–5` según `tier` de la familia; respeta `monoMode` (`family`/`single`/`random`).
- **Manejo de error:** sacudida suave, ánimo sin castigo y repetición opcional de la sílaba objetivo.
- **Ambigüedades resueltas / estado:** renombrado visiblemente en Fase 4 de *"Monosílabos"* a ***"Familias silábicas"*** (`id: 'mono'` intacto). Brechas honestas documentadas: `vu:1`, `ñe:2`, `ñi:1`, `ñu:1`, `cho:2`, `chu:2`, `el:1`, `un:1` (sin palabras artificiales).
- **Vocabulario:** `ACTIVE_PRACTICE_WORDS` / `ACTIVE_DECODABLE_WORDS` (`532` únicas activas; `0` entradas retiradas de Fase 2).
- **Consigna:** `Escucha con atención y toca la sílaba que suena.`, `¿Qué dibujo empieza con [sílaba]?`, `¿Qué sílaba falta en la palabra?`, `Escucha la palabra. ¿Qué sílaba oyes al inicio/en medio/al final?`.
- **Ilustración:** `EduIllustration` de ejemplos con sílaba real en `syllablePractice.ts` (`missing: []`). Pendiente rediseño de `cometa`, `copa`, `lima`/`oral_limon` y 10 SVGs nuevos en **Fase 6**.

---

## 3. Rimas y conciencia fonológica (`phonological`) — `F5.3`

- **Archivos:** [src/data/practicePhonology.ts](src/data/practicePhonology.ts), [src/data/curriculum.ts](src/data/curriculum.ts), [src/games/LiteracyGames.tsx](src/games/LiteracyGames.tsx), [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts).
- **Habilidad:** conciencia fonológica (`rhyme` consonante por vocal tónica, `initialSound` / sílaba inicial real y `syllableCount` por segmentación real RAE/ASALE).
- **Prerrequisitos:** `skill_01_oral_vocab` y `skill_03_syllable_awareness_oral`.
- **Estímulo visual/auditivo:** consigna hablada en `es-MX` (`phono_*.mp3`, 980/980 existentes en ambas voces) y 3 tarjetas ilustradas con etiqueta o botones numéricos (`1..5` sílabas).
- **Acción infantil:** elegir el dibujo que rima / empieza igual o tocar la cantidad de sílabas.
- **Corrección:** ID de opción correcta verificada independientemente por `linguisticsEsMx.ts`.
- **Distractores:** en **Fase 3** se eliminaron los **28** conflictos `practice_initial_*` (agrupación estricta por grafía inicial y filtro con `getInitialOralSyllable` + `checkAmbiguousDistractors`); retirados los 2 singletons ambiguos `oral_zapato` y `oral_koala`. Las **73/73** rimas son estrictamente consonantes frente a distractores de tipo `'ninguna'`.
- **Ayudas:** repetición de la consigna y resaltado dorado tras error/ayuda.
- **Evidencia adaptativa:** registrada por `entry.id` (`rhyme_*`, `practice_initial_*`, `practice_count_*`).
- **Dificultad:** `1–4` según cantidad de sílabas y tipo de habilidad.
- **Manejo de error:** `pickMotivationalPhrase('error'|'pista')` + reintento sin penalización.
- **Ambigüedades resueltas / estado:** **13/13** ejercicios clásicos y **967/967** generados (`980` totales) auditados en verde sin distractores ambiguos (`audioAudit.test.ts`).
- **Vocabulario:** exclusivamente `ACTIVE_WORDS` + `ACTIVE_PRACTICE_WORDS`.
- **Consigna:** `¿Qué dibujo rima con [palabra]?`, `¿Qué dibujo comienza con la misma sílaba que [palabra]?`, `¿Cuántas sílabas tiene la palabra [palabra]?`.
- **Ilustración:** todas en `ILLUSTRATION_CATALOG` (`missing: []`). Pendiente revisión de hojas de contacto en **Fase 6**.

---

## 4. Construcción de palabras (`buildWord`) — `F5.4`

- **Archivos:** [src/games/LiteracyGames.tsx](src/games/LiteracyGames.tsx), [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts).
- **Habilidad:** síntesis silábica y ensamblaje ortográfico de palabras decodificables (`ACTIVE_DECODABLE_WORDS`, `420` palabras).
- **Prerrequisitos:** reconocimiento de las familias presentes en `word.requiredFamilies`.
- **Estímulo visual/auditivo:** ilustración de la palabra, audio `word_{id}.mp3`, casillas de destino y fichas silábicas mezcladas.
- **Acción infantil:** tocar las sílabas en orden para construir la palabra.
- **Corrección:** coincidencia exacta con `word.syllables[builtSlots.length]`. En **Fase 5 (`F5.4`)**, [LiteracyGames.tsx](src/games/LiteracyGames.tsx) reemplazó el regex ad-hoc de tildes por `getWrittenSyllableKey(tile.s)` al resolver `clipFile`.
- **Distractores (**hallazgo real corregido en Fase 5**):** antes, `chosen.syllables.includes(s.syllable)` dejaba pasar **7** distractores duplicados por tilde (`mú`/`mu`, `fé`/`fe`, `fá`/`fa`) y **30** distractores homófonos `es-MX` (`ba`/`va`, `be`/`ve`, `sa`/`za`, etc.) en el banco de 420 palabras × 5 semillas. Ahora [exerciseGenerator.ts](src/engine/exerciseGenerator.ts) excluye toda sílaba equivalente por `getWrittenSyllableKey` **o** `comparePhonological` respecto a la palabra objetivo y entre los propios distractores (`0` colisiones en `420 × 5 = 2,100` rondas verificadas en `activityAudit.test.ts`).
- **Ayudas:** pista visual y repetición de la palabra objetivo.
- **Evidencia adaptativa:** registra por `word.id` (`firstTry`, `assisted`).
- **Dificultad:** `1–5` según `word.tier` y número de sílabas extras (`extraDistractors`).
- **Manejo de error:** sacudida en la ficha equivocada, ánimo y permanencia de las sílabas ya colocadas.
- **Ambigüedades resueltas:** eliminadas tildes duplicadas y homófonos en fichas distractoras.
- **Vocabulario:** `420` palabras de `ACTIVE_DECODABLE_WORDS` (`0` excluidas de Fase 2).
- **Consigna:** `Escucha la palabra y toca sus sílabas en orden.` (`inst_word_build.mp3`).
- **Ilustración:** `EduIllustration` de la palabra objetivo (`missing: []`).

---

## 5. Lectura y comprensión de oraciones (`phraseRead` y `SentenceComposer`) — `F5.5`

- **Archivos:** [src/data/curriculum.ts](src/data/curriculum.ts), [src/data/sentenceExpansion.ts](src/data/sentenceExpansion.ts), [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts), [src/games/LiteracyGames.tsx](src/games/LiteracyGames.tsx), [src/components/SentenceComposer.tsx](src/components/SentenceComposer.tsx), [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts).
- **Habilidad:** lectura comprensiva de oraciones breves decodificables (`read_comprehend`), lectura guiada/ordenamiento (`read_with_me`), comprensión oral protegida (`listen_comprehend`) y composición libre guiada no evaluada (`SentenceComposer`).
- **Prerrequisitos:** evidencia en todas las sílabas requeridas reales de la oración (`verifyPhraseDecoding`).
- **Estímulo visual/auditivo:** oración palabra por palabra tocable para escucharla, pregunta específica (`questionPrompt`) y 3 opciones ilustradas; o modo `SentenceComposer` (*¿Quién?*, *¿Qué hace?*, *¿Qué?*).
- **Acción infantil:** leer/escuchar y elegir el dibujo que responde a la pregunta, ordenar palabras en secuencia, o componer una oración propia libre.
- **Corrección:** coincidencia exacta con `entry.correctArt`; `SentenceComposer` es creativo y no califica errores ni distorsiona métricas.
- **Distractores:** auditados sobre las 311 frases (`0` ambigüedades de dibujo/etiqueta). Las 266 oraciones expandidas restantes son colocaciones naturales en `es-MX` (`pasa` = verbo *pasar*, e.g. *"Pepe pasa la pelota."*).
- **Ayudas:** modo lectura lenta (`slowPhrase`), escucha por palabra, pista visual y degradación automática `resolvePhraseReadingMode` (`read_comprehend` → `listen_comprehend`) en las 18 frases clásicas con sílabas futuras.
- **Evidencia adaptativa:** separa comprensión oral (`listen_${targetId}`) de lectura autónoma (`${targetId}`); `SentenceComposer` no infla dominio.
- **Dificultad:** `tier 1–5` con verificación real de familias por texto (nunca solo por metadatos).
- **Manejo de error:** reintento amable y repetición de la pregunta específica.
- **Ambigüedades resueltas (**hallazgo real corregido en Fase 5**):** de las 311 `DECODABLE_PHRASES`, **`phrase_exp_dame_pomo` (`"Dame mi pomo."`)** era la única frase con vocabulario retirado/pendiente de Fase 2 (`pomo` → `perilla`). Se creó `EXCLUDED_ACTIVE_PHRASE_IDS` y **`ACTIVE_DECODABLE_PHRASES` (`310` activas; `283` guiadas activas)**, conectada a `getControlledPhrasePool`, `getGuidedSentences` y `generatePhraseRound`, preservando los `311` IDs históricos en `DECODABLE_PHRASES` para `audioCatalog.ts`.
- **Pendiente relacionado Fase 6:** las 10 frases naturales con `"copa"` (*"Mamá lava la copa."*, *"Pepe seca la copa."*) esperan el redibujo de `copa` (vaso con pie en lugar de trofeo).
- **Vocabulario:** `310` oraciones activas (`0` con `pomo`).
- **Consigna:** `Lee o toca cada palabra para escucharla y elige el dibujo correcto.`, `Ahora toca las palabras en orden para armar la frase.`, `Crea tu propia oración. Elige quién, qué hace y con qué objeto.`.
- **Ilustración:** `EduIllustration` en las 3 opciones (`missing: []`).

---

## 6. Escritura y trazado (`WritingTraceGame`, `WritingWordsGame`) — `F5.6`

- **Archivos:** [src/games/WritingTraceGame.tsx](src/games/WritingTraceGame.tsx), [src/games/WritingWordsGame.tsx](src/games/WritingWordsGame.tsx), [src/data/writingPractice.ts](src/data/writingPractice.ts), [src/engine/handwriting.ts](src/engine/handwriting.ts), [src/data/strokes.ts](src/data/strokes.ts).
- **Habilidad:** motricidad fina, direccionalidad de trazos (`trazos`, `figuras`, `vocales`, `numeros`, `letras`, `silabas`, `palabras`: **468** guías activas), copia/dictado de palabras (`word`: `394`), llenado de huecos (`blank`: `311`) y escritura de oraciones (`sentence`: `319`) — **`1,024` ejercicios activos**.
- **Prerrequisitos:** `skill_04_vowels` / `skill_07_syllables_simple` para sílabas/palabras; sin prerrequisitos para trazos básicos.
- **Estímulo visual/auditivo:** lienzo DPR-aware (`WritingTraceGame`) con punto verde inicial y flecha de dirección; celdas táctiles adaptativas con `ResizeObserver` (`WritingWordsGame`, áreas PR #28 **100 % preservadas**), botón *Escuchar*, selector *Dedo* / *Teclado* e ilustración de apoyo (`difficulty <= 2`).
- **Acción infantil:** trazar sobre la guía siguiendo el punto verde, o escribir letra por letra con dedo/teclado.
- **Corrección:** `WritingTraceGame` avanza por checkpoints direccionales (`advancePracticeSegment`); `WritingWordsGame` valida con `validateWrittenAnswer(..., 'initial_tolerant')` (conserva `Ñ ≠ N` y `Ü ≠ U`, tolera omisión de tilde aguda en escritura inicial).
- **Distractores:** no aplica (respuesta producida).
- **Ayudas:** demostración animada (*Mira cómo*), borrador por letra o palabra, *Ver ayuda* (muestra el modelo escrito) y *Practicar después* (registrado como asistido).
- **Evidencia adaptativa:** trazos de cifras (`trace_num_*`) separados del reconocimiento numérico; ayuda/demostración siempre marca `assisted: true`.
- **Dificultad:** `1–5` con progresión automática sugerida (`nextWritingMode`: `word` → `blank` → `sentence`).
- **Manejo de error:** marca únicamente las casillas dudosas/incorrectas (`data-uncertain`) permitiendo corregir una sola letra con dedo o teclado.
- **Ambigüedades resueltas (**Fase 5**):** excluidos los 2 ejercicios de `phrase_exp_dame_pomo` (`1,026` → `1,024`); actualizada la leyenda de `WritingWordsGame` de `"Una letra por cuadro. Sin acentos."` a **`"Una letra por cuadro. Tildes opcionales."`** (§17); al acertar omitiendo una tilde aguda, el feedback ahora enseña amablemente el modelo correcto: **`"¡Muy bien escrito! Con tilde se escribe: ..."`**.
- **Vocabulario:** `ACTIVE_DECODABLE_WORDS` y `ACTIVE_DECODABLE_PHRASES` (`0` entradas retiradas).
- **Consigna:** `Sigue el camino desde el punto verde.`, `Escucha y escribe la palabra.`, `Completa los espacios de la oración.`, `Escucha y escribe toda la oración.`.
- **Ilustración:** `EduIllustration` de la palabra/trazo cuando existe. **Pendiente Fase 8:** en `audioEngine.ts` los alias de `blank`/`sentence` todavía reutilizan `inst_mono_complete.mp3` / `extra_aa78cbdf.mp3` y se reemplazarán por clips dedicados en el paquete Muse.

---

## 7. Memorama educativo (12 variantes) — `F5.7`

- **Archivos:** [src/games/MemoryAndPuzzleGames.tsx](src/games/MemoryAndPuzzleGames.tsx), [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts), [src/engine/boardLayout.ts](src/engine/boardLayout.ts).
- **Habilidad:** memoria de trabajo visual/auditiva y asociación exacta (`imagen_imagen`, `letra_letra`, `mayus_minus`, `letra_dibujo`, `silaba_silaba`, `silaba_imagen`, `numero_cantidad`, `palabra_imagen`, `suma_resultado`, `resta_resultado`, `sonido_imagen`, `sonido_letra`).
- **Prerrequisitos:** progresión de 15 niveles (`4` a `24` tarjetas); no exige prerrequisitos previos para exploración visual.
- **Estímulo visual/auditivo:** cuadrícula dinámica (`computeMemoryGrid`) sin scroll que se adapta al ancho/alto disponible; al voltear cada carta reproduce su texto/sonido (`word`/`letter`/`syllable`/`number`/`math`).
- **Acción infantil:** voltear dos tarjetas para encontrar cada pareja única.
- **Corrección:** coincidencia exacta por `pairId`.
- **Distractores / unicidad de parejas (**hallazgos reales corregidos en Fase 5**):**
  - En **`letra_dibujo`**, **22/40** semillas previas mezclaban iniciales homófonas (`B:Ballena`/`V:Vaca`, `S:Sol`/`Z:Zapato`/`X:Xilófono`, `Q:Queso`/`K:Koala`, `H:Helado`/`E:Elefante`). Ahora se selecciona con **`getInitialPhoneme(a.word)` único** (`18` fonemas distintos >= `12` parejas máx. → **0 colisiones** en `40 × 24` cartas verificadas).
  - En **`silaba_silaba`**, ahora se garantiza **`toPhonologicalEsMx(s.syllable)` único** (elimina pares `ba`/`va` en el mismo tablero).
  - En `silaba_imagen`, `suma_resultado`, `resta_resultado`, `sonido_letra`, `sonido_imagen`: **0** colisiones en `40` semillas (resultados únicos y sílabas iniciales reales).
- **Ayudas:** resaltado dorado en una pareja pendiente según `learningAids` (`hintPairId`).
- **Evidencia adaptativa:** terminar el tablero habilita progresión del área `memorama` sin contaminar métricas de lectura ni matemáticas (`isCompletionBasedArea`).
- **Dificultad:** `2..12` parejas (`4..24` cartas) y rango aritmético según `difficulty`.
- **Manejo de error:** las dos tarjetas vuelven a voltearse tras `760ms` con sonido suave `wrong` y ánimo sin castigo.
- **Ambigüedades resueltas:** eliminadas colisiones fonéticas en `letra_dibujo` y `silaba_silaba`.
- **Vocabulario:** `UNIQUE_IMAGE_GALLERY` (`472` sustantivos concretos con clip Muse en ambas voces), `ACTIVE_DECODABLE_WORDS`, `ALPHABET` y `SYLLABLE_FAMILIES`.
- **Consigna:** `Voltea dos tarjetas y encuentra todas las parejas.` + instrucciones específicas por variante (`inst_memory.mp3` y `extra_*`).
- **Ilustración:** `WorldObjectArt` y `EduIllustration` (`missing: []`).

---

## 8. Cuentos interactivos (16 historias, 45 páginas, 24 preguntas) — `F5.8`

- **Archivos:** [src/data/stories.ts](src/data/stories.ts), [src/data/levels.ts](src/data/levels.ts), [src/games/LogicAndStoriesGames.tsx](src/games/LogicAndStoriesGames.tsx), [src/audio/audioEngine.ts](src/audio/audioEngine.ts).
- **Habilidad:** comprensión oral literal e inferencial sencilla y lectura acompañada (palabras resaltadas y tocables; **`0/16` etiquetados como lectura autónoma**).
- **Prerrequisitos:** progresión narrativa de `tier 1–3` en `cuentos_lv_1..15`.
- **Estímulo visual/auditivo:** narración grabada `story_{id}_p{n}.mp3` (45/45 en ambas voces), velocidad normal/lenta (`0.78×`), ilustraciones etiquetadas y botones palabra por palabra.
- **Acción infantil:** escuchar, tocar palabras individuales, elegir decisiones ramificadas (`choice`) y responder preguntas de comprensión (`question`).
- **Corrección:** las decisiones ramificadas no alteran precisión de comprensión; las preguntas de comprensión (`24`) tienen exactamente 1 respuesta correcta verificada y opciones barajadas.
- **Distractores:** auditados en las 24 preguntas (`0` respuestas dobles).
- **Ayudas:** botón *Leer página*, control *Velocidad: Lenta*, resaltado dorado de la respuesta correcta según `learningAids`.
- **Evidencia adaptativa:** registra por `question.id` (`firstTry`, `assisted`) sin confundir escucha con lectura autónoma (`data-reading-modality` añadido en `cuentos-menu`).
- **Dificultad:** `tier 1–3`.
- **Manejo de error:** vibración suave en la opción incorrecta + `pickMotivationalPhrase('error')` + repetición de la pregunta si `extraAudio`.
- **Hallazgos reales corregidos en Fase 5 (`F5.8`):**
  1. **`cuentos_lv_6` (`src/data/levels.ts:418`):** título visible corregido de `"El pingüino de cristal"` a **`"El reino de cristal"`** (el cuento trata sobre el oso blanco y el búho, sin ningún pingüino; se conservan `id: 'cuentos_lv_6'` y `storyId: 'pinguino_cristal'`).
  2. **`cohete_estrellas` página `e2` (`src/data/stories.ts:373`):** pregunta corregida de `"¿Qué planeta visita primero el gato astronauta?"` a **`"¿A dónde viaja primero el gato astronauta?"`** (ni la Luna ni el Sol son planetas). **§40:** `extra_37117591.mp3` marcado como pendiente transparente en `audioCatalog.ts` / `export-muse-pending.ts` y cubierto temporalmente con alias neutro `phrase_rg_3.mp3` hasta grabación de Muse en Fase 8.
  3. **`mono_mapa` página `m2` (`src/data/stories.ts:133`):** `fullText` se conserva temporalmente sincronizado con `story_mono_mapa_p2.mp3` (`"un tomate y una piña"`) y se añade bandera `revisar_fase8_mono_mapa_m2_melon` para armonizar texto/audio con `"El melón"` en Fase 8.
  4. **Subtítulos honestos (§26):** `mariposa_faro` (`"Cuento acompañado con R, F y C"`) y `cohete_estrellas` (`"Comprensión y aventura en el espacio"`).
  5. **Limpieza de puntuación:** al tocar una palabra se limpia `[.,¡!¿?:;«»"]` antes de pedir su clip `word`.
- **Vocabulario:** historias infantiles en `es-MX`; nota sobre `"¿A dónde volvieron?"` en `sirena_medusa` (válida según RAE/DPD).
- **Consigna:** `Cuentos interactivos. Escucha, toca las palabras y decide la historia.` (`extra_888e24f9.mp3`).
- **Ilustración:** `EduIllustration` de página y opciones (`missing: []`).

---

## 9. Matemáticas y operaciones (`count`, `findNumber`, `bubbles`, `stars`, `addition`, `subtraction`) — `F5.9`

- **Archivos:** [src/games/NumbersAndMathGames.tsx](src/games/NumbersAndMathGames.tsx), [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts), [src/engine/advancedMath.ts](src/engine/advancedMath.ts).
- **Habilidad:** conteo uno a uno (`1..20`), reconocimiento numérico (`1..100`), sumas y restas concretas (`<= 12`) y cálculo simbólico en estrellas (`advancedMath.ts` retos 30/50/100).
- **Prerrequisitos:** progresión libre contigua por evidencia (`frontier` en `generateCountRound` y `learned` en `generateMathOpRound`).
- **Estímulo visual/auditivo:** islas orgánicas de `WorldObjectArt`, ecuación `a + b = ?` / `a − b = ?`, burbujas/estrellas flotantes, clips `num_0..100.mp3` y `sum_*.mp3` o expansión grabada completa hasta 100.
- **Acción infantil:** tocar objetos para contarlos/quitarlos y elegir el número correcto.
- **Corrección:** `val === roundData.target`. En resta concreta no califica hasta quitar los `b` objetos solicitados.
- **Distractores:** cercanos y únicos (`Set` verificado), acotados al rango máximo enseñado.
- **Ayudas:** conteo por voz y contador total acumulativo desactivados por defecto (Anexo O) y habilitables desde `learningAids`; pista visual opcional.
- **Evidencia adaptativa:** separa `count_N` de `num_N`, `add_a_b` y `sub_a_b`; usar conteo guiado marca `assisted: true`.
- **Dificultad:** `1–5` más retos opcionales 30/50/100 persistentes.
- **Manejo de error:** reinicia objetos contados (`count`/`addition`) e invita a volver a contar sin castigo.
- **Hallazgos reales corregidos en Fase 5 (`F5.9`):** en [NumbersAndMathGames.tsx](src/games/NumbersAndMathGames.tsx), concordancia singular visible en resta concreta (`roundData.b === 1` → **`"Toca 1 para quitarlo. ¿Cuántos quedan?"`**) y en feedback de acierto (`val <= 1` → **`"¡Muy bien! Es uno."` / `"¡Muy bien! Es cero."`**). Texto hablado preservado sin romper los `10,000+` clips validados por `exerciseGenerator.test.ts:312`.
- **Vocabulario:** `numberToSpanish(0..100)` verificado limpio en `es-MX`.
- **Consigna:** `¿Cuántos hay en total?`, `Toca 1 para quitarlo / N para quitarlos. ¿Cuántos quedan?`, `¿Cuánto es A más/menos B?`.
- **Ilustración:** `WorldObjectArt` del mundo activo (`worldMissing: []`).

---

## 10. Lógica, clasificación y «El diferente» (11 mecánicas) — `F5.10`

- **Archivos:** [src/games/LogicAndStoriesGames.tsx](src/games/LogicAndStoriesGames.tsx), [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts), [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts).
- **Habilidad:** comparación cuantitativa (`compare`), patrones (`pattern`), discriminación visual/categorial (`oddOne`), orden creciente (`sequence`), clasificación semántica (`classify`), encontrar diferencias en escenas reales (`differences`), figura escondida (`hidden`), sombras (`shadows`), figuras geométricas (`shapes`), laberinto real DFS (`maze`) y memoria secuencial auditiva (`soundSeq`).
- **Prerrequisitos:** nivel de dificultad `1–5` del área `logica`.
- **Estímulo visual/auditivo:** cuadrículas dinámicas (`computeBalancedSquareGrid` en `oddOne`), nidos pastel temáticos (`.lea-classify-nest` en `classify`), laberinto perfecto navegable por arrastre, siluetas, escenas SVG comparables y consignas grabadas.
- **Acción infantil:** tocar la caja/opción/figura/diferencia correcta o arrastrar en el laberinto.
- **Corrección:** una única respuesta válida inequívoca por ejercicio (en `oddOne`, exactamente 1 ítem con `isOdd: true` y 5 rasgos alternados sin repeticiones consecutivas).
- **Distractores:** auditados y depurados en **Fase 5 (`F5.10`)**:
  - **`UNIQUE_IMAGE_GALLERY`** depurada de **`532` → `472`** entradas concretas (`NON_CONCRETE_IMAGE_ART_KEYS`: excluidos `60` verbos, adjetivos, abstractos y numerales como `plegable`, `dorado`, `rápido`, `aplica`, `corazon`, `dos`, `trece`, `quince`); **472/472 (100 %)** disponen de clip de palabra Muse en ambas voces.
  - **`EXPANDED_CLASSIFY_GROUPS`** depurado: etiquetas capitalizadas (`Animales`, `Alimentos`, `Vehículos`, `Lugares`), excluidos falsos miembros (`joroba`, `galope`, `aleta`, `plumaje`, `manada`, `pata` de `animal`; `entero`, `cumple` de `comida`; `rápido` y `vuelo` de `vehiculos_extra`; `subida`, `piso` de `lugar`) y distractores no concretos.
- **Ayudas:** pista visual dorada (`showHint` / siguiente paso en laberinto / siguiente diferencia) condicionada por `learningAids`.
- **Evidencia adaptativa:** registra por `round.itemId` (`logic_*`).
- **Dificultad:** `1–5` (cantidad de elementos, longitud de patrón/secuencia, dimensiones de laberinto `4×6`..`6×8`, cantidad de diferencias `2..4`).
- **Manejo de error:** vibración suave + ánimo + repetición opcional de consigna si `extraAudio`.
- **Ambigüedades resueltas (**hallazgo real corregido en Fase 5**):**
  - En **`shapes`**, **`"Toca la figura que es un estrella."` → `"Toca la figura que es una estrella."`** (`article: 'un' | 'una'` en `SHAPE_BANK`). **§40:** `extra_8817d11a.mp3` marcado como pendiente transparente para Fase 8; `expandRecordedSpeech` reproduce temporalmente `inst_catch.mp3` + `extra_2d14251d.mp3` (*"Toca solamente el que te pido... estrella"*), nunca el MP3 obsoleto `extra_d562f3f9.mp3` (`"un estrella"`).
- **Vocabulario:** `472` sustantivos concretos ilustrables (`0` adjetivos/verbos en `hidden` o `soundSeq`).
- **Consigna:** 11 consignas habladas específicas (con alias temporales en `maze`, `differences` y `lugares` anotados para grabaciones dedicadas en **Fase 8**).
- **Ilustración:** `EduIllustration`, `WorldObjectArt`, `ShapeSvg`, `DifferenceScene` (`missing: []`).

---

## 11. Rompecabezas (`puzzle`) — `F5.11`

- **Archivos:** [src/games/MemoryAndPuzzleGames.tsx](src/games/MemoryAndPuzzleGames.tsx), [src/art/WorldMotifArt.tsx](src/art/WorldMotifArt.tsx) (protegido SHA-1), [src/data/worldMotifs.ts](src/data/worldMotifs.ts) (protegido SHA-1).
- **Habilidad:** percepción espacial, relación parte–todo y coordinación visomotora.
- **Prerrequisitos:** progresión de 15 niveles (`2, 4, 6, 9, 12, 16, 25, 36` piezas).
- **Estímulo visual/auditivo:** imagen maestra del mundo activo (`PuzzleMasterIllustration`, 4 composiciones distintas por mundo) cortada exactamente por `viewBox` SVG; bandeja paginada sin scroll y botón *Ampliar* en `16/25/36` piezas.
- **Acción infantil:** tocar o arrastrar una pieza hacia su casilla correcta.
- **Corrección:** coincidencia exacta `pieceToPlace === slotIdx`.
- **Distractores:** las demás casillas vacías y piezas restantes de la bandeja.
- **Ayudas:** guía fantasma desvanecida (*Ver imagen*) y resaltado de destino (`hintSlot`) condicionados por `learningAids`.
- **Evidencia adaptativa:** registra por ranura (`puzzle_${worldId}_${total}_${slotIdx + 1}`) y considera completar el tablero sin exigir azar (`isCompletionBasedArea`).
- **Dificultad:** `2..36` piezas (`cols × rows`).
- **Manejo de error:** vibración breve en casilla incorrecta + mensaje `Observa los bordes y los colores de la pieza.` (si `extraAudio`).
- **Ambigüedades resueltas / estado:** auditadas consignas y controles (`Piezas: X / Y`, `Elige una pieza`, `¡Imagen completa!`, `Ver imagen` / `Ocultar guía`, `Ampliar` / `Ver completo`). Sin defectos lingüísticos.
- **Vocabulario:** títulos de rompecabezas de los 32 mundos (protegidos por hash).
- **Consigna:** `Toca una pieza y luego toca su lugar en el tablero para armar la imagen.` (`inst_puzzle.mp3`).
- **Ilustración:** terrenos y motivos reales de los 32 mundos (sin reintroducir ampliación Q).

---

## 12. Textos transversales UI y mensajes motivacionales — `F5.12`

- **Archivos:** [src/data/phrases.ts](src/data/phrases.ts), [src/components/](src/components/), [src/App.tsx](src/App.tsx).
- **Auditoría ejecutada en Fase 5:**
  - **`MOTIVATIONAL_PHRASES` (`255/255`):** revisadas en `es-MX`, ortografía, signos `¿?`/`¡!` y ausencia de lenguaje punitivo o regionalismos (`vale más` / `valentía` confirmados usos estándar de *valer* y *valentía*).
  - **Componentes UI (`ParentPanel`, `OnboardingWizard`, `GameHud`, `StudyHub`, `RewardsAlbum`, `WorldPreferences`, `CloudBackupPanel`, `MotivationCollection`, `PetPicker`, `SentenceComposer`, `MonoSelectorHub`):** cero referencias residuales a `"Monosílabos"` visibles, cero regionalismos (`coche`, `nevera`, `chupete`, `banana`, `guisante`, `mopa`, `valija`, `bañera`, `chaqueta`, `tiza`, `batido`, `pupusa`, `pomo`), y cero cadenas visibles con signos `¿`/`¡` faltantes.
  - **Textos de consola/CSS:** los comentarios históricos de iteraciones previas en `src/index.css` no afectan al usuario ni a la interfaz visible.

---

## Registro transparente de pendientes delegados a Fases 6 y 8

1. **Fase 6 (Ilustraciones):**
   - 10 SVGs nuevos para `PENDING_ES_MX_REPLACEMENTS` (`ruleta`, `ocho_vocab`, `pavo`, `guerrero`, `menique`, `lechuga`, `ninera`, `noche`, `bicho`, `feliz`).
   - Refinar `frasco`, `playera`, `fogata`; redibujar `cometa` (papalote vs astro), **`copa`** (vaso con pie coherente con las 10 frases `"lava la copa"` / `"seca la copa"`), espejo `lima`/`oral_limon` y pares casi idénticos.
   - Revisar hojas `vocabulario-01..09.html`, `motivos-01..08.html` y `actorGaps: ["pez"]`.
2. **Fase 8 (Paquete oficial de audio para Muse — `0` regeneraciones propias):**
   - **`extra_37117591.mp3`** (`cuentos`, pendiente §40): `"¿A dónde viaja primero el gato astronauta?"` (respaldo temporal: `phrase_rg_3.mp3`).
   - **`extra_8817d11a.mp3`** (`instrucciones`, pendiente §40): `"Toca la figura que es una estrella."` (respaldo temporal: `inst_catch.mp3` + `extra_2d14251d.mp3`).
   - **`story_mono_mapa_p2.mp3`** (`cuentos`, bandera `revisar_fase8_mono_mapa_m2_melon`): armonizar `"un tomate y una piña"` con `"El melón"`.
   - Clips heredados de alias (`WritingWordsGame` `blank`/`sentence`, `maze`, `differences`, `lugares`, `ALPHABET` `nn`/`w`/`y` incl. 5 clips de `Yoyó` → `Yoyo`), `hello.mp3` duplicado, 7 MP3 fuera de catálogo y 34 palabras nuevas de `PENDING_ES_MX_REPLACEMENTS`.
