# LEA — Estándar Lingüístico Oficial del Español Mexicano (`es-MX`)

> **Versión:** 1.0 (Fase 1 — Fundamentos lingüísticos)
> **Fecha:** 2026-12-19 (UTC 2026-12-20)
> **Plan rector:** [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md)
> **Documento complementario:** [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md)
> **Estado:** Vigente como norma editorial, técnica y curricular para las Fases 2–10. No implica que `src/` ni los audios hayan sido ya modificados.

---

## 1. Propósito, público y estándar oficial (`es-MX`)

LEA adopta formalmente el **español mexicano (`es-MX`)** como estándar lingüístico único en toda la aplicación.

- **Público objetivo principal:** una niña mexicana de 6 años que está aprendiendo a leer, escribir y contar (rango amplio: 4 a 8 años).
- **Perfil del registro:** natural para México, comprensible en las distintas regiones del país (panregional mexicano), cotidiano, infantil, claro, fácil de pronunciar, y gramatical y ortográficamente correcto.
- **Lo que se evita:**
  - Regionalismos innecesarios de España, Centroamérica o Sudamérica cuando exista una alternativa de uso general en México. (No se califican como «incorrectas» otras variedades del español; simplemente se adecua el vocabulario al contexto del público objetivo.)
  - Modismos mexicanos excesivamente locales, jerga adulta, lenguaje vulgar o voces poco frecuentes presentadas como si la niña ya las conociera.
- **Alcance total (no solo etiqueta `lang="es-MX"`):** palabras educativas, instrucciones, preguntas, respuestas, distractores, oraciones, cuentos, mensajes motivacionales, nombres de actividades, menús, ajustes, recompensas, tutoriales, mensajes de error, textos dirigidos a madres/padres/tutores y guiones exclusivamente de audio.

---

## 2. Fuentes normativas y de referencia consultadas

### 2.1. Fuentes normativas y lexicográficas
| Fuente | Uso en LEA | Estado de consulta en Fase 1 |
|---|---|---|
| **RAE y ASALE**, *Ortografía de la lengua española* (2010) | Abecedario oficial de 27 letras, exclusión de `ch` y `ll` como letras (dígrafos), nombres recomendados de las letras, reglas de tilde (incluidas mayúsculas), eliminación de tilde en monosílabos ortográficos (`guion`, etc.), diéresis (`ü`), signos de puntuación. | Verificado mediante referencias secundarias concordantes en búsqueda web (acceso directo a `rae.es` no disponible en este entorno). |
| **RAE y ASALE**, *Diccionario panhispánico de dudas* (DPD, 2005 / rev.) y *Diccionario de la lengua española* (DLE) | `b`/`v` como mismo fonema `/b/`, seseo y yeísmo, grafía `yoyo` en una palabra sin guion, tilde en hiatos/diptongos, reglas generales de acentuación y uso de `x`. | Verificado mediante referencias concordantes y FundéuRAE (`yoyo / yoyó`). |
| **ASALE**, *Diccionario de americanismos* (DAMER, 2010, `asale.org/damer`) | Uso geográfico en México (`Mx`) verificado directamente para: **`gis`**, **`trapeador`**, **`chamarra`**, **`yoyo`** (sin tilde para el juguete en `Mx`), **`papalote`**, **`chícharo`**, **`chupón`**, **`ajonjolí`** (locución `Mx`). | **Verificado directamente en resultados de `asale.org/damer`.** |
| **El Colegio de México**, *Diccionario del Español de México* (DEM, versión en línea 2024: 35,407 vocablos / 78,602 acepciones) | Referencia descriptiva principal del léxico vigente en México (`papalote`, marcas de uso, préstamos integrados). | Verificado mediante reseña académica de *SciELO México* (2024+) y citas sobre `papalote` / `soda` / `refresco`. Acceso directo a `dem.colmex.mx` no respondió a búsqueda `site:`. |
| **Academia Mexicana de la Lengua (AML)** y bibliografía de español mexicano | Particularidades de `x` y `tl` en México (citados en Isabel Velázquez, «Con X de México», *Hipertexto* 17, 2013, con referencias a Juan M. Lope Blanch). | Referencia secundaria verificada para los valores `/ks/`, `/s/`, `/x/`, `/ʃ/` de `x` en México. |

