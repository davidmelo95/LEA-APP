# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-20 (cierre de Fase 4 `F4.1`–`F4.5` — **reestructuración curricular, abecedario `es-MX` y modalidad lectora verificada**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v1.9`)
> **Documentos clave:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Módulos centrales:** [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) · [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts) · [src/data/curriculumProgression.ts](src/data/curriculumProgression.ts) · [src/data/curriculumProgression.test.ts](src/data/curriculumProgression.test.ts)
> **Fase actual:** **Fase 4 — Completada y verificada (`F4.1`–`F4.5`: `"Familias silábicas"` conservando `id: 'mono'`, `27` letras RAE/ASALE sincronizadas §40, `20` familias + `12` grupos futuros, `18` habilidades flexibles, `311/311` frases y `16/16` cuentos con modalidad real verificada)**.
> **Siguiente fase exacta:** **Fase 5 — Auditoría y corrección por familia de actividades (`F5.1`–`F5.12`, incl. `sentenceExpansion.ts`, `"Dame mi pomo."`, `"lava la copa"`, cuentos, escritura, memoria, matemáticas, lógica, textos UI y `LEA_CATALOGO_DE_ACTIVIDADES.md`)**.

---

## 1. Estado de Git y ramas

- **Repositorio:** `davidmelo95/LEA-APP`
- **`main`:** `20719d0` (`20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf`) — merge de PR #28 (`fix/responsive-ui-audit`). **Sin cambios ni fusión.**
- **Rama de respaldo (en `origin`):** `backup/pre-auditoria-linguistica-2026-12-19` @ `20719d0`.
- **Rama activa (en `origin`):** `feat/auditoria-linguistica-pedagogica`:
  - `27e5fa4` — Fase 0: diagnóstico base, plan maestro y checkpoint
  - `cac0bcb` — Fase 1: estándar lingüístico `es-MX` y modelo pedagógico
  - `da60859`..`9af4224` — Fase 2 (`F2.0`–`F2.15`): auditoría de los 15 lotes léxicos (`618/618`)
  - `6bae550` — Fase 2 (`F2.16`–`F2.17`): política léxica `es-MX` activa, pruebas y continuidad
  - `c936483` — Fase 3 (`F3.0`–`F3.14`): motor lingüístico `es-MX`, fonología sin ambigüedad y diéresis
  - Commit actual — `feat(pedagogia): Fase 4 (F4.1-F4.5) - reestructuración curricular, abecedario es-MX y modalidad lectora verificada`
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **Autorización de merge:** NO autorizada. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Verificación ejecutada en cierre de Fase 4 (`F4.1`–`F4.5`)

- **Node local:** `v22.23.5` (CI usa Node `24`; sin `firebase` CLI local).
- **`npm run lint` (`tsc --noEmit`):** OK (`0` errores).
- **`npm test`:** **`212/212` pass** (`0` fallos; incluye nueva suite `src/data/curriculumProgression.test.ts` [`+4` pruebas]).
- **`node --import tsx --test src/cloud/*.test.ts`:** **`13/13` pass** (`0` fallos).
- **`npm run build`:** OK (`8.07 s`, PWA precache `49` entradas / `13,200.25 KiB`, `dist/sw.js` + `dist/workbox-9a6e9720.js`); `public/` restaurado y sin `public/lea-*.png`.
- **Exportadores:**
  - `scripts/export-vocabulary-audit.ts` (x2 idempotente): SHA-256 `b5d5e381fb0be6917601192d8a36185301050b1cdd0c2c2648e37b5407d81b94` (`618/618 revisado`, sin cambios respecto a Fase 3 porque `oral_yoyo` permanece sincronizado con MP3 hasta Fase 8).
  - `scripts/export-practice-coverage.ts`: `phonological: { rhyme: 73, initialSound: 371, syllableCount: 536 }` (`980` total), `sentences: 311`, `stories: 16`, `activeEsMx`: `421`/`420`/`532`/`85` excluidas/`34` en cuarentena §40, brechas `< 3`: `vu:1, ñe:2, ñi:1, ñu:1, cho:2, chu:2, el:1, un:1`.
  - `scripts/export-visual-audit.ts`: `vocabulary: 617`, `decodable: 500`, `educationalKeys: 628`, `missing: []`, `worlds: 32`, `worldMissing: []`, `actorGaps: ["pez"]`.
  - `scripts/export-muse-pending.ts`: **`0` pendientes** en catálogo actual.

*(CI Node 24 para esta rama, ejecución de `scripts/verify-ui.mjs` tras los nuevos selectores en Fase 9, emulador Firebase, pruebas físicas Android y escucha humana de MP3 de Muse siguen pendientes.)*

---

## 3. Logros exactos de Fase 4 (`F4.1`–`F4.5`)

- **Nuevo módulo puro [src/data/curriculumProgression.ts](src/data/curriculumProgression.ts)** (cero dependencias circulares de `curriculum.ts`, `levels.ts` o `stories.ts`):
  - `CURRICULUM_SKILLS`: **18** habilidades flexibles acíclicas alineadas con SEP Lenguajes Fases 2–3 y Ferreiro/Teberosky.
  - `SYLLABLE_FAMILY_METADATA`: metadatos estructurales de las **20** familias (`cv_inicial`, `cv_extendida`, `digrafo`, `regla_ortografica`, `inversa_vc`, `trabada_ccv`) con brechas honestas documentadas (`vu`, `ñe`, `ñi`, `ñu`, `cho`, `chu`, `el`, `un`).
  - `UNTAPPED_ORTHOGRAPHIC_AND_COMPLEX_GROUPS`: **12** grupos futuros (`CE_CI`, `GE_GI`, `GUE_GUI_DIERESIS`, `Z_SESEO`, `DIGRAFO_LL`, `Y_CONSONANTE_Y_VOCAL`, `DIGRAFO_RR`, `H_MUDA`, `K_X_W`, `CVC_CERRADAS`, `CCV_ADICIONALES`, `DIPTONGOS_HIATOS`), todos con `forceFiveSyllables: false`.
  - Helpers `verifyPhraseDecoding`, `resolvePhraseReadingMode` y `classifyStoryReadingModality`.
