# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-19 (cierre de Fase 2 `F2.0` y Lote `V01`; UTC 2026-12-20)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md)
> **Estándar y modelo vigentes:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Fase actual:** **Fase 2 en curso (`F2.0` y `F2.1` Lote V01 completados — 41/618 revisadas; 0 ediciones en `src/`)**.
> **Siguiente fase exacta:** **Fase 2 (`F2.2` Lote V02 — 42 palabras)** (`mopa`, `pupusa`, `pote`, `nata`, `dínamo`, `faro_luz`, `batea`, `batido`, `bípedo`, `valija`, `voluta`, `ribete`, `jabato`, `joropo`, `guedeja`, `guiñapo`, `brocado`, `babucha`, `botijo`, `seta`, `tiza`, `guisante` + primeras 20 entradas restantes de `WORDS`).

---

## 1. Estado de Git y ramas

- **Repositorio:** `davidmelo95/LEA-APP`
- **`main`:** `20719d0` (`20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf`) — merge de PR #28 (`fix/responsive-ui-audit`, Iteraciones 1–3).
- **Rama de respaldo (en `origin`):** `backup/pre-auditoria-linguistica-2026-12-19` @ `20719d0`.
- **Respaldos locales previos conservados:** `backup/pre-responsive-audit-2026-12-19` (`76c0ce7`), `backup/pre-iter2-2026-12-19` (`1b4547c`), `backup/pre-iter3-2026-12-19` (`2aab9dd`).
- **Rama activa de trabajo:** `feat/auditoria-linguistica-pedagogica`:
  - `27e5fa4` — `docs(pedagogia): Fase 0 - diagnóstico base, plan maestro y checkpoint`
  - `cac0bcb` — `docs(pedagogia): Fase 1 - estándar lingüístico es-MX y modelo pedagógico`
  - Commit actual (Fase 2: `F2.0` + `V01`) — `docs(pedagogia): Fase 2 (F2.0 y Lote V01) - matriz de 618 palabras y auditoría de 41 entradas`
  - **0 ediciones a `src/`, `public/` ni `package.json`.**
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6dd816f866d1fa5eeb8ced9736869a79c8`, actualizado `2026-12-18T04:06:06Z`).
- **Autorización de merge:** NO autorizada para esta nueva rama. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Línea base técnica verificada en `20719d0`

- **Node local:** `v22.23.5` (CI usa Node `24` en `.github/workflows/lea-ci.yml` y `firebase-rules.yml`).
- **`npm run lint`:** OK (0 errores; se re-valida tras agregar `scripts/export-vocabulary-audit.ts`).
- **`npm test`:** **190/190 pass** (9.42 s).
- **`node --import tsx --test src/cloud/*.test.ts`:** **13/13 pass** (867 ms).
- **`npm run build`:** OK (23.74 s, PWA precache 49 entradas / 13,177.68 KiB); `public/` restaurado y sin PNG temporales `public/lea-*.png`.
- **Exportadores:**
  - `export-practice-coverage.ts` → `ui-audit/cobertura-pedagogica.json` (OK).
  - `export-visual-audit.ts` → `ui-audit/auditoria-grafica.json`, `motivos-01..08.html`, `vocabulario-01..09.html` (OK).
  - `export-muse-pending.ts` → `ui-audit/LEA-audios-pendientes-Muse.{csv,json}` (OK, 0 pendientes contra catálogo actual).
  - `scripts/export-vocabulary-audit.ts` → `LEA_AUDITORIA_VOCABULARIO.csv` (OK, 618 filas en 15 lotes, **idempotente** verificado por SHA-256 `af936f9919da9bd468a398ba93ff8c9e116932d06532816c28f8ccefcb6b33c1`).
- **CI `main` run [`50570356672`](https://github.com/davidmelo95/LEA-APP/actions/runs/50570356672):** **`completed / success`** (`2026-12-20T02:38:42Z`, `0` pasos fallidos, incluyendo verificación visual y táctil simulada en Chromium).

---

## 3. Conteos exactos verificados

| Concepto | Cantidad exacta | Detalle |
|---|---:|---|
| `ALPHABET` | 27 | Letras A–Z con Ñ (`abc_waffle` solo en `ALPHABET`) |
| `SYLLABLE_FAMILIES` / sílabas | 20 / 100 | 7 *core* (`M,P,S,L,T,N,D`), 13 *expanded* (`F,B,V,R,J,Ñ,CH,C,G,INV,PL,TR,BR`) |
| `WORDS` / `DECODABLE_WORDS` | 501 / 500 | Único oral en `WORDS`: `elefante` (`e-le-fan-te`) |
| `PRACTICE_WORDS` / decodificables | 467 / 351 | 116 exclusivas fuera de `WORDS` |
| `EXPANDED_WORDS` | 69 | 0 exclusivas fuera de `WORDS` |
| **`COMBINED_UNIQUE_WORDS`** | **617** | **618 filas en CSV** al incluir `abc_waffle` (`reconMismatches: 0`, `dupWordDifferentIds: 0`, `sharedArtKeys: 0`) |
| Avance `LEA_AUDITORIA_VOCABULARIO.csv` | **41 / 618 revisadas** | `V01: 41` revisadas; `V02–V15: 577` pendientes |
| `PHONOLOGICAL_EXERCISES` | 1,147 | `rhyme`: 79, `initialSound`: 447, `syllableCount`: 621 |
| `DECODABLE_PHRASES` / `EXPANDED_SENTENCES` | 311 / 267 | `UNIQUE_SENTENCES`: 311, `GUIDED_SENTENCE_SYLLABLES`: 284 |
| `WRITING_EXERCISES` / `TRACE_GUIDES` | 1,105 / 503 | `word`: 473, `blank`: 312, `sentence`: 320 |
| `INTERACTIVE_STORIES` | 16 | 45 páginas, 24 preguntas |
| `MOTIVATIONAL_PHRASES` | 255 | `src/data/phrases.ts` |
| Áreas / Niveles / Mundos / Mascotas | 11 / 165 / 32 / 8 | 12 `STUDY_GROUPS`, 871 `STUDY_TOPICS` |
| `TOTAL_CATALOG_REWARDS` | 320 | 230 prendas, 72 muebles, 40 trofeos, 16 colecciones, 8 misiones |
| MP3 en disco (`femenina-natural` / `masculina`) | **4,097 / 4,097** | `MUSE_RECORDED_FILES`: 4,097 (paridad exacta, 0 huérfanos) |
| `buildFullAudioCatalog()` | 4,091 | 4,090 `fileName` únicos (`hello.mp3` duplicado en `hello` y `rg_1`) |
| MP3 fuera de `buildFullAudioCatalog()` | 7 | `extra_0de6e165.mp3`, `extra_341609f9.mp3`, `extra_ef72332f.mp3`, `phono_phoneme_{l,m,p,s}.mp3` |
| Brechas de sílabas (`gaps`) | 5 | Contextual: `vu`(1), `ñi`(2), `ñu`(1), `el`(2), `un`(1). Decodificable=0 en `vu` y `un` |
| Auditoría visual base | 628 keys | `missing: []`, `worldMissing: []`, `actorGaps: ["pez"]` |

---

## 4. Entregables completados (Fases 1 y 2 parcial)

- **Fase 1 (`cac0bcb`):** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) y [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md).
- **Fase 2 — `F2.0`:** [scripts/export-vocabulary-audit.ts](scripts/export-vocabulary-audit.ts) (read-only e idempotente) y [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv) (618 filas × 21 columnas, 15 lotes `V01`–`V15` sin omisiones ni solapes).
- **Fase 2 — `F2.1` (Lote `V01`, 41/41 revisadas):**
  - Clasificación 1–7: `1`: 22, `2`: 2, `3`: 1, `4`: 3, `5`: 8, `6`: 2, `7`: 3.
  - Acción: `CONSERVAR`: 24, `SUSTITUIR`: 9, `CORREGIR`: 3, `RELEGAR_ORAL`: 3, `RETIRAR_ACTIVO`: 2.
  - **Hallazgos clave de SVGs reales y duplicidades en `V01`:**
    1. **`cometa`** (`VocabularyExpansionArt.tsx:442`): dibuja un *papalote* con cola (duplica `papalote` existente) → conservar como astro y rediseñar SVG en Fase 6.
    2. **`enchufe`** (`PracticeVocabularyArt.tsx:116`): dibuja una **clavija** con dos patitas metálicas y cable (no un contacto de pared) → sustituir por `clavija`.
    3. **Duplicados semánticos con términos `es-MX` ya existentes:** `banana` duplica `platano` (`plá-ta-no`) y `banera` duplica `tina` → `RETIRAR_ACTIVO` preservando IDs históricos.
    4. **Riesgo de uso vulgar en México:** `chaqueta` (acepción coloquial vulgar; SVG muestra chamarra con cierre) → `SUSTITUIR` por `chamarra`.
    5. **Correcciones de `ALPHABET`:** `oral_yoyo` (`yoyó` → `yoyo` sin tilde, DAMER `Mx`), `oral_nandu` (relegar a ampliación oral y evaluar `piña`/`niño`/`ñu` en Fase 4.2), `abc_waffle` (alinear pista `uve doble`/`doble u`), pistas vagas de `V`/`Z` y múltiples sonidos de `C`/`G`/`X`.
    6. **Otros reemplazos/relegaciones:** `sesamo`→`ajonjoli`, `soda`→`refresco`, `nevera`→`refrigerador`, `chupete`→`chupon`, `coche`→`carro`, `rulo`→`ruleta`, `chopo`→vocablo `cho` (`ocho`/`bicho`), `silo` y `plisado`→`RELEGAR_ORAL` (el SVG de `plisado` muestra falda completa).
  - **Candidatos de compensación silábica anotados para `F2.16` (no creados todavía en `src/`):** `niñera` (`ñe`), `lechuga` (`chu` decodificable), `ruleta` (`ru` decodificable), `ocho` o `bicho` (`cho` decodificable), `noche` (`che` decodificable).

---

## 5. Hallazgos críticos listos para atacar por fases

1. **`src/data/practicePhonology.ts` (L16, L30, L42):** 28 `practice_initial_*` ambiguos mezclan grafías distintas (`B/V`, `S/Z`, `C/K`) preguntando por `"misma sílaba"` (los otros 3 de los 31 con `promptSyl !== answerSyl` son `phoneme_{m,s,l}` legítimos con `"mismo sonido"`). → **Fases 3 y 5.3**.
2. **Vocabulario regional/poco frecuente:** `V01` completado (`41/618`); restan `577` filas (`V02`–`V15`), empezando por los 22 candidatos restantes de `V02`. → **Fase 2**.
3. **`ALPHABET` (`src/data/curriculum.ts` L94–122):** `Ñandú`, `Waffle`, `Yoyó`→`Yoyo`, pistas vagas de `V`/`Z`, explicación incompleta de sonidos múltiples en `C, G, X`. → **Fase 4.2**.
4. **Normalizaciones:** `writingPractice.ts:7` (`normalizeWritingAnswer`) borra `\u0301` y `\u0308`; `practiceVocabulary.ts:4516` (`normalizeSyllable`) borra tildes. → **Fase 3**.
5. **Sección `"Monosílabos"` (`src/data/levels.ts:101-103`):** enseña sílabas, no monosílabos; ID interno `'mono'` debe conservarse. → **Fase 4.1**.
6. **`inferItemCategory` (`src/engine/adaptive.ts:94`):** no separa las 13 dimensiones de evidencia lingüística. → **Fase 7.1**.
7. **Audio:** `hello.mp3` duplicado en `buildFullAudioCatalog()`; 7 MP3 en disco y `recordedFiles.ts` fuera del catálogo; `public/audio/pending-audio-report.json` es reporte histórico del `2026-12-13`. → **Fase 8**.
8. **Arte:** `actorGaps: ["pez"]` en auditoría visual base; SVG de `cometa` dibuja papalote; falta revisión semántica humana de hojas `vocabulario-01..09.html`. → **Fase 6**.

---

## 6. Limitaciones y bloqueos abiertos

- Sin `firebase` CLI en la VM (reglas e integración con emulador se validan vía CI `firebase-rules.yml`).
- Acceso directo a `rae.es/dpd`, `fundeu.es` (browse bloqueado) y `dem.colmex.mx` no disponible desde la VM; las reglas normativas clave se verificaron mediante DAMER (`asale.org/damer`), resultados web concordantes y SEP 2024. Entradas puntuales dudosas en Fase 2 se marcarán si requieren consulta directa del propietario.
- Sincronización multidispositivo Firebase y PWA en Android físico **siguen sin validación física confirmada**.
- Revisión auditiva humana de los MP3 de Muse pendiente (no es comprobable por scripts).

---

## 7. Próximo paso exacto

Ejecutar **Fase 2 — `F2.2` (Lote `V02`, 42 palabras)**:
1. Inspeccionar SVGs reales en `src/art/` y dependencias de los 22 candidatos restantes (`mopa`, `pupusa`, `pote`, `nata`, `dínamo`, `faro_luz`, `batea`, `batido`, `bípedo`, `valija`, `voluta`, `ribete`, `jabato`, `joropo`, `guedeja`, `guiñapo`, `brocado`, `babucha`, `botijo`, `seta`, `tiza`, `guisante`) más las 20 entradas iniciales restantes de `WORDS`.
2. Registrar cada una de las 42 decisiones en `LEA_AUDITORIA_VOCABULARIO.csv` (`estado_revision = revisado`), comprobar idempotencia del exportador y actualizar plan y checkpoint antes de pasar a `V03`.
3. Seguir sin tocar `src/` hasta llegar a `F2.17`.