### 2.2. Fuentes pedagógicas y curriculares (México)
- **SEP**, *Plan de Estudio para la educación preescolar, primaria y secundaria 2022* (Acuerdo 14/08/22, DOF 19/08/2022).
- **SEP**, *Programa Sintético de la Fase 2 (Preescolar)*, Campo formativo **Lenguajes** (Acuerdo 08/08/23, ed. 2024 / 2025).
- **SEP**, *Programa Sintético de la Fase 3 (1.º y 2.º de primaria)*, Campo formativo **Lenguajes** (Acuerdo 08/08/23, primera edición 2024): 26 contenidos, 76 PDA en 1.º y 73 PDA en 2.º verificados en consulta.
- **SEP**, *La enseñanza y el aprendizaje de la lectura y la escritura (Primaria Fase 3)* (Subsecretaría de Educación Básica, junio 2024), que cita a Margarita Gómez Palacio (1995), Delia Lerner (2001) y María Laura Galaburri (2008).
- **Nota de honestidad documental:** cualquier entrada específica de `dem.colmex.mx` o `rae.es/dpd` que requiera comprobación literal en las Fases 2–5 deberá marcarse como «pendiente de consulta directa del propietario» cuando no sea accesible desde la VM.

---

## 3. Política de adaptación léxica `es-MX`

### 3.1. Tabla de equivalencias mexicanas de referencia
Esta tabla orienta la revisión de la **Fase 2** (no autoriza reemplazos automáticos con buscar y reemplazar):

| Término actual / poco natural en México | Alternativa preferente en `es-MX` | Sustento / condición de uso |
|---|---|---|
| `nevera` | **`refrigerador`** | Uso general en México (también *refri* coloquial; preferir la forma plena `refrigerador` en banco escolar). |
| `guisante` | **`chícharo`** | Verificado en DAMER (`Mx, Ni, Cu`). |
| `chupete` | **`chupón`** | Verificado en DAMER (`Mx...`: objeto de goma para bebés). |
| `banana` | **`plátano`** | Uso general en México (`banana` solo se entiende secundariamente). |
| `batido` | **`licuado`** | Preferente en México para bebida de fruta/leche (salvo si el dibujo muestra específicamente malteada). |
| `mopa` | **`trapeador`** | Verificado en DAMER (`Mx...`). |
| `valija` | **`maleta`** | Uso cotidiano mexicano. |
| `cometa` *(juguete)* | **`papalote`** | Verificado en DAMER (`Mx...`, del náhuatl *papalotl*). **Si es cuerpo celeste**, se conserva **`cometa`**. |
| `coche` | **`carro`** o **`auto`** | En México `carro` es más coloquial y panregional; `auto` es válido y corto. Comprobar coherencia con sílabas y audio. |
| `chaqueta` | **`chamarra`** | Verificado en DAMER (`Mx...`: prenda de vestir exterior). |
| `sésamo` | **`ajonjolí`** | Uso general en México para la semilla culinaria. |
| `bañera` | **`tina`** | Uso general en México (`tina` de baño). |
| `tiza` | **`gis`** | Verificado en DAMER (`Mx`: «Tiza, arcilla terrosa blanca que se usa para escribir en pizarras»). |
| `soda` | **`refresco`** | Uso panregional en México (`soda` aparece regionalmente en el norte; `refresco` es estándar escolar y general). |
| `seta` | **`hongo`** o **`champiñón`** | Elegir según la ilustración real (silvestre vs comestible). |
| `nata` | **`crema`** | En México *crema* es el lácteo de uso cotidiano. |
| `yoyó` *(juguete)* | **`yoyo`** | Verificado en DAMER (`Mx...`, llana sin tilde) y FundéuRAE (en una palabra, sin guion). |

### 3.2. Regla estricta contra sustituciones mecánicas (casos borde)
Antes de cambiar cualquier palabra en la Fase 2 se deben revisar **significado exacto, ilustración (`artKey`), segmentación silábica, nivel curricular, oraciones, escritura, cuentos, audio e ID histórico**:

1. **`pupusa` ≠ `gordita`:** son alimentos distintos; además, sustituir `pupusa` por `gordita` elimina un ejemplo de la sílaba `pu`. En Fase 2 deberá elegirse un vocablo mexicano infantil real con `pu` (conservando el ID histórico si procede o relegando el registro previo sin reutilizar el ID para un concepto distinto).
2. **`enchufe` / `contacto` / `clavija`:** en México designan piezas distintas de una instalación eléctrica (`contacto` = toma en la pared; `clavija` = pieza con patitas del aparato; `enchufe` puede resultar poco natural o ambiguo). Decidir **solo tras inspeccionar el SVG real** en Fase 2/6.
3. **`cometa` (juguete vs astro):** el vocablo `cometa` es válido en español mexicano cuando designa el cuerpo celeste con cola luminosa; **no** es preferente para el juguete de papel/hilo (`papalote`). Nunca mezclar término e ilustración.
4. **`papa` vs `papá`:** par mínimo por acentuación (`papa` = tubérculo, llana sin tilde; `papá` = padre, aguda con tilde). Nunca unificar ambos significados.
5. **`waffle` / `wafle` / `W`:** `waffle` es préstamo anglicado frecuente en México en el desayuno infantil (tier 5). En Fase 2 (Lote V01) se evaluará si se conserva como préstamo explicado (junto con `kiwi` u otra opción) y cómo se adapta ortográficamente sin forzar palabras artificiales.
6. **Préstamos y vocablos poco frecuentes (`botijo`, `joropo`, `chopo`, `guedeja`, `guiñapo`, `jabato`, `dínamo`, `voluta`, `brocado`, `ribete`, `bípedo`, `plisado`, `babucha`, `batea`, `pote`, `silo`, `farola`, `rulo`):** no deben tratarse como vocabulario básico conocido; en Fase 2 se clasificarán individualmente para sustituir o relegar fuera del banco activo infantil.

