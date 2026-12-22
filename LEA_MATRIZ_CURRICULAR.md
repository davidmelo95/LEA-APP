# LEA — Matriz Curricular Integral (`es-MX`)

> **Versión:** 1.0 (Fase 4 — Reestructuración curricular `F4.1`–`F4.5`)
> **Fecha:** 2026-12-20
> **Rama de trabajo:** `feat/auditoria-linguistica-pedagogica`
> **Fuente de verdad ejecutada en código:** [curriculumProgression.ts](src/data/curriculumProgression.ts), [curriculum.ts](src/data/curriculum.ts), [levels.ts](src/data/levels.ts), [stories.ts](src/data/stories.ts), [topicStudy.ts](src/engine/topicStudy.ts), [MonoSelectorHub.tsx](src/components/MonoSelectorHub.tsx) y [LiteracyGames.tsx](src/games/LiteracyGames.tsx).
> **Documentos complementarios:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md), [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md), [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md).

---

## 1. Nomenclatura visible vs IDs históricos preservados (`F4.1`)

Ningún identificador histórico de área, nivel o progreso fue eliminado ni reutilizado. Se corrigió únicamente la etiqueta visible y se alineó la instrucción hablada con clips Muse existentes verificados en ambas voces (`public/audio/femenina-natural/` y `public/audio/masculina/`).

| ID histórico | Título anterior | Título visible actual | `spokenIntro` actual | Clip Muse verificado | Audio histórico reemplazado (preservado para Fase 8) |
|---|---|---|---|---|---|
| `mono` | `Monosílabos` | **`Familias silábicas`** | `Elige la familia de sílabas que quieres practicar.` | `inst_mono_choose.mp3` | `extra_27e23754.mp3` (no borrado) |
| `silabas` | `Sílabas` / `Sílabas y palabras` | **`Palabras y frases`** (submenú Lectura: **`Formar palabras`**) | `Escucha la palabra y toca sus sílabas en orden.` | `inst_word_build.mp3` | `extra_9bb58024.mp3` (no borrado) |
| `familias` (`STUDY_GROUPS`) | `Familias de sílabas` | **`Familias silábicas`** | alias → `Elige la familia de sílabas que quieres practicar.` | `inst_mono_choose.mp3` | Alias previo conservado en `RECORDED_INSTRUCTION_ALIASES` |
| `abc_lv_2` | `Letra inicial` | **`Sonido inicial`** (`¿Con qué sonido empieza?`) | — | — | Alinea consigna fonológica con `phonologicalKind: 'initialSound'` |
| `cuentos_lv_14` | `Lectura autónoma` | **`Lectura acompañada`** | — | — | Cuento `mariposa_faro` contiene sílabas aún no enseñadas |

**Motivo pedagógico:** un *monosílabo* es una palabra completa de una sola sílaba (`sol`, `pan`, `mar`, `miel`, `tren`), mientras que `ma · me · mi · mo · mu` son **sílabas** organizadas en familias silábicas.

---

## 2. Matriz de las 18 habilidades flexibles (`CURRICULUM_SKILLS`)

Secuencia orientativa y combinable (sin ciclos en `softPrerequisites`), alineada con SEP Lenguajes (Fases 2 y 3) y psicogénesis de la lengua escrita (Ferreiro y Teberosky).

