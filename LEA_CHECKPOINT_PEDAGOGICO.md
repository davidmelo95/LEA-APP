# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-21 (cierre de Fase 7 `F7.1`–`F7.5` — **13 dimensiones de evidencia, variedad pedagógica protegida, migración idempotente v0→v1 y compatibilidad offline/respaldos/Firebase**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v2.2`)
> **Documentos clave:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) · [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Módulos centrales:** [src/engine/adaptive.ts](src/engine/adaptive.ts) · [src/engine/sessionPlanner.ts](src/engine/sessionPlanner.ts) · [src/engine/sessionDeduplicator.ts](src/engine/sessionDeduplicator.ts) · [src/engine/pedagogicalMigration.ts](src/engine/pedagogicalMigration.ts) · [src/storage/storage.ts](src/storage/storage.ts) · [src/cloud/syncPolicy.ts](src/cloud/syncPolicy.ts)
> **Fase actual:** **Fase 7 — Completada y verificada (`F7.1`–`F7.5`: 13 dimensiones separadas sin confundir oralidad con lectura autónoma, ayudas ≠ dominio, guarda de ambigüedad y antimemorización repetitiva, variedad sin repeticiones consecutivas incl. `numericMax > 10`, migración v0→v1 idempotente preservando `DB_VERSION = 4` y compatibilidad total JSON/Firebase sin tocar `firestore.rules`)**.
> **Siguiente fase exacta:** **Fase 8 — Auditoría completa del catálogo de audio y paquete para Muse (`F8.1`–`F8.5`)**.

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
  - `656b350` — Fase 5 (`F5.1`–`F5.12`): auditoría por familia de actividades y catálogo pedagógico §18
  - `fbc4257` — Fase 6 (`F6.1`–`F6.6`): auditoría visual, 34 SVGs `es-MX` y `LEA_AUDITORIA_ILUSTRACIONES.md`
  - Commit actual — `feat(pedagogia): Fase 7 (F7.1-F7.5) - evidencias en 13 dimensiones, variedad pedagógica y migraciones idempotentes`
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **Autorización de merge:** NO autorizada. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Verificación ejecutada en cierre de Fase 7 (`F7.1`–`F7.5`)

- **Node local:** `v22.23.5` (CI usa Node `24`; sin `firebase` CLI local).
- **`npm run lint` (`tsc --noEmit`):** OK (`0` errores).
- **`npm test`:** **`229/229` pass** (`0` fallos; incluye nuevas pruebas de Fase 7 en `adaptive.test.ts`, `sessionDeduplicator.test.ts` y `storage.test.ts`, más los 7 hashes SHA-1 intactos en `mobileUX.test.ts`).
- **`node --import tsx --test src/cloud/*.test.ts`:** **`14/14` pass** (`0` fallos; nueva prueba `F7.4` de `evidenceByDimension` + `encodeCloudBackup`/`splitSnapshot`/`joinSnapshot`).
- **`npm run build`:** OK (`26.14 s`, PWA precache `49` entradas / `13,246.45 KiB`); `public/` restaurado y sin `public/lea-*.png`.
- **Exportadores:**
  - `scripts/export-vocabulary-audit.ts` (×2 idempotente): SHA-256 `a19af2a3765fbf2ebc5fb27fc01e63ba9334848470a2dc4a6f4b6045a713b324`.
  - `scripts/export-practice-coverage.ts`: `gallery: 472`, `phonological: { rhyme: 73, initialSound: 371, syllableCount: 536 }`, `sentences: 311`.
  - `scripts/export-visual-audit.ts`: `{"vocabulary":617,"decodable":500,"educationalKeys":628,"missing":[],"worlds":32,"worldMissing":[],"actorGaps":["pez"],"activitySlots":320,"rewardSlots":320}`.
  - `scripts/export-muse-pending.ts`: **`2`** pendientes transparentes §40 (`0` regresiones de audio).

*(CI Node 24 para esta rama, `scripts/verify-ui.mjs` en Fase 9, emulador Firebase, sincronización física multidispositivo, pruebas físicas Android, aprobación estética humana y escucha humana de MP3 de Muse siguen pendientes.)*

---

## 3. Logros exactos de Fase 7 (`F7.1`–`F7.5`)

- **13 dimensiones de evidencia (`src/types/lea.ts`, `src/engine/adaptive.ts`, `src/App.tsx`):** `ALL_EVIDENCE_DIMENSIONS` (`13` dimensiones §30), `inferEvidenceDimensions`, `createInitialDimensionEvidence`, `recordAttemptOnDimension` y `recordAttemptOnDimensions`. La comprensión oral (`cuentos` y `listen_phrase_*`) jamás alimenta `autonomous_reading`. Los 8 puntos de `onAttemptLog` en `App.tsx` envían `mechanic`, `memoryVariant`, `writingMode` y `sessionId`.
- **Guardas §31 y categoría fonológica:** `inferItemCategory` corrige `practice_initial_*`, `practice_rhyme_*` y `practice_count_*` → `'phoneme'`. Ayudas (`assisted: true`) nunca suman `mastery` ni dominio autónomo. Intentos ambiguos (`ambiguous: true`) se descartan sin generar confusiones ni bajar dominio. Antimemorización repetitiva (`distinctContextKeys`, `distinctSessionIds`, `sameContextStreak`, `isConsolidatedMastery` y `applySessionOutcomeToSkill(..., { distinctContextCount })`). Recuperación limpia de ítems `inconclusive_legacy`.
- **Variedad pedagógica protegida (`src/engine/sessionPlanner.ts`, `src/engine/sessionDeduplicator.ts`):** ciclos alternados sin repeticiones consecutivas en `sumas`/`restas`, compactación automática al filtrar `'count'` en `numericMax > 10` (bug real detectado y corregido por `isObjectiveScopedPlan`), rotación opcional por `sessionIndex`, `rng` determinista y balance de categorías `getCategory` en `pickUniqueSessionItem`.
- **Migración idempotente v0→v1 y nube/respaldos (`src/engine/pedagogicalMigration.ts`, `src/storage/storage.ts`, `src/cloud/syncPolicy.ts`):** `DB_VERSION = 4` intacto, `pedagogicalMigrationVersion: 1` por perfil, `classifyLegacyItemEvidence` marca `historical_retired` (`banana`, `phrase_exp_dame_pomo`, etc.) e `inconclusive_legacy` (`practice_initial_*` ambiguos pre-Fase 3 con confusión/bajo dominio) y repara `category: 'letter' → 'phoneme'` sin borrar ni reducir nada; `canJoinSharedAutomatically` protege `evidenceByDimension`; `firestore.rules` intacto.

---

## 4. Pendientes clave para Fase 8

- Resolver diagnóstico de `hello.mp3` duplicado, 7 MP3 fuera de catálogo, `num_2`/`num_13`/`num_15`, 2 `extra_*` históricos, banderas `ALPHABET` (`nn`/`w`/`y` incl. 5 clips de `Yoyó`→`Yoyo`), `extra_37117591.mp3`, `extra_8817d11a.mp3`, `story_mono_mapa_p2.mp3`, las 34 entradas `PENDING_ES_MX_REPLACEMENTS` (10 ya con SVG nuevo listo en `EsMxVisualArt.tsx`), alias heredados, **8 entregables oficiales para Muse** (lotes femenino/masculino separados) y guardia §40.

---

## 5. Próximo paso exacto

Iniciar **Fase 8 — Auditoría completa del catálogo de audio y paquete para Muse (`F8.1`–`F8.5`)** (sin regenerar audios por cuenta propia).