---

## 4. Taxonomía lingüística diferenciada (contrato técnico para Fase 3)

El motor lingüístico centralizado de la **Fase 3** (`src/engine/linguisticsEsMx.ts` o equivalente) **tiene prohibido** usar un solo normalizador para fines distintos. Deberá distinguir operativamente estos **16 conceptos**:

1. **Letra:** cada uno de los 27 signos simples del abecedario español (`a–z`, incluida `ñ`).
2. **Nombre de la letra:** denominación alfabética estándar (`be`, `ce`, `efe`, `hache`, `uve`, `ye`, `zeta`, etc.). **No es su sonido ni una sílaba.**
3. **Grafema:** unidad gráfica mínima distintiva (incluye letras simples y, en el plano de correspondencia con fonemas, los dígrafos).
4. **Fonema:** unidad sonora distintiva abstracta en `es-MX` (`/b/`, `/s/`, `/k/`, `/x/`, `/g/`, `/ʝ/`, `/tʃ/`, `/ɲ/`, `/ɾ/`, `/r/`, etc.).
5. **Dígrafo:** secuencia de **dos letras** que representa **un solo fonema**: `ch`, `ll`, `rr`, `qu` (ante `e, i`), `gu` (ante `e, i` sin diéresis).
6. **Sonido inicial:** primer fonema pronunciado de una palabra (ej. en `helado`, `/e/`, **no** `/h/`; en `zapato`, `/s/`).
7. **Sílaba oral:** primera u otra unidad rítmico-fonológica pronunciada (ej. `ba` y `va` comparten sílaba oral `/ba/`; `ce` y `se` comparten `/se/`).
8. **Sílaba escrita:** unidad ortográfica separada según reglas reales de división silábica (ej. `ba ≠ va`, `ce ≠ se`, `que ≠ ke`).
9. **Palabra:** unidad léxica con significado completo y ortografía convencional (incluye tildes, diéresis y `ñ`).
10. **Acento prosódico:** mayor fuerza de voz en una sílaba de la palabra (todas las palabras tónicas lo tienen, lleven tilde o no).
11. **Tilde:** acento gráfico (`´`) sobre vocal tónica según reglas ortográficas (y virgulilla de la `ñ`, que es parte constitutiva de otra letra, no tilde acentual).
12. **Diéresis (`ü`):** signo diacrítico obligatorio en `güe`, `güi` para indicar que la `u` se pronuncia.
13. **Rima:** coincidencia sonora desde la **vocal tónica** hasta el final de la palabra. Distinguir:
    - *Rima consonante:* coinciden vocales y consonantes desde la vocal tónica (ej. `gato / pato`, `mesa / fresa`, `bota / gota`, `luna / cuna`).
    - *Rima asonante:* coinciden solo las vocales desde la vocal tónica (ej. `casa / rama`, `perro / cielo`).
14. **Segmentación silábica real:** división en sílabas completas respetando diptongos, triptongos, hiatos, dígrafos indivisibles y grupos consonánticos inseparables.
15. **Comprensión oral:** entender palabras, instrucciones, oraciones o cuentos escuchados, aunque contengan grafías todavía no enseñadas para lectura autónoma.
16. **Decodificación escrita / Reconocimiento ortográfico:** leer por sí misma palabras cuyas grafías y sílabas ya fueron enseñadas (`DECODABLE_WORDS`), o distinguir la grafía exacta de una palabra a partir de estímulo visual y contexto.

---

## 5. Abecedario oficial del español (27 letras)

Según la *Ortografía de la lengua española* (RAE/ASALE, 2010), el abecedario español tiene **exactamente 27 letras**. **`ch` y `ll` no son letras del abecedario**; se enseñan como **dígrafos** junto con `rr`, `qu` y `gu`.