- **Nomenclatura y preservación de IDs (`F4.1`):**
  - `src/data/levels.ts`, `src/App.tsx`, `src/engine/topicStudy.ts`, `src/components/MonoSelectorHub.tsx`, `src/audio/audioEngine.ts` y `scripts/verify-ui.mjs`: `"Monosílabos"` → **`"Familias silábicas"`** (preservando `id: 'mono'`, `spokenIntro` → `inst_mono_choose.mp3`); `id: 'silabas'` → **`"Palabras y frases"`** (`"Formar palabras"` en submenú Lectura, `spokenIntro` → `inst_word_build.mp3`); `abc_lv_2` → `"Sonido inicial"`; `cuentos_lv_14` → `"Lectura acompañada"`.
- **Abecedario `es-MX` (`F4.2`):**
  - `ALPHABET` (**27** letras oficiales RAE/ASALE, sin `CH`/`LL`) enriquecido con `officialName`, `soundKind`, `phonemesEsMx`, `orthographicNote`, `additionalExamplesEsMx`, `preferredSpellingEsMx`, `audioReviewFlag` y `pendingAudioClipsFase8`.
  - **Opción A §40 verificada:** `word` de `Y` se conserva en `'Yoyó'` (sincronizado con sus **5** MP3 vigentes `abc_y.mp3`, `sel_y.mp3`, `extra_79f90c81.mp3`, `extra_1ace3d02.mp3`, `phono_practice_count_oral_yoyo.mp3` y con `oral_yoyo`), declarando `preferredSpellingEsMx: 'Yoyo'` y `audioReviewFlag: 'revisar_fase8_oxitona_yoyo'`; banderas análogas en `Ñ` (`revisar_fase8_nandu_frecuencia`) y `W` (`revisar_fase8_waffle_prestamo`).
- **Verificación real por contenido (`F4.4`):**
  - Exportado `TAUGHT_SYLLABLE_TO_FAMILY` (`100` sílabas); `DECODABLE_WORDS` usa `getWrittenSyllableKey` (`500/500` verificadas).
  - Alineadas `requiredFamilies` en las **27** frases clásicas (`25` modificadas, `0` familias faltantes en las **`311/311`** frases).
  - `PHRASE_DECODING_VERIFICATION`: **`284`** guiadas decodificables + **`9`** clásicas decodificables + **`18`** clásicas con sílabas futuras protegidas.
  - `getControlledPhrasePool` y `getGuidedSentences` verifican el texto real; `LiteracyGames.tsx` (`phraseRead`) degrada `read_comprehend` → `listen_comprehend` para toda frase no decodificable.
  - `STORY_READING_INFO` / `getStoryReadingInfo` en `src/data/stories.ts`: **`16/16`** cuentos clasificados honestamente como `comprension_oral` / `lectura_acompanada` (`0` como `lectura_autonoma`).
- **Entregable documental (`F4.5`):** [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md).

---

## 4. Hallazgos críticos pendientes para Fases 5–8

1. **Fase 5:** auditar las 12 familias de actividades, corregir `"Dame mi pomo."` (`sentenceExpansion.ts:8187`), alinear 10 frases `"lava la copa"` y 21 frases con `"pasa"`, y crear `LEA_CATALOGO_DE_ACTIVIDADES.md`.
2. **Fase 6:** producir los 10 SVGs nuevos de `PENDING_ES_MX_REPLACEMENTS`, refinar `frasco`/`playera`/`fogata`, redibujar `cometa`, `copa`, espejo `lima`/`oral_limon`, diferenciar pares casi idénticos, revisar `vocabulario-01..09.html` y `actorGaps: ["pez"]`.
3. **Fase 7:** separar 13 dimensiones de evidencia en `adaptive.ts`, migraciones idempotentes y compatibilidad offline/respaldos/Firebase.
4. **Fase 8:** `hello.mp3` duplicado, 7 MP3 fuera de catálogo, `num_2`/`num_13`/`num_15`, 2 `extra_*` históricos (`extra_27e23754.mp3`, `extra_9bb58024.mp3`), las 3 banderas de `ALPHABET` (`nn`, `w`, `y` — incl. conmutación visible `Yoyó`→`Yoyo` con sus 5 clips), 8 entregables oficiales para Muse y guardia §40.

---

## 5. Próximo paso exacto

Iniciar **Fase 5 — Auditoría y corrección por familia de actividades (`F5.1`–`F5.12`)**: revisar las 12 familias (incl. `sentenceExpansion.ts` por sub-lotes internos, `LiteracyGames`, `WritingWordsGame`, `WritingTraceGame`, `MemoryAndPuzzleGames`, `LogicAndStoriesGames`, `NumbersAndMathGames` y textos transversales UI) y elaborar `LEA_CATALOGO_DE_ACTIVIDADES.md`.
