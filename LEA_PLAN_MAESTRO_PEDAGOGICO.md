# LEA — Plan Maestro de Auditoría, Reestructuración y Perfeccionamiento Lingüístico y Pedagógico

> **Versión:** 3.0 (Fases 0–9 completadas y certificadas en CI sobre `e9f2a97` [5/5 jobs verdes]; Fase 10 `F10.1`–`F10.2` completadas, `F10.3`–`F10.4` en validación con PR hacia `main` y Deploy Preview de Netlify, **sin fusionar**)
> **Fecha:** 2026-12-21
> **Repositorio:** `davidmelo95/LEA-APP`
> **Estándar lingüístico objetivo:** español mexicano (`es-MX`), natural, cotidiano, infantil (4–8 años, foco principal: niña mexicana de 6 años).
> **Fuente de verdad operativa:** este documento + [LEA_CHECKPOINT_PEDAGOGICO.md](LEA_CHECKPOINT_PEDAGOGICO.md) + [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md) + [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) + [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) + [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) + [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) + [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) + [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) + [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv).
> **Regla rectora:** ejecución incremental por fases, subfases y lotes pequeños, verificables y reversibles. **Prohibido ejecutar todo en una sola pasada.** La calidad educativa prevalece sobre cuotas numéricas.

---

## 1. Estados permitidos

- `Pendiente`
- `En análisis`
- `En implementación`
- `En validación`
- `Bloqueado`
- `Completado y verificado`

---

## 2. Reglas no negociables y límites de seguridad

1. **Rama de trabajo:** `feat/auditoria-linguistica-pedagogica` (creada desde `main` en `20719d0`). **No fusionar a `main` sin autorización explícita del propietario.**
2. **Respaldo:** `backup/pre-auditoria-linguistica-2026-12-19` en `20719d0`, ya publicado en `origin`. Se conservan respaldos históricos previos (`backup/pre-responsive-audit-2026-12-19`, `backup/pre-iter2-2026-12-19`, `backup/pre-iter3-2026-12-19`).
3. **Audios de Muse:** preservar exactamente los 1,260 MP3 originales (630 femeninos y 630 masculinos) y la paridad total actual en disco (**4,097 MP3 por voz**). **No regenerar ni reemplazar audios por cuenta propia** y no presentar TTS como voz grabada. El paquete de audio para Muse solo se genera en la **Fase 8**, cuando el contenido esté estabilizado.
4. **Progreso y compatibilidad:** no borrar perfiles, no reiniciar progreso, no eliminar estrellas (`totalStarsEarned`, `spentStars`), no bloquear recompensas ya ganadas, no reutilizar IDs históricos para significados distintos, preservar los 165 niveles, 32 mundos, 320 IDs de tesoros, 8 mascotas, Casita `360×300` + `petPosition`, `dispenser` de recompensas y orientación horizontal A1.
5. **Firebase y offline:** preservar funcionamiento offline PWA, respaldos JSON, autenticación Google y sincronización multidispositivo. **No modificar `firestore.rules` de producción ni facturación.** No reportar sincronización física como validada hasta probarla en dispositivos reales.
6. **Diseño responsivo:** conservar todas las mejoras responsivas y de UX logradas en PR #28 (`20719d0`).
7. **Entorno:** `npm run build` modifica iconos en `public/` (`writeLauncherAssets()`); revertir siempre con `git checkout -- public/ && rm -f public/lea-*.png` antes de commitear. No stagear `dist/`, `node_modules/`, `package-lock.json` ni `ui-audit/`.

---

## 3. Línea base de Fase 0 (verificada en `20719d0`)