| Letra | Nombre recomendado RAE/ASALE (2010) | Fonema(s) en `es-MX` | Nota didáctica / uso en México |
|---|---|---|---|
| A, a | a | `/a/` | Vocal abierta. |
| B, b | be | `/b/` | Mismo fonema que `v`. En México no usar «be grande» como único nombre oficial; puede aclararse para adultos si surge duda. |
| C, c | ce | `/k/` (`ca, co, cu`), `/s/` (`ce, ci`) | Seseo mexicano ante `e, i`. **Dos sonidos distintos**: explicitar progresivamente. |
| D, d | de | `/d/` | Alófonos oclusivo/aproximante; un solo fonema. |
| E, e | e | `/e/` | Vocal media anterior. |
| F, f | efe | `/f/` | Un sonido constante. |
| G, g | ge | `/g/` (`ga, go, gu, gue, gui, güe, güi`), `/x/` (`ge, gi`) | **Dos sonidos distintos** + `u` muda en `gue/gui` y `u` sonora en `güe/güi`. |
| H, h | hache | Ø (muda) | Normalmente sin sonido (excepción en algunos préstamos extranjeros no básicos). |
| I, i | i | `/i/` | Vocal cerrada anterior (distinguir luego de `y` vocálica). |
| J, j | jota | `/x/` | Mismo fonema que `ge, gi`. |
| K, k | ka | `/k/` | Préstamos y palabras internacionales (`koala`, `kilo`). |
| L, l | ele | `/l/` | No confundir con el dígrafo `ll`. |
| M, m | eme | `/m/` | Continua, útil en etapas iniciales. |
| N, n | ene | `/n/` | **Estrictamente distinta de `ñ`.** |
| Ñ, ñ | eñe | `/ɲ/` | Letra propia del español; nunca equivalente a `n`. |
| O, o | o | `/o/` | Vocal media posterior. |
| P, p | pe | `/p/` | Oclusiva sorda. |
| Q, q | cu | `/k/` (en dígrafo `qu` + `e, i`) | En español estándar aparece en `que, qui` con `u` muda. |
| R, r | erre | `/ɾ/` (simple), `/r/` (múltiple) | Único nombre oficial válido hoy: `erre`. Fuerte al inicio y tras `l, n, s`. |
| S, s | ese | `/s/` | Continua; comparte fonema con `z` y `ce/ci` en México. |
| T, t | te | `/t/` | Oclusiva sorda. |
| U, u | u | `/u/` (o muda en `que/qui/gue/gui`) | Vocal cerrada posterior; `ü` lleva diéresis cuando suena tras `g`. |
| V, v | uve | `/b/` | Mismo fonema que `b`. Nombre recomendado: `uve` (no inventar pronunciación labiodental). |
| W, w | uve doble | `/w/` o `/b/` (préstamos) | RAE prefiere `uve doble`; en escuelas de México se oye mucho `doble u` (aclarar sin confundir). |
| X, x | equis | `/ks/`, `/s/`, `/x/`, `/ʃ/` | En México es clave por identidad cultural (`México`, `Oaxaca`, `Xochimilco`, `taxi`, `xilófono`). |
| Y, y | ye | `/ʝ/` (consonante), `/i/` (vocal/conjunción) | Nombre recomendado: `ye` (también conocida como «i griega» en uso escolar). Yeísmo con `ll`. |
| Z, z | zeta | `/s/` | Único nombre oficial válido: `zeta`. Seseo mexicano (mismo fonema que `s` y `ce/ci`). |

**Pendientes detectados en `ALPHABET` (`src/data/curriculum.ts:94-122`) para decidir en Fases 2 y 4.2:**
- `Ñ/ñ`: `Ñandú` (ave poco familiar en México; evaluar `ñu`, `niño`, `piña` como palabra modelo o sílaba destacada con claridad).
- `W/w`: `Waffle` (préstamo; revisar en Lote V01).
- `Y/y`: `Yoyó` → corregir a **`Yoyo`** (sin tilde, uso mexicano/DAMER) en Fase 2/4.2.
- `V/v` y `Z/z`: pistas actuales vagas (`"suena como vaca"`, `"suena como zapato"`); deben explicar honestamente que `v` suena igual que `b` y `z` suena igual que `s` en México, sin inventar sonidos distintos.
- `C`, `G`, `X`: ampliar explicaciones progresivas de sus múltiples sonidos.

---

## 6. Equivalencias fonéticas, casos especiales y segmentación silábica (`es-MX`)

