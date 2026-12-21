# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-21 (cierre de Fase 9 `F9.1`–`F9.5` — **matriz independiente de 36 pruebas, auditoría generativa exhaustiva + multi-semilla, suite local `272/272` y verificación visual Chromium en 8 resoluciones horizontales**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v2.4`)
> **Documentos clave:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) · [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) · [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) · [muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md](muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Módulos de Fase 9:** [src/engine/linguisticMatrix36.test.ts](src/engine/linguisticMatrix36.test.ts) · [src/engine/generativePedagogicalAudit.test.ts](src/engine/generativePedagogicalAudit.test.ts) · [src/games/LogicAndStoriesGames.tsx](src/games/LogicAndStoriesGames.tsx) · [scripts/verify-ui.mjs](scripts/verify-ui.mjs)
> **Fase actual:** **Fase 9 — Completada y verificada localmente (`F9.1`–`F9.4` verificadas; `F9.5` con CI Node 24 sin filtro y emulador Firestore disparados tras push de este commit)**.
> **Siguiente fase exacta:** **Fase 10 — Documentación final, GitHub y vista previa (`F10.1`–`F10.4`)**, registrando los run IDs exactos de CI de este commit (sin fusionar a `main` sin autorización explícita).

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
  - `917c62d` — Fase 7 (`F7.1`–`F7.5`): evidencias en 13 dimensiones, variedad pedagógica y migraciones idempotentes
  - `47e70e1` — Fase 8 (`F8.1`–`F8.5`): auditoría integral de audio, guardas §40 y paquete oficial para Muse
  - `9b0ba32` — Fase 9 (`F9.1`–`F9.5`): matriz de 36 pruebas independientes, auditoría generativa y verificación Chromium (`firebase-rules.yml` `50904777632` verde `1m04s`; `lea-ci.yml` `50904772733` halló rotación errónea en ronda 1 y timeout `15m0s`)
  - `b771ae8` — Fix `sessionPlanner.ts` ronda 1 + timeout `25 m` (`firebase-rules.yml` `50909047776` verde `51s`; `lea-ci.yml` `50909043636` tuvo **`0` `FAIL`** incl. `OK Atrás en actividad con progreso`, `32/32` mundos y `990/990` casos, pero alcanzó `25m0s` en ejecución serial)
  - Commit actual — `ci(verify-ui): particionar auditoría Chromium en 3 grupos paralelos (core, worlds, levels) sin omitir pruebas`
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **Autorización de merge:** NO autorizada. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Verificación ejecutada en cierre de Fase 9 (`F9.1`–`F9.5`) y paralelización de CI

- **Partición paralela de Chromium sin omisiones (`scripts/verify-ui.mjs`, `.github/workflows/lea-ci.yml`):** `VERIFY_UI_GROUP` divide matemáticamente las comprobaciones en `core` ⊔ `worlds` (`Bloques de cuento y aventura` + `Mundo *`) ⊔ `levels` (`Auditoría de las once áreas`), con `reporte-<group>.json` y guarda contra ejecuciones vacías (`!report.checks.length`). Job `validate` (`15 m`) compila y publica `lea-build-bundle`; matriz `verify-ui` (`[core, worlds, levels]`, `20 m` c/u, `fail-fast: false`) corre los 3 en paralelo. Smoke local `VERIFY_UI_GROUP=core VERIFY_UI_FILTER="Fase 9"` OK (`reporte-core.json`).
- **Causa raíz real corregida tras CI `50904772733` (`src/engine/sessionPlanner.ts`):** ronda 0 siempre respeta la mecánica elegida (`first`), rotando únicamente las rondas posteriores (`tail` en `logica`, `others` en áreas generales con ≥2 alternativas sin repeticiones consecutivas); regresiones en [src/engine/sessionDeduplicator.test.ts](src/engine/sessionDeduplicator.test.ts).
- **Node local:** `v22.23.5` (CI usa Node `24`; sin `firebase` CLI local).
- **`npm run lint` (`tsc --noEmit`):** OK (`0` errores).
- **`npm test` (con `set -eo pipefail`):** **`272/272` pass, `0` fail** (`5` suites, `26.56 s`), incluyendo **`38/38`** pruebas nuevas (`linguisticMatrix36.test.ts` + `generativePedagogicalAudit.test.ts`).
- **`node --import tsx --test src/cloud/*.test.ts`:** **`14/14` pass** (`0` fail).
- **`npm run build`:** OK (`6.15 s`, PWA precache `49` entradas / `13,270.26 KiB`); `public/` restaurado y sin `public/lea-*.png`.
- **5 exportadores idempotentes (verificados en `9b0ba32`, sin cambios en datos/audio en este parche):** `LEA_AUDITORIA_VOCABULARIO.csv` SHA-256 `a19af2a3765fbf2ebc5fb27fc01e63ba9334848470a2dc4a6f4b6045a713b324`, `export-muse-pending.ts` `2`, `muse-entrega/` sin diff.
- **Reproducción exacta en Chromium (`/usr/bin/google-chrome`, `VERIFY_UI_FILTER`):** **`4/4` OK**, `errors: []`, `missing: []` (`Estudio temático` → `Atrás en actividad con progreso` → `Familias silábicas: variedad contextual` → `Fase 9`).
- **Inspección visual directa de 6 capturas (`view_file`):** `ui-audit/fase9-lectura-568.png`, `ui-audit/fase9-abc-640.png`, `ui-audit/fase9-abc-1024.png`, `ui-audit/fase9-cuentos-844.png`, `ui-audit/fase9-escritura-568.png` y `ui-audit/fase9-escritura-1920.png` — sin recortes, superposiciones ni distorsiones.
- **Archivos protegidos intactos:** `public/audio/*`, `Muse Audios/*`, `firestore.rules`, `package-lock.json` y los 7 archivos bloqueados por SHA-1 (`UNTOUCHED OK`).

*(Nota honesta sin modificar alcance de Fase 8: `src/components/ActivityCard.tsx:21` conserva `'writing:writeWord'` → `inst_word_build.mp3` ["Escucha la palabra y toca sus sílabas en orden."]; queda registrada para evaluación en Fase 10 / futura iteración Muse.)*

---

## 3. Alcance de pruebas y limitaciones honestas

- **Exhaustivo (bancos finitos):** `ACTIVE_WORDS`, `ACTIVE_PRACTICE_WORDS`, `ACTIVE_DECODABLE_PHRASES`, `WRITING_EXERCISES`, `PHONOLOGICAL_EXERCISES` (`980`), `UNIQUE_IMAGE_GALLERY`, `ALPHABET` (`27`), `STORY_READING_INFO` (`16`) y `ACTIVE_CLASSIFY_GROUPS`.
- **Representativo (dinámico multi-semilla):** semillas `1..15` cubriendo dificultades `1..5`, familias, perfiles previos, ayudas, memoramas, lógicas y `30` ejercicios `practice_initial_*` en `Bloque B` (no equivale a certificar "100% correcto" en todo espacio combinatorio infinito).
- **CI remoto y validaciones físicas pendientes:**
  - GitHub Actions `lea-ci.yml` (Node 24 + `scripts/verify-ui.mjs` completo sin filtro) y `firebase-rules.yml` (emulador Firestore) se disparan sobre este commit; sus run IDs exactos se documentarán en Fase 10.
  - Siguen pendientes: grabación Muse (`122`/voz, `244` totales), escucha humana real de los `175` MP3 en `MUSE_AUDIO_REVISION_PENDIENTE.csv` (`word_masa.mp3` `2.61×` primero), salto de caché `v3`→`v4`, pruebas físicas Android/offline y sincronización física multidispositivo Firebase.

---

## 4. Próximo paso exacto

Registrar los resultados CI exactos del commit de Fase 9 e iniciar **Fase 10 — Documentación final, GitHub y vista previa (`F10.1`–`F10.4`)**, abriendo PR hacia `main` y Deploy Preview de Netlify (**sin fusionar sin autorización explícita**).