### 3.1. Estado de ramas, PR y CI
- `main`: `20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf` (merge de PR #28 `fix/responsive-ui-audit`, 16 commits de Iteraciones 1–3).
- `backup/pre-auditoria-linguistica-2026-12-19`: `20719d0` (en `origin`).
- `feat/auditoria-linguistica-pedagogica`: commit `27e5fa4` (Fase 0) + commit de Fase 1 (rama activa).
- PR abierto previo (no tocado): PR #26 `fix/lea-responsive-system` (`74b03b6dd816f866d1fa5eeb8ced9736869a79c8`, actualizado `2026-12-18T04:06:06Z`). Pendiente de decisión del propietario (cerrar/archivar o revisar).
- CI de `main` run [`50570356672`](https://github.com/davidmelo95/LEA-APP/actions/runs/50570356672): **`completed / success`** (`2026-12-20T02:38:42Z`, `0` pasos fallidos, incluyendo verificación visual y táctil en Chromium).

### 3.2. Resultados de pruebas base en local (Node `v22.23.5`; CI usa Node `24`)
| Comando | Resultado | Nota |
|---|---|---|
| `npm run lint` | OK (0 errores) | TypeScript en `20719d0` |
| `npm test` | **190/190 pass** (185 tests en suites reportadas, 9.42 s) | Sin regresiones previas |
| `node --import tsx --test src/cloud/*.test.ts` | **13/13 pass** (867 ms) | Pruebas locales sin emulador (`firebase` CLI no disponible en VM) |
| `npm run build` | OK (23.74 s, PWA precache 49 entradas, 13,177.68 KiB) | `public/` restaurado después |
| `export-practice-coverage.ts` | OK | `ui-audit/cobertura-pedagogica.json` |
| `export-visual-audit.ts` | OK | `ui-audit/auditoria-grafica.json`, `motivos-01..08.html`, `vocabulario-01..09.html` |
| `export-muse-pending.ts` | OK | 0 pendientes respecto a `buildFullAudioCatalog()` actual |

### 3.3. Inventario cuantitativo exacto en `20719d0`
- **Abecedario (`ALPHABET`):** 27 letras (con `Ñ`).
- **Familias silábicas (`SYLLABLE_FAMILIES`):** 20 grupos (7 *core*: `M, P, S, L, T, N, D`; 13 *expanded*: `F, B, V, R, J, Ñ, CH, C, G, INV, PL, TR, BR`) = **100 sílabas**.
- **Vocabulario:**
  - `WORDS`: **501** (`DECODABLE_WORDS`: **500**; único solo oral en `WORDS`: `elefante` [`e-le-fan-te`] porque `fan` no pertenece al catálogo enseñado).
  - `PRACTICE_WORDS`: **467** (`PRACTICE_DECODABLE_WORDS`: **351**; **116** exclusivas fuera de `WORDS`).
  - `EXPANDED_WORDS`: **69** (0 exclusivas fuera de `WORDS`).
  - **`COMBINED_UNIQUE_WORDS`: 617** (`reconMismatches: 0`, `dupWordDifferentIds: 0`, `sharedArtKeys: 0`).
- **Fonología (`PHONOLOGICAL_EXERCISES`):** **1,147** (`rhyme`: 79, `initialSound`: 447, `syllableCount`: 621).
- **Oraciones:** `DECODABLE_PHRASES`: **311**, `EXPANDED_SENTENCES`: **267**, `UNIQUE_SENTENCES`: **311**, `GUIDED_SENTENCE_SYLLABLES`: **284**.
- **Escritura:** `WRITING_EXERCISES`: **1,105** (`word`: 473, `blank`: 312, `sentence`: 320), `TRACE_GUIDES`: **503** (`trazos`: 6, `figuras`: 5, `vocales`: 10, `numeros`: 100, `letras`: 27, `silabas`: 100, `palabras`: 255).
- **Cuentos (`INTERACTIVE_STORIES`):** **16** (45 páginas, 24 preguntas).
- **Frases motivacionales (`MOTIVATIONAL_PHRASES`):** **255**.
- **Estructura general:** 11 áreas × 15 niveles = **165** `ADVENTURE_LEVELS`; 12 `STUDY_GROUPS`; 871 `STUDY_TOPICS`; 32 `WORLDS` (15 `nina`, 17 `nino`); 8 `PETS`; 320 `TOTAL_CATALOG_REWARDS` (230 `ALL_WEARABLES`, 72 `ALL_FURNITURE`, 40 `TROPHIES`, 16 `STICKER_COLLECTIONS`, 8 `MISSIONS`).
- **Audio:**
  - `public/audio/femenina-natural/`: **4,097** MP3.
  - `public/audio/masculina/`: **4,097** MP3.
  - `MUSE_RECORDED_FILES`: **4,097** (paridad exacta, 0 huérfanos entre carpetas y manifiesto; el dato histórico `4,098` era erróneo).
  - `buildFullAudioCatalog()`: **4,091** entradas (**4,090** `fileName` únicos; `hello.mp3` duplicado entre `id: "hello"` [`instrucciones`] e `id: "rg_1"` [`motivacion`]).
  - **7 MP3 en disco y `recordedFiles.ts` fuera de `buildFullAudioCatalog()`:** `extra_0de6e165.mp3`, `extra_341609f9.mp3`, `extra_ef72332f.mp3`, `phono_phoneme_l.mp3`, `phono_phoneme_m.mp3`, `phono_phoneme_p.mp3`, `phono_phoneme_s.mp3`.
  - Nota: `public/audio/pending-audio-report.json` es un reporte histórico del `2026-12-13` (630/631 clips iniciales) y deberá aclararse en Fase 8 sin sobrescribirlo prematuramente.
- **Brechas de cobertura actuales (`ui-audit/cobertura-pedagogica.json`):**
  - Contextual < 3: `vu` (1), `ñi` (2), `ñu` (1), `el` (2), `un` (1).
  - Decodificable (`decodingBySyllable`): **`vu` (0)**, **`un` (0)**, `ñu` (1), `bra` (1), `ple` (1), `ñi` (2), `el` (2), `fu` (2), `chu` (2), `bre` (2), `tre` (2).
- **Auditoría visual base (`export-visual-audit.ts`):** `vocabulary: 617`, `decodable: 500`, `educationalKeys: 628`, `missing: []`, `worlds: 32`, `worldMissing: []`, `actorGaps: ["pez"]`, `activitySlots: 320`, `rewardSlots: 320`.

### 3.4. Hallazgos iniciales confirmados (antes de editar código)
1. **Confusión fonología vs ortografía en `src/data/practicePhonology.ts` (L16, L30, L42):** `initSound()` colapsa `v→b`, `z→s`, `c[ei]→s`, `g[ei]→j`, `c[aou]→k`, `qu[ei]→k`, `gu[ei]→g`, mientras la consigna pregunta `"¿Qué dibujo comienza con la misma sílaba que ...?"`. De 447 `initialSound`, **31** tienen `promptSyl !== answerSyl`: **3** legítimos de fonema (`phoneme_m`, `phoneme_s`, `phoneme_l`, consigna `"mismo sonido"`) y **28** `practice_initial_*` que mezclan grafías distintas (`B/V`, `S/Z`, `C/K`) bajo `"misma sílaba"`.
2. **Vocabulario regional/poco frecuente en banco activo:** **36/56** candidatos sospechosos confirmados en los 617 vocablos (`BANANA`, `SÉSAMO`, `COMETA`, `BAÑERA`, `SILO`, `SODA`, `NEVERA`, `RULO`, `CHOPO`, `CHUPETE`, `ENCHUFE`, `PLISADO`, `COCHE`, `CHAQUETA`, `MOPA`, `PUPUSA`, `POTE`, `NATA`, `DÍNAMO`, `FAROLA` [`id: faro_luz`], `BATEA`, `BATIDO`, `BÍPEDO`, `VALIJA`, `VOLUTA`, `RIBETE`, `JABATO`, `JOROPO`, `GUEDEJA`, `GUIÑAPO`, `BROCADO`, `BABUCHA`, `BOTIJO`, `SETA`, `tiza`, `guisante`).
3. **Abecedario (`src/data/curriculum.ts` L94–122):** `Ñ/ñ: Ñandú` (poco común en México), `W/w: Waffle` (anglicismo), `Y/y: Yoyó` (revisar acentuación `yoyo`/`yoyó` en DEM/RAE), pistas vagas en `V` (`"suena como vaca"`) y `Z` (`"suena como zapato"`), y falta tratamiento progresivo de múltiples sonidos en `C, G, X`.
4. **Normalización y segmentación:** `src/data/writingPractice.ts:7` (`normalizeWritingAnswer`) elimina acento agudo (`\u0301`) y diéresis (`\u0308`); `src/data/practiceVocabulary.ts:4516` (`normalizeSyllable`) elimina tildes `áéíóú`. Falta auditar límites silábicos reales (hiatos, diptongos, sílabas cerradas, ej. `miel`, `elote`, `puerta`, `elefante`, `quince`) en las 617 entradas.
5. **Estructura curricular (`src/data/levels.ts:101-103`):** el área `id: 'mono'` se titula `"Monosílabos"`, aunque enseña sílabas (`ma · me · mi · mo · mu`). `C` agrupa `ca/co/cu/que/qui`; `G` agrupa `ga/go/gu/gue/gui`; faltan `ce/ci`, `ge/gi`, `za/ze/zi/zo/zu`, `güe/güi`, `ll`, `y`, `rr`, `k`, `x`, `h` y sílabas VC/CVC/CCV adicionales.
6. **Motor adaptativo (`src/engine/adaptive.ts:94`):** `inferItemCategory` no separa reconocimiento auditivo, visual, grafema-fonema, sílaba escrita, decodificación, ortografía, vocabulario y comprensión.
7. **Pruebas existentes acopladas/insuficientes:** `src/engine/practiceCoverage.test.ts:70` revisa homófonos `B/V` en distractores pero no los `28` `practice_initial_*` ambiguos; `src/audio/audioAudit.test.ts:26` valida existencia de archivos, no corrección lingüística independiente.

---

## 4. Arquitectura de fases, subfases y tareas

### Fase 0 — Diagnóstico y preparación (Bloque A, parte 1)

| ID | Tarea | Dep. | Archivos | Riesgos | Criterios de aceptación | Pruebas | Estado | Evidencia / Commit |
|---|---|---|---|---|---|---|---|---|
| F0.1 | Confirmar estado de `main`, merge PR #28 y PRs abiertos | — | Git/GitHub | Confundir rama base | `main` en `20719d0`, PR #26 inventariado sin tocar | `gh pr view`, `git log` | `Completado y verificado` | PR #28 fusionado en `20719d0`; PR #26 `OPEN` (`74b03b6`) |
| F0.2 | Crear respaldo remoto y rama de trabajo | F0.1 | Git | Pérdida de estado base | `backup/pre-auditoria-linguistica-2026-12-19` en `origin`, rama `feat/auditoria-linguistica-pedagogica` | `git branch -vv` | `Completado y verificado` | Ambas apuntan a `20719d0` |
| F0.3 | Inventario cuantitativo de contenidos, arquitectura y audio | F0.2 | `src/data/*`, `src/engine/*`, `src/audio/*`, `public/audio/*` | Cifras heredadas desactualizadas | Conteos verificados desde código y disco (`617`, `4,097`, `1,147`, etc.) | Script `npx tsx` + `fase0-inventory.json` | `Completado y verificado` | `4,097` MP3/voz, `hello.mp3` duplicado, 7 MP3 fuera de catálogo |
| F0.4 | Detección inicial de anomalías lingüísticas/pedagógicas | F0.3 | `practicePhonology.ts`, `curriculum.ts`, `writingPractice.ts`, `practiceVocabulary.ts`, `levels.ts`, `adaptive.ts` | Corregir antes de planificar | Hallazgos documentados con ruta y línea exacta, sin editar código | Inspección estática y `tsx` | `Completado y verificado` | 31 `initialSound` divergentes (28 ambiguos), 36/56 vocablos sospechosos |
| F0.5 | Línea base de pruebas, build y exportadores | F0.2 | `package.json`, `ui-audit/*` | Build ensucia `public/` | `lint`, `test`, `cloud`, `build` y 3 exportadores en verde; `public/` restaurado | `npm run lint/test/build`, `cloud`, exportadores | `Completado y verificado` | `lint` 0, `190/190`, `13/13`, `build` 23.74 s (49 precache), Node `v22.23.5` |
| F0.6 | Verificar CI exacto en `main` (`50570356672`) | F0.1 | `.github/workflows/lea-ci.yml` | CI aún corriendo al cerrar Fase 0 | Registrar estado real (en progreso o verde) y revisar artefactos | `gh run view 50570356672` | `Completado y verificado` | Run `50570356672`: `completed / success` (`2026-12-20T02:38:42Z`, `0` fallos) |
| F0.7 | Elaborar `LEA_PLAN_MAESTRO_PEDAGOGICO.md` y `LEA_CHECKPOINT_PEDAGOGICO.md` | F0.3–F0.5 | `LEA_PLAN_MAESTRO_PEDAGOGICO.md`, `LEA_CHECKPOINT_PEDAGOGICO.md` | Omitir subfases o inflar estados | Plan completo Fases 0–10 + checkpoint fiel + commit en rama de trabajo | Revisión documental y `git status` | `Completado y verificado` | Commit `27e5fa4` |

> **Nota sobre inspección en vivo de Fase 0:** la verificación visual base de `20719d0` (mismo árbol que `65dedf0` en PR #28) cuenta con hojas de contacto recién generadas en `ui-audit/` (`motivos-01..08.html`, `vocabulario-01..09.html`) y el job Chromium `50570356672` aprobado en `success`. La inspección interactiva actividad por actividad en navegador real se ejecuta de forma dirigida en Fases 5, 6 y 9.

---

### Fase 1 — Fundamentos lingüísticos y pedagógicos (Bloque A, parte 2)

| ID | Tarea | Dep. | Archivos | Riesgos | Criterios de aceptación | Pruebas | Estado | Evidencia / Commit |
|---|---|---|---|---|---|---|---|---|
| F1.1 | Consultar fuentes oficiales (RAE, ASALE, DPD, DEM de Colmex, AML, Diccionario de americanismos, SEP Lenguajes fases 2 y 3) | F0.7 | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md` | Mezclar normas de España/Cono Sur o modismos locales | Citas verificables por decisión clave (`seseo`, `yeísmo`, `B/V`, `yoyo`/`yoyó`, `ñ`, `x`, tildes, abecedario de 27 letras) | Revisión de fuentes web verificadas (DAMER, SEP 2024, refs RAE/DPD/DEM/AML) | `Completado y verificado` | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md` §2 (acceso directo a `rae.es`/`dem.colmex.mx` anotado como limitación) |
| F1.2 | Formalizar estándar lingüístico `es-MX` (léxico, registro infantil 4–8 años, ortografía, acentuación, signos, mayúsculas con tilde) | F1.1 | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md` | Prohibir palabras útiles por sesgo excesivo | Reglas operativas de adaptación vs conservación vs explicación contextual (ej. `pupusa`, `enchufe`/`contacto`, `cometa`, `papa`/`papá`) | Checklist de coherencia contra ejemplos reales | `Completado y verificado` | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md` §1, §3, §8 |
| F1.3 | Definir taxonomía lingüística operativa (letra, nombre, grafema, fonema, dígrafo, sonido inicial, sílaba oral/escrita, acento, tilde, rima, lectura oral vs decodificable) | F1.1 | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md` | Confundir objetivo auditivo y ortográfico | Matriz clara de equivalencias permitidas y prohibidas por habilidad | Revisión cruzada con 28 casos de `practicePhonology` | `Completado y verificado` | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md` §4–§7 |
| F1.4 | Definir modelo pedagógico (progresión flexible de 18 habilidades, etapas de alfabetización inicial, apoyos sin frustración, bienestar) | F1.1 | `LEA_MODELO_PEDAGOGICO.md` | Secuencia rígida que frene a una niña de 6 años | Mapa de prerrequisitos, tipos de ayuda y criterios de lectura autónoma vs acompañada vs oral | Revisión contra `AGENTS.md` y Anexos M–R | `Completado y verificado` | `LEA_MODELO_PEDAGOGICO.md` §1–§8 |
| F1.5 | Definir rúbrica de clasificación de vocabulario (categorías 1–7) y criterios de evaluación adaptativa | F1.2–F1.4 | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md`, `LEA_MODELO_PEDAGOGICO.md` | Descartar IDs históricos | Criterios reproducibles para lotes F2 y diseño de F7 | Revisión con 10 casos borde | `Completado y verificado` | `LEA_ESTANDAR_LINGUISTICO_ES_MX.md` §9 + `LEA_MODELO_PEDAGOGICO.md` §9 (10 casos borde) |
| F1.6 | Actualizar checkpoint y commit de Fase 1 | F1.1–F1.5 | `LEA_CHECKPOINT_PEDAGOGICO.md` | Cambios prematuros en `src/` | Sin ediciones masivas en `src/`; checkpoint refleja Fase 1 verificada | `git diff --stat` | `Completado y verificado` | Solo 4 `.md` en commit de Fase 1 (0 cambios en `src/`) |

---

### Fase 2 — Auditoría y corrección del vocabulario en lotes de 32–44 palabras (Bloque B)

**Alcance total:** **618 entradas únicas** en [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv) (`617` vocablos combinados: `WORDS` 501 + `116` exclusivas de `PRACTICE_WORDS`, con `EXPANDED_WORDS` 69 incluidas en `WORDS`; **+ `abc_waffle`** exclusiva de `ALPHABET`).
**Clasificación obligatoria (1–7):** (1) prioritario infantil, (2) complementario infantil, (3) ampliación progresiva, (4) poco frecuente/relegar, (5) regional/adaptar, (6) requiere corrección, (7) sustituir del banco activo.
**Campos por fila en `LEA_AUDITORIA_VOCABULARIO.csv` (21 columnas):** `id`, `banco_origen`, `palabra_actual`, `estado_ortografico`, `uso_es_mx`, `edad_adecuada`, `categoria_semantica`, `clasificacion_1_7`, `silabas_actuales`, `silabas_verificadas`, `decodificable_o_oral`, `grafias_complejas`, `homonimia_ambiguedad`, `artKey`, `ilustracion_nota`, `audio_impacto`, `accion` (`CONSERVAR`/`CORREGIR`/`SUSTITUIR`/`RELEGAR_ORAL`/`RETIRAR_ACTIVO`/`AGREGAR`), `propuesta_es_mx`, `dependencias`, `lote`, `estado_revision`.
**Regla:** no hacer sustituciones masivas sin comprobar significado exacto, ilustración, segmentación, nivel, oraciones, escritura, cuentos, audio y preservación de IDs históricos.

| ID | Lote | Alcance exacto | Dep. | Archivos principales | Estado | Evidencia / Commit |
|---|---|---|---|---|---|---|
| F2.0 | Preparación | Script read-only e idempotente para volcar las **618 entradas** + referencias cruzadas (`fams`, `phono`, `phrases`, `writing`, `traces`, `stories`, `artKey`, `audio`) a `LEA_AUDITORIA_VOCABULARIO.csv` | F1.6 | `scripts/export-vocabulary-audit.ts`, `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 618 filas × 21 cols, 0 IDs dup., SHA-256 idempotente `af936f99…` |
| F2.1 | Lote V01 (**41** palabras) | 27 palabras de `ALPHABET` + 14 casos prioritarios (`BANANA`, `SÉSAMO`, `COMETA`, `BAÑERA`, `SILO`, `SODA`, `NEVERA`, `RULO`, `CHOPO`, `CHUPETE`, `ENCHUFE`, `PLISADO`, `COCHE`, `CHAQUETA`) | F2.0 | `LEA_AUDITORIA_VOCABULARIO.csv` (inspección `src/art/*` sin editar `src/`) | `Completado y verificado` | 41/41 revisadas · clas: `1:22, 2:2, 3:1, 4:3, 5:8, 6:2, 7:3` · acc: `CONSERVAR:24, SUSTITUIR:9, CORREGIR:3, RELEGAR_ORAL:3, RETIRAR_ACTIVO:2` |
| F2.2 | Lote V02 (**42** palabras) | 22 candidatos regionales/raros restantes (`mopa`, `pupusa`, `pote`, `nata`, `dínamo`, `faro_luz`, `batea`, `batido`, `bípedo`, `valija`, `voluta`, `ribete`, `jabato`, `joropo`, `guedeja`, `guiñapo`, `brocado`, `babucha`, `botijo`, `seta`, `tiza`, `guisante`) + primeras 20 entradas restantes de `WORDS` | F2.1 | `LEA_AUDITORIA_VOCABULARIO.csv` (inspección `src/art/*` sin editar `src/`) | `Completado y verificado` | 42/42 revisadas (`83/618`) · clas: `1:16, 2:3, 4:6, 5:12, 7:5` · acc: `CONSERVAR:19, SUSTITUIR:11, RETIRAR_ACTIVO:6, RELEGAR_ORAL:6` · SHA-256 idempotente `937caafa…` |
| F2.3 | Lote V03 (**44** palabras) | `WORDS` restantes bloque 1 | F2.2 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 44/44 revisadas · clas: `1:36, 2:6, 6:2` · acc: `CONSERVAR:42, CORREGIR:2` (`lima`, `copa`) · SHA-256 `c5fb9efe…` |
| F2.4 | Lote V04 (**44** palabras) | `WORDS` restantes bloque 2 | F2.3 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 44/44 revisadas · clas: `1:37, 2:6, 3:1` · acc: `CONSERVAR:44` · SHA-256 `c5fb9efe…` |
| F2.5 | Lote V05 (**44** palabras) | `WORDS` restantes bloque 3 | F2.4 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 44/44 revisadas · clas: `1:26, 2:15, 4:2, 5:1` · acc: `CONSERVAR:41, RELEGAR_ORAL:2, SUSTITUIR:1` (`polo`→`playera`) · SHA-256 `c5fb9efe…` |
| F2.6 | Lote V06 (**44** palabras) | `WORDS` restantes bloque 4 | F2.5 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 44/44 revisadas (`259/618`) · clas: `1:22, 2:7, 3:8, 4:3, 5:1, 7:3` · acc: `CONSERVAR:37, RELEGAR_ORAL:3, RETIRAR_ACTIVO:2, SUSTITUIR:2` (`saco`→`costal`, `quema`→`fogata`) · SHA-256 `c5fb9efe…` |
| F2.7 | Lote V07 (**44** palabras) | `WORDS` restantes bloque 5 | F2.6 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 44/44 revisadas · clas: `1:29, 2:7, 3:5, 4:1, 5:1, 7:1` · acc: `CONSERVAR:41, RELEGAR_ORAL:1, RETIRAR_ACTIVO:1, SUSTITUIR:1` (`mota`, `púa`→`plumilla`) · SHA-256 `64c1f5e9…` |
| F2.8 | Lote V08 (**44** palabras) | `WORDS` restantes bloque 6 | F2.7 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 44/44 revisadas · clas: `1:16, 2:11, 3:7, 4:8, 7:2` · acc: `CONSERVAR:34, RELEGAR_ORAL:8, RETIRAR_ACTIVO:1, SUSTITUIR:1` (`pito`→`silbato`, `fosa`) · SHA-256 `64c1f5e9…` |
| F2.9 | Lote V09 (**44** palabras) | `WORDS` restantes bloque 7 | F2.8 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 44/44 revisadas · clas: `1:15, 2:12, 3:8, 4:8, 5:1` · acc: `CONSERVAR:35, RELEGAR_ORAL:8, RETIRAR_ACTIVO:1` (`paño`) · SHA-256 `64c1f5e9…` |
| F2.10 | Lote V10 (**43** palabras) | `WORDS` restantes bloque 8 | F2.9 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 43/43 revisadas (`434/618`) · clas: `1:20, 2:9, 3:10, 4:1, 5:2, 7:1` · acc: `CONSERVAR:39, RETIRAR_ACTIVO:2, RELEGAR_ORAL:1, SUSTITUIR:1` (`colada`, `elmo` inexistente, `enfado`→`enojo`) · SHA-256 `64c1f5e9…` |
| F2.11 | Lote V11 (**43** palabras) | `WORDS` restantes bloque 9 | F2.10 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 43/43 revisadas · clas: `1:19, 2:9, 3:9, 4:5, 5:1` · acc: `CONSERVAR:37, RELEGAR_ORAL:5, SUSTITUIR:1` (`botica`→`farmacia`) · SHA-256 `bb7fbf26…` |
| F2.12 | Lote V12 (**43** palabras) | `WORDS` restantes bloque 10 | F2.11 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 43/43 revisadas · clas: `1:27, 2:10, 3:2, 4:3, 5:1` · acc: `CONSERVAR:39, RELEGAR_ORAL:3, SUSTITUIR:1` (`canita_popote`→`meñique`) · SHA-256 `bb7fbf26…` |
| F2.13 | Lote V13 (**33** palabras) | Exclusivas restantes de `PRACTICE_WORDS` tramo 1 (1–33 de 98) | F2.12 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 33/33 revisadas · clas: `1:27, 2:5, 5:1` · acc: `CONSERVAR:32, SUSTITUIR:1` (`tobogan`→`resbaladilla`) · SHA-256 `bb7fbf26…` |
| F2.14 | Lote V14 (**33** palabras) | Exclusivas restantes de `PRACTICE_WORDS` tramo 2 (34–66 de 98) | F2.13 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 33/33 revisadas · clas: `1:25, 2:4, 3:3, 6:1` · acc: `CONSERVAR:32, CORREGIR:1` (`oral_limon`) · SHA-256 `bb7fbf26…` |
| F2.15 | Lote V15 (**32** palabras) | Exclusivas restantes de `PRACTICE_WORDS` tramo 3 (67–98 de 98) | F2.14 | `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 32/32 revisadas (**`618/618`**) · clas: `1:25, 2:2, 3:4, 4:1` · acc: `CONSERVAR:31, RELEGAR_ORAL:1` (`fusible`) · SHA-256 `bb7fbf26…` |
| F2.16 | Consolidación léxica | Revisión de cobertura por categoría infantil mexicana (21 temas), brechas honestas sin palabras artificiales, registro de `34` reemplazos/refuerzos (`PENDING_ES_MX_REPLACEMENTS` en cuarentena §40) y `6` notas `CORREGIR` (`LEXICAL_CORRECTION_NOTES`), preservación de IDs históricos y métricas exactas | F2.15 | `src/data/vocabularyPolicy.ts`, `LEA_AUDITORIA_VOCABULARIO.csv` | `Completado y verificado` | 618/618 revisadas (`CONSERVAR:527, RELEGAR_ORAL:41, SUSTITUIR:29, RETIRAR_ACTIVO:15, CORREGIR:6`) · 85 exclusiones activas · 34 specs `pendiente_muse` (24 reúso SVG + 10 SVG Fase 6) · 0 palabras artificiales |
| F2.17 | Aplicación controlada de correcciones aprobadas de vocabulario + actualización de pruebas dependientes | F2.16 | `vocabularyPolicy.ts`, `curriculum.ts`, `practiceVocabulary.ts`, `syllablePractice.ts`, `writingPractice.ts`, `strokes.ts`, `topicStudy.ts`, `exerciseGenerator.ts`, `export-practice-coverage.ts`, `vocabularyPolicy.test.ts` + 4 tests | `Completado y verificado` | `lint` 0 · `npm test` `193/193` · `src/cloud/*.test.ts` `13/13` · `build` OK (`49` precache) · CSV idempotente SHA-256 `5d91b5b5…` · `oddOne` `pickUnusedArt` corregido (`seed=8`) · `PL:pli`=`aplica` · `frutas`=`platano` |

#### Resumen consolidado de las 21 categorías temáticas (`total` / `activas = CONSERVAR+CORREGIR`)
`Objetos de uso diario` 89/68 · `Naturaleza` 74/68 · `Animales` 72/66 · `Casa y habitaciones` 59/51 · `Alimentos cotidianos` 46/38 · `Ropa` 40/27 · `Frutas y verduras` 36/32 · `Acciones cotidianas` 32/31 · `Escuela` 31/29 · `Juguetes` 29/28 · `Cuerpo humano` 18/14 · `Deportes` 15/9 · `Transporte` 15/14 · `Higiene` 14/13 · `Familia` 13/13 · `Útiles escolares` 9/8 · `Oficios` 8/8 · `Emociones` 6/5 · `Formas` 6/5 · `Colores` 3/3 · `Relaciones espaciales` 3/3.

#### Balance activo `es-MX` vs histórico preservado tras `F2.17`
- **Histórico preservado:** `WORDS` 501 · `DECODABLE_WORDS` 500 · `PRACTICE_WORDS` 467 · `PRACTICE_DECODABLE_WORDS` 351 · `617` vocablos únicos (`elefante` solo oral).
- **Activo `es-MX`:** `ACTIVE_WORDS` **421** · `ACTIVE_DECODABLE_WORDS` **420** · `ACTIVE_PRACTICE_WORDS` **386** · `ACTIVE_PRACTICE_DECODABLE_WORDS` **275** · **`532`** vocablos únicos · `PHONOLOGICAL_EXERCISES` **982** (`20` conflictos iniciales restantes vs `28` previos) · `WRITING_EXERCISES` **1,026** · `TRACE_GUIDES` **468** · `STUDY_TOPICS` **791**.
- **Brechas honestas actuales (`< 3` contextuales):** `vu:1`, `ñe:2`, `ñi:1`, `ñu:1`, `cho:2`, `chu:2`, `el:1`, `un:1` (`0` sílabas vacías; `decodingBySyllable=0` en `vu`, `chu`, `un`; `chu` recupera decodificable con `lechuga` en Fases 6/8).
- **Dependencias residuales de las 85 excluidas:** `phono:0; writing:0; traces:0` en las 85; única excepción `pomo` (`phrases:1; writing:2`) por `"Dame mi pomo."` (`phrase_exp_dame_pomo`), programada para **Fase 5.5**.

---

### Fase 3 — Motor lingüístico centralizado (Bloque C)

**Objetivo:** reemplazar normalizaciones ad-hoc (`initSound`, `normalizeSyllable`, `normalizeWritingAnswer`) por un módulo lingüístico `es-MX` centralizado (`src/engine/linguisticsEsMx.ts` o equivalente) que distinga estrictamente grafía, sonido, dígrafo, fonema, sílaba oral/escrita, acento, tilde, rima y detección de ambigüedades, con catálogo curado de excepciones verificadas.

| ID | Familia / Componente | Dep. | Archivos | Riesgos | Criterios de aceptación | Pruebas independientes | Estado | Evidencia / Commit |
|---|---|---|---|---|---|---|---|---|
| F3.0 | Diseño e implementación de API centralizada (`compareWritten`, `comparePhonological`, `getInitialPhoneme`, `getInitialWrittenSyllable`, `getInitialOralSyllable`, `syllabifyVerified`, `analyzeRhyme`, `checkAmbiguousDistractors`, `getDecodingRequirements`) | F2.17 | `src/engine/linguisticsEsMx.ts` (nuevo), `practiceVocabulary.ts` | Romper imports existentes | Funciones separadas; cero uso de normalizador único para objetivos distintos | Suite nueva `linguisticsEsMx.test.ts` con casos manuales verificados | `Completado y verificado` | `linguisticsEsMx.ts` (puro, 0 ciclos) + `normalizeSyllable = getWrittenSyllableKey` · `208/208` pass |
| F3.1 | Familia `B / V` (`ba/va`, `be/ve`, `bi/vi`, `bo/vo`, `bu/vu`) | F3.0 | `linguisticsEsMx.ts`, `practicePhonology.ts` | Inventar distinción fónica artificial | Fonológicamente equivalentes; ortográficamente distintos; sin ambigüedad auditiva | Casos `vela/bebé`, `vaca/banana`, `bata/vaso`, `bici/víbora` | `Completado y verificado` | `F3.1` pass + `0` colisiones `b/v` en `367` `practice_initial_*` |
| F3.2 | Familia `S / C / Z` (seseo mexicano: `sa/za`, `se/ce`, `si/ci`, `so/zo`, `su/zu`) | F3.0 | `linguisticsEsMx.ts`, `practicePhonology.ts` | Penalizar `saco`/`zapato` por oído | Seseo mexicano explícito en audio; distinción escrita solo con estímulo visual | Casos `saca/zapato`, `sapo/zapato`, `casa/caza`, `cielo/silla` | `Completado y verificado` | `F3.2` pass (`oral_zapato` retirado como singleton ambiguo) |
| F3.3 | Familia `C / Q / K` (`ca/ka`, `co/ko`, `cu/ku`, `que/ke`, `qui/ki`) | F3.0 | `linguisticsEsMx.ts`, `practicePhonology.ts` | Aceptar grafías inválidas (`ke`, `qe`) | Mismo fonema `/k/` en audio; ortografía estricta sin intercambios | Casos `cose/koala`, `queso/kilo`, `corona/koala` | `Completado y verificado` | `F3.3` pass (`oral_koala` retirado como singleton ambiguo) |
| F3.4 | Familia `G / J` (`ga/go/gu` vs `ge/gi` vs `ja/je/ji/jo/ju`) | F3.0 | `linguisticsEsMx.ts` | Confundir `/g/` y `/x/` | Diferencia clara en fonología y grafía | Casos `gato/girafa` (`jirafa`), `gelatina/jefe`, `jerga` (`xeɾ`) | `Completado y verificado` | `F3.4` pass en `linguisticsEsMx.test.ts` |
| F3.5 | Familia `GU / GÜ` (`gue/gui` vs `güe/güi`) | F3.0 | `linguisticsEsMx.ts`, `writingPractice.ts` | Borrar diéresis (`\u0308`) | `ü` conservada en modelo y comparación ortográfica; regla clara de pronunciación | Casos `guitarra`, `pingüino`, `cigüeña`, `agüita` | `Completado y verificado` | `F3.5` pass + `writingPractice.test.ts` (`Ü≠U`) + plantillas `Ü`/`ü` en `handwriting.ts` |
| F3.6 | Familia `LL / Y` (yeísmo mexicano + `y` vocálica/consonántica) | F3.0 | `linguisticsEsMx.ts` | Distinguir `ll`/`y` artificialmente | Yeísmo respetado; `y` final/conjunción tratada por contexto | Casos `lluvia/yoyo`, `calló/cayó`, `rey`, `buey`, `y` | `Completado y verificado` | `F3.6` pass en `linguisticsEsMx.test.ts` |
| F3.7 | Familia `R / RR` (vibrante simple vs múltiple según posición) | F3.0 | `linguisticsEsMx.ts` | Tratar `r` inicial e intervocálica igual | `r` inicial/`nr`/`lr`/`sr` y `rr` distinguidas correctamente | Casos `ratón`, `perro`, `pera`, `enredo`, `carro` | `Completado y verificado` | `F3.7` pass (`pera ≠ perra`) |
| F3.8 | Familia `H` muda (y `CH` dígrafo aparte) | F3.0 | `linguisticsEsMx.ts` | Agrupar `helado` bajo sonido `/h/` | `h` muda tratada como vocal inicial en fonología; `ch` indivisible como dígrafo | Casos `helado/elefante`, `huevo/hueso`, `chile`, `chico` | `Completado y verificado` | `F3.8` pass (`hola = ola` oral, `≠` escrito) |
| F3.9 | Familia `Ñ` (y distinción estricta `Ñ ≠ N`) | F3.0 | `linguisticsEsMx.ts`, `writingPractice.ts` | Perder tilde virgulilla al normalizar | `Ñ` y `N` nunca intercambiables en ortografía ni escritura | Casos `niño/nino`, `piña/pina`, `año/ano` | `Completado y verificado` | `F3.9` pass + `hasEnyeMismatch: true` |
| F3.10 | Familia `X / W / K` (incl. `México`, `taxi`, `xilófono`, préstamos) | F3.0 | `linguisticsEsMx.ts` | Tratar `x` como un solo sonido | Excepciones curadas: `/x/` (`México`), `/ks/` (`taxi`), `/s/` (`xilófono`) | Casos `México`, `taxi`, `xilófono`, `kilo`, `waffle`/`kiwi` | `Completado y verificado` | `F3.10` pass en `linguisticsEsMx.test.ts` |
| F3.11 | Diptongos, triptongos e hiatos (límites silábicos reales) | F3.0 | `linguisticsEsMx.ts`, `curriculum.ts`, `practiceVocabulary.ts` | Cortar mal `puerta`, `miel`, `país`, `río` | Segmentación real verificada contra las 617 entradas | Casos `miel`, `puerta`, `país`, `río`, `aire`, `huevo`, `elote`, `elefante`, `quince` | `Completado y verificado` | `F3.11` pass: **`0` discrepancias en `617/617` palabras** |
| F3.12 | Sílabas inversas (`VC`), cerradas (`CVC`), trabadas (`CCV`) y grupos consonánticos | F3.0 | `linguisticsEsMx.ts`, `syllablePractice.ts` | Reportar `mi` en `miel` o `fa` en `elefante` | Búsqueda de sílabas por coincidencia de sílaba completa real, nunca subcadena | Casos `escuela`, `elefante`, `quince`, `plato`, `tren`, `brazo` (`zo`), `brocha` | `Completado y verificado` | `F3.12` pass (`getDecodingRequirements`) |
| F3.13 | Rimas (consonante vs asonante, vocal tónica) y conteo de sílabas | F3.0 | `linguisticsEsMx.ts`, `practicePhonology.ts` | Rimas basadas solo en últimas letras escritas | Rima evaluada desde terminación tónica fonológica; distinguir consigna | Auditoría exhaustiva de las `73` rimas, `367` `practice_initial_*` y `536` conteos activos | `Completado y verificado` | `F3.13` pass (`980/980`, `0` distractores ambiguos, `audioAudit` `980/980` MP3 en ambas voces) |
| F3.14 | Tolerancia de escritura inicial vs ortografía estricta + detector de distractores ambiguos + checkpoint | F3.1–F3.13 | `writingPractice.ts`, `handwriting.ts`, `exerciseGenerator.ts`, `LEA_CHECKPOINT_PEDAGOGICO.md` | Frustrar en escritura inicial | Acento visible siempre; omisión de tilde tolerada en escritura inicial pero no en ejercicios específicos de ortografía; `Ñ≠N`, `Ü≠U` | `npm test` + `linguisticsEsMx.test.ts` + `writingPractice.test.ts` | `Completado y verificado` | `lint` `0` · `npm test` `208/208` · `cloud` `13/13` · `build` OK (`49` precache) · CSV SHA-256 `b5d5e381…` |

---

### Fase 4 — Reestructuración curricular (Bloque D)

| ID | Tarea | Dep. | Archivos | Riesgos | Criterios de aceptación | Pruebas | Estado | Evidencia / Commit |
|---|---|---|---|---|---|---|---|---|
| F4.1 | Revisar nombres y organización visible de apartados (`"Monosílabos"` → `"Familias silábicas"`, `id: 'silabas'` → `"Palabras y frases"` / `"Formar palabras"`, conservando `id: 'mono'`) | F3.14 | `levels.ts`, `App.tsx`, `MonoSelectorHub.tsx`, `topicStudy.ts`, `audioEngine.ts`, `scripts/verify-ui.mjs` | Romper progreso guardado o IDs `mono_*` | Nombres pedagógicamente exactos; `id: 'mono'` e IDs históricos intactos; `inst_mono_choose.mp3`/`inst_word_build.mp3` verificados; `extra_*` históricos anotados para Fase 8 | `curriculumProgression.test.ts` (`F4.1`) + `topicStudy.test.ts` + `audioAudit.test.ts` | `Completado y verificado` | `"Familias silábicas"` / `"Palabras y frases"` / `"Sonido inicial"` / `"Lectura acompañada"`; `0` pendientes Muse |
| F4.2 | Auditar y perfeccionar `ALPHABET` (27 letras, sin añadir `CH`/`LL` como letras; nombre vs sonido; ejemplos `Ñ`, `W`, `Y`, `V`, `Z`, `C`, `G`, `X`, `H`, `Q`, `R`) | F2.17, F3.14 | `curriculum.ts`, `vocabularyPolicy.ts` | Contradecir MP3 actuales antes de Fase 8 | 27 letras RAE/ASALE con `officialName`, `soundKind`, `phonemesEsMx`; Opción A §40 en `Y` (`'Yoyó'` + `preferredSpellingEsMx: 'Yoyo'` + 5 clips), `Ñ`, `W` | `curriculumProgression.test.ts` (`F4.2`) | `Completado y verificado` | 27/27 letras verificadas; 3 banderas Fase 8 (`nn`, `w`, `y`); `0` contradicciones audio |
| F4.3 | Revisar 20 familias silábicas / 100 sílabas y progresión (`CV`, `VC`, `CVC`, `CCV`, `C/QU`, `G/GU/GÜ`, `CE/CI`, `GE/GI`, `Z`, `LL`, `Y`, `RR`, `K`, `X`, `H`) | F3.14 | `curriculumProgression.ts`, `MonoSelectorHub.tsx`, `topicStudy.ts`, `levels.ts` | Forzar 5 sílabas artificiales por letra | 20 familias clasificadas estructuralmente + 12 grupos futuros con `forceFiveSyllables: false`; brechas honestas documentadas | `curriculumProgression.test.ts` (`F4.3`) + `export-practice-coverage.ts` | `Completado y verificado` | 6 estructuras + 12 grupos futuros (`forceFiveSyllables: false`); `data-family-stage` activo |
| F4.4 | Formalizar progresión flexible de 18 habilidades, requisitos reales derivados del contenido (no solo metadatos) y distinción lectura autónoma / acompañada / comprensión oral | F4.1–F4.3 | `curriculumProgression.ts`, `curriculum.ts`, `levels.ts`, `stories.ts`, `LiteracyGames.tsx` | Mostrar grafías futuras como lectura autónoma | 18 habilidades acíclicas; `500/500` palabras, `311/311` frases (`0` familias faltantes), guarda `resolvePhraseReadingMode`, `16/16` cuentos clasificados | `curriculumProgression.test.ts` (`F4.4`) + `pedagogicalAudit.test.ts` | `Completado y verificado` | `284` guiadas + `9` clásicas decodificables + `18` protegidas; `16/16` cuentos `comprension_oral` |
| F4.5 | Generar `LEA_MATRIZ_CURRICULAR.md` + actualizar checkpoint | F4.1–F4.4 | `LEA_MATRIZ_CURRICULAR.md`, `LEA_CHECKPOINT_PEDAGOGICO.md` | Desalineación entre código y doc | Matriz completa habilidad→etapa→familias→actividades→prerrequisitos→posteriores + verificación completa | `lint`, `test` (`212/212`), `cloud` (`13/13`), `build` (`8.07s`), 4 exportadores | `Completado y verificado` | `LEA_MATRIZ_CURRICULAR.md` + CSV SHA-256 `b5d5e381…` + `0` pendientes Muse |

---

### Fase 5 — Auditoría y corrección por familia de actividades (Bloque E)

Cada familia documenta: habilidad, prerrequisitos, estímulo, acción, corrección, distractores, ayuda, evidencia adaptativa, dificultad, manejo de error, ambigüedad, vocabulario, consigna e ilustración en `LEA_CATALOGO_DE_ACTIVIDADES.md`.

| ID | Familia de actividades | Dep. | Archivos principales | Estado | Evidencia / Commit |
|---|---|---|---|---|---|
| F5.1 | Abecedario y vocales (`abcPicture`, `abcCase`, `abcBubbles`, `abcFind`, `abcExplore`) | F4.5 | `LiteracyGames.tsx`, `exerciseGenerator.ts`, `curriculum.ts` | `Completado y verificado` | 27 letras oficiales, `abc_y` sincronizada §40; documentado en `LEA_CATALOGO_DE_ACTIVIDADES.md` §1 |
| F5.2 | Reconocimiento de sílabas (`monoListen`, `monoBubbles`, `monoComplete`, `MonoSelectorHub`) | F4.5 | `LiteracyGames.tsx`, `MonoSelectorHub.tsx`, `syllablePractice.ts` | `Completado y verificado` | `"Familias silábicas"`, 0 homófonos en distractores, brechas honestas; §2 |
| F5.3 | Rimas y conciencia fonológica (`phonological`: `rhyme`, `initialSound`, `syllableCount`) | F4.5 | `practicePhonology.ts`, `LiteracyGames.tsx`, `exerciseGenerator.ts` | `Completado y verificado` | `980/980` ejercicios auditados (13 clásicos + 967 generados), `0` conflictos `practice_initial_*`, `73/73` rimas; §3 |
| F5.4 | Construcción de palabras (`buildWord`) | F4.5 | `LiteracyGames.tsx`, `exerciseGenerator.ts` | `Completado y verificado` | Eliminados `7` duplicados por tilde y `30` homófonos en `420×5` rondas; `getWrittenSyllableKey` en `LiteracyGames.tsx`; `activityAudit.test.ts` |
| F5.5 | Lectura y comprensión de oraciones (`phraseRead`, `sentenceExpansion.ts`, `SentenceComposer.tsx`) | F4.5 | `vocabularyPolicy.ts`, `curriculum.ts`, `exerciseGenerator.ts`, `LiteracyGames.tsx` | `Completado y verificado` | `EXCLUDED_ACTIVE_PHRASE_IDS` (`phrase_exp_dame_pomo`), `ACTIVE_DECODABLE_PHRASES` (`310`, `283` guiadas); `311` IDs históricos intactos |
| F5.6 | Escritura y trazado (`WritingWordsGame`, `WritingTraceGame`, `writingPractice.ts`, `handwriting.ts`, `strokes.ts`) sin reducir áreas táctiles de PR #28 | F4.5 | `WritingWordsGame.tsx`, `writingPractice.ts` | `Completado y verificado` | `WRITING_EXERCISES` `1,024` (`0` `pomo`), `"Tildes opcionales."` + feedback modelo con tilde; áreas PR #28 intactas |
| F5.7 | Memorama educativo (12 variantes; unicidad de parejas) | F4.5 | `MemoryAndPuzzleGames.tsx`, `exerciseGenerator.ts`, `boardLayout.ts` | `Completado y verificado` | `0` colisiones fonéticas en `letra_dibujo` (antes `22/40` semillas) y `silaba_silaba` (`40×12` parejas); `activityAudit.test.ts` |
| F5.8 | Cuentos interactivos (16 cuentos, 45 páginas, 24 preguntas) | F4.5 | `stories.ts`, `levels.ts`, `LogicAndStoriesGames.tsx` | `Completado y verificado` | `cuentos_lv_6`→`"El reino de cristal"`, `cohete_estrellas` `e2` sin `"planeta"` (§40), bandera `mono_mapa` `m2`, subtítulos honestos, `data-reading-modality` |
| F5.9 | Matemáticas y operaciones (`count`, `findNum`, `bubblesNum`, `sumVisual`, `sumStars`, `subVisual`, `subStars`, `advancedMath.ts`) | F4.5 | `NumbersAndMathGames.tsx`, `exerciseGenerator.ts` | `Completado y verificado` | Singular visible `"quitarlo"` / `"Es uno/cero."`; conteo y ops verificadas `1..5` sin negativos ni duplicados |
| F5.10 | Lógica, clasificación y "El diferente" (11 mecánicas) | F4.5 | `vocabularyPolicy.ts`, `LogicAndStoriesGames.tsx`, `exerciseGenerator.ts` | `Completado y verificado` | `UNIQUE_IMAGE_GALLERY` depurada a `472` concretos (100 % clip Muse), `EXPANDED_CLASSIFY_GROUPS` depurado, `shapes` `"una estrella"` (§40) |
| F5.11 | Rompecabezas y secuencias (`puzzle`) | F4.5 | `MemoryAndPuzzleGames.tsx`, `worldMotifs.ts` | `Completado y verificado` | Consignas y controles auditados sin errores lingüísticos; motivos SHA-1 intactos; §11 |
| F5.12 | Textos transversales UI (`phrases.ts`, componentes) + `LEA_CATALOGO_DE_ACTIVIDADES.md` | F5.1–F5.11 | `LEA_CATALOGO_DE_ACTIVIDADES.md`, `audioCatalog.ts`, `audioEngine.ts` | `Completado y verificado` | `255/255` frases + componentes UI limpios; catálogo §18 completo; `lint` `0`, `218/218`, `cloud` `13/13`, `build` `6.89s`, `2` pendientes §40 |

---

### Fase 6 — Auditoría semántica visual e iconográfica por lotes (Bloque F)

**Regla:** no modificar escenarios temáticos, mascotas ni arte decorativo sano. Conservar estilo infantil pastel orgánico (Anexo R). Priorizar claridad semántica y contexto mexicano (ej. papalote vs cometa celeste, enchufe vs contacto). Revisar también `actorGaps: ["pez"]`.

| ID | Lote visual | Dep. | Artefactos / Archivos | Estado | Evidencia / Commit |
|---|---|---|---|---|---|
| F6.1 | Hojas `vocabulario-01.html` a `vocabulario-03.html` (~210 dibujos) | F5.12 | `ui-audit/vocabulario-01..03.html`, `src/art/EsMxVisualArt.tsx` | `Completado y verificado` | Inspeccionadas en Chrome; rediseñados `brazo`, `brocha`, `codo`, `cometa`, `copa`, `dulce`, `elfo`, `bano_vocab` |
| F6.2 | Hojas `vocabulario-04.html` a `vocabulario-06.html` (~210 dibujos) | F6.1 | `ui-audit/vocabulario-04..06.html`, `src/art/EsMxVisualArt.tsx` | `Completado y verificado` | Inspeccionadas en Chrome; rediseñados `lima`, `limon`, `miel`, `mesita`, `ninita_vocab`, `nudo`, `pipa`, `polo`, `pote`, `puno_vocab`, `quema`; `papalote` y `enchufe` verificados |
| F6.3 | Hojas `vocabulario-07.html` a `vocabulario-09.html` (~208 dibujos) | F6.2 | `ui-audit/vocabulario-07..09.html`, `src/art/EsMxVisualArt.tsx` | `Completado y verificado` | Inspeccionadas en Chrome; rediseñados `sueter`, `tela`, `traje`, `trapo`, `zapato`; 10 iconos de área verificados |
| F6.4 | Palabras sustituidas/nuevas y `ALPHABET` (verificar correspondencia semántica 1:1) | F6.3 | `src/art/EsMxVisualArt.tsx`, `src/data/vocabularyPolicy.ts`, `illustrationCatalog.ts` | `Completado y verificado` | `ALPHABET` 27/27 (`Z: zapato` mejorado); `PENDING_ES_MX_REPLACEMENTS` 34/34 válidos (`10` nuevos en cuarentena §40, `3` refinados, `21` reusados) |
| F6.5 | Revisión puntual de `actorGaps: ["pez"]` y consistencia de motivos en actividades (`motivos-01..08.html`) sin reintroducir ampliación Q | F6.3 | `ui-audit/motivos-01..08.html`, `mobileUX.test.ts` | `Completado y verificado` | 8 hojas (32 mundos) inspeccionadas; `worldMissing: []`, 7 SHA-1 intactos; `actorGaps: ["pez"]` y etiquetas menores documentadas sin tocar archivos bloqueados |
| F6.6 | Rediseño/corrección de SVGs defectuosos + `LEA_AUDITORIA_ILUSTRACIONES.md` + re-exportación visual + checkpoint | F6.4–F6.5 | `src/art/EsMxVisualArt.tsx`, `visualAudit.test.ts`, `LEA_AUDITORIA_ILUSTRACIONES.md`, `LEA_CHECKPOINT_PEDAGOGICO.md` | `Completado y verificado` | `34` SVGs únicos (`fase6-after-34.png`, 2 pasadas en `nudo`/`trapo`), `visualAudit.test.ts` (+2 pruebas §40), `LEA_AUDITORIA_ILUSTRACIONES.md` creado |

---

### Fase 7 — Aprendizaje adaptativo, integridad del progreso y migraciones (Bloque G)

| ID | Tarea | Dep. | Archivos | Riesgos | Criterios de aceptación | Pruebas | Estado | Evidencia / Commit |
|---|---|---|---|---|---|---|---|---|
| F7.1 | Separar evidencias en `adaptive.ts` (auditivo, visual, letra, grafema-fonema, sílaba escrita, segmentación, decodificación, lectura autónoma, comprensión oral, comprensión lectora, escritura, ortografía, vocabulario) | F5.12 | `src/engine/adaptive.ts`, `src/types/lea.ts`, `src/App.tsx` | Romper perfiles previos | No atribuir errores de preguntas ambiguas ni ayudas como dominio autónomo | `adaptive.test.ts` ampliado (+4) | `Completado y verificado` | `13` dimensiones §30 (`ALL_EVIDENCE_DIMENSIONS`), `inferEvidenceDimensions` (oralidad ≠ `autonomous_reading`), `inferItemCategory` → `'phoneme'`, guardas `ambiguous`/`assisted`/antimemorización, 8 `onAttemptLog` en `App.tsx`; `lint` 0, `229/229` |
| F7.2 | Proteger variedad pedagógica en `sessionPlanner.ts` y `sessionDeduplicator.ts` respetando el objetivo seleccionado | F7.1 | `sessionPlanner.ts`, `sessionDeduplicator.ts` | Saltar de familia/tema | Alternancia real de habilidades compatibles dentro del tema seleccionado | `cognitiveVariety.test.ts`, `sessionDeduplicator.test.ts` (+2) | `Completado y verificado` | Ciclos `sumas`/`restas` sin repeticiones consecutivas, compactación de `findNum` con `numericMax > 10` (wrap-around corregido), `sessionIndex`, `rng` determinista y balance `getCategory`, `isObjectiveScopedPlan`; `229/229` |
| F7.3 | Marcado histórico/no concluyente de evidencias previas afectadas (ej. 28 `practice_initial_*`) y migraciones versionadas e idempotentes | F7.1 | `src/engine/pedagogicalMigration.ts`, `src/storage/storage.ts`, `src/engine/adaptive.ts` | Pérdida de progreso o estrellas | Migración idempotente; cero borrado de historial, premios, compras o perfiles | Tests de migración v0→v1 doble corrida (`storage.test.ts` +2) | `Completado y verificado` | `PEDAGOGICAL_MIGRATION_VERSION = 1`, `DB_VERSION = 4` intacto, `historical_retired` / `inconclusive_legacy` y `letter → phoneme` preservando `updatedAt`, estrellas, premios, compras y `items`; `229/229` |
| F7.4 | Verificar compatibilidad offline PWA, respaldos JSON y políticas Firebase (`backupPolicy`, `snapshotParts`, `syncPolicy`) sin tocar `firestore.rules` | F7.3 | `src/cloud/syncPolicy.ts`, `src/cloud/syncPolicy.test.ts`, `src/storage/storage.ts` | Riesgo en sincronización multidispositivo | Esquema compatible hacia atrás; JSON export/import ida y vuelta; pruebas de nube verdes | `node --import tsx --test src/cloud/*.test.ts` (+1) | `Completado y verificado` | `canJoinSharedAutomatically` protege `evidenceByDimension` (dejándolo `undefined` si está vacío); `firestore.rules` intacto; `14/14` cloud tests, `build` `26.14 s` (`49` precache / `13,246.45 KiB`), CSV SHA-256 `a19af2a3…` |
| F7.5 | Actualizar checkpoint y commit de Fase 7 | F7.1–F7.4 | `LEA_CHECKPOINT_PEDAGOGICO.md`, `.md` raíz | — | Todo persistente y retrocompatible | Suite completa `npm test` + 4 exportadores | `Completado y verificado` | `6/6` `.md` actualizados; `lint` 0, `229/229`, `14/14`, `build` OK, `export-visual-audit.ts` `617`/`500`/`628`/`missing: []`, `export-muse-pending.ts` `2` (commit de cierre Fase 7) |

---

### Fase 8 — Auditoría completa del catálogo de audio y paquete para Muse (Bloque H)

**Regla estricta:** **no regenerar audios por cuenta propia**. Solo se audita, clasifica y prepara el paquete exacto para que el propietario lo genere en Muse y lo entregue en una fase posterior.

| ID | Tarea | Dep. | Archivos / Entregables | Estado | Evidencia / Commit |
|---|---|---|---|---|---|
| F8.1 | Auditar correspondencia exacta texto mostrado ↔ texto hablado ↔ ID ↔ `fileName` ↔ existencia en `femenina-natural/` y `masculina/` (resolver diagnóstico de `hello.mp3` duplicado y los 7 MP3 fuera de catálogo: `extra_*` ×3, `phono_phoneme_{l,m,p,s}.mp3`, además de aclarar `pending-audio-report.json` de `2026-12-13`) | F7.5 | `audioCatalog.ts`, `voiceCatalog.ts`, `audioEngine.ts`, `recordedFiles.ts` | `Completado y verificado` | `8,194` MP3 verificados (`4,097`/voz: `630` `orig_630` + `3,467` `lote2_3467`, `0` diffs texto lote 2, `0` cabeceras inválidas, `0` `<2,500` B, `word_masa.mp3` `2.61×`); `hello.mp3` = `hello`+`rg_1` explicado; `248` fuera de catálogo reconciliados |
| F8.2 | Clasificar cada locución en `CONSERVAR` / `REUTILIZAR` / `REGENERAR` / `NUEVA` / `RETIRAR_ACTIVO` / `REVISION_AUDITIVA_PENDIENTE` (preservando físicamente los 1,260 originales y los 4,097 MP3/voz) | F8.1 | `src/audio/audioGovernance.ts`, `scripts/export-muse-package.ts` | `Completado y verificado` | Partición exacta `4,097`/voz (`CONSERVAR: 3,573`, `REUTILIZAR: 10`, `REGENERAR_OLD_ON_DISK: 8`, `RETIRAR_ACTIVO: 331`, `REVISION_AUDITIVA_PENDIENTE: 175`); `NUEVA: 114`, `REGENERAR: 8` (`r6..r10` excluidos por existir ya); `0` MP3 modificados |
| F8.3 | Generar los 8 entregables oficiales para Muse (con lotes separados para voz femenina y masculina): `MUSE_AUDIO_NUEVOS.csv`, `MUSE_AUDIO_REGENERAR.csv`, `MUSE_AUDIO_CONSERVAR.csv`, `MUSE_AUDIO_RETIRAR.csv`, `MUSE_AUDIO_REVISION_PENDIENTE.csv`, `MUSE_AUDIO_MANIFEST.json`, `MUSE_INSTRUCCIONES_DE_GRABACION.md`, `LEA_AUDITORIA_AUDIO.md` | F8.2 | `muse-entrega/`, `LEA_AUDITORIA_AUDIO.md` | `Completado y verificado` | `8` entregables + `4` lotes (`lotes-femenina/`, `lotes-masculina/`); 14 columnas exactas; idempotencia SHA-256 verificada; `122`/voz (`244` totales) |
| F8.4 | Implementar manejo temporal seguro de locuciones pendientes (impedir reproducir grabación antigua contradictoria con texto nuevo; excluir temporalmente o señalar explícitamente sin presentar TTS como definitivo) | F8.2 | `audioEngine.ts`, `audioGovernance.ts`, `exerciseGenerator.ts`, `ActivityCard.tsx`, `AdventureMap.tsx`, `StudyHub.tsx`, `WritingTraceGame.tsx` | `Completado y verificado` | `8` `BLOCKED_CONTRADICTORY_CLIP_FILES`, aislamiento `letter`, respaldo `word`→`numeros` (`dos`/`tres`/`ocho`/`trece`/`quince`), cuarentena `lugares_extra` (`ACTIVE_CLASSIFY_GROUPS`), altavoces `ActivityCard`/`AdventureMap`/`StudyHub`/`WritingTraceGame` sin silencio |
| F8.5 | Validar `audioAudit.test.ts` + actualizar checkpoint y commit de Fase 8 | F8.3–F8.4 | `src/audio/audioAudit.test.ts`, `LEA_CHECKPOINT_PEDAGOGICO.md`, `.md` raíz | `Completado y verificado` | `+5` pruebas independientes en `audioAudit.test.ts`; `lint` 0, `234/234`, `14/14`, `build` `3.92s` (`49` precache / `13,269.91 KiB`), CSV `a19af2a3…`, `export-muse-pending.ts` `2` pendientes §40, `6/6` `.md` actualizados |

---

### Fase 9 — Pruebas lingüísticas, pedagógicas, funcionales y visuales (Bloque I)

| ID | Tarea | Dep. | Archivos / Herramientas | Criterios de aceptación | Estado | Evidencia / Commit |
|---|---|---|---|---|---|---|
| F9.1 | Matriz obligatoria de 36 pruebas independientes del generador (ortografía, reconstrucción, segmentación real, fonema inicial, sílaba inicial escrita/oral, equivalencias `es-MX`, ausencia de falsas equivalencias ortográficas, `B/V`, `C/S/Z`, `C/Q/K`, `G/J`, `GU/GÜ`, `LL/Y`, `R/RR`, `H`, `Ñ`, diptongos, hiatos, trabadas, cerradas, rimas, ilustración↔palabra, pregunta↔respuesta, distractores inequívocos, requisitos de oraciones, escritura, instrucciones habladas, audio↔contenido, variedad, progresión, persistencia, datos históricos, respaldos, offline, adaptativo) | F8.5 | `src/engine/linguisticMatrix36.test.ts` (nuevo) | 100 % de pruebas independientes en verde; ninguna aserción debilitada | `Completado y verificado` | `M01`–`M36` (`36/36` pass, verificador independiente de rima `independentRhymeSuffix`, `M32` `normalizeProfile` + `rewardProgress.spentStars`, `M34` `encodeCloudBackup`/`splitSnapshot`/`joinSnapshot`, `M36` 13 dimensiones + antimemorización) |
| F9.2 | Auditoría generativa exhaustiva de bancos finitos + múltiples semillas reproducibles para dinámicos (niveles, familias, dificultades, modos, conocimientos previos, ayudas, errores) | F9.1 | `src/engine/generativePedagogicalAudit.test.ts` (nuevo) | 0 preguntas con respuesta doble o imposible; 0 repeticiones excesivas; 0 palabras sin auditar | `Completado y verificado` | `Bloque A` exhaustivo + `Bloque B` semillas `1..15` (`2/2` pass; tope único `4` pares en dif. `1` Anexo N, `30/30` `practice_initial_*` válidas) |
| F9.3 | Suite completa (`npm run lint`, `npm test`, `src/cloud/*.test.ts`, `npm run build` PWA + `git checkout -- public/` + 5 exportadores) | F9.2 | CLI local + CI | Todo exit 0; anotar diferencia Node `v22` local vs `24` CI y ausencia de emulador Firebase local | `Completado y verificado` | `lint` `0`, `npm test` `272/272` (`pipefail`), `cloud` `14/14`, `build` `5.10s` (`49` precache / `13,269.99 KiB`), 5 exportadores idempotentes (`a19af2a3…`, `export-muse-pending.ts` `2`, `muse-entrega/` sin diff) |
| F9.4 | Auditoría Chromium real (`scripts/verify-ui.mjs`) y capturas en `568×320`, `640×360`, `740×360`, `844×390`, `915×412`, `1024×768`, `1280×800`, `1920×1080` verificando las actividades reestructuradas y cero regresiones responsivas | F9.3 | `scripts/verify-ui.mjs`, `src/games/LogicAndStoriesGames.tsx`, Chromium | Actividades intuitivas para prelectores, ilustraciones visibles, cero recortes/desbordes | `Completado y verificado` | Corrida completa superó `600 s` avanzando por los 135 PNG de 27 mundos; corrida focalizada (`VERIFY_UI_FILTER`) `OK` en `Fase 9`, `Iteración 3`, `Respaldo`, `Abecedario`, `Trazos`, `Composición creativa`, `Estudio temático` (`errors: []`, `missing: []`) + revalidación `1/1`/`2/2` de timeout transitorio en `monoComplete`; 6 capturas `ui-audit/fase9-*.png` inspeccionadas sin recortes ni solapamientos |
| F9.5 | Revisión de CI exacto en GitHub Actions + checkpoint | F9.4 | `.github/workflows/lea-ci.yml`, `.github/workflows/firebase-rules.yml`, `scripts/verify-ui.mjs`, `LEA_CHECKPOINT_PEDAGOGICO.md` | Checks verdes asociados al SHA exacto | `Completado y verificado` | Certificado sobre **`e9f2a97`**: **`Validación LEA` `50914622746`** **4/4 `success`** (`validate` `1m22s`, `verify-ui (core)` `11m56s`, `verify-ui (worlds)` `7m45s`, `verify-ui (levels)` `11m45s`; `0` `FAIL`, `"errors": []`, `"missing": []`, `worlds: 32`, `worldMissing: []`) y **`Seguridad Firebase LEA` `50914626640`** `emulator` **`success`** (`53 s`) |

---

### Fase 10 — Documentación final, GitHub y vista previa (Bloque J)

| ID | Tarea | Dep. | Archivos | Estado | Evidencia / Commit |
|---|---|---|---|---|---|
| F10.1 | Redactar `LEA_AUDITORIA_LINGUISTICA.md` con hallazgos, severidad, causas, decisiones y métricas reales (sin usar "100% correcto" sin matizar) | F9.5 | `LEA_AUDITORIA_LINGUISTICA.md` | `Completado y verificado` | Creado con métricas §45/§47 reales, corridas `50914622746`/`50914626640` en `e9f2a97` y pendientes honestos |
| F10.2 | Actualizar todos los documentos de continuidad afectados (`AGENTS.md`, `README.md`, `LEA_ESPECIFICACION.md`, `LEA_ESTADO_ACTUAL.md`, `LEA_DESARROLLO.md`, `LEA_PENDIENTES.md`, `LEA_CUMPLIMIENTO.md`, `LEA_AUDITORIA_CIERRE.md`, `CHANGELOG.md`, `LEA_FIREBASE_PRUEBAS.md` si aplica) | F10.1 | `12` `.md` raíz | `Completado y verificado` | `12/12` `.md` raíz actualizados + `Anexo AF` en `LEA_ESPECIFICACION.md`; `0` cambios en código ni artefactos protegidos |
| F10.3 | Push de `feat/auditoria-linguistica-pedagogica`, abrir PR hacia `main` y verificar Deploy Preview de Netlify (**sin fusionar a `main`**) | F10.2 | GitHub / Netlify | `Completado y verificado` | [PR #29](https://github.com/davidmelo95/LEA-APP/pull/29) abierto (`4854fb7`, **sin fusionar**); `Validación LEA` `50974703828` **4/4**, `Seguridad Firebase LEA` `50974702854` **`success`**, Netlify `SUCCESS` (`https://deploy-preview-29--leajdrm.netlify.app`) |
| F10.4 | Entregar informe final obligatorio con todos los conteos reales, resultados de pruebas, evidencias visuales, limitaciones pendientes humanas/auditivas/físicas, commit, PR y enlace de vista previa | F10.3 | Respuesta final + `LEA_CHECKPOINT_PEDAGOGICO.md` | `Completado y verificado` | Entregado en `4854fb7`; reabierto únicamente para integrar Lote 3 en **Fase 11** |

---

### Fase 11 — Integración de Lote 3 de Muse (`1a8c318`, `244` MP3) y activación `es-MX`

| ID | Tarea | Dep. | Archivos | Estado | Evidencia / Commit |
|---|---|---|---|---|---|
| F11.1 | Verificar integridad binaria de los `244` MP3 (`122`/voz) subidos por el propietario en `1a8c318` y sincronizar `recordedFiles.ts` (`4,219`/voz = `8,438` totales) | F10.4 | `public/audio/*`, `src/audio/recordedFiles.ts`, `scripts/sync-muse-manifest.mjs` | `Completado y verificado` | `245` `A` (`0` `M`/`D`), `122/122` match, `0` cabeceras rotas, `0` `<2,500 B`, `word_masa.mp3` `2.61×` preservado |
| F11.2 | Salto de caché PWA `v3 → v4`, gobernanza `lote3_122`, `14` clips bloqueados §40, `7` clips cortos marcados `P1_alta`, preservación de los `6` premios P3 y catálogo completo con `a`/`Ese` aislados | F11.1 | `src/audio/{voiceCatalog,audioGovernance,audioCatalog,audioEngine}.ts`, `vite.config.ts` | `Completado y verificado` | `dist/sw.js` usa solo `lea-voice-*-v4` (`maxEntries: 4319`); `pendingCatalogFiles: []`; `known` excluye `letter_name_*` |
| F11.3 | Conectar los `122` clips/voz, activar `Yoyo`/`mono_mapa` `m2` (`"melón"`)/`cohete_estrellas` `e2`, cerrar `ActivityCard.tsx:21`, promover los `34` reemplazos `es-MX` + `10` SVGs y levantar cuarentena `lugares_extra` | F11.2 | `stories.ts`, `curriculum.ts`, `practiceVocabulary.ts`, `vocabularyPolicy.ts`, `illustrationCatalog.ts`, `practicePhonology.ts`, `strokes.ts`, `levels.ts`, `ActivityCard.tsx`, `WritingTraceGame.tsx`, `LiteracyGames.tsx`, `LogicAndStoriesGames.tsx` | `Completado y verificado` | `ACTIVE_WORDS: 432`, `ACTIVE_DECODABLE_WORDS: 431`, `ACTIVE_PRACTICE_WORDS: 420`, `ACTIVE_PRACTICE_DECODABLE_WORDS: 286`, `566` únicas activas, `1,015` fonológicos, `1,034` escritura, `lugares_extra` activo |
| F11.4 | Regenerar exportes Muse/auditoría (`0` pendientes), actualizar pruebas sin debilitar aserciones, validar `lint`/`test`/`cloud`/`build` y Chromium `Fase 9`, docs y push a PR #29 (**sin fusionar**) | F11.3 | `scripts/export-muse-package.ts`, `muse-entrega/*`, tests, `.md` raíz | `En validación` | `export-muse-package.ts` idempotente (`3,687+10+0+338+184=4,219`, `0` pendientes); `lint` `0`, `npm test` `272/272`, `cloud` `14/14`, `build` `20.61s` (`13,280.67 KiB`, `v4` OK); Chromium y CI/Netlify en ejecución |

---

## 5. Registro de decisiones y riesgos globales

### Decisiones vigentes
- **D-001 (2026-12-19):** español mexicano (`es-MX`) como estándar único de contenido, voz e instrucciones.
- **D-002 (2026-12-19):** calidad lingüística y pedagógica por encima de cuotas numéricas (no inflar vocabulario ni forzar sílabas artificiales).
- **D-003 (2026-12-19):** conservar IDs históricos de áreas (`mono`), palabras (`WORDS` 501, incl. `elefante` oral), 320 tesoros, 165 niveles y 32 mundos.
- **D-004 (2026-12-19):** mantener tolerancia de tildes en escritura inicial infantil (decisión previa del propietario), mostrando siempre la tilde en el modelo y distinguiendo estrictamente `Ñ/N` y `Ü/U`.
- **D-005 (2026-12-19):** ejecución estrictamente por fases y lotes; Fase 0 completada primero sin modificar código de producto.

### Riesgos principales
- **R-001 (Alto):** editar vocabulario o títulos visibles rompe correspondencia con MP3 grabados de Muse → mitigado con bloqueo temporal de audios contradictorios en Fase 8 y generación ordenada del paquete Muse.
- **R-002 (Alto):** sustituir IDs o cambiar estructura de `adaptive.ts` daña perfiles o sincronización Firebase → mitigado preservando IDs, migraciones idempotentes y tests de `src/cloud/*.test.ts`.
- **R-003 (Medio):** `sentenceExpansion.ts` tiene 10,380 líneas → auditar por sub-lotes internos en Fase 5.5 con scripts de verificación automática y revisión humana de muestras/anomalías.
- **R-004 (Medio):** diferencias de entorno (`Node v22.23.5` local vs `Node 24` en CI; sin `firebase` CLI ni pruebas físicas Android en la VM) → reportar explícitamente siempre.
- **R-005 (Bajo):** PR #26 (`fix/lea-responsive-system`, `74b03b6`) sigue abierto y desactualizado frente a `main` (`20719d0`) → no tocar hasta decisión del propietario.

---

## 6. Siguiente puerta de calidad

Las **Fases 0–9** quedaron completadas y certificadas en GitHub Actions sobre **`e9f2a97`** (`Validación LEA` `50914622746` **4/4 `success`**, `Seguridad Firebase LEA` `50914626640` `emulator` **`success`**; `lint` `0`, `272/272`, `14/14`, `build` `6.15 s`, 5 exportadores idempotentes y 6 capturas `ui-audit/fase9-*.png` inspeccionadas visualmente), y **`F10.1`–`F10.2`** quedaron completadas con `LEA_AUDITORIA_LINGUISTICA.md` y los `12` documentos de continuidad actualizados. La puerta final en curso es **`F10.3`–`F10.4`**: subir el commit documental, abrir el PR hacia `main`, confirmar checks del PR y Deploy Preview de Netlify, y entregar el informe final §47 (**sin fusionar a `main` sin autorización explícita del propietario**; quedan fuera de alcance de esta entrega la grabación Muse `122`/voz, la escucha humana de `175` MP3, la observación menor `ActivityCard.tsx:21`, las etiquetas menores en SHA-1 bloqueados, las pruebas físicas Android/offline y la sincronización física multidispositivo Firebase).