### 6.1. Matriz de correspondencias del español mexicano
| Familia | Correspondencias | Regla fonológica (`es-MX`) | Regla ortográfica | Prohibición pedagógica |
|---|---|---|---|---|
| **B / V** | `ba/va`, `be/ve`, `bi/vi`, `bo/vo`, `bu/vu` | Mismo fonema `/b/` (betacismo estándar del español). | Grafías distintas, no intercambiables. | **Prohibido** inventar una `v` labiodental artificial o pedir elegir entre `b` y `v` solo por oído. |
| **S / C / Z** | `sa/za`, `se/ce`, `si/ci`, `so/zo`, `su/zu` | Mismo fonema `/s/` (**seseo mexicano**). | Grafías distintas (`s`, `c` ante `e,i`, `z`). | **Prohibido** enseñar una distinción interdental `/θ/` artificial para México o penalizar `s/z/c` en escucha pura. |
| **C / Q / K** | `ca/ka`, `co/ko`, `cu/ku`, `que/ke`, `qui/ki` | Mismo fonema `/k/`. | `c` ante `a,o,u`; dígrafo `qu` ante `e,i`; `k` en palabras léxicas específicas (`koala`, `kilo`). | **Prohibido** aceptar o mostrar grafías inventadas (`ke`, `ki` por `que/qui`, `qa/qe`). |
| **G / J** | `ga/go/gu` vs `ge/gi` vs `ja/je/ji/jo/ju` | `ga,go,gu` = `/g/`; `ge,gi` = `/x/` (igual que `j`). | `g` o `j` según palabra; grafía fija. | **Prohibido** mezclar `/g/` suave con `/x/` fuerte o pedir elegir `g/j` ante `e,i` solo de oído. |
| **GU / GÜ** | `gue/gui` vs `güe/güi` | En `gue/gui` la `u` es muda (`/ge/, /gi/`); en `güe/güi` la `u` suena (`/gwe/, /gwi/`). | Diéresis obligatoria en `ü` (`pingüino`, `cigüeña`, `agüita`). | **Prohibido** eliminar la diéresis al mostrar modelos o al evaluar ortografía estricta. |
| **LL / Y** | `lla/ya`, `lle/ye`, `lli/yi`, `llo/yo`, `llu/yu`; `y` final / conjunción | **Yeísmo** mexicano: `/ʝ/` equivalente entre `ll` y `y` consonántica; `/i/` en `y`, `rey`, `buey`. | Grafías distintas (`ll` dígrafo, `y` letra). | **Prohibido** forzar distinción palatal `/ʎ/` vs `/ʝ/` o tratar `y` conjunción como consonante inicial. |
| **R / RR** | `r` inicial, tras `l/n/s`, `rr` intervocálica vs `r` simple intervocálica/coda | Vibrante múltiple `/r/` (`ratón`, `perro`, `enredo`) vs simple `/ɾ/` (`pera`, `caro`). | `rr` solo entre vocales; **nunca** al inicio ni tras `l, n, s`. | **Prohibido** partir el dígrafo `rr` entre sílabas (`pe-rro`, nunca `per-ro`). |
| **H / CH** | `ha, he, hi, ho, hu` vs `cha, che, chi, cho, chu` | `h` muda (sonido inicial = vocal siguiente). `ch` = dígrafo único `/tʃ/`. | `h` obligatoria en escritura; `ch` indivisible (`le-che`). | **Prohibido** agrupar `helado` bajo un sonido consonántico `/h/` o contar `ch` como dos sonidos. |
| **Ñ** | `ña, ñe, ñi, ño, ñu` | Fonema nasal palatal `/ɲ/`. | Letra propia `ñ`; **nunca** `n`. | **Prohibido** hacer `ñ → n` en normalización de escritura u ortografía. |
| **X** | Posición y origen léxico | Catálogo curado de 4 valores en México: `/ks/` (`taxi`, `examen`), `/s/` (`xilófono`), `/x/` (`México`, `Oaxaca`, `Jimena/Ximena`), `/ʃ/` (`Xochimilco`, `Xola`). | Mantener siempre `x` (en México `México` se escribe con `x`, nunca sustituir por `j`). | **Prohibido** asignar una sola regla regex global a la `x`. |
| **W / K** | Préstamos y voces internacionales | `w` = `/w/` (`kiwi`, `waffle`) o `/b/` (nombres germánicos); `k` = `/k/`. | Conservar ortografía vigente en DLE/DEM. | **Prohibido** enseñar palabras artificiales o extranjerismos raros en etapas iniciales. |
| **Diptongos, triptongos, hiatos** | Vocales abiertas (`a, e, o`) y cerradas (`i, u`) | Diptongo: vocal abierta + cerrada átona (`ai-re`, `puer-ta`), cerrada + abierta (`ca-mión`, `hue-vo`) o dos cerradas distintas (`cui-da-do`). Hiato: dos abiertas (`le-ón`), dos iguales (`cre-er`) o cerrada tónica + abierta (`pa-ís`, `rí-o`). | Tilde obligatoria en hiato acentual (`pa-ís`, `rí-o`). | **Prohibido** romper diptongos (`puer-ta`, no `pu-er-ta`) o unir hiatos (`pa-ís`, no `pais`). |
| **Grupos consonánticos y `tl`** | `pl, pr, bl, br, cl, cr, fl, fr, gl, gr, tr, dr`; `tl` | Ataques silábicos indivisibles (`CCV`). En español mexicano `tl` suele pronunciarse unido en la misma sílaba incluso en voces hispánicas (`a-tlas`, `a-tlán-ti-co`, `es-cuin-tle`), aunque la ortografía panhispánica admite ambas divisiones en interior de palabra. | Documentar decisión consistente en el catálogo curado de Fase 3. | **Prohibido** enseñar sílabas trabadas antes de consolidar `CV`. |
| **Sílabas inversas (`VC`) y cerradas (`CVC`)** | `al, el, es, en, un, sol, pan, mar, fan, quin` | Estructura rítmica real de la palabra completa. | No recortar la consonante de coda al identificar sílabas. | **Prohibido** extraer `mi` de `miel`, `el` de `elote`, `pu` de `puerta`, `fa` de `elefante` o `qui` de `quince`. |