| # | ID estable | Habilidad | Fase SEP | Nivel Ferreiro | Prerrequisitos blandos | Áreas LEA | Mecánicas | Modalidad | Contenidos posteriores | Criterio de dominio |
|---:|---|---|---|---|---|---|---|---|---|---|
| 1 | `skill_01_oral_vocab` | Comprensión oral y vocabulario cotidiano `es-MX` | Fase 2 (Preescolar) | Presilábico | — | `cuentos`, `abc` | `story`, `phonological` | `comprension_oral` | 2, 3, 4, 5, 14 | ≥ 80 % de aciertos al asociar palabra escuchada e ilustración nueva. |
| 2 | `skill_02_everyday_sounds` | Reconocimiento de sonidos y secuencias cotidianas | Fase 2 (Preescolar) | Presilábico | `skill_01` | `logica` | `soundSeq` | — | — | Distingue y repite secuencias sonoras sencillas en orden. |
| 3 | `skill_03_word_awareness` | Conciencia de palabras (léxica) | Fase 2–3 (1.º) | Presilábico | `skill_01` | `silabas`, `cuentos` | `phraseRead`, `story` | `lectura_acompanada` | 13 | Reconoce espacios y ordena palabras escuchadas en frases breves. |
| 4 | `skill_04_vowels` | Reconocimiento de vocales (`A, E, I, O, U`) | Fase 2–3 (1.º) | Presilábico–Silábico | `skill_01` | `abc`, `escritura` | `abcPicture`, `abcCase`, `abcBubbles`, `trace` | `lectura_acompanada` | 6, 7 | Identifica mayúscula, minúscula y sonido de las 5 vocales sin ayuda. |
| 5 | `skill_05_oral_syllables` | Conciencia silábica oral y rima | Fase 2–3 (1.º) | Silábico | `skill_01` | `abc` | `phonological` | `comprension_oral` | 6, 10 | Cuenta golpes de voz y reconoce rimas y misma sílaba/sonido inicial al escuchar. |
| 6 | `skill_06_letter_sound` | Correspondencia letra–sonido (nombre vs sonido) | Fase 3 (1.º) | Silábico–Alfabético | `skill_04`, `skill_05` | `abc`, `memorama` | `abcPicture`, `abcCase`, `abcBubbles`, `abcFind`, `memory` | `lectura_acompanada` | 7, 16 | Asocia las 27 letras con su dibujo y distingue nombre oficial y sonido. |
| 7 | `skill_07_simple_cv_syllables` | Reconocimiento de familias silábicas simples (`CV`) | Fase 3 (1.º) | Silábico–Alfabético | `skill_04`, `skill_06` | `mono` | `monoListen`, `monoBubbles`, `monoComplete` | `lectura_acompanada` | 8, 11, 12 | ≥ 2 aciertos autónomos de primer intento y dominio reciente ≥ 70 % por sílaba. |
| 8 | `skill_08_syllable_blending` | Unión de sílabas para formar palabras | Fase 3 (1.º) | Silábico–Alfabético | `skill_07` | `silabas`, `mono` | `buildWord`, `monoComplete` | `lectura_autonoma` | 9, 10 | Reconstruye palabras reales de 2 a 3 sílabas usando familias aprendidas. |
| 9 | `skill_09_known_word_reading` | Lectura autónoma de palabras conocidas | Fase 3 (1.º) | Alfabético | `skill_08` | `silabas`, `memorama` | `buildWord`, `memory` | `lectura_autonoma` | 12, 13 | Lee palabras decodificables y las relaciona con su dibujo sin audio automático. |
| 10 | `skill_10_syllable_segmentation` | Separación de palabras en sílabas reales | Fase 3 (1.º–2.º) | Silábico–Alfabético | `skill_05`, `skill_08` | `abc`, `silabas` | `phonological`, `buildWord` | `lectura_acompanada` | 11 | Respeta límites silábicos reales (diptongos, hiatos, dígrafos, sílabas cerradas). |
| 11 | `skill_11_complex_syllables` | Sílabas inversas (`VC`), cerradas (`CVC`) y trabadas (`CCV`) | Fase 3 (1.º–2.º) | Alfabético | `skill_07`, `skill_10` | `mono`, `silabas` | `monoListen`, `monoBubbles`, `monoComplete`, `buildWord` | `lectura_autonoma` | — | Distingue `al/el/es/en/un` y `PL/TR/BR` sin recortar subcadenas. |
| 12 | `skill_12_digraphs_orthography` | Dígrafos y reglas ortográficas (`CH, C/QU, G/GU, GÜ, LL/Y, RR, H, X`) | Fase 3 (2.º) | Alfabético | `skill_07`, `skill_09` | `mono`, `abc`, `silabas` | `monoListen`, `monoComplete`, `abcPicture`, `buildWord` | `lectura_acompanada` | 17 | Reconoce dígrafos indivisibles y sonidos múltiples en contexto visual. |
| 13 | `skill_13_short_sentence_reading` | Lectura de oraciones breves decodificables | Fase 3 (1.º–2.º) | Alfabético | `skill_03`, `skill_09` | `silabas` | `phraseRead` | `lectura_autonoma` | 14 | Lee oraciones cuyas sílabas reales están dominadas y demuestra comprensión sin ayuda. |
| 14 | `skill_14_literal_comprehension` | Comprensión literal de oraciones e historias | Fase 3 (1.º–2.º) | Alfabético | `skill_01`, `skill_13` | `silabas`, `cuentos` | `phraseRead`, `story` | `lectura_acompanada` | 18 | Responde quién, qué y dónde con evidencia directa del texto o narración. |
| 15 | `skill_15_guided_writing` | Escritura guiada (trazado y direccionalidad) | Fase 2–3 (1.º) | Presilábico–Silábico | — | `escritura` | `trace` | — | 16 | Traza líneas, figuras, vocales, números, letras, sílabas y palabras respetando dirección. |
| 16 | `skill_16_progressive_writing` | Escritura autónoma progresiva | Fase 3 (1.º–2.º) | Silábico–Alfabético | `skill_06`, `skill_15` | `escritura` | `writeText` | — | 17 | Escribe palabras y frases (tilde visible y tolerada inicialmente; `Ñ≠N` y `Ü≠U` estrictas). |
| 17 | `skill_17_contextual_orthography` | Ortografía inicial contextualizada (`B/V, C/S/Z, G/J, H, Ü`, tildes) | Fase 3 (2.º) | Alfabético | `skill_12`, `skill_16` | `escritura`, `silabas` | `writeText`, `buildWord` | `lectura_autonoma` | — | Recupera grafías convencionales con modelo previo y contexto visual, nunca solo por oído. |
| 18 | `skill_18_short_text_comprehension` | Comprensión global e inferencial de textos breves | Fase 3 (2.º) | Alfabético | `skill_14` | `cuentos` | `story` | `lectura_acompanada` | — | Comprende secuencia y sentido global de cuentos breves con apoyo de lectura o escucha. |

