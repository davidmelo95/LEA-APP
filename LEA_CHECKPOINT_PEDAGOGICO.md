# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-20 (cierre de Fase 3 `F3.0`–`F3.14` — **motor lingüístico `es-MX` centralizado y verificado**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v1.8`)
> **Estándar, modelo y matriz:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Módulos centrales:** [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) · [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts) · [src/engine/linguisticsEsMx.test.ts](src/engine/linguisticsEsMx.test.ts)
> **Fase actual:** **Fase 3 — Completada y verificada (`F3.0`–`F3.14`, `0` conflictos de grafía en `367` `practice_initial_*`, `0` distractores ambiguos en `73` rimas, `617/617` silabeo verificado, `Ü ≠ U` y `Ñ ≠ N`)**.
> **Siguiente fase exacta:** **Fase 4 — Reestructuración curricular (`"Monosílabos"` visible conservando `id: 'mono'`, `ALPHABET`, familias silábicas, `LEA_MATRIZ_CURRICULAR.md`)**.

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
  - Commit actual — `feat(pedagogia): Fase 3 (F3.0-F3.14) - motor lingüístico es-MX, fonología sin ambigüedad y diéresis`
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **Autorización de merge:** NO autorizada. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Verificación ejecutada en cierre de Fase 3 (`F3.0`–`F3.14`)

- **Node local:** `v22.23.5` (CI usa Node `24`; sin `firebase` CLI local).
- **`npm run lint` (`tsc --noEmit`):** OK (`0` errores).
- **`npm test`:** **`208/208` pass** (`0` fallos; incluye nueva suite `src/engine/linguisticsEsMx.test.ts` [`+15` pruebas] y regresiones de diéresis/modo estricto en `src/data/writingPractice.test.ts`).
- **`node --import tsx --test src/cloud/*.test.ts`:** **`13/13` pass** (`0` fallos).
- **`npm run build`:** OK (`27.69 s`, PWA precache `49` entradas / `13,187.68 KiB`, `dist/sw.js` + `dist/workbox-9a6e9720.js`); `public/` restaurado y sin `public/lea-*.png`.
- **Exportadores:**
  - `scripts/export-vocabulary-audit.ts` (x2 idempotente): SHA-256 `b5d5e381fb0be6917601192d8a36185301050b1cdd0c2c2648e37b5407d81b94` (`618/618 revisado`).
  - `scripts/export-practice-coverage.ts`: `phonological: { rhyme: 73, initialSound: 371, syllableCount: 536 }` (`980` total), `activeEsMx` sin cambios (`421`/`420`/`532`/`85` excluidas/`34` en cuarentena §40).
  - `scripts/export-visual-audit.ts`: `vocabulary: 617`, `decodable: 500`, `educationalKeys: 628`, `missing: []`, `worlds: 32`, `worldMissing: []`, `actorGaps: ["pez"]`.
  - `scripts/export-muse-pending.ts`: `0` pendientes en catálogo actual.

*(CI Node 24 para esta rama, emulador Firebase, pruebas físicas Android y escucha humana de MP3 de Muse siguen pendientes.)*

---

## 3. Logros exactos de Fase 3 (`F3.0`–`F3.14`)