### 6.2. Los 17 ejemplos de referencia de segmentación silábica real
| Palabra | Segmentación verificada | Fenómeno clave |
|---|---|---|
| `mesa` | `me-sa` | Sílabas `CV` simples |
| `pelota` | `pe-lo-ta` | Trisílaba `CV` |
| `queso` | `que-so` | Dígrafo `qu` indivisible (`u` muda) |
| `guitarra` | `gui-ta-rra` | Dígrafos `gu` y `rr` indivisibles |
| `perro` | `pe-rro` | Dígrafo `rr` indivisible |
| `zapato` | `za-pa-to` | Seseo mexicano; `CV` simple |
| `escuela` | `es-cue-la` | Sílaba cerrada inicial `es` + diptongo `cue` |
| `pingüino` | `pin-güi-no` | `CVC` + diéresis `güi` (diptongo sonoro) |
| `país` | `pa-ís` | Hiato acentual con tilde obligatoria |
| `río` | `rí-o` | Hiato acentual con tilde obligatoria |
| `aire` | `ai-re` | Diptongo decreciente |
| `puerta` | `puer-ta` | Diptongo creciente en sílaba cerrada `puer` |
| `miel` | `miel` | Monosílabo con diptongo (**no** contiene `mi`) |
| `elefante` | `e-le-fan-te` | Vocal inicial + cerrada interna `fan` (**no** `fa`) |
| `camión` | `ca-mión` | Diptongo creciente con tilde en aguda |
| `huevo` | `hue-vo` | `h` muda + diptongo `hue` |
| `taxi` | `ta-xi` | `x` intervocálica (`/ks/`); `x` va con la vocal siguiente |

**Prohibiciones explícitas de subcadenas falsas:**
- `miel` **NO** contiene la sílaba independiente `mi`.
- `elote` (`e-lo-te`) **NO** comienza con `el`.
- `puerta` (`puer-ta`) **NO** comienza con `pu`.
- `elefante` (`e-le-fan-te`) **NO** contiene `fa` como sílaba independiente.
- `quince` (`quin-ce`) **NO** comienza con `que` ni `qui` como sílaba completa.

---

## 7. Reglas obligatorias según el objetivo educativo

| Modalidad / objetivo | Información que recibe la niña | Comparación permitida | Regla de distractores y evaluación |
|---|---|---|---|
| **Reconocimiento auditivo puro** | Solo audio (e imagen neutra sin texto ortográfico del objetivo). | **Fonológica** (`es-MX`). | **Prohibido** enfrentar dos opciones fonéticamente equivalentes (`b/v`, `s/z/c[ei]`, `c[aou]/k`, `qu/k`, `ll/y`, `g[ei]/j`) si solo una se acepta. Si ambas son válidas por oído, regenerar el ejercicio o aceptar ambas. Nunca registrar error ortográfico. |
| **Conciencia fonológica** | Consigna explícita de sonido: *«¿Cuál empieza con el mismo sonido que…?»*. | **Fonológica** (`fonema` inicial o `sílaba oral` inicial, sin confundirlos). | Distinguir fonema inicial (`/m/` en *mono* y *mesa*) de sílaba oral inicial (`/ma/` en *mano* y *mapa*). Si dos grafías suenan igual (`b/v`), puede explicarse al niño en etapas medias que «suenan igual aunque se escriben diferente». |
| **Reconocimiento de escritura / sílaba escrita** | Estímulo visual **claro** de la grafía/sílaba objetivo + consigna explícita: *«¿Qué palabra empieza con estas letras?»* (`BE`). | **Ortográfica estricta** (sin colapsar `v→b`, `z→s`, `qu→k`, etc.). | `vela` **NO** equivale ortográficamente a `BE`. No mezclar equivalencias fonéticas en actividades que muestran o piden identificar letras escritas. |
| **Ortografía contextualizada** | Palabra conocida, modelo escrito previo, ilustración y contexto significativo. | **Ortográfica estricta** (incl. `b/v`, `c/s/z`, `g/j`, `h`, `ñ`, `ü` y tildes objetivo). | Introducir mediante reconocimiento y recuperación de la escritura, **nunca** exigiendo adivinar solo por oído una grafía no distinguible fonéticamente. |

