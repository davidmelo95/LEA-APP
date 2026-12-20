# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-20 (cierre de Fase 5 `F5.1`–`F5.12` — **auditoría y corrección por familia de actividades y catálogo pedagógico §18**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v2.0`)
> **Documentos clave:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Módulos centrales:** [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) · [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts) · [src/data/curriculumProgression.ts](src/data/curriculumProgression.ts) · [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts) · [src/engine/activityAudit.test.ts](src/engine/activityAudit.test.ts)
> **Fase actual:** **Fase 5 — Completada y verificada (`F5.1`–`F5.12`: 12 familias de actividades auditadas y documentadas; `buildWord` sin homófonos ni duplicados por tilde, `phrase_exp_dame_pomo` excluida, Memorama sin colisiones fonéticas, `cuentos_lv_6`/`cohete_estrellas` corregidos, galería concreta `472` y `"una estrella"` §40)**.
> **Siguiente fase exacta:** **Fase 6 — Auditoría semántica visual e iconográfica por lotes (`F6.1`–`F6.6`: `vocabulario-01..09.html`, `motivos-01..08.html`, 10 SVGs nuevos, `copa`/`cometa`/`lima`/`oral_limon`, `actorGaps: ["pez"]` y `LEA_AUDITORIA_ILUSTRACIONES.md`)**.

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
  - `a6340bd` — Fase 4 (`F4.1`–`F4.5`): reestructuración curricular, abecedario `es-MX` y modalidad lectora verificada
  - Commit actual — `feat(pedagogia): Fase 5 (F5.1-F5.12) - auditoría y corrección por familia de actividades y catálogo pedagógico`
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **Autorización de merge:** NO autorizada. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Verificación ejecutada en cierre de Fase 5 (`F5.1`–`F5.12`)

- **Node local:** `v22.23.5` (CI usa Node `24`; sin `firebase` CLI local).
- **`npm run lint` (`tsc --noEmit`):** OK (`0` errores).
- **`npm test`:** **`218/218` pass** (`0` fallos; incluye nueva suite independiente [src/engine/activityAudit.test.ts](src/engine/activityAudit.test.ts) [`+6` pruebas], más validación de lista cerrada §40 en `exerciseGenerator.test.ts` y conteo `283` en `curriculumProgression.test.ts`).
- **`node --import tsx --test src/cloud/*.test.ts`:** **`13/13` pass** (`0` fallos).
- **`npm run build`:** OK (`6.89 s`, PWA precache `49` entradas / `13,202.60 KiB`, `dist/sw.js` + `dist/workbox-9a6e9720.js`); `public/` restaurado y sin `public/lea-*.png`.
- **Exportadores:**
  - `scripts/export-vocabulary-audit.ts` (x2 idempotente): SHA-256 `a19af2a3765fbf2ebc5fb27fc01e63ba9334848470a2dc4a6f4b6045a713b324` (`618/618 revisado`; únicos cambios reales: `pomo` `writing:2→0` y `planeta_vocab` `stories:2→1`).
  - `scripts/export-practice-coverage.ts`: `phonological: { rhyme: 73, initialSound: 371, syllableCount: 536 }` (`980`), `sentences: 311` (`310` activas), `stories: 16`, `writing: 468` guías, `cognitive: { gallery: 472, classifyGroups: 8, puzzleCompositionsPerWorld: 4 }`, brechas `< 3`: `vu:1, ñe:2, ñi:1, ñu:1, cho:2, chu:2, el:1, un:1`.
  - `scripts/export-visual-audit.ts`: `vocabulary: 617`, `decodable: 500`, `educationalKeys: 628`, `missing: []`, `worlds: 32`, `worldMissing: []`, `actorGaps: ["pez"]`.
  - `scripts/export-muse-pending.ts`: **`2` pendientes transparentes §40** para Fase 8 (`extra_37117591.mp3`: `"¿A dónde viaja primero el gato astronauta?"`; `extra_8817d11a.mp3`: `"Toca la figura que es una estrella."`). Ambos cuentan con respaldo temporal grabado de Muse en ambas voces (`phrase_rg_3.mp3` y `inst_catch.mp3` + `extra_2d14251d.mp3`).

*(CI Node 24 para esta rama, `scripts/verify-ui.mjs` en Fase 9, emulador Firebase, pruebas físicas Android y escucha humana de MP3 de Muse siguen pendientes.)*

---

## 3. Logros exactos de Fase 5 (`F5.1`–`F5.12`)

