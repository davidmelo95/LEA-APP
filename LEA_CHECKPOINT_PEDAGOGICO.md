# LEA — Checkpoint de Auditoría Lingüística y Pedagógica

> **Última actualización:** 2026-12-19 (cierre de Fase 2 Bloque 1 `V03`–`V06`; UTC 2026-12-20)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md)
> **Estándar y modelo vigentes:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) · [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) · [LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)
> **Fase actual:** **Fase 2 en curso (`F2.0` y Bloque 1 `V01`–`V06` completados — 259/618 revisadas; 0 ediciones en `src/`)**.
> **Siguiente fase exacta:** **Fase 2 — Bloque 2 (`F2.7`–`F2.10`: Lotes `V07`–`V10`, 175 palabras)** (`WORDS` restantes bloques 5–8).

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
  - Commit actual (Fase 2: Bloque 1 `V03`–`V06`) — `docs(pedagogia): Fase 2 (Lotes V03-V06) - auditoría de 176 palabras (259/618)`
  - **0 ediciones a `src/`, `public/` ni `package.json`.**
- **PRs abiertos previos (no tocados):** PR #26 `fix/lea-responsive-system` (`74b03b6dd816f866d1fa5eeb8ced9736869a79c8`, actualizado `2026-12-18T04:06:06Z`).
- **Autorización de merge:** NO autorizada para esta nueva rama. Prohibido fusionar a `main` sin aprobación explícita del propietario.
- **No rastreados ignorables:** `dist/`, `node_modules/`, `package-lock.json`, `ui-audit/`.

---

## 2. Línea base técnica verificada en `20719d0`