**Aplicación directa al hallazgo crítico de Fase 0 (`src/data/practicePhonology.ts:16-42`):**
- De los 447 ejercicios `initialSound`, los **3** `phoneme_{m,s,l}` (consigna *«¿Qué dibujo empieza con el mismo sonido que…?»*) son conceptualmente válidos como conciencia fonémica.
- Los **28** `practice_initial_*` que mezclan grafías distintas (`vela/bebé`, `vaca/banana`, `bata/vaso`, `bici/víbora`, `saca/zapato`, `cose/koala`, etc.) bajo la consigna *«¿Qué dibujo comienza con la misma sílaba que…?»* son **ambiguos/contradictorios** y deberán corregirse en las **Fases 3 y 5.3** separando comparación oral explícita vs ortográfica visual.

---

## 8. Ortografía, acentuación y política de escritura infantil

### 8.1. Ortografía obligatoria en todo texto mostrado por LEA
Toda palabra, instrucción, oración, cuento, botón y mensaje visible deberá cumplir la ortografía española vigente:
- **Tildes en minúsculas y mayúsculas:** `MAMÁ`, `PAPÁ`, `LEÓN`, `ÁRBOL`, `MÉXICO`, `CAMIÓN`, `RATÓN`, `PIÑA` (sin tilde).
- **Diéresis en mayúsculas y minúsculas:** `pingüino` / `PINGÜINO`, `cigüeña` / `CIGÜEÑA`.
- **Letra `Ñ` / `ñ`:** siempre diferenciada de `N` / `n`.
- **Signos dobles obligatorios:** `¿…?` y `¡…!`.
- **Espaciado, concordancia y puntuación** correctos en todas las oraciones.
- **Sin tilde diacrítica innecesaria post-2010** en `solo` o demostrativos (`este`, `ese`, `aquel`) salvo casos reales de ambigüedad, y sin tilde en monosílabos ortográficos (`guion`, `fue`, `vio`, `dio`).

### 8.2. Regla de validación de escritura infantil (decisión aprobada del propietario)
- **Escritura inicial guiada y temprana (tolerante a tilde):**
  - El **modelo correcto** siempre muestra la tilde (`MAMÁ`, `LEÓN`, `ÁRBOL`).
  - Omitir la tilde acentual (`´`) **no impide avanzar** en etapas iniciales; la retroalimentación muestra con amabilidad la forma completa con tilde.
  - **`Ñ` y `N` NO son intercambiables** en ningún nivel (`NIÑO ≠ NINO`, `PIÑA ≠ PINA`).
  - **`Ü` y `U` NO son intercambiables** en escritura ni ortografía (`PINGÜINO ≠ PINGUINO`).
  - En ejercicios futuros dedicados específicamente a **ortografía** o a pares mínimos con significado distinto (`papa` / `papá`), la tilde **sí** se evalúa según el objetivo.
  - Distinguir siempre un error ortográfico real de una limitación del reconocedor de trazo manual.
- **Correcciones técnicas comprometidas para Fase 3:**
  - `src/data/writingPractice.ts:7` (`normalizeWritingAnswer`): actualmente elimina tanto `\u0301` (acento agudo) como `\u0308` (diéresis). Deberá **dejar de eliminar `\u0308`** y separar claramente `compareWritingInitialTolerant` de `compareOrthographicStrict`.
  - `src/data/practiceVocabulary.ts:4516` (`normalizeSyllable`): actualmente elimina tildes `áéíóú` globalmente. Deberá sustituirse por consultas diferenciadas del módulo centralizado (preservando la tilde cuando se muestra o valida ortografía/vocal tónica).

---

## 9. Rúbrica de auditoría léxica para la Fase 2

### 9.1. Las 7 categorías obligatorias de clasificación
Cada una de las **617 palabras únicas** (más las 27 entradas de `ALPHABET`) se clasificará en `LEA_AUDITORIA_VOCABULARIO.csv` con exactamente una categoría:

