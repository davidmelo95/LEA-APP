# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-21 (cierre documental de **Fase 10 `F10.1`–`F10.2`** — código certificado en **`e9f2a97`** con **5/5 jobs verdes** en GitHub Actions; `F10.3`–`F10.4` en validación al abrir PR hacia `main` y Deploy Preview de Netlify, **sin fusionar**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v3.0`)
> **8 documentos especializados:** [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md) · [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) · [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) · [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv) (más paquete [muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md](muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md))
> **Fase actual:** **Fases 0–9 completadas y verificadas en CI (`e9f2a97`); Fase 10 `F10.1`–`F10.2` completadas, `F10.3`–`F10.4` en validación (PR y Deploy Preview de Netlify).**
> **Autorización de merge:** **NO autorizada.** Prohibido fusionar a `main` (`20719d0`) sin aprobación explícita del propietario.

---

## 1. Estado de Git, ramas y commits

- **Repositorio:** `davidmelo95/LEA-APP`
- **`main`:** `20719d0` (`20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf`) — merge de PR #28 (`fix/responsive-ui-audit`). **Intacto.**
- **Rama de respaldo (en `origin`):** `backup/pre-auditoria-linguistica-2026-12-19` @ `20719d0`.
- **Rama activa (en `origin`):** `feat/auditoria-linguistica-pedagogica` (`85` archivos modificados en `origin/main..e9f2a97`, `+16,474 / -271`):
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
  - `b771ae8` — Fix `sessionPlanner.ts` ronda 1 + timeout `25 m` (`firebase-rules.yml` `50909047776` verde `51s`; `lea-ci.yml` `50909043636` tuvo **`0` `FAIL`**, incl. `OK Atrás en actividad con progreso`, `32/32` mundos y `990/990` casos, pero agotó `25m0s` en ejecución serial)
  - **`e9f2a97` (`e9f2a978789c45801bd1529d732aa76fc9fcdd79`)** — **SHA de código certificado:** matriz Chromium paralela 3× (`core` ⊔ `worlds` ⊔ `levels`) en `scripts/verify-ui.mjs` + `.github/workflows/lea-ci.yml`
  - **`7caa47b` (`7caa47b5cbe7e0844503ce7805d9efe6565d10ec`)** — cierre documental puramente Markdown (`LEA_AUDITORIA_LINGUISTICA.md` + 12 `.md` de continuidad, **0 cambios en `src/`, `scripts/`, `public/`, `Muse Audios/`, `firestore.rules`, `muse-entrega/` o CSV léxico**); `Seguridad Firebase LEA` `50974075615` **`success`**.
  - **PR abierto hacia `main` (sin fusionar):** [PR #29](https://github.com/davidmelo95/LEA-APP/pull/29) (`https://deploy-preview-29--leajdrm.netlify.app` en reintento tras carrera transitoria `pull/29/head`).
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **No rastreados ignorables (no stagear):** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Certificación CI y local de `e9f2a97` (5/5 jobs en verde)

- **`Validación LEA` run [`50914622746`](https://github.com/davidmelo95/LEA-APP/actions/runs/50914622746) (Node 24, `e9f2a97`):** **4/4 jobs `success`**, `0` `FAIL`, `"errors": []`, `"missing": []`:
  - `validate` (`1m22s`): `lint`, `npm test`, `build` PWA, `vocabulary: 617`, `decodable: 500`, `educationalKeys: 628`, `missing: []`, `worlds: 32`, `worldMissing: []`.
  - `verify-ui (core)` (`11m56s`): incluye `OK Atrás en actividad con progreso`, `OK Familias silábicas: variedad contextual`, `OK Iteración 3`, `OK Respaldo manual` y `OK Fase 9`.
  - `verify-ui (worlds)` (`7m45s`): `OK Bloques de cuento y aventura` y `32/32` mundos.
  - `verify-ui (levels)` (`11m45s`): `OK Auditoría de las once áreas y los 165 niveles en seis resoluciones`.
- **`Seguridad Firebase LEA` run [`50914626640`](https://github.com/davidmelo95/LEA-APP/actions/runs/50914626640) (`e9f2a97`):** `emulator` **`success`** (`53 s`).
- **Validación local previa sobre el mismo código (Node `v22.23.5`):** `lint` `0`, `npm test` `272/272` (`pipefail`), `src/cloud/*.test.ts` `14/14`, `npm run build` `6.15 s` (`49` precache / `13,270.26 KiB`), 5 exportadores idempotentes (`LEA_AUDITORIA_VOCABULARIO.csv` SHA-256 `a19af2a3765fbf2ebc5fb27fc01e63ba9334848470a2dc4a6f4b6045a713b324`, `export-muse-pending.ts` = `2` pendientes §40, `muse-entrega/` sin diff).
- **Inspección visual directa de Fase 9 (`view_file`):** `ui-audit/fase9-{lectura-568,abc-640,abc-1024,cuentos-844,escritura-568,escritura-1920}.png` — limpias, sin recortes, superposiciones ni distorsiones.
- **Archivos protegidos intactos vs `origin/main`:** `public/`, `Muse Audios/`, `firestore.rules`, `package-lock.json` y los 7 archivos bloqueados por SHA-1 (`diff` vacío).

---

## 3. Conteos finales verificados (sin inflar métricas)

- **Vocabulario (`LEA_AUDITORIA_VOCABULARIO.csv`, `618` entradas):** `CONSERVAR: 527`, `CORREGIR: 6`, `SUSTITUIR: 29`, `RELEGAR_ORAL: 41`, `RETIRAR_ACTIVO: 15`; `85` exclusiones activas (`ACTIVE_WORDS: 421`, `ACTIVE_DECODABLE_WORDS: 420`, `ACTIVE_PRACTICE_WORDS: 386`, `ACTIVE_PRACTICE_DECODABLE_WORDS: 275`, `532` únicas activas); `34` specs en cuarentena §40; históricos intactos (`WORDS: 501`, `DECODABLE_WORDS: 500`, `PRACTICE_WORDS: 467`).
- **Audio Muse (`4,097`/voz = `8,194` total, `353.83 MB`, `0` cabeceras inválidas, `0` `<2,500 B`):** `CONSERVAR: 3,573`, `REUTILIZAR: 10`, `REGENERAR` (origen en disco preservado): `8`, `RETIRAR_ACTIVO: 331`, `REVISION_AUDITIVA_PENDIENTE: 175` (incl. anomalía `word_masa.mp3` `2.61×`). Trabajo para Muse en `muse-entrega/`: **`114` `NUEVA` (`P0:1, P1:42, P2:65, P3:6`) + `8` `REGENERAR` (`P0:3, P1:5`) = `122`/voz (`244` totales)**. `0` MP3 regenerados ni eliminados.
- **Ilustraciones:** `34` SVGs pastel orgánicos en `src/art/EsMxVisualArt.tsx`, `628` claves educativas sin faltantes, `32` mundos intactos (`worldMissing: []`).

---

## 4. Acciones externas y validaciones pendientes (honestas)

- **Revisión y vista previa:** confirmar checks del PR documental hacia `main` y revisar Deploy Preview de Netlify en móvil/tablet horizontal antes de autorizar cualquier fusión.
- **No se afirma "100% correcto":** las pruebas finitas son exhaustivas sobre bancos activos y las dinámicas son representativas (semillas `1..15`).
- **Observación menor diferida:** `src/components/ActivityCard.tsx:21` mapea `'writing:writeWord'` → `inst_word_build.mp3` (no modificada en Fase 10 para mantener paridad exacta con `muse-entrega/`).
- **Audio Muse y escucha humana:** grabar `122`/voz en Muse, auditar al oído los `175` MP3 de revisión (`word_masa.mp3` primero), integrar vía `sync-muse-manifest.mjs` y ejecutar salto de caché `v3`→`v4`.
- **Validaciones físicas:** Android real (navegación Atrás, barra nativa, modo avión/offline, trazos y estética humana de `34` SVGs y `32` mundos), etiquetas menores en archivos bloqueados por SHA-1 (`cometaJuguete`, `"zapato Cristal"`, `"pocion"`, `"Camion"`) y sincronización física multidispositivo Firebase.
- **Aprobación explícita de merge:** pendiente del propietario. PR #26 permanece intacto.



