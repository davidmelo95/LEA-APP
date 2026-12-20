# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-19 (cierre de Fase 2 Bloque 2 `V07`–`V10`; UTC 2026-12-20)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md)
> **Estándar y modelo vigentes:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Fase actual:** **Fase 2 en curso (`F2.0` y Lotes `V01`–`V10` completados — 434/618 revisadas; 0 ediciones en `src/`)**.
> **Siguiente fase exacta:** **Fase 2 — Bloque 3 (`F2.11`–`F2.15`: Lotes `V11`–`V15`, 184 palabras → `618/618`)**.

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
  - Commit actual (Fase 2: Bloque 2 `V07`–`V10`) — `docs(pedagogia): Fase 2 (Lotes V07-V10) - auditoría de 175 palabras (434/618)`
  - **0 ediciones a `src/`, `public/` ni `package.json`.**
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6dd816f866d1fa5eeb8ced9736869a79c8`, actualizado `2026-12-18T04:06:06Z`).
- **Autorización de merge:** NO autorizada para esta nueva rama. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Línea base técnica verificada en `20719d0`

- **Node local:** `v22.23.5` (CI usa Node `24` en `.github/workflows/lea-ci.yml` y `firebase-rules.yml`).
- **`npm run lint`:** OK (0 errores; verificado en `da60859` tras crear `scripts/export-vocabulary-audit.ts`; sin cambios de código en `V02`–`V10`).
- **`npm test`:** **190/190 pass** (9.42 s).
- **`node --import tsx --test src/cloud/*.test.ts`:** **13/13 pass** (867 ms).
- **`npm run build`:** OK (23.74 s, PWA precache 49 entradas / 13,177.68 KiB); `public/` restaurado y sin PNG temporales `public/lea-*.png`.
- **Exportadores:**
  - `export-practice-coverage.ts` → `ui-audit/cobertura-pedagogica.json` (OK).
  - `export-visual-audit.ts` → `ui-audit/auditoria-grafica.json`, `motivos-01..08.html`, `vocabulario-01..09.html` (OK).
  - `export-muse-pending.ts` → `ui-audit/LEA-audios-pendientes-Muse.{csv,json}` (OK, 0 pendientes contra catálogo actual).
  - `scripts/export-vocabulary-audit.ts` → `LEA_AUDITORIA_VOCABULARIO.csv` (OK, 618 filas en 15 lotes, **idempotente** verificado tras `V07`–`V10` por SHA-256 `64c1f5e95b552b303af83e328693c034a4d9933003db95fd042170a3691b6918`).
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
| Avance `LEA_AUDITORIA_VOCABULARIO.csv` | **434 / 618 revisadas** | `V01: 41`, `V02: 42`, `V03–V06: 176`, `V07–V10: 175` (`44+44+44+43`) revisadas; `V11–V15: 184` pendientes |
| Bloque 1 `V03–V06` (clasificación 1–7) | `176` | `1:121, 2:34, 3:9, 4:5, 5:2, 6:2, 7:3` |
| Bloque 1 `V03–V06` (acción) | `176` | `CONSERVAR:164, RELEGAR_ORAL:5, SUSTITUIR:3, CORREGIR:2, RETIRAR_ACTIVO:2` |
| Bloque 2 `V07–V10` (clasificación 1–7) | `175` | `1:80, 2:39, 3:30, 4:18, 5:4, 7:4` |
| Bloque 2 `V07–V10` (acción) | `175` | `CONSERVAR:149, RELEGAR_ORAL:18, RETIRAR_ACTIVO:5, SUSTITUIR:3` |
| Acumulado `V01–V10` (clasificación 1–7) | `434` | `1:239, 2:78, 3:40, 4:32, 5:26, 6:4, 7:15` |
| Acumulado `V01–V10` (acción) | `434` | `CONSERVAR:356, RELEGAR_ORAL:32, SUSTITUIR:26, RETIRAR_ACTIVO:15, CORREGIR:5` |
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
- **Fase 2 — `F2.0` (`da60859`):** [scripts/export-vocabulary-audit.ts](scripts/export-vocabulary-audit.ts) y [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv) (618 filas × 21 columnas, 15 lotes `V01`–`V15`).
- **Fase 2 — `F2.1` (Lote `V01`, 41/41 revisadas, `da60859`):**
  - Clasificación 1–7: `1:22, 2:2, 3:1, 4:3, 5:8, 6:2, 7:3` · Acción: `CONSERVAR:24, SUSTITUIR:9, CORREGIR:3, RELEGAR_ORAL:3, RETIRAR_ACTIVO:2`.
  - Hallazgos clave: `cometa` dibuja papalote, `enchufe` dibuja clavija, duplicados `banana`/`platano` y `banera`/`tina`, riesgo vulgar `chaqueta`→`chamarra`, `yoyó`→`yoyo`, `ñandú` a ampliación oral.
- **Fase 2 — `F2.2` (Lote `V02`, 42/42 revisadas, `55864f5`):**
  - Clasificación 1–7: `1:16, 2:3, 4:6, 5:12, 7:5` · Acción: `CONSERVAR:19, SUSTITUIR:11, RETIRAR_ACTIVO:6, RELEGAR_ORAL:6`.
  - Hallazgos clave: duplicados `faro_luz`/`farol`, `valija`/`maleta`, `guiñapo`/`trapo`; frase crítica `"Dame mi pomo."` (`sentenceExpansion.ts:8187`); `guisante`→`chícharo` decodificable; adaptaciones `es-MX` (`mopa`→`trapeador`, `pote`→`frasco`, `nata`→`crema`, `batido`→`licuado`, `babucha`→`pantufla`, `seta`→`hongo`, `tiza`→`gis`); 6 conflictos `b/v` mitigados.
- **Fase 2 — Bloque 1 `F2.3`–`F2.6` (Lotes `V03`–`V06`, 176/176 revisadas, `853d8a0`):**
  - Clasificación 1–7: `1:121, 2:34, 3:9, 4:5, 5:2, 6:2, 7:3` · Acción: `CONSERVAR:164, RELEGAR_ORAL:5, SUSTITUIR:3, CORREGIR:2, RETIRAR_ACTIVO:2`.
  - Hallazgos clave: `copa` (SVG trofeo vs `"lava la copa"`), `lima` (SVG verde vs limón), sustituciones `polo`→`playera`, `saco`→`costal`, `quema`→`fogata`, retiros `lucha`/`faja`, relegaciones `mijo`/`pupa`/`nabo`/`veleta`/`voto`, ID histórico `cano`/`CAÑA`.
- **Fase 2 — Bloque 2 `F2.7`–`F2.10` (Lotes `V07`–`V10`, 175/175 revisadas):**
  - `V07` (44/44): clas `1:29, 2:7, 3:5, 4:1, 5:1, 7:1` · acc `CONSERVAR:41, RELEGAR_ORAL:1, RETIRAR_ACTIVO:1, SUSTITUIR:1`.
  - `V08` (44/44): clas `1:16, 2:11, 3:7, 4:8, 7:2` · acc `CONSERVAR:34, RELEGAR_ORAL:8, RETIRAR_ACTIVO:1, SUSTITUIR:1`.
  - `V09` (44/44): clas `1:15, 2:12, 3:8, 4:8, 5:1` · acc `CONSERVAR:35, RELEGAR_ORAL:8, RETIRAR_ACTIVO:1`.
  - `V10` (43/43): clas `1:20, 2:9, 3:10, 4:1, 5:2, 7:1` · acc `CONSERVAR:39, RETIRAR_ACTIVO:2, RELEGAR_ORAL:1, SUSTITUIR:1`.
  - **Hallazgos clave de rigor lingüístico, riesgo México y SVGs en `V07`–`V10`:**
    1. **Palabra inexistente en español (`elmo`, `RETIRAR_ACTIVO`, `V10`):** error léxico por *yelmo* (*helmo* es gallego), forzada para `INV:el`. Se retira preservando ID histórico y `INV:el` conserva `elfo` honestamente sin inventar palabras (Estándar §9.3).
    2. **3 riesgos léxicos / culturales en México (`RETIRAR_ACTIVO` / `SUSTITUIR`):** `mota` (`V07`, DAMER Mx I.1: *marihuana* → retirar), `pito` (`V08`, acepción vulgar → sustituir por `silbato` reutilizando el SVG exacto) y `fosa` (`V08`, connotación funeraria → retirar).
    3. **2 regionalismos de España incompatibles/duplicados (`RETIRAR_ACTIVO`):** `paño` (`V09`, duplica `trapo` `V05` y en Mx evoca manchas faciales) y `colada` (`V10`, en Mx persona que entra sin invitación; `ropa` `V04` ya cubre el concepto).
    4. **2 sustituciones `es-MX` adicionales (`SUSTITUIR`):** `púa`→`plumilla` (`V07`, acorde al SVG triangular de guitarra) y `enfado`→`enojo` (`V10`, 100 % decodificable `N,J`, reutiliza el SVG).
    5. **18 relegaciones fuera del básico infantil (`RELEGAR_ORAL`):** `viruta` (`V07`), `novato`, `balada`, `batuta`, `bobina`, `bolero`, `bóveda`, `vega`, `velada` (`V08`), `vinilo`, `regata`, `retina`, `rotula`, `ñame`, `añejo`, `capote`, `casaca` (`V09`) y `cuco` (`V10`). Mitigan **5 conflictos `b/v` adicionales** (`viruta/bípedo`, `voto/bobina`, `bóveda/voluta`, `beso/vega`, `bípedo/vinilo`).
    6. **Observaciones de conservación/SVGs y sílabas inversas:** no agrupar `alameda`, `aleta` bajo `al` ni `enano` bajo `en`; conservar ID histórico `ensena` (`ENSEÑA`), `bule` (DAMER Mx), `quínoa` (válida según FundéuRAE), `elfo` (`INV:el`), `brasa` (`BR:bra`), `plegado` (`PL:ple`), `aplica`/`duplica` (`PL:pli`), `fuga`/`futuro` (`F:fu`), `garaje`/`encaje` (`je`), `ruda` (`ru`); diferenciar SVGs en Fase 6 (`trofeo_vocab`/`copa`, `broma`/`payaso`, `fábula`/`relato`/`oral_libro`, `bacalao`/`pez`, `bebida`/`vaso`, `jarana`/`oral_guitarra`, `chico`/`nino_vocab`, `chilaca`/`chile`/`jalapeño`).
    7. **Conflictos `b/v` rastreados en `V07`–`V10`:** `bebida` (`veleta/bebida`), `beso` (`beso/vega`), `vacuna` (`batido/vacuna`), `varita` (`varita/babucha`), `verano` (`verano/bebedero`), `visera` (`visera/biberon`).
- **Compensaciones/candidatos anotados para `F2.16` (no creados todavía en `src/`):** `niñera` (`ñe`), `lechuga` (`chu`), `ruleta` (`ru`), `ocho`/`bicho` (`cho`), `noche` (`che`), `pavo` (`vo`), `guerrero` (`gue`), `perilla` (`pomo`), `playera` (`polo`), `costal` (`saco`), `fogata` (`quema`), `feliz` (oral `fe`), `silbato` (`pito`), `enojo` (`enfado`), `plumilla` (`púa`), además de alineación SVG de `lima` y `copa`.

---

## 5. Hallazgos críticos listos para atacar por fases

1. **`src/data/practicePhonology.ts` (L16, L30, L42):** 28 `practice_initial_*` ambiguos mezclan grafías distintas (`B/V`, `S/Z`, `C/K`) preguntando por `"misma sílaba"` (3 `phoneme_{m,s,l}` legítimos con `"mismo sonido"`). Varios conflictos `b/v` ya quedan mitigados por retiros/relegaciones en `V01`–`V10` (`banana`, `banera`, `batido`, `bípedo`, `voluta`, `babucha`, `botijo`, `veleta`, `voto`, `viruta`, `bobina`, `bóveda`, `vega`, `vinilo`). → **Fases 3 y 5.3**.
2. **Vocabulario regional/poco frecuente/riesgo Mx:** `V01`–`V10` completados (`434/618`); restan `184` filas (`V11`–`V15`). Destaca `elmo` (palabra inexistente por *yelmo*) y riesgos `mota`/`pito`/`fosa`/`chaqueta`/`pomo`. → **Fase 2**.
3. **Oración inadecuada en México (`src/data/sentenceExpansion.ts:8187`):** `"Dame mi pomo."` y revisión de 10 frases `"lava la copa"` + 21 frases con verbo `"pasa"` → **Fase 5.5**.
4. **`ALPHABET` (`src/data/curriculum.ts` L94–122):** `Ñandú`, `Waffle`, `Yoyó`→`Yoyo`, pistas vagas de `V`/`Z`, explicación incompleta de sonidos múltiples en `C, G, X`. → **Fase 4.2**.
5. **Normalizaciones:** `writingPractice.ts:7` (`normalizeWritingAnswer`) borra `\u0301` y `\u0308`; `practiceVocabulary.ts:4516` (`normalizeSyllable`) borra tildes. → **Fase 3**.
6. **Sección `"Monosílabos"` (`src/data/levels.ts:101-103`):** enseña sílabas, no monosílabos; ID interno `'mono'` debe conservarse. → **Fase 4.1**.
7. **`inferItemCategory` (`src/engine/adaptive.ts:94`):** no separa las 13 dimensiones de evidencia lingüística. → **Fase 7.1**.
8. **Audio:** `hello.mp3` duplicado en `buildFullAudioCatalog()`; 7 MP3 en disco y `recordedFiles.ts` fuera del catálogo; `public/audio/pending-audio-report.json` es reporte histórico del `2026-12-13`. → **Fase 8**.
9. **Arte:** `actorGaps: ["pez"]` en auditoría visual base; SVG de `cometa` dibuja papalote; `copa` dibuja trofeo dorado (duplica `trofeo_vocab` y contradice frases); `lima` parece rodaja de limón verde; diferenciar `nene`/`bebe_vocab`, `felino`/`gato`, `seda`/`tela`, `quema`/`hoguera`, `bebida`/`vaso`, `fábula`/`relato`/`oral_libro`, `bacalao`/`pez`, `jarana`/`oral_guitarra`, `chico`/`nino_vocab`, `chilaca`/`chile`/`jalapeño`, `broma`/`payaso`; revisar claridad de `pipa`, `pico`, `jefe`, `joroba`, `judo`, `sube` y hojas `vocabulario-01..09.html`. → **Fase 6**.

---

## 6. Limitaciones y bloqueos abiertos

- Sin `firebase` CLI en la VM (reglas e integración con emulador se validan vía CI `firebase-rules.yml`).
- Acceso directo a `rae.es/dpd`, `fundeu.es` (browse bloqueado) y `dem.colmex.mx` no disponible desde la VM; las reglas normativas clave se verificaron mediante DAMER (`asale.org/damer`), resultados web concordantes y SEP 2024. Entradas puntuales dudosas en Fase 2 se marcarán si requieren consulta directa del propietario.
- Sincronización multidispositivo Firebase y PWA en Android físico **siguen sin validación física confirmada**.
- Revisión auditiva humana de los MP3 de Muse pendiente (no es comprobable por scripts).

---

## 7. Próximo paso exacto

Ejecutar **Fase 2 — Bloque 3 (`F2.11`–`F2.15`: Lotes `V11`–`V15`, 184 palabras → `618/618`)**:
1. Extraer y auditar individualmente las **184 entradas finales de `V11`–`V15`** (`WORDS` bloques 9–10 + 98 exclusivas restantes de `PRACTICE_WORDS`), revisando SVGs dudosos, colisiones semánticas, frases, cobertura silábica vecina y conflictos fonológicos.
2. Registrar decisiones en `LEA_AUDITORIA_VOCABULARIO.csv` (`estado_revision = revisado`), comprobar idempotencia del exportador (`sha256sum`) y actualizar plan y checkpoint para cerrar la lectura de las 618 palabras y avanzar a **`F2.16`–`F2.17`** (consolidación y aplicación controlada).
3. Seguir sin tocar `src/` hasta llegar a `F2.17`.
