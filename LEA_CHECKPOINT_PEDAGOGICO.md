# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-19 (cierre de Fase 2 Bloque 3 `V11`–`V15` — **618/618 completadas**; UTC 2026-12-20)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md)
> **Estándar y modelo vigentes:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Fase actual:** **Fase 2 — Auditoría léxica `618/618` completada (`100 %` de lotes `V01`–`V15`, `0` pendientes; `0` ediciones en `src/`)**.
> **Siguiente fase exacta:** **Fase 2 — `F2.16`–`F2.17` (consolidación léxica y aplicación controlada de correcciones aprobadas en `src/data/`)**.

---

## 1. Estado de Git y ramas

- **Repositorio:** `davidmelo95/LEA-APP`
- **`main`:** `20719d0` (`20719d060b4ecb7adacab3f4acbb6f29a1e7e9bf`) — merge de PR #28 (`fix/responsive-ui-audit`, Iteraciones 1–3).
- **Rama de respaldo (en `origin`):** `backup/pre-auditoria-linguistica-2026-12-19` @ `20719d0`.
- **Respaldos locales previos conservados:** `backup/pre-responsive-audit-2026-12-19` (`76c0ce7`), `backup/pre-iter2-2026-12-19` (`1b4547c`), `backup/pre-iter3-2026-12-19` (`2aab9dd`).
- **Rama activa de trabajo:** `feat/auditoria-linguistica-pedagogica`:
  - `27e5fa4` — `docs(pedagogia): Fase 0 - diagnóstico base, plan maestro y checkpoint`
  - `cac0bcb` — `docs(pedagogia): Fase 1 - estándar lingüístico es-MX y modelo pedagógico`
  - `da60859` — `docs(pedagogia): Fase 2 (F2.0 y Lote V01) - matriz de 618 palabras y auditoría de 41 entradas`
  - `55864f5` — `docs(pedagogia): Fase 2 (Lote V02) - auditoría de 42 palabras (83/618)`
  - `853d8a0` — `docs(pedagogia): Fase 2 (Lotes V03-V06) - auditoría de 176 palabras (259/618)`
  - `b0f0027` — `docs(pedagogia): Fase 2 (Lotes V07-V10) - auditoría de 175 palabras (434/618)`
  - Commit actual (Fase 2: Bloque 3 `V11`–`V15`) — `docs(pedagogia): Fase 2 (Lotes V11-V15) - auditoría final de 184 palabras (618/618)`
  - **0 ediciones a `src/`, `public/` ni `package.json`.**
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6dd816f866d1fa5eeb8ced9736869a79c8`, actualizado `2026-12-18T04:06:06Z`).
- **Autorización de merge:** NO autorizada para esta nueva rama. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Línea base técnica verificada en `20719d0`

- **Node local:** `v22.23.5` (CI usa Node `24` en `.github/workflows/lea-ci.yml` y `firebase-rules.yml`).
- **`npm run lint`:** OK (0 errores; verificado en `da60859` tras crear `scripts/export-vocabulary-audit.ts`; sin cambios de código en `V02`–`V15`).
- **`npm test`:** **190/190 pass** (9.42 s).
- **`node --import tsx --test src/cloud/*.test.ts`:** **13/13 pass** (867 ms).
- **`npm run build`:** OK (23.74 s, PWA precache 49 entradas / 13,177.68 KiB); `public/` restaurado y sin PNG temporales `public/lea-*.png`.
- **Exportadores:**
  - `export-practice-coverage.ts` → `ui-audit/cobertura-pedagogica.json` (OK).
  - `export-visual-audit.ts` → `ui-audit/auditoria-grafica.json`, `motivos-01..08.html`, `vocabulario-01..09.html` (OK).
  - `export-muse-pending.ts` → `ui-audit/LEA-audios-pendientes-Muse.{csv,json}` (OK, 0 pendientes contra catálogo actual).
  - `scripts/export-vocabulary-audit.ts` → `LEA_AUDITORIA_VOCABULARIO.csv` (OK, 618 filas en 15 lotes, **idempotente** verificado tras `V11`–`V15` por SHA-256 `bb7fbf268718315d2e58e11caaa8db9a1c2a5f310db03a288814f734fb4d9376`).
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
| Avance `LEA_AUDITORIA_VOCABULARIO.csv` | **618 / 618 revisadas** | `V01–V15` completos (`0` pendientes) |
| Bloque 1 `V03–V06` (clas / acc) | `176` | `1:121, 2:34, 3:9, 4:5, 5:2, 6:2, 7:3` · `CONSERVAR:164, RELEGAR_ORAL:5, SUSTITUIR:3, CORREGIR:2, RETIRAR_ACTIVO:2` |
| Bloque 2 `V07–V10` (clas / acc) | `175` | `1:80, 2:39, 3:30, 4:18, 5:4, 7:4` · `CONSERVAR:149, RELEGAR_ORAL:18, RETIRAR_ACTIVO:5, SUSTITUIR:3` |
| Bloque 3 `V11–V15` (clas / acc) | `184` | `1:123, 2:30, 3:18, 4:9, 5:3, 6:1` · `CONSERVAR:171, RELEGAR_ORAL:9, SUSTITUIR:3, CORREGIR:1` |
| **Total `V01–V15` (clasificación 1–7)** | **`618`** | **`1:362, 2:108, 3:58, 4:41, 5:29, 6:5, 7:15`** |
| **Total `V01–V15` (acción)** | **`618`** | **`CONSERVAR:527, RELEGAR_ORAL:41, SUSTITUIR:29, RETIRAR_ACTIVO:15, CORREGIR:6`** |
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

### Distribución por las 21 categorías temáticas (`total` / `activas = CONSERVAR+CORREGIR`)
`Objetos de uso diario`: 89/68 · `Naturaleza`: 74/68 · `Animales`: 72/66 · `Casa y habitaciones`: 59/51 · `Alimentos cotidianos`: 46/38 · `Ropa`: 40/27 · `Frutas y verduras`: 36/32 · `Acciones cotidianas`: 32/31 · `Escuela`: 31/29 · `Juguetes`: 29/28 · `Cuerpo humano`: 18/14 · `Deportes`: 15/9 · `Transporte`: 15/14 · `Higiene`: 14/13 · `Familia`: 13/13 · `Útiles escolares`: 9/8 · `Oficios`: 8/8 · `Emociones`: 6/5 · `Formas`: 6/5 · `Colores`: 3/3 · `Relaciones espaciales`: 3/3.

---

## 4. Entregables completados (Fases 1 y 2 `618/618`)

- **Fase 1 (`cac0bcb`):** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) y [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md).
- **Fase 2 — `F2.0` (`da60859`):** [scripts/export-vocabulary-audit.ts](scripts/export-vocabulary-audit.ts) y [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv) (618 filas × 21 columnas, 15 lotes `V01`–`V15`).
- **Fase 2 — `F2.1` (Lote `V01`, 41/41, `da60859`):** `CONSERVAR:24, SUSTITUIR:9, CORREGIR:3, RELEGAR_ORAL:3, RETIRAR_ACTIVO:2`.
- **Fase 2 — `F2.2` (Lote `V02`, 42/42, `55864f5`):** `CONSERVAR:19, SUSTITUIR:11, RETIRAR_ACTIVO:6, RELEGAR_ORAL:6`.
- **Fase 2 — Bloque 1 `F2.3`–`F2.6` (`V03`–`V06`, 176/176, `853d8a0`):** `CONSERVAR:164, RELEGAR_ORAL:5, SUSTITUIR:3, CORREGIR:2, RETIRAR_ACTIVO:2`.
- **Fase 2 — Bloque 2 `F2.7`–`F2.10` (`V07`–`V10`, 175/175, `b0f0027`):** `CONSERVAR:149, RELEGAR_ORAL:18, RETIRAR_ACTIVO:5, SUSTITUIR:3` (incl. `elmo` palabra inexistente por *yelmo*, riesgos Mx `mota`/`pito`/`fosa`, regionalismos `colada`/`paño`).
- **Fase 2 — Bloque 3 `F2.11`–`F2.15` (`V11`–`V15`, 184/184):**
  - `V11` (43/43): clas `1:19, 2:9, 3:9, 4:5, 5:1` · acc `CONSERVAR:37, RELEGAR_ORAL:5, SUSTITUIR:1`.
  - `V12` (43/43): clas `1:27, 2:10, 3:2, 4:3, 5:1` · acc `CONSERVAR:39, RELEGAR_ORAL:3, SUSTITUIR:1`.
  - `V13` (33/33): clas `1:27, 2:5, 5:1` · acc `CONSERVAR:32, SUSTITUIR:1`.
  - `V14` (33/33): clas `1:25, 2:4, 3:3, 6:1` · acc `CONSERVAR:32, CORREGIR:1`.
  - `V15` (32/32): clas `1:25, 2:2, 3:4, 4:1` · acc `CONSERVAR:31, RELEGAR_ORAL:1`.
  - **Hallazgos clave de `V11`–`V15`:**
    1. **3 sustituciones `es-MX` con ganancia pedagógica:** `botica`→`farmacia` (`V11`, reutiliza SVG), `canita_popote`→**`meñique`** (`V12`, duplica `popote`; `me-ñi-que` es 100 % decodificable `M,Ñ,C` y sostiene `Ñ:ñi` con léxico real mexicano) y `tobogan`→`resbaladilla` (`V13`, DAMER Mx, reutiliza SVG).
    2. **Corrección en espejo SVG (`oral_limon`, `CORREGIR`, `V14`):** el SVG dibuja limón amarillo europeo → rediseñar como limón verde mexicano redondo en paralelo con `lima` dulce amarillo-verdosa (`V03`) en Fase 6.
    3. **9 relegaciones (`RELEGAR_ORAL`):** `trama`, `tripa`, `trusa`, `brida`, `canape` (`V11`), `muda`, `mimosa`, `remada` (`V12`) y `fusible` (`V15`).
    4. **Observaciones silábicas/audio/SVG:** `dos`→`num_2.mp3`, `oral_quince`→`num_15.mp3`, `trece`→`num_13.mp3` (el exportador dejaba vacío `audio_impacto`); no agrupar `oral_miel` bajo `mi`, `oral_puerta` bajo `pu` ni `oral_quince` bajo `qui`; `unguento` (único `INV:un`, diéresis `güe`) y `válvula` (único `V:vu`) conservados con contexto según Estándar §9.3; diferenciar en Fase 6 `caramelo`/`dulce` (SVGs casi idénticos), `hoguera`/`fogata`/`oral_fuego`, `abeto`/`pino`, `atado`/`lena_vocab`, `espiga`/`trigo`, `ave`/`pajaro`.
    5. **Conflictos fonológicos `b/v`, `s/z`, `c/k` rastreados en `V11`–`V15`:** `bebedero`, `botana`, `cose`, `saca`, `baja`, `biberon`, `vapor`, `oral_bici`, `vocales`, `volante`.
- **Lista consolidada de compensaciones/candidatos para `F2.16` (aún sin crear en `src/`):** `niñera` (`ñe`), `lechuga` (`chu`), `ruleta` (`ru`), `ocho`/`bicho` (`cho`), `noche` (`che`), `pavo` (`vo`), `guerrero` (`gue`), `perilla` (`pomo`), `playera` (`polo`), `costal` (`saco`), `fogata` (`quema`), `feliz` (oral `fe`), `silbato` (`pito`), `enojo` (`enfado`), `plumilla` (`púa`), `farmacia` (`botica`), `meñique` (`canita_popote`, `Ñ:ñi`), `resbaladilla` (`tobogan`). *(Total 29 `SUSTITUIR`, 15 `RETIRAR_ACTIVO`, 41 `RELEGAR_ORAL`, 6 `CORREGIR`, 527 `CONSERVAR`.)*

---

## 5. Hallazgos críticos listos para atacar por fases

1. **`src/data/practicePhonology.ts` (L16, L30, L42):** 28 `practice_initial_*` ambiguos mezclan grafías distintas (`B/V`, `S/Z`, `C/K`) preguntando por `"misma sílaba"` (3 `phoneme_{m,s,l}` legítimos con `"mismo sonido"`). Varios conflictos `b/v` ya quedan mitigados por retiros/relegaciones en `V01`–`V15` (`banana`, `banera`, `batido`, `bípedo`, `voluta`, `babucha`, `botijo`, `veleta`, `voto`, `viruta`, `bobina`, `bóveda`, `vega`, `vinilo`). → **Fases 3 y 5.3**.
2. **Consolidación y aplicación léxica (`F2.16`–`F2.17`):** `618/618` filas auditadas; faltan consolidar y aplicar cambios aprobados en `src/data/*` (preservando todos los IDs históricos; destaca `elmo` inexistente por *yelmo* y riesgos `mota`/`pito`/`fosa`/`chaqueta`/`pomo`). → **Fase 2 cierre**.
3. **Oración inadecuada en México (`src/data/sentenceExpansion.ts:8187`):** `"Dame mi pomo."` y revisión de 10 frases `"lava la copa"` + 21 frases con verbo `"pasa"` → **Fase 5.5**.
4. **`ALPHABET` (`src/data/curriculum.ts` L94–122):** `Ñandú`, `Waffle`, `Yoyó`→`Yoyo`, pistas vagas de `V`/`Z`, explicación incompleta de sonidos múltiples en `C, G, X`. → **Fase 4.2**.
5. **Normalizaciones:** `writingPractice.ts:7` (`normalizeWritingAnswer`) borra `\u0301` y `\u0308`; `practiceVocabulary.ts:4516` (`normalizeSyllable`) borra tildes. → **Fase 3**.
6. **Sección `"Monosílabos"` (`src/data/levels.ts:101-103`):** enseña sílabas, no monosílabos; ID interno `'mono'` debe conservarse. → **Fase 4.1**.
7. **`inferItemCategory` (`src/engine/adaptive.ts:94`):** no separa las 13 dimensiones de evidencia lingüística. → **Fase 7.1**.
8. **Audio:** `hello.mp3` duplicado en `buildFullAudioCatalog()`; 7 MP3 en disco y `recordedFiles.ts` fuera del catálogo; `public/audio/pending-audio-report.json` es reporte histórico del `2026-12-13`; asociar correctamente `num_2.mp3`/`num_13.mp3`/`num_15.mp3` para `dos`/`trece`/`oral_quince`. → **Fase 8**.
9. **Arte:** `actorGaps: ["pez"]` en auditoría visual base; SVG de `cometa` dibuja papalote; `copa` dibuja trofeo dorado (duplica `trofeo_vocab` y contradice frases); **espejo `lima`/`oral_limon`** (rediseñar ambos según uso mexicano); diferenciar `caramelo`/`dulce` (casi idénticos), `hoguera`/`fogata`/`oral_fuego`, `nene`/`bebe_vocab`, `felino`/`gato`, `seda`/`tela`, `bebida`/`vaso`, `fábula`/`relato`/`oral_libro`, `bacalao`/`pez`, `jarana`/`oral_guitarra`, `chico`/`nino_vocab`, `chilaca`/`chile`/`jalapeño`, `broma`/`payaso`, `abeto`/`pino`, `atado`/`lena_vocab`, `espiga`/`trigo`, `ave`/`pajaro`; revisar claridad de `pipa`, `pico`, `jefe`, `joroba`, `judo`, `sube` y hojas `vocabulario-01..09.html`. → **Fase 6**.

---

## 6. Limitaciones y bloqueos abiertos

- Sin `firebase` CLI en la VM (reglas e integración con emulador se validan vía CI `firebase-rules.yml`).
- Acceso directo a `rae.es/dpd`, `fundeu.es` (browse bloqueado) y `dem.colmex.mx` no disponible desde la VM; las reglas normativas clave se verificaron mediante DAMER (`asale.org/damer`), resultados web concordantes y SEP 2024. Entradas puntuales dudosas en Fase 2 se marcarán si requieren consulta directa del propietario.
- Sincronización multidispositivo Firebase y PWA en Android físico **siguen sin validación física confirmada**.
- Revisión auditiva humana de los MP3 de Muse pendiente (no es comprobable por scripts).

---

## 7. Próximo paso exacto

Ejecutar **Fase 2 — `F2.16` y `F2.17` (consolidación léxica y aplicación controlada en `src/data/`)**:
1. Consolidar las `618/618` decisiones (`527 CONSERVAR`, `41 RELEGAR_ORAL`, `29 SUSTITUIR`, `15 RETIRAR_ACTIVO`, `6 CORREGIR`), revisar cobertura de las 21 categorías (notar pocas entradas en `Colores: 3`, `Relaciones espaciales: 3`, `Emociones: 5`, `Formas: 5`, `Oficios: 8`, `Útiles escolares: 8`) y confirmar brechas honestas sin palabras artificiales (`vu`, `ñu`, `el`, `un`).
2. Aplicar de forma controlada las sustituciones, retiros/relegaciones y correcciones aprobadas en `src/data/*` (preservando todos los IDs históricos y `WORDS`/`DECODABLE_WORDS`), actualizar pruebas dependientes y ejecutar `npm run lint`, `npm test`, `src/cloud/*.test.ts` y los exportadores.
3. Preparar la entrada a **Fase 3** (`src/engine/linguisticsEsMx.ts`).