---

## 3. Abecedario oficial de 27 letras (`F4.2`)

Coincide exactamente 1:1 con `SPANISH_ALPHABET_LETTERS` (RAE/ASALE 2010): **no incluye `CH` ni `LL` como letras**. Separa nombre oficial (`officialName`) y valor fonológico mexicano (`phonemesEsMx`).

| Letra | Nombre oficial | Tipo (`soundKind`) | Fonemas `es-MX` | Palabra actual (audio) | Notas ortográficas y bandera Fase 8 |
|---|---|---|---|---|---|
| `A a` | `a` | `vocal` | `/a/` | `Abeja` | Vocal constante. |
| `B b` | `be` | `equivalente_es_mx` | `/b/` | `Ballena` | Igual que `V` al hablar; distinguir solo con apoyo visual. |
| `C c` | `ce` | `consonante_multiple` | `/k/`, `/s/` | `Casa` | `/k/` en `ca/co/cu` (como `Q/K`); `/s/` en `ce/ci` por seseo. |
| `D d` | `de` | `consonante_unico` | `/d/` | `Delfín` | Consonante constante. |
| `E e` | `e` | `vocal` | `/e/` | `Elefante` | Vocal constante (`elefante` es solo oral en `WORDS` por `fan`). |
| `F f` | `efe` | `consonante_unico` | `/f/` | `Flor` | Consonante constante. |
| `G g` | `ge` | `consonante_multiple` | `/g/`, `/x/` | `Gato` | `/g/` en `ga/go/gu/gue/gui` (`u` muda); `/gw/` en `güe/güi`; `/x/` en `ge/gi` como `J`. |
| `H h` | `hache` | `muda` | *(muda)* | `Helado` | Sin sonido propio salvo en dígrafo `CH` (`/tʃ/`). |
| `I i` | `i` | `vocal` | `/i/` | `Iguana` | Vocal constante. |
| `J j` | `jota` | `equivalente_es_mx` | `/x/` | `Jirafa` | Comparte `/x/` con `GE/GI`. |
| `K k` | `ka` | `equivalente_es_mx` | `/k/` | `Koala` | Comparte `/k/` con `C` y `QU`; préstamos (`koala, kiwi, kilo`). |
| `L l` | `ele` | `consonante_unico` | `/l/` | `León` | Doble `LL` es dígrafo aparte (`/ʝ/` en México). |
| `M m` | `eme` | `consonante_unico` | `/m/` | `Mono` | Consonante constante. |
| `N n` | `ene` | `consonante_unico` | `/n/` | `Naranja` | Contrasta con `M` y con `Ñ`. |
| `Ñ ñ` | `eñe` | `consonante_unico` | `/ɲ/` | `Ñandú` | `Ñ ≠ N`. Más medial en México (`piña, niña, moño, ñu`). **Bandera Fase 8:** `revisar_fase8_nandu_frecuencia` (`abc_nn.mp3`, `sel_nn.mp3`). |
| `O o` | `o` | `vocal` | `/o/` | `Oso` | Vocal constante. |
| `P p` | `pe` | `consonante_unico` | `/p/` | `Perro` | Consonante constante. |
| `Q q` | `cu` | `equivalente_es_mx` | `/k/` | `Queso` | Siempre en dígrafo `QU` delante de `e/i` con `u` muda. |
| `R r` | `erre` | `consonante_multiple` | `/r/`, `/ɾ/` | `Ratón` | Fuerte al inicio (`ratón`) y tras `n/l/s` (`enredo`); suave entre vocales (`pera`); fuerte intervocálica = `RR` (`perro`). |
| `S s` | `ese` | `equivalente_es_mx` | `/s/` | `Sol` | Seseo mexicano: igual que `Z` y `CE/CI`. |
| `T t` | `te` | `consonante_unico` | `/t/` | `Tigre` | Consonante constante. |
| `U u` | `u` | `vocal` | `/u/` | `Uva` | Muda en `que/qui/gue/gui`; pronunciada con diéresis (`ü`) en `güe/güi`. |
| `V v` | `uve` | `equivalente_es_mx` | `/b/` | `Vaca` | Igual que `B` en México; sin distinción labiodental artificial. |
| `W w` | `doble u` | `equivalente_es_mx` | `/w/`, `/gw/`, `/b/` | `Waffle` | Préstamos frecuentes (`waffle, kiwi, wifi`). **Bandera Fase 8:** `revisar_fase8_waffle_prestamo` (`abc_w.mp3`, `sel_w.mp3`). |
| `X x` | `equis` | `consonante_multiple` | `/s/`, `/ks/`, `/x/` | `Xilófono` | `/s/` (`xilófono`), `/ks/` (`taxi`), `/x/` (`México`). |
| `Y y` | `ye` | `consonante_multiple` | `/ʝ/`, `/i/` | `Yoyó` *(preferida: **`Yoyo`**)* | Yeísmo con `LL` antes de vocal; `/i/` final/conjunción (`rey, y`). **Bandera Fase 8 (§40 Opción A):** `revisar_fase8_oxitona_yoyo` (`abc_y.mp3`, `sel_y.mp3`, `extra_79f90c81.mp3`, `extra_1ace3d02.mp3`, `phono_practice_count_oral_yoyo.mp3`). |
| `Z z` | `zeta` | `equivalente_es_mx` | `/s/` | `Zapato` | Seseo mexicano: igual que `S` y `CE/CI`. |

