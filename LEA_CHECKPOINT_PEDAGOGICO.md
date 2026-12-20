# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-19 (cierre de Fase 1; UTC 2026-12-20)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md)
> **Estándar y modelo vigentes:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md)
> **Fase actual:** **Fase 1 — Fundamentos lingüísticos y pedagógicos** (completada localmente; **0 ediciones a `src/`**).
> **Siguiente fase exacta:** **Fase 2 (`F2.0` y `F2.1` Lote V01)** — Auditoría de las 617 palabras en `LEA_AUDITORIA_VOCABULARIO.csv`.

---

## 1. Estado de Git y ramas

- **Repositorio:** `davidmelo95/LEA-APP`
- **`main`:** `20719d0` (`20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf`) — merge de PR #28 (`fix/responsive-ui-audit`, Iteraciones 1–3).
- **Rama de respaldo (en `origin`):** `backup/pre-auditoria-linguistica-2026-12-19` @ `20719d0`.
- **Respaldos locales previos conservados:** `backup/pre-responsive-audit-2026-12-19` (`76c0ce7`), `backup/pre-iter2-2026-12-19` (`1b4547c`), `backup/pre-iter3-2026-12-19` (`2aab9dd`).
- **Rama activa de trabajo:** `feat/auditoria-linguistica-pedagogica`:
  - `27e5fa4` — `docs(pedagogia): Fase 0 - diagnóstico base, plan maestro y checkpoint`
  - Commit actual (Fase 1) — `docs(pedagogia): Fase 1 - estándar lingüístico es-MX y modelo pedagógico`
  - **0 ediciones a `src/`, `public/`, `scripts/` ni `package.json`.**
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6dd816f866d1fa5eeb8ced9736869a79c8`, actualizado `2026-12-18T04:06:06Z`).
- **Autorización de merge:** NO autorizada para esta nueva rama. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Línea base técnica verificada en `20719d0`

- **Node local:** `v22.23.5` (CI usa Node `24` en `.github/workflows/lea-ci.yml` y `firebase-rules.yml`).
- **`npm run lint`:** OK (0 errores).
- **`npm test`:** **190/190 pass** (9.42 s).
- **`node --import tsx --test src/cloud/*.test.ts`:** **13/13 pass** (867 ms).
- **`npm run build`:** OK (23.74 s, PWA precache 49 entradas / 13,177.68 KiB); `public/` restaurado y sin PNG temporales `public/lea-*.png`.
- **Exportadores:**
  - `export-practice-coverage.ts` → `ui-audit/cobertura-pedagogica.json` (OK).
  - `export-visual-audit.ts` → `ui-audit/auditoria-grafica.json`, `motivos-01..08.html`, `vocabulario-01..09.html` (OK).
  - `export-muse-pending.ts` → `ui-audit/LEA-audios-pendientes-Muse.{csv,json}` (OK, 0 pendientes contra catálogo actual).
- **CI `main` run [`50570356672`](https://github.com/davidmelo95/LEA-APP/actions/runs/50570356672):** **`completed / success`** (`2026-12-20T02:38:42Z`, `0` pasos fallidos, incluyendo verificación visual y táctil simulada en Chromium).

---

## 3. Conteos exactos verificados

| Concepto | Cantidad exacta | Detalle |
|---|---:|---|
| `ALPHABET` | 27 | Letras A–Z con Ñ |
| `SYLLABLE_FAMILIES` / sílabas | 20 / 100 | 7 *core* (`M,P,S,L,T,N,D`), 13 *expanded* (`F,B,V,R,J,Ñ,CH,C,G,INV,PL,TR,BR`) |
| `WORDS` / `DECODABLE_WORDS` | 501 / 500 | Único oral en `WORDS`: `elefante` (`e-le-fan-te`) |
| `PRACTICE_WORDS` / decodificables | 467 / 351 | 116 exclusivas fuera de `WORDS` |
| `EXPANDED_WORDS` | 69 | 0 exclusivas fuera de `WORDS` |
| **`COMBINED_UNIQUE_WORDS`** | **617** | `reconMismatches: 0`, `dupWordDifferentIds: 0`, `sharedArtKeys: 0` |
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

## 4. Entregables completados en Fase 1

- [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md): estándar `es-MX`, fuentes verificadas (RAE/ASALE *Ortografía* 2010, DPD/FundéuRAE, ASALE DAMER 2010, DEM Colmex 2024 vía SciELO, SEP Fases 2 y 3), tabla de equivalencias mexicanas, reglas contra sustituciones mecánicas (`pupusa`, `enchufe`/`contacto`/`clavija`, `cometa`/`papalote`, `papa`/`papá`, `waffle`, `yoyo`), taxonomía de 16 conceptos, abecedario oficial de 27 letras, matriz fonética/ortográfica (`B/V`, `S/C/Z`, `C/Q/K`, `G/J`, `GU/GÜ`, `LL/Y`, `R/RR`, `H/CH`, `Ñ`, `X`, `W/K`, diptongos/hiatos/trabadas/inversas), 17 ejemplos de segmentación real, política de escritura infantil (tilde tolerada, `Ñ≠N` y `Ü≠U` estrictas), rúbrica 1–7, 21 temas infantiles, esquema CSV de 21 columnas y criterios para Muse.
- [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md): alineación SEP Nueva Escuela Mexicana (Lenguajes Fases 2 y 3, ed. 2024), Ferreiro y Teberosky, conciencia fonológica y asimetría del español, progresión flexible de 18 habilidades, criterio para renombrar `"Monosílabos"` conservando `id: 'mono'`, distinción de 6 modalidades de lectura/escritura, integración con Anexo O (`learningAids.ts`), diseño de 13 dimensiones separadas de evidencia adaptativa para Fase 7, variedad pedagógica y validación de 10 casos borde reales.

---

## 5. Hallazgos críticos listos para atacar por fases

1. **`src/data/practicePhonology.ts` (L16, L30, L42):** 28 `practice_initial_*` ambiguos mezclan grafías distintas (`B/V`, `S/Z`, `C/K`) preguntando por `"misma sílaba"` (los otros 3 de los 31 con `promptSyl !== answerSyl` son `phoneme_{m,s,l}` legítimos con `"mismo sonido"`). → **Fases 3 y 5.3**.
2. **Vocabulario regional/poco frecuente:** 36/56 candidatos verificados presentes en los 617 vocablos. Faltan revisar los 617 completos en 15 lotes de 30–50 palabras. → **Fase 2**.
3. **`ALPHABET` (`src/data/curriculum.ts` L94–122):** `Ñandú`, `Waffle`, `Yoyó`→`Yoyo`, pistas vagas de `V`/`Z`, explicación incompleta de sonidos múltiples en `C, G, X`. → **Fases 2 y 4.2**.
4. **Normalizaciones:** `writingPractice.ts:7` (`normalizeWritingAnswer`) borra `\u0301` y `\u0308`; `practiceVocabulary.ts:4516` (`normalizeSyllable`) borra tildes. → **Fase 3**.
5. **Sección `"Monosílabos"` (`src/data/levels.ts:101-103`):** enseña sílabas, no monosílabos; ID interno `'mono'` debe conservarse. → **Fase 4.1**.
6. **`inferItemCategory` (`src/engine/adaptive.ts:94`):** no separa las 13 dimensiones de evidencia lingüística. → **Fase 7.1**.
7. **Audio:** `hello.mp3` duplicado en `buildFullAudioCatalog()`; 7 MP3 en disco y `recordedFiles.ts` fuera del catálogo; `public/audio/pending-audio-report.json` es reporte histórico del `2026-12-13`. → **Fase 8**.
8. **Arte:** `actorGaps: ["pez"]` en auditoría visual base; falta revisión semántica humana de hojas `vocabulario-01..09.html`. → **Fase 6**.

---

## 6. Limitaciones y bloqueos abiertos

- Sin `firebase` CLI en la VM (reglas e integración con emulador se validan vía CI `firebase-rules.yml`).
- Acceso directo a `rae.es/dpd`, `fundeu.es` (browse bloqueado) y `dem.colmex.mx` no disponible desde la VM; las reglas normativas clave se verificaron mediante DAMER (`asale.org/damer`), resultados web concordantes y SEP 2024. Entradas puntuales dudosas en Fase 2 se marcarán si requieren consulta directa del propietario.
- Sincronización multidispositivo Firebase y PWA en Android físico **siguen sin validación física confirmada**.
- Revisión auditiva humana de los MP3 de Muse pendiente (no es comprobable por scripts).

---

## 7. Próximo paso exacto

Iniciar **Fase 2 (`F2.0` y `F2.1` Lote V01)** — Auditoría palabra por palabra de las **617 palabras únicas**:
1. **`F2.0`:** crear un script *read-only* para exportar los 617 vocablos + las 27 entradas de `ALPHABET` junto con sus referencias cruzadas (`phrases`, `stories`, `writing`, `phonology`, `artKey`, `audio`) a `LEA_AUDITORIA_VOCABULARIO.csv` con las 21 columnas definidas en [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md).
2. **`F2.1` (Lote V01, ~41 palabras):** auditar individualmente las 27 palabras de `ALPHABET` y el primer grupo prioritario de revisión (`BANANA`, `SÉSAMO`, `COMETA`, `BAÑERA`, `SILO`, `SODA`, `NEVERA`, `RULO`, `CHOPO`, `CHUPETE`, `ENCHUFE`, `PLISADO`, `COCHE`, `CHAQUETA`), registrando cada decisión antes de avanzar al **Lote V02**.
3. No aplicar sustituciones masivas sin comprobar significado exacto, ilustración, segmentación, nivel, oraciones, escritura, cuentos, audio e ID histórico.