- **Nuevo módulo puro [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts)** (cero dependencias circulares de `src/data/*`):
  - `SPANISH_ALPHABET_LETTERS` (**27** letras oficiales RAE/ASALE, sin `CH`/`LL`) y `SPANISH_DIGRAPHS` (`ch, ll, rr, qu, gu`).
  - `stripAcuteAccentOnly`, `getWrittenSyllableKey` y `compareWritten` (preservan `\u0303` `ñ`/`Ñ` y `\u0308` `ü`/`Ü`).
  - `analyzeGraphemePhoneme`, `toPhonemesEsMx`, `toPhonologicalEsMx` y `comparePhonological` (`B/V`, seseo `S/C/Z`, `C/Q/K`, `G/J`, `GU/GÜ`, yeísmo `LL/Y` + `Y` vocálica, `R/RR` posicional, `H` muda, `Ñ ≠ N`, `X` contextual `es-MX`, `W`, `K`).
  - `syllabifyVerified` y `verifySyllabification`: **`0` discrepancias en las `617/617` palabras históricas** (`WORDS` + `PRACTICE_WORDS`).
  - `getInitialPhoneme`, `getInitialWrittenSyllable`, `getInitialOralSyllable`, `getStressedSyllableIndex` y `analyzeRhyme` (vocal tónica real, consonante vs asonante vs ninguna).
  - `validateWrittenAnswer` (`'initial_tolerant'` vs `'strict_orthography'`; rechaza siempre `Ñ/N` y `Ü/U`), `checkAmbiguousDistractors` y `getDecodingRequirements` (sin subcadenas).
- **Integraciones limpias:**
  - `src/data/practiceVocabulary.ts`: `normalizeSyllable = getWrittenSyllableKey`.
  - `src/data/practicePhonology.ts`: eliminado `initSound` ad-hoc; **`0` conflictos de grafía mixta en los `367` `practice_initial_*`** (antes `28` → `20` → **`0`**; retirados los 2 singletons ambiguos `oral_zapato` y `oral_koala`); distractores validados contra homófonos orales `es-MX`; **`73/73` rimas consonantes verificadas** con distractores sin rima consonante ni asonante y rotación por `rhymeIdx`.
  - `src/data/writingPractice.ts`: `normalizeWritingAnswer` conserva `\u0308` (`Ü ≠ U`); `writingAnswersMatch` delega a `validateWrittenAnswer(..., mode)`.
  - `src/engine/handwriting.ts`: `fold` conserva `\u0308`; añadidas plantillas manuscritas de `Ü` y `ü`.
  - `src/engine/exerciseGenerator.ts`: `generateSyllableChoices` y `silaba_imagen` usan `comparePhonological` / `toPhonologicalEsMx` en lugar de `.replace(/^v/, 'b')`.

---

## 4. Hallazgos críticos pendientes para Fases 4–8

1. **Fase 4:** renombrar visiblemente `"Monosílabos"` (conservando `id: 'mono'`), auditar `ALPHABET` (`abc_waffle`, `Ñandú`, `oral_yoyo`→`yoyo`), revisar familias silábicas y crear `LEA_MATRIZ_CURRICULAR.md`.
2. **Fase 5:** auditar las 12 familias de actividades, corregir `"Dame mi pomo."` (`sentenceExpansion.ts:8187`), alinear 10 frases `"lava la copa"` y 21 frases con `"pasa"`, y crear `LEA_CATALOGO_DE_ACTIVIDADES.md`.
3. **Fase 6:** producir los 10 SVGs nuevos de `PENDING_ES_MX_REPLACEMENTS`, refinar `frasco`/`playera`/`fogata`, redibujar `cometa`, `copa`, espejo `lima`/`oral_limon`, diferenciar pares casi idénticos, revisar `vocabulario-01..09.html` y `actorGaps: ["pez"]`.
4. **Fase 7:** separar 13 dimensiones de evidencia en `adaptive.ts`, migraciones idempotentes y compatibilidad offline/respaldos/Firebase.
5. **Fase 8:** `hello.mp3` duplicado, 7 MP3 fuera de catálogo, `num_2`/`num_13`/`num_15`, 8 entregables oficiales para Muse (incl. 34 nuevas palabras y regeneraciones) y guardia §40.

---

## 5. Próximo paso exacto

Iniciar **Fase 4 — Reestructuración curricular (`F4.1`–`F4.5`)**: revisar nombres visibles (`"Monosílabos"` → `"Familias silábicas"` o equivalente manteniendo `id: 'mono'`), auditar `ALPHABET` (27 letras, `abc_waffle`, `oral_yoyo`→`yoyo`), revisar las 20 familias silábicas y formalizar `LEA_MATRIZ_CURRICULAR.md`.
