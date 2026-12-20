# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-20 (cierre de Fase 2 `F2.16`–`F2.17` — **política léxica `es-MX` activa y verificada**)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v1.7`)
> **Estándar, modelo y matriz:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Política en código:** [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) · [src/data/vocabularyPolicy.test.ts](src/data/vocabularyPolicy.test.ts)
> **Fase actual:** **Fase 2 — Completada y verificada (`F2.0`–`F2.17`, `618/618` auditadas, bancos `ACTIVE_*` conectados y `34` reemplazos en cuarentena §40)**.
> **Siguiente fase exacta:** **Fase 3 — Motor lingüístico centralizado (`src/engine/linguisticsEsMx.ts`)**.

---

## 1. Estado de Git y ramas

- **Repositorio:** `davidmelo95/LEA-APP`
- **`main`:** `20719d0` (`20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf`) — merge de PR #28 (`fix/responsive-ui-audit`, Iteraciones 1–3). **Sin cambios ni fusión.**
- **Rama de respaldo (en `origin`):** `backup/pre-auditoria-linguistica-2026-12-19` @ `20719d0`.
- **Respaldos locales previos conservados:** `backup/pre-responsive-audit-2026-12-19` (`76c0ce7`), `backup/pre-iter2-2026-12-19` (`1b4547c`), `backup/pre-iter3-2026-12-19` (`2aab9dd`).
- **Rama activa de trabajo (se sube a `origin` al cerrar este commit):** `feat/auditoria-linguistica-pedagogica`:
  - `27e5fa4` — `docs(pedagogia): Fase 0 - diagnóstico base, plan maestro y checkpoint`
  - `cac0bcb` — `docs(pedagogia): Fase 1 - estándar lingüístico es-MX y modelo pedagógico`
  - `da60859` — `docs(pedagogia): Fase 2 (F2.0 y Lote V01) - matriz de 618 palabras y auditoría de 41 entradas`
  - `55864f5` — `docs(pedagogia): Fase 2 (Lote V02) - auditoría de 42 palabras (83/618)`
  - `853d8a0` — `docs(pedagogia): Fase 2 (Lotes V03-V06) - auditoría de 176 palabras (259/618)`
  - `b0f0027` — `docs(pedagogia): Fase 2 (Lotes V07-V10) - auditoría de 175 palabras (434/618)`
  - `9af4224` — `docs(pedagogia): Fase 2 (Lotes V11-V15) - auditoría final de 184 palabras (618/618)`
  - Commit actual — `feat(pedagogia): Fase 2 (F2.16-F2.17) - política léxica es-MX activa, pruebas y continuidad`
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6dd816f866d1fa5eeb8ced9736869a79c8`, actualizado `2026-12-18T04:06:06Z`).
- **Autorización de merge:** NO autorizada. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Verificación ejecutada en cierre de Fase 2 (`F2.16`–`F2.17`)

- **Node local:** `v22.23.5` (CI usa Node `24` en `.github/workflows/lea-ci.yml` y `firebase-rules.yml`; sin `firebase` CLI local).
- **`npm run lint` (`tsc --noEmit`):** OK (`0` errores).
- **`npm test`:** **193/193 pass** (`0` fallos, `9.98 s`, incluye nueva suite `src/data/vocabularyPolicy.test.ts` [+3 pruebas]).
- **`node --import tsx --test src/cloud/*.test.ts`:** **13/13 pass** (`0` fallos, `721 ms`).
- **`npm run build`:** OK (`23.88 s`, `2,367` módulos, PWA precache `49` entradas / `13,179.06 KiB`, `dist/sw.js` + `dist/workbox-9a6e9720.js`); `public/` restaurado y sin `public/lea-*.png`.
- **Exportadores:**
  - `scripts/export-vocabulary-audit.ts` → `LEA_AUDITORIA_VOCABULARIO.csv` (`618/618 revisado`, idempotente: SHA-256 `5d91b5b51897266966432ddc9539903a3d126a1d9c1da65cefaa99d4136c4a06`).
  - `scripts/export-practice-coverage.ts` → `ui-audit/cobertura-pedagogica.json` (OK, incluye bloque `activeEsMx`).
  - `scripts/export-visual-audit.ts` → `vocabulary: 617`, `decodable: 500`, `educationalKeys: 628`, `missing: []`, `worlds: 32`, `worldMissing: []`, `actorGaps: ["pez"]`, `activitySlots: 320`, `rewardSlots: 320`.
  - `scripts/export-muse-pending.ts` → `0` locuciones pendientes en el catálogo activo actual.

*(Nota: la CI de GitHub Actions `50570356672` corresponde a `main` `20719d0`, no a los nuevos commits de esta rama. Las pruebas físicas Android, escucha humana de MP3 y sincronización multidispositivo Firebase siguen pendientes.)*

---

## 3. Métricas exactas: histórico preservado vs banco activo `es-MX`

| Concepto | Histórico preservado | Activo `es-MX` (`F2.17`) | Nota |
|---|---:|---:|---|
| `WORDS` / `ACTIVE_WORDS` | 501 | **421** | `elefante` sigue solo oral en ambos |
| `DECODABLE_WORDS` / `ACTIVE_DECODABLE_WORDS` | 500 | **420** | `getWordsForFamilies(todas)` = `420` |
| `PRACTICE_WORDS` / `ACTIVE_PRACTICE_WORDS` | 467 | **386** | `PRACTICE_DECODABLE`: `351` → **`275`** |
| Vocablos contextuales únicos | 617 | **532** | `85` excluidas (`15 RETIRAR_ACTIVO` + `41 RELEGAR_ORAL` + `29 SUSTITUIR`) |
| `PENDING_ES_MX_REPLACEMENTS` | — | **34** (cuarentena §40) | `29` reemplazos + `5` refuerzos; `audioStatus: 'pendiente_muse'` |
| `LEXICAL_CORRECTION_NOTES` (`CORREGIR`) | 6 | 6 trazadas | `abc_waffle`, `oral_yoyo`, `cometa`, `copa`, `lima`, `oral_limon` |
| `PHONOLOGICAL_EXERCISES` | 1,147 | **982** | `rhyme`: 73, `initialSound`: 373, `syllableCount`: 536 (`100 %` con MP3 Muse en ambas voces) |
| Conflictos `b/v`, `s/z/c`, `c/k` en `practice_initial_*` | 28 | **20** | Mitigados 8 por exclusiones; los 20 restantes se resuelven en Fases 3 y 5.3 |
| `WRITING_EXERCISES` | 1,105 | **1,026** | `word`: 394, `blank`: 312, `sentence`: 320 |
| `TRACE_GUIDES` | 503 | **468** | `palabras`: 220 (100 sílabas, 100 números, 27 letras, 10 vocales, 6 trazos, 5 figuras) |
| `UNIQUE_IMAGE_GALLERY` | 617 | **532** | `EXPANDED_CLASSIFY_GROUPS`: 8 (`frutas` usa `platano` en vez de `banana`) |
| `STUDY_TOPICS` | 871 | **791** | `SYLLABLE_FAMILIES.PL:pli` usa `aplica` en vez de `plisado` |
| `DECODABLE_PHRASES` / `INTERACTIVE_STORIES` | 311 / 16 | 311 / 16 | `phrase_exp_dame_pomo` (`pomo`) pendiente de Fase 5.5 |
| Brechas `< 3` ejemplos contextuales | 5 (`vu,ñi,ñu,el,un`) | **8** (`vu:1, ñe:2, ñi:1, ñu:1, cho:2, chu:2, el:1, un:1`) | `0` sílabas vacías; se refuerzan con `menique`, `lechuga`, `ninera`, `ocho_vocab`, `bicho` tras Fases 6 y 8 |
| `decodingBySyllable === 0` | 2 (`vu, un`) | **3** (`vu, chu, un`) | `chu` recupera decodificable con `lechuga` en Fases 6/8; `vu`/`un` siguen sin forzar léxico raro |
| MP3 en disco (`femenina-natural` / `masculina`) | 4,097 / 4,097 | 4,097 / 4,097 | Intactos; `0` regeneraciones realizadas |

### Dependencias residuales de las 85 entradas excluidas (verificado en CSV)
- `phono:0; writing:0; traces:0` en las **85** entradas excluidas.
- Única excepción fuera de vocabulario aislado: `pomo` (`phrases:1; writing:2`), correspondiente a `"Dame mi pomo."` (`phrase_exp_dame_pomo`), programada para **Fase 5.5**.

### Corrección adicional detectada por pruebas en `F2.17`
- **`src/engine/exerciseGenerator.ts` (`oddOne` / `pickUnusedArt`):** al pasar `UNIQUE_IMAGE_GALLERY` de `617` a `532`, `cognitiveVariety.test.ts` (`seed=8`) expuso un fallo latente: `pickUnusedArt` comparaba `artKey` base (`gato`) contra claves con sufijo (`gato:flipped`, `orient:gato`, `size:...`, `color:...`), permitiendo repetir el mismo dibujo dentro de una sesión. Se normalizaron las claves base (`usedBaseOdd`/`usedBaseMain`) y las 30 sesiones de prueba volvieron a pasar.

---

## 4. Hallazgos críticos pendientes para Fases 3–8

1. **Fase 3 (`src/engine/linguisticsEsMx.ts`):** resolver los **20** `practice_initial_*` ambiguos restantes (`B/V`, `S/Z`, `C/K`), reemplazar normalizaciones ad-hoc y corregir `normalizeWritingAnswer` (`\u0308` diéresis preservada).
2. **Fase 4:** renombrar visiblemente `"Monosílabos"` (conservando `id: 'mono'`), auditar `ALPHABET` (`abc_waffle`, `Ñandú`, `oral_yoyo`→`yoyo`), revisar familias silábicas y crear `LEA_MATRIZ_CURRICULAR.md`.
3. **Fase 5:** auditar las 12 familias de actividades, corregir `"Dame mi pomo."` (`sentenceExpansion.ts:8187`), alinear 10 frases `"lava la copa"` y 21 frases con verbo `"pasa"`, y crear `LEA_CATALOGO_DE_ACTIVIDADES.md`.
4. **Fase 6:** producir los **10** SVGs nuevos de `PENDING_ES_MX_REPLACEMENTS` (`ruleta`, `ocho_vocab`, `pavo`, `guerrero`, `menique`, `lechuga`, `ninera`, `noche`, `bicho`, `feliz`), refinar `frasco`/`playera`/`fogata`, redibujar `cometa`, `copa`, espejo `lima`/`oral_limon`, diferenciar pares casi idénticos (`caramelo`/`dulce`, `hoguera`/`fogata`/`oral_fuego`, etc.), revisar `vocabulario-01..09.html` y `actorGaps: ["pez"]`.
5. **Fase 7:** separar las 13 dimensiones de evidencia en `adaptive.ts`, etiquetar evidencia histórica ambigua y verificar offline/respaldos/Firebase.
6. **Fase 8:** resolver `hello.mp3` duplicado y los 7 MP3 fuera de catálogo, mapear `num_2`/`num_13`/`num_15`, generar los 8 entregables oficiales para Muse (incluyendo las 34 nuevas palabras de `PENDING_ES_MX_REPLACEMENTS` + regeneración de `yoyo` y frases cambiadas) y activar el guardia §40.

---

## 5. Limitaciones y bloqueos abiertos

- Sin `firebase` CLI en la VM (emulador y reglas se validan vía CI `firebase-rules.yml`).
- Acceso directo a `rae.es/dpd`, `fundeu.es` y `dem.colmex.mx` no disponible desde la VM; criterios respaldados con DAMER (`asale.org/damer`), resultados web concordantes y SEP 2024.
- Sincronización multidispositivo Firebase, PWA instalada en Android físico y revisión auditiva humana de los MP3 de Muse siguen **sin validación física confirmada**.

---

## 6. Próximo paso exacto

Iniciar **Fase 3 — Motor lingüístico centralizado (`src/engine/linguisticsEsMx.ts`)**, empezando por `F3.0` (API diferenciada de grafía, fonología, dígrafos, sílabas, rimas, acentuación y detección de ambigüedades) y `F3.1`–`F3.14` con su suite independiente `src/engine/linguisticsEsMx.test.ts`.