- **Node local:** `v22.23.5` (CI usa Node `24` en `.github/workflows/lea-ci.yml` y `firebase-rules.yml`).
- **`npm run lint`:** OK (0 errores; verificado en `da60859` tras crear `scripts/export-vocabulary-audit.ts`; sin cambios de código en `V02`–`V06`).
- **`npm test`:** **190/190 pass** (9.42 s).
- **`node --import tsx --test src/cloud/*.test.ts`:** **13/13 pass** (867 ms).
- **`npm run build`:** OK (23.74 s, PWA precache 49 entradas / 13,177.68 KiB); `public/` restaurado y sin PNG temporales `public/lea-*.png`.
- **Exportadores:**
  - `export-practice-coverage.ts` → `ui-audit/cobertura-pedagogica.json` (OK).
  - `export-visual-audit.ts` → `ui-audit/auditoria-grafica.json`, `motivos-01..08.html`, `vocabulario-01..09.html` (OK).
  - `export-muse-pending.ts` → `ui-audit/LEA-audios-pendientes-Muse.{csv,json}` (OK, 0 pendientes contra catálogo actual).
  - `scripts/export-vocabulary-audit.ts` → `LEA_AUDITORIA_VOCABULARIO.csv` (OK, 618 filas en 15 lotes, **idempotente** verificado tras `V03`–`V06` por SHA-256 `c5fb9efe03cd7b785d93de4a2d9c1e095600732b5066d12255d43b64c060b3b0`).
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
| Avance `LEA_AUDITORIA_VOCABULARIO.csv` | **259 / 618 revisadas** | `V01: 41`, `V02: 42`, `V03–V06: 176` (`44×4`) revisadas; `V07–V15: 359` pendientes |
| Bloque 1 `V03–V06` (clasificación 1–7) | `176` | `1:121, 2:34, 3:9, 4:5, 5:2, 6:2, 7:3` |
| Bloque 1 `V03–V06` (acción) | `176` | `CONSERVAR:164, RELEGAR_ORAL:5, SUSTITUIR:3, CORREGIR:2, RETIRAR_ACTIVO:2` |
| Acumulado `V01–V06` (clasificación 1–7) | `259` | `1:159, 2:39, 3:10, 4:14, 5:22, 6:4, 7:11` |
| Acumulado `V01–V06` (acción) | `259` | `CONSERVAR:207, SUSTITUIR:23, RELEGAR_ORAL:14, RETIRAR_ACTIVO:10, CORREGIR:5` |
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
- **Fase 2 — Bloque 1 `F2.3`–`F2.6` (Lotes `V03`–`V06`, 176/176 revisadas):**
  - `V03` (44/44): clas `1:36, 2:6, 6:2` · acc `CONSERVAR:42, CORREGIR:2`.
  - `V04` (44/44): clas `1:37, 2:6, 3:1` · acc `CONSERVAR:44`.
  - `V05` (44/44): clas `1:26, 2:15, 4:2, 5:1` · acc `CONSERVAR:41, RELEGAR_ORAL:2, SUSTITUIR:1`.
  - `V06` (44/44): clas `1:22, 2:7, 3:8, 4:3, 5:1, 7:3` · acc `CONSERVAR:37, RELEGAR_ORAL:3, RETIRAR_ACTIVO:2, SUSTITUIR:2`.
  - **Hallazgos clave de SVGs, polisemia y conflictos en `V03`–`V06`:**
    1. **Contradicción visual/textual en `copa` (`CORREGIR`, `V03`):** el SVG dibuja un trofeo dorado (duplicando `trofeo_vocab` en `V07`), mientras las 10 frases dicen `"Mamá lava la copa."` → alinear en Fases 5.5 y 6.
    2. **Desajuste cultural en `lima` (`CORREGIR`, `V03`):** el SVG muestra una rodaja verde cítrica que en México se confunde con limón verde → rediseñar como lima dulce mexicana amarillo-verdosa entera en Fase 6 y revisar `oral_limon` en `V14`.
    3. **3 sustituciones `es-MX` por claridad visual/cultural:** `polo`→`playera` (`V05`), `saco`→`costal` (`V06`, el SVG dibuja un costal atado) y `quema`→`fogata` (`V06`, decodificable `F,G,T`, SVG de hoguera casi idéntico a `hoguera` `V15`).
    4. **2 retiros del banco activo (`V06`):** `lucha` (SVG de guantes de box incongruente y temática de combate) y `faja` (prenda adulta/ortopédica).
    5. **5 relegaciones fuera del básico infantil:** `mijo` (homófono de *mi hijo*, espiga confusa con trigo), `pupa` (tecnicismo biológico; *herida* en España), `nabo` (confusión visual con `rábano` `V09`), `veleta` y `voto` (estos últimos eliminan 4 conflictos `b/v` adicionales en `practicePhonology`).
    6. **Observaciones de conservación/coexistencia:** ID histórico `cano` para palabra `CAÑA` (no renombrar ID pese a typo); `ducha` conservada para `fams:D:du` sin colisionar con `regadera` de jardín (`V09`); `pasa` fruta vs 21 frases con verbo *pasa* (Fase 5.5); `nene` vs `bebe_vocab`; `felino` (diferenciar SVG de `gato` `V01` en Fase 6); `nu_animal` (`Ñ:ñu` único ejemplo), `ninita_vocab` (`Ñ:ñi`), `jefe` (`J:je` único inicial), `chelo` (`CH:che`) y `elote` (`e-lo-te`, no `el`).
    7. **Conflictos fonológicos `b/v` y `c/k` rastreados en `V03`–`V06`:** `corona` (`oral_koala/corona`), `bota` (`volante/bota`), `bata`/`vaso` (`bata/vaso`, `vaso/banera`), `boca` (`boca/voto`), `venado` (`bebedero/venado`), `vela`/`bebe_vocab` (`vela/bebe_vocab`, `bebe_vocab/veleta`), `vibora` (`oral_bici/vibora`).
- **Compensaciones/candidatos anotados para `F2.16` (no creados todavía en `src/`):** `niñera` (`ñe`), `lechuga` (`chu`), `ruleta` (`ru`), `ocho`/`bicho` (`cho`), `noche` (`che`), `pavo` (`vo`), `guerrero` (`gue`), `perilla` (`pomo`), `playera` (`polo`), `costal` (`saco`), `fogata` (`quema`), `feliz` (oral `fe`), además de alineación SVG de `lima` y `copa`.

---

## 5. Hallazgos críticos listos para atacar por fases