1. **Vocabulario infantil prioritario:** muy frecuente y familiar para niños de 4–8 años en México; apto para lectura/escritura inicial según sus sílabas.
2. **Vocabulario infantil complementario:** conocido o fácilmente comprensible con dibujo y audio; enriquece el repertorio sin fricción.
3. **Vocabulario de ampliación progresiva:** útil para expandir léxico (6–8 años) **solo** con contexto visual y explicación oral; no asumir dominio previo.
4. **Vocabulario poco frecuente que debe relegarse:** palabras técnicas, literarias o muy raras para la edad (ej. candidatos tipo *voluta*, *guedeja*, *brocado*, *guiñapo*, *dínamo*, *ribete*); no usar en ejercicios básicos ni como distractores cotidianos.
5. **Vocabulario regional que conviene adaptar:** términos de uso preferente fuera de México o muy marcados localmente que cuentan con equivalente panregional mexicano claro (`nevera→refrigerador`, `mopa→trapeador`, `tiza→gis`, `guisante→chícharo`).
6. **Vocabulario que requiere corrección:** errores ortográficos, de tilde (`Yoyó→Yoyo`), de segmentación silábica, de concordancia, de pista o de correspondencia con ilustración.
7. **Vocabulario que debe sustituirse del banco activo:** términos ambiguos, inadecuados para la edad o sin utilidad pedagógica clara que conviene reemplazar (preservando el ID histórico sin reutilizarlo para otro concepto).

### 9.2. Los 21 campos temáticos infantiles mexicanos
`Familia` · `Casa y habitaciones` · `Escuela` · `Útiles escolares` · `Juguetes` · `Animales` · `Frutas y verduras` · `Alimentos cotidianos` · `Ropa` · `Cuerpo humano` · `Higiene` · `Naturaleza` · `Transporte` · `Oficios` · `Deportes` · `Colores` · `Formas` · `Emociones` · `Acciones cotidianas` · `Relaciones espaciales` · `Objetos de uso diario`.

### 9.3. Política para sílabas con pocos ejemplos (`vu`, `ñi`, `ñu`, `el`, `un`)
- **Prohibido** inventar palabras, forzar regionalismos ajenos o dividir mal palabras reales para cumplir cuotas.
- Cuando una sílaba tenga pocos ejemplos infantiles naturales en posición inicial:
  1. Usar palabras cotidianas donde aparezca en **posición interna o final** (siempre como sílaba completa real).
  2. Combinar reconocimiento visual, escucha aislada, burbujas y asociación contextualizada.
  3. Omitir modalidades de «dibujo que empieza con…» cuando no haya ejemplo inicial válido.
  4. Aceptar honestamente menos ejemplos y documentarlo en el reporte de cobertura.

### 9.4. Esquema de columnas de `LEA_AUDITORIA_VOCABULARIO.csv`
`id`, `banco_origen`, `palabra_actual`, `estado_ortografico`, `uso_es_mx`, `edad_adecuada`, `categoria_semantica`, `clasificacion_1_7`, `silabas_actuales`, `silabas_verificadas`, `decodificable_o_oral`, `grafias_complejas`, `homonimia_ambiguedad`, `artKey`, `ilustracion_nota`, `audio_impacto`, `accion`, `propuesta_es_mx`, `dependencias`, `lote`, `estado_revision`.

**Regla de preservación de IDs:** nunca eliminar ni reutilizar un `id` histórico para otra palabra distinta; si una entrada se retira del banco activo, conservar su registro histórico/etiqueta de uso y crear un nuevo `id` para el vocablo sustituto.

---

## 10. Criterios de pronunciación `es-MX` para Muse (referencia para Fase 8)

- **Dos voces oficiales únicamente:** `femenina-natural` y `masculina` (preservar los 1,260 MP3 originales y los 4,097 MP3/voz actuales; **no regenerar nada hasta la Fase 8**).
- **Estilo:** natural, mexicano, claro, cálido, juvenil adulto, sin robotización, pausas naturales, velocidad adecuada para niños.
- **Rigurosidad fonológica:**
  - **No** exagerar fonemas aislados hasta volverlos irreconocibles.
  - **No** inventar distinción fonética entre `b/v`, `s/z/c(e,i)` ni `ll/y`.
  - Diferenciar explícitamente en el guion: **nombre de la letra** (*«efe»*, *«hache»*, *«uve»*) vs **sonido/fonema** vs **sílaba aislada** vs **palabra completa**.
  - Respetar la acentuación natural mexicana (`yoyo` llana, `México` con `/x/`, `xilófono` con `/s/`, `taxi` con `/ks/`).
- **Control de caché:** si en una fase posterior un mismo nombre de archivo cambiara de significado, deberá versionarse o usarse un nuevo nombre para impedir que la PWA reproduzca una grabación cacheada contradictoria.