> **Nota §40 sobre `Yoyó` / `Yoyo`:** conforme a la decisión explícita de no contradecir grabaciones vigentes antes de la Fase 8, `word` permanece temporalmente en `'Yoyó'` (sincronizado con los 5 MP3 grabados y con `oral_yoyo`), mientras `preferredSpellingEsMx: 'Yoyo'` y `pendingAudioClipsFase8` documentan la conmutación y regeneración Muse exacta para Fase 8.

---

## 4. Matriz de las 20 familias silábicas (`100` sílabas enseñadas) (`F4.3`)

| Clave | Título visible | Estructura | Etapa | Sílabas | Notas fonéticas `es-MX` y brechas honestas activas (`< 3` palabras) |
|---|---|---|---|---|---|
| `M` | `Familia M` | `cv_inicial` | 1 | `ma, me, mi, mo, mu` | Base `CV` (todas ≥ 8 ejemplos activos). |
| `P` | `Familia P` | `cv_inicial` | 1 | `pa, pe, pi, po, pu` | Base `CV` (todas ≥ 6 ejemplos activos). |
| `S` | `Familia S` | `cv_inicial` | 1 | `sa, se, si, so, su` | Base `CV`; `/s/` coincide oralmente con `Z` y `CE/CI`. |
| `L` | `Familia L` | `cv_inicial` | 2 | `la, le, li, lo, lu` | Base `CV` (todas ≥ 4 ejemplos activos). |
| `T` | `Familia T` | `cv_inicial` | 2 | `ta, te, ti, to, tu` | Base `CV` (todas ≥ 5 ejemplos activos). |
| `N` | `Familia N` | `cv_inicial` | 2 | `na, ne, ni, no, nu` | Base `CV` (todas ≥ 4 ejemplos activos). |
| `D` | `Familia D` | `cv_inicial` | 2 | `da, de, di, do, du` | Base `CV`; cuidar diferenciación visual `d/b/p`. |
| `F` | `Familia F` | `cv_extendida` | 3 | `fa, fe, fi, fo, fu` | `CV` extendida (todas ≥ 3 ejemplos activos). |
| `B` | `Familia B` | `cv_extendida` | 3 | `ba, be, bi, bo, bu` | Equivalente fonológica `/b/` con `V`. |
| `V` | `Familia V` | `cv_extendida` | 3 | `va, ve, vi, vo, vu` | Equivalente fonológica `/b/` con `B`. **Brecha honesta:** `vu` (1 ejemplo medial: `válvula`, usar escucha/palabra). |
| `R` | `Familia R` | `cv_extendida` | 3 | `ra, re, ri, ro, ru` | Inicial fuerte `/r/`, intervocálica simple `/ɾ/`. |
| `J` | `Familia J` | `cv_extendida` | 3 | `ja, je, ji, jo, ju` | Comparte `/x/` con `GE/GI`. |
| `Ñ` | `Familia Ñ` | `cv_extendida` | 4 | `ña, ñe, ñi, ño, ñu` | `Ñ ≠ N`. **Brechas honestas:** `ñe` (2: `muñeca`), `ñi` (1: `niñita`; `meñique` en cuarentena), `ñu` (1: `ñu`). |
| `CH` | `Dígrafo CH` | `digrafo` | 4 | `cha, che, chi, cho, chu` | Dígrafo indivisible (`/tʃ/`), **no** es letra 28. **Brechas honestas:** `cho` (2; `ocho/bicho` en cuarentena), `chu` (2; `lechuga/chupón` en cuarentena). |
| `C` | `C y QU` | `regla_ortografica` | 4 | `ca, co, cu, que, qui` | Agrupa `/k/` (`qu` con `u` muda). Excluye `ce, ci` (`/s/`). |
| `G` | `G y GU` | `regla_ortografica` | 4 | `ga, go, gu, gue, gui` | Agrupa `/g/` (`gu` con `u` muda). Excluye `ge, gi` (`/x/`) y `güe, güi` (`/gw/`). |
| `INV` | `Inversas VC` | `inversa_vc` | 4 | `al, el, es, en, un` | **Brechas honestas:** `el` (1: `elfo` + artículo `"el"`), `un` (1: `ungüento` + artículo `"un"`). |
| `PL` | `Trabadas PL` | `trabada_ccv` | 5 | `pla, ple, pli, plo, plu` | Grupo `CCV` (todas ≥ 3 ejemplos activos; `PL:pli` usa `aplica`). |
| `TR` | `Trabadas TR` | `trabada_ccv` | 5 | `tra, tre, tri, tro, tru` | Grupo `CCV` (todas ≥ 3 ejemplos activos). |
| `BR` | `Trabadas BR` | `trabada_ccv` | 5 | `bra, bre, bri, bro, bru` | Grupo `CCV` (todas ≥ 3 ejemplos activos). |