- **Política de frases y galería concreta (`src/data/vocabularyPolicy.ts`, `src/data/curriculum.ts`, `src/data/writingPractice.ts`):**
  - Exportados `EXCLUDED_ACTIVE_PHRASE_IDS` (`phrase_exp_dame_pomo`), `isPhraseActiveForChild`, `ACTIVE_DECODABLE_PHRASES` (`310`, preservando `DECODABLE_PHRASES` `311` históricos), `NON_CONCRETE_IMAGE_ART_KEYS` (`60` claves), `isConcreteImageArtKey` y `NON_CLASSIFY_MEMBER_ART_KEYS`.
  - `getControlledPhrasePool` y `getGuidedSentences` devuelven **`283`** frases guiadas activas; `WRITING_EXERCISES` baja de `1,026` → **`1,024`** (`394` word, `311` blank, `319` sentence), con `0` fugas de `pomo`.
- **`buildWord` (`F5.4`):** `generateWordRound` elimina los **`7`** distractores duplicados por tilde y **`30`** homófonos `es-MX` (también entre distractores). `LiteracyGames.tsx` reemplaza regex ad-hoc de tildes por `getWrittenSyllableKey`.
- **Escritura (`F5.6`):** áreas táctiles de PR #28 **intactas**; leyenda `"Una letra por cuadro. Tildes opcionales."` y feedback amable que muestra el modelo acentuado al omitir tilde aguda.
- **Memorama (`F5.7`):** `letra_dibujo` garantiza `getInitialPhoneme` único (antes `22/40` semillas colisionaban `B/V`, `S/Z/X`, `C/K/Q`, `H/E`); `silaba_silaba` garantiza `toPhonologicalEsMx` único (`0` colisiones en `40 × 12` parejas).
- **Cuentos (`F5.8`):** `cuentos_lv_6` renombrado a **`"El reino de cristal"`** (conservando `storyId: 'pinguino_cristal'`); `cohete_estrellas` `e2` corregido a **`"¿A dónde viaja primero el gato astronauta?"`** (§40 bandera Fase 8); `mono_mapa` `m2` marcado `revisar_fase8_mono_mapa_m2_melon`; subtítulos honestos en `mariposa_faro` y `cohete_estrellas`; `data-reading-modality` y limpieza completa de puntuación española en `LogicAndStoriesGames.tsx`.
- **Matemáticas (`F5.9`):** concordancia singular visible en resta (`"Toca 1 para quitarlo."`) y acierto (`"¡Muy bien! Es uno/cero."`) sin romper clips grabados.
- **Lógica (`F5.10`):** `UNIQUE_IMAGE_GALLERY` depurada a **`472`** sustantivos concretos (100 % con clip de palabra en ambas voces); `EXPANDED_CLASSIFY_GROUPS` con etiquetas capitalizadas y sin falsos miembros (`joroba`, `galope`, `aleta`, `plumaje`, `manada`, `pata`, `entero`, `cumple`, `rápido`, `vuelo` en `vehiculos_extra`, `subida`, `piso`); `shapes` corregido a **`"una estrella"`** (§40 sin reproducir `extra_d562f3f9.mp3`).
- **UI y catálogo (`F5.11`–`F5.12`):** `255/255` frases motivacionales, rompecabezas y componentes UI verificados sin regionalismos ni signos `¿`/`¡` faltantes. Creado **[LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md)** con los 14 puntos §18 para las 12 familias.

---

## 4. Pendientes clave para Fases 6–8

1. **Fase 6:** producir los 10 SVGs nuevos de `PENDING_ES_MX_REPLACEMENTS`, refinar `frasco`/`playera`/`fogata`, redibujar `cometa`, **`copa`** (coherente con las 10 frases `"lava la copa"` / `"seca la copa"`), espejo `lima`/`oral_limon`, diferenciar pares casi idénticos, auditar `vocabulario-01..09.html`, `motivos-01..08.html` y `actorGaps: ["pez"]`.
2. **Fase 7:** separar 13 dimensiones de evidencia en `adaptive.ts`, migraciones idempotentes y compatibilidad offline/respaldos/Firebase.
3. **Fase 8:** `hello.mp3` duplicado, 7 MP3 fuera de catálogo, `num_2`/`num_13`/`num_15`, 2 `extra_*` históricos, banderas `ALPHABET` (`nn`/`w`/`y` incl. 5 clips de `Yoyó`→`Yoyo`), **`extra_37117591.mp3`**, **`extra_8817d11a.mp3`**, **`story_mono_mapa_p2.mp3`**, alias temporales de escritura/lógica, 8 entregables Muse y guardia §40.

---

## 5. Próximo paso exacto

Iniciar **Fase 6 — Auditoría semántica visual e iconográfica por lotes (`F6.1`–`F6.6`)**: inspeccionar hojas de contacto `vocabulario-01..09.html` y `motivos-01..08.html`, crear los 10 SVGs nuevos y corregir los dibujos problemáticos (`cometa`, `copa`, `lima`/`oral_limon`, etc.), revisar `actorGaps: ["pez"]` y documentar en `LEA_AUDITORIA_ILUSTRACIONES.md`.
