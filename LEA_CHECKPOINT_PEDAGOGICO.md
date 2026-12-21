# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-20 (cierre de Fase 6 `F6.1`–`F6.6` — **auditoría semántica visual e iconográfica, 34 SVGs en `EsMxVisualArt.tsx` y `LEA_AUDITORIA_ILUSTRACIONES.md`**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v2.1`)
> **Documentos clave:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) · [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Módulos centrales:** [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) · [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts) · [src/data/curriculumProgression.ts](src/data/curriculumProgression.ts) · [src/art/EsMxVisualArt.tsx](src/art/EsMxVisualArt.tsx) · [src/art/visualAudit.test.ts](src/art/visualAudit.test.ts)
> **Fase actual:** **Fase 6 — Completada y verificada (`F6.1`–`F6.6`: inspeccionadas las 9 hojas de vocabulario + 8 hojas de 32 mundos en Chromium; 34 SVGs pastel orgánicos en `EsMxVisualArt.tsx` [10 nuevos en cuarentena §40, 4 semánticos obligatorios, 3 refinados, 17 mejoras activas]; 7 archivos SHA-1 intactos; `actorGaps: ["pez"]` documentado)**.
> **Siguiente fase exacta:** **Fase 7 — Aprendizaje adaptativo, integridad del progreso y migraciones (`F7.1`–`F7.5`)**.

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
  - Commit actual — `feat(pedagogia): Fase 6 (F6.1-F6.6) - auditoría visual, 34 SVGs es-MX y rediseños semánticos`
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **Autorización de merge:** NO autorizada. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Verificación ejecutada en cierre de Fase 6 (`F6.1`–`F6.6`)

- **Node local:** `v22.23.5` (CI usa Node `24`; sin `firebase` CLI local).
- **Verificación visual real en Chromium (`/usr/bin/google-chrome`):** inspeccionadas `vocabulario-01..09.png` (antes), `motivos-01..08.png` (32 mundos completos), `fase6-after-34.png` (tras 2 pasadas de pulido en `nudo` y `trapo`), `fase6-pairs-compare.png` y `after-vocabulario-02/04/06/08.png`.
- **`npm run lint` (`tsc --noEmit`):** OK (`0` errores).
- **`npm test`:** **`220/220` pass** (`0` fallos; incluye +2 pruebas independientes Fase 6/§40 en [src/art/visualAudit.test.ts](src/art/visualAudit.test.ts) y los 7 hashes SHA-1 intactos en `mobileUX.test.ts`).
- **`node --import tsx --test src/cloud/*.test.ts`:** **`13/13` pass** (`0` fallos).
- **`npm run build`:** OK (`6.75 s`, PWA precache `49` entradas / `13,237.12 KiB`); `public/` restaurado y sin `public/lea-*.png`.
- **Exportadores:**
  - `scripts/export-vocabulary-audit.ts` (×2 idempotente): SHA-256 `a19af2a3765fbf2ebc5fb27fc01e63ba9334848470a2dc4a6f4b6045a713b324`.
  - `scripts/export-practice-coverage.ts`: `gallery: 472`, `phonological: { rhyme: 73, initialSound: 371, syllableCount: 536 }`, `sentences: 311`.
  - `scripts/export-visual-audit.ts`: `{"vocabulary":617,"decodable":500,"educationalKeys":628,"missing":[],"worlds":32,"worldMissing":[],"actorGaps":["pez"],"activitySlots":320,"rewardSlots":320}`.
  - `scripts/export-muse-pending.ts`: **`2`** pendientes transparentes §40 (`0` regresiones de audio).

*(CI Node 24 para esta rama, `scripts/verify-ui.mjs` en Fase 9, emulador Firebase, pruebas físicas Android, aprobación estética humana y escucha humana de MP3 de Muse siguen pendientes.)*

---

## 3. Logros exactos de Fase 6 (`F6.1`–`F6.6`)

- **Nuevo módulo [src/art/EsMxVisualArt.tsx](src/art/EsMxVisualArt.tsx):** 34 SVGs artesanales en estilo pastel orgánico (`viewBox="0 0 64 64"`), conectados en `EduIllustration.tsx` con prioridad antes de `OrganicCardArt`:
  - **10 nuevas (`new_art_fase6`, cuarentena §40):** `ruleta`, `ocho_vocab`, `pavo`, `guerrero`, `menique`, `lechuga`, `ninera`, `noche`, `bicho`, `feliz`.
  - **4 correcciones semánticas obligatorias (`LEXICAL_CORRECTION_NOTES`):** `cometa` (cometa celeste, `category: 'naturaleza'`), `copa` (copa de cristal con pie), `lima` (lima dulce mexicana), `limon` (limón verde mexicano).
  - **3 refinamientos (`refineInFase6`):** `pote`→frasco de vidrio, `polo`→playera infantil cuello redondo, `quema`→fogata cálida.
  - **17 mejoras visuales activas:** `brazo`, `brocha`, `codo`, `dulce`, `elfo`, `ninita_vocab`, `mesita`, `nudo`, `puno_vocab`, `pipa`, `sueter`, `tela`, `traje`, `trapo`, `zapato` (`ALPHABET Z`), `bano_vocab`, `miel`.
- **Cuarentena §40 (`src/data/vocabularyPolicy.ts`):** `PENDING_ES_MX_NEW_ART_KEYS` excluye las 10 claves nuevas de `isArtKeyActiveForChild`, manteniendo intactas `UNIQUE_IMAGE_GALLERY` (`472`, 100 % con clip Muse) y `EXPANDED_CLASSIFY_GROUPS`.
- **Metadatos actualizados:** `illustrationCatalog.ts` (+10 entradas y 6 `meaning`), `VocabularyExpansionArt.tsx` (`cometa`), `PracticeVocabularyArt.tsx` (7 `meaning`).
- **Auditoría de 32 mundos (`F6.5`):** `motivos-01..08.html` inspeccionadas; 0 faltantes, 7 archivos SHA-1 intactos; `actorGaps: ["pez"]` y observaciones textuales menores (`cometaJuguete` `"Cometa"`→`"Papalote"`, `"zapato Cristal"`, `"pocion"`, `"Camion"`) documentadas sin tocar archivos bloqueados.
- **Documentación y pruebas:** creado [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) y añadidas 2 pruebas independientes en [src/art/visualAudit.test.ts](src/art/visualAudit.test.ts).

---

## 4. Pendientes clave para Fases 7–8

1. **Fase 7:** separar 13 dimensiones de evidencia en `adaptive.ts`, migraciones idempotentes, variedad en `sessionPlanner.ts`/`sessionDeduplicator.ts` y compatibilidad offline/respaldos/Firebase.
2. **Fase 8:** `hello.mp3` duplicado, 7 MP3 fuera de catálogo, `num_2`/`num_13`/`num_15`, 2 `extra_*` históricos, banderas `ALPHABET` (`nn`/`w`/`y` incl. 5 clips de `Yoyó`→`Yoyo`), `extra_37117591.mp3`, `extra_8817d11a.mp3`, `story_mono_mapa_p2.mp3`, las 34 entradas `PENDING_ES_MX_REPLACEMENTS` (10 ya con SVG nuevo listo), 8 entregables Muse y guardia §40.

---

## 5. Próximo paso exacto

Iniciar **Fase 7 — Aprendizaje adaptativo, integridad del progreso y migraciones (`F7.1`–`F7.5`)**: separar las 13 dimensiones de evidencia en `src/engine/adaptive.ts`, proteger variedad pedagógica en `sessionPlanner.ts`/`sessionDeduplicator.ts`, marcar evidencia histórica ambigua con migraciones idempotentes y validar persistencia offline, respaldos JSON y `src/cloud/*.test.ts` (sin tocar `firestore.rules`).