### 4.1. Los 12 grupos fonéticos/ortográficos futuros (`UNTAPPED_ORTHOGRAPHIC_AND_COMPLEX_GROUPS`)
Todos declarados con `forceFiveSyllables: false` para **no forzar palabras raras ni artificiales**:
1. `CE_CI` (`cebolla, cielo, dulce, ciruela`) — seseo `/s/`.
2. `GE_GI` (`gelatina, girasol, gigante`) — `/x/` igual que `J`.
3. `GUE_GUI_DIERESIS` (`pingüino, paragüitas, cigüeña, agüita`) — diéresis `ü` pronunciada.
4. `Z_SESEO` (`zapato, zanahoria, zoológico, brazo, azul`) — seseo `/s/`.
5. `DIGRAFO_LL` (`lluvia, llave, pollo, silla`) — dígrafo `/ʝ/` (yeísmo).
6. `Y_CONSONANTE_Y_VOCAL` (`yoyo, yema, rey, hoy, y`) — doble valor consonántico/vocálico.
7. `DIGRAFO_RR` (`perro, carro, tierra, gorro`) — vibrante múltiple intervocálica.
8. `H_MUDA` (`helado, huevo, hoja, hueso, hola`) — sin sonido propio.
9. `K_X_W` (`koala, kiwi, México, taxi, xilófono, waffle`) — préstamos y triple valor de `X`.
10. `CVC_CERRADAS` (`sol, pan, mar, con, fan, sal, mil`) — sílabas cerradas con coda.
11. `CCV_ADICIONALES` (`blusa, flor, globo, fresa, dragón, crema, princesa`) — otros grupos trabados.
12. `DIPTONGOS_HIATOS` (`miel, puerta, agua, aire, país, río, día`) — límites silábicos reales.

