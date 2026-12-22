# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-22 (**Fase 11** — integración del Lote 3 de Muse `1a8c318`: `244` MP3 / `122` por voz; `4,219`/voz = `8,438` totales, `0` pendientes de catálogo, caché `v3 → v4`, cuarentena `lugares_extra` levantada y `34` reemplazos `es-MX` promovidos; **sin fusionar a `main`**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v3.0`)
> **8 documentos especializados:** [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md) · [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) · [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) · [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) · [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv) (más paquete [muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md](muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md))
> **Fase actual:** **Fases 0–10 completadas (`4854fb7` verde en CI y Netlify); Fase 11 validada localmente (`lint` `0`, `272/272`, `14/14`, `build` `v4` OK, Chromium focalizado `4/4` OK y 6 capturas inspeccionadas), pendiente de CI/Netlify tras el push en PR #29.**
> **Autorización de merge:** **NO autorizada.** Prohibido fusionar a `main` (`20719d0`) sin aprobación explícita del propietario.

---

## 1. Estado de Git, ramas y commits

- **Repositorio:** `davidmelo95/LEA-APP`
- **`main`:** `20719d0` (`20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf`) — merge de PR #28 (`fix/responsive-ui-audit`). **Intacto.**
- **Rama de respaldo (en `origin`):** `backup/pre-auditoria-linguistica-2026-12-19` @ `20719d0`.
- **Rama activa (en `origin`):** `feat/auditoria-linguistica-pedagogica` / **[PR #29](https://github.com/davidmelo95/LEA-APP/pull/29)** (**sin fusionar**):
  - `27e5fa4`..`e9f2a97` — Fases 0–9 certificadas (`Validación LEA` `50914622746` 4/4, `Seguridad Firebase LEA` `50914626640` verde).
  - `7caa47b` / `4854fb7` — Fase 10 cierre documental (`Validación LEA` `50974703828` 4/4, `Seguridad Firebase LEA` `50974702854` verde, Netlify `SUCCESS` `https://deploy-preview-29--leajdrm.netlify.app`).
  - `1a8c318` (`1a8c318ed382cf07c40059e2205f369c65c020ff`) — propietario subió los `244` MP3 (`122`/voz) + `public/audio/informe-audios.md` (`245` `A`, `0` `M`, `0` `D`).
  - Commit Fase 11 (este bloque): integración completa de Lote 3, `v3 → v4`, promoción de `34` reemplazos `es-MX`, levantamiento de cuarentena `lugares_extra` y cierre de `ActivityCard.tsx:21`.
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6`).
- **No rastreados ignorables (no stagear):** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Validación local Fase 11 (previa al push)

- **Exportadores (Node/tsx):** `export-muse-package.ts` **idempotente SHA-256** (`3,687+10+0+338+184=4,219`, `pendingCatalogFiles: []`, `lote3_122 in RETIRAR: []`), `export-muse-pending.ts` (`0`), `export-vocabulary-audit.ts` (`618`), `export-practice-coverage.ts`, `export-visual-audit.ts` (`638` claves, `0` faltantes).
- **Suite local (`Node v22.23.5`):** `npm run lint` (`0`), `npm test` (`272/272`, `pipefail`), `src/cloud/*.test.ts` (`14/14`), `npm run build` (`20.61 s`, `49` precache / `13,280.67 KiB`, `dist/sw.js` `lea-voice-*-v4` únicamente, `0` `v3`, `public/` restaurado con `4,219`+`4,219` MP3).
- **Chromium focalizado (`/usr/bin/google-chrome`, `VERIFY_UI_GROUP=core`):** **`4/4` `OK`** (`Actividades visuales`, `Familias silábicas`, `Iteración 3`, `Fase 9`), `errors: []`, `missing: []`, `worldGeometry: []`, `illustrationQuality: []`; inspeccionadas visualmente las 6 capturas `ui-audit/fase9-*.png` (confirmado `"Yoyo"` sin aviso de audio faltante y `Lugares` sin cuarentena). CI/Netlify de PR #29 pendientes de confirmación tras el push.

---

## 3. Conteos finales verificados tras Fase 11

- **Vocabulario:** `ACTIVE_WORDS: 432` · `ACTIVE_DECODABLE_WORDS: 431` · `ACTIVE_PRACTICE_WORDS: 420` · `ACTIVE_PRACTICE_DECODABLE_WORDS: 286` · **`566`** únicas activas · `34` reemplazos `es-MX` promovidos (`integrado_muse`) · `PHONOLOGICAL_EXERCISES: 1,015` (`73` rimas, `372` inicio, `570` conteo) · `WRITING_EXERCISES: 1,034`. Históricos intactos (`WORDS: 501`, `DECODABLE_WORDS: 500`, `PRACTICE_WORDS: 467`, `DECODABLE_PHRASES: 311`).
- **Audio Muse (`4,219`/voz = `8,438` totales, `184.64 MiB` fem / `176.97 MiB` masc, `0` cabeceras inválidas, `0` `<2,500 B`):** `CONSERVAR: 3,687`, `REUTILIZAR: 10`, `REGENERAR: 0`, `RETIRAR_ACTIVO: 338` (incl. `14` clips bloqueados §40), `REVISION_AUDITIVA_PENDIENTE: 184` (`33` `P1_alta` incl. `7` clips cortos Lote 3 + `word_masa.mp3` `2.61×`, `151` `P2_media`). **`0` pendientes en `muse-entrega/`.**
- **Ilustraciones:** `34` SVGs pastel orgánicos en `src/art/EsMxVisualArt.tsx` (`10` nuevas activas; `ocho_vocab`/`feliz` fuera de `UNIQUE_IMAGE_GALLERY`), `638` claves educativas sin faltantes, `32` mundos intactos (`worldMissing: []`).

---

## 4. Acciones externas y validaciones pendientes (honestas)

- **Escucha humana dirigida:** **`184`** archivos en `MUSE_AUDIO_REVISION_PENDIENTE.csv` (`7` clips cortos Lote 3 + `word_masa.mp3` `2.61×` primero).
- **No se afirma "100% correcto":** las pruebas dinámicas son representativas (`15` semillas).
- **Validaciones físicas:** Android real (barra nativa, Atrás, modo avión/offline con caché `v4`, trazos y estética humana de `34` SVGs/`32` mundos), etiquetas menores en archivos SHA-1 bloqueados y sincronización física multidispositivo Firebase.
- **Aprobación explícita de merge:** pendiente del propietario. PR #26 permanece intacto.