1. **`src/data/practicePhonology.ts` (L16, L30, L42):** 28 `practice_initial_*` ambiguos mezclan grafías distintas (`B/V`, `S/Z`, `C/K`) preguntando por `"misma sílaba"` (3 `phoneme_{m,s,l}` legítimos con `"mismo sonido"`). Varios conflictos `b/v` ya quedan mitigados por retiros/relegaciones en `V01`–`V06` (`banana`, `banera`, `batido`, `bípedo`, `voluta`, `babucha`, `botijo`, `veleta`, `voto`). → **Fases 3 y 5.3**.
2. **Vocabulario regional/poco frecuente:** `V01`–`V06` completados (`259/618`); restan `359` filas (`V07`–`V15`). → **Fase 2**.
3. **Oración inadecuada en México (`src/data/sentenceExpansion.ts:8187`):** `"Dame mi pomo."` y revisión de 10 frases `"lava la copa"` + 21 frases con verbo `"pasa"` → **Fase 5.5**.
4. **`ALPHABET` (`src/data/curriculum.ts` L94–122):** `Ñandú`, `Waffle`, `Yoyó`→`Yoyo`, pistas vagas de `V`/`Z`, explicación incompleta de sonidos múltiples en `C, G, X`. → **Fase 4.2**.
5. **Normalizaciones:** `writingPractice.ts:7` (`normalizeWritingAnswer`) borra `\u0301` y `\u0308`; `practiceVocabulary.ts:4516` (`normalizeSyllable`) borra tildes. → **Fase 3**.
6. **Sección `"Monosílabos"` (`src/data/levels.ts:101-103`):** enseña sílabas, no monosílabos; ID interno `'mono'` debe conservarse. → **Fase 4.1**.
7. **`inferItemCategory` (`src/engine/adaptive.ts:94`):** no separa las 13 dimensiones de evidencia lingüística. → **Fase 7.1**.
8. **Audio:** `hello.mp3` duplicado en `buildFullAudioCatalog()`; 7 MP3 en disco y `recordedFiles.ts` fuera del catálogo; `public/audio/pending-audio-report.json` es reporte histórico del `2026-12-13`. → **Fase 8**.
9. **Arte:** `actorGaps: ["pez"]` en auditoría visual base; SVG de `cometa` dibuja papalote; `copa` dibuja trofeo dorado (duplica `trofeo_vocab` y contradice frases); `lima` parece rodaja de limón verde; diferenciar `nene`/`bebe_vocab`, `felino`/`gato`, `seda`/`tela`, `quema`/`hoguera`; revisar claridad de `pipa`, `pico`, `jefe`, `joroba`, `judo`, `sube` y hojas `vocabulario-01..09.html`. → **Fase 6**.

---

## 6. Limitaciones y bloqueos abiertos

- Sin `firebase` CLI en la VM (reglas e integración con emulador se validan vía CI `firebase-rules.yml`).
- Acceso directo a `rae.es/dpd`, `fundeu.es` (browse bloqueado) y `dem.colmex.mx` no disponible desde la VM; las reglas normativas clave se verificaron mediante DAMER (`asale.org/damer`), resultados web concordantes y SEP 2024. Entradas puntuales dudosas en Fase 2 se marcarán si requieren consulta directa del propietario.
- Sincronización multidispositivo Firebase y PWA en Android físico **siguen sin validación física confirmada**.
- Revisión auditiva humana de los MP3 de Muse pendiente (no es comprobable por scripts).

---

## 7. Próximo paso exacto

Ejecutar **Fase 2 — Bloque 2 (`F2.7`–`F2.10`: Lotes `V07`–`V10`, 175 palabras)**:
1. Extraer y auditar individualmente las **175 entradas de `V07`–`V10`** (`WORDS` restantes bloques 5–8), revisando SVGs dudosos, colisiones semánticas, frases, cobertura silábica vecina y conflictos fonológicos.
2. Registrar decisiones en `LEA_AUDITORIA_VOCABULARIO.csv` (`estado_revision = revisado`), comprobar idempotencia del exportador (`sha256sum`) y actualizar plan y checkpoint antes de pasar a **Bloque 3 (`V11`–`V15`, 184 palabras)**.
3. Seguir sin tocar `src/` hasta llegar a `F2.17`.