---

## 5. Verificación real por contenido y modalidades lectoras (`F4.4`)

| Banco / Estructura | Total | Verificación real contra `getDecodingRequirements` | Modalidad efectiva en la app |
|---|---:|---|---|
| `WORDS` / `ACTIVE_WORDS` | 501 / 421 | `elefante` (`e-le-fan-te`) preservada solo oral por `fan` | Oral / apoyo |
| `DECODABLE_WORDS` / `ACTIVE_DECODABLE_WORDS` | 500 / 420 | **500/500** `decodable === true` y `requiredFamilies` exactas (`0` discrepancias) | `lectura_autonoma` |
| `DECODABLE_PHRASES` — guiadas (`GUIDED_SENTENCE_SYLLABLES`) | **284** | **284/284** `decodable === true`, `0` familias faltantes; `getControlledPhrasePool` y `getGuidedSentences` verifican el texto real | `lectura_autonoma` (cuando cada sílaba tiene ≥ 2 aciertos autónomos y ≥ 70 %) |
| `DECODABLE_PHRASES` — clásicas decodificables | **9** | `decodable === true`, `requiredFamilies` corregidas 1:1 (`0` faltantes) | `lectura_autonoma` / acompañada según modo |
| `DECODABLE_PHRASES` — clásicas con sílabas futuras | **18** | `requiredFamilies` corregidas 1:1; `resolvePhraseReadingMode` degrada `read_comprehend` → **`listen_comprehend`** | `comprension_oral` / `lectura_acompanada` (jamás lectura autónoma silenciosa) |
| `INTERACTIVE_STORIES` | **16** (45 págs.) | **16/16** contienen sílabas fuera de las 100 enseñadas (`STORY_READING_INFO`) | `comprension_oral` (niveles 1–8) y `lectura_acompanada` (niveles 9–15) |
| `ADVENTURE_LEVELS` | **165** (`11×15`) | 100 % con `readingModality` explícita en áreas lectoras; `0` cuentos etiquetados como `lectura_autonoma` | Según área/nivel |

---

## 6. Siguiente paso fuera de Fase 4
- **Fase 5 (`F5.1`–`F5.12`):** auditoría y corrección por familia de actividades (incl. frases en `sentenceExpansion.ts`, `"Dame mi pomo."`, `"lava la copa"`, cuentos, escritura, memorama, matemáticas, lógica y textos UI) + creación de `LEA_CATALOGO_DE_ACTIVIDADES.md`.
- **Fase 8 (`F8.1`–`F8.5`):** auditoría integral de audio y generación de los 8 entregables oficiales para Muse (incluyendo las 3 banderas `nn`, `w`, `y` y los 2 `extra_*` históricos de `mono`/`silabas`).
