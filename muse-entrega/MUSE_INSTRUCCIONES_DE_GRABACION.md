# LEA — Instrucciones Oficiales de Grabación para Muse (`es-MX`)

> **Fase:** Fase 8 (`F8.1`–`F8.5`) · **Fecha:** 2026-12-21  
> **Estándar lingüístico:** Español mexicano (`es-MX`) natural, infantil, cálido y sin exageraciones fonéticas.  
> **Regla de oro:** **NO sobrescribir ni eliminar** los `1,260` MP3 originales (`630` por voz en `manifest.json`) ni los `3,467` MP3 por voz del lote 2. Todo archivo regenerado usa nombre versionado (`*_v2.mp3` o nuevo hash `extra_*.mp3`).

---

## 1. Voces oficiales (únicamente dos)

| Voz LEA (`voiceId`) | ID en Muse | Carpeta destino | Archivos actuales | Tamaño actual |
|---|---|---|---|---|
| `femenina-natural` | `avocado_v2:vdc_11859_es_mx` | `public/audio/femenina-natural/` | `4,097` MP3 | `180.71 MB` (`189,484,054` B) |
| `masculina` | `avocado_v2:vdc_NOID15_es_mx` | `public/audio/masculina/` | `4,097` MP3 | `173.12 MB` (`181,533,798` B) |

- **No** usar voces infantiles artificiales (ni subir el pitch de voces adultas).
- **No** sustituir Muse por TTS del navegador ni otros generadores de voz.

---

## 2. Resumen exacto de trabajo pendiente (sin duplicados)

| Lote / CSV | Voz | Cantidad MP3 | Prioridades |
|---|---|---:|---|
| [lotes-femenina/MUSE_FEMENINA_REGENERAR.csv](lotes-femenina/MUSE_FEMENINA_REGENERAR.csv) | `femenina-natural` | **`8`** | `P0`: `3` · `P1`: `5` |
| [lotes-femenina/MUSE_FEMENINA_NUEVOS.csv](lotes-femenina/MUSE_FEMENINA_NUEVOS.csv) | `femenina-natural` | **`114`** | `P0`: `1` · `P1`: `42` · `P2`: `65` · `P3`: `6` |
| [lotes-masculina/MUSE_MASCULINA_REGENERAR.csv](lotes-masculina/MUSE_MASCULINA_REGENERAR.csv) | `masculina` | **`8`** | `P0`: `3` · `P1`: `5` |
| [lotes-masculina/MUSE_MASCULINA_NUEVOS.csv](lotes-masculina/MUSE_MASCULINA_NUEVOS.csv) | `masculina` | **`114`** | `P0`: `1` · `P1`: `42` · `P2`: `65` · `P3`: `6` |
| **Total efectivo a grabar** | **Ambas voces** | **`122` por voz (`244` totales)** | **`P0`: `4` · `P1`: `47` · `P2`: `65` · `P3`: `6` (por voz)** |

Archivos consolidados y de control:
- [MUSE_AUDIO_NUEVOS.csv](MUSE_AUDIO_NUEVOS.csv) (`114` filas)
- [MUSE_AUDIO_REGENERAR.csv](MUSE_AUDIO_REGENERAR.csv) (`8` filas)
- [MUSE_AUDIO_CONSERVAR.csv](MUSE_AUDIO_CONSERVAR.csv) (`3,583` filas: `3,573` `CONSERVAR` + `10` `REUTILIZAR`)
- [MUSE_AUDIO_RETIRAR.csv](MUSE_AUDIO_RETIRAR.csv) (`331` filas preservadas en disco)
- [MUSE_AUDIO_REVISION_PENDIENTE.csv](MUSE_AUDIO_REVISION_PENDIENTE.csv) (`175` filas para escucha humana dirigida)
- [MUSE_AUDIO_MANIFEST.json](MUSE_AUDIO_MANIFEST.json) (resumen auditable y paridad)

---

## 3. Orden recomendado de generación

1. **`P0_critica` (`4` clips por voz / `8` totales):**
   - `story_mono_mapa_p2_v2.mp3` — `"En la isla encuentra un melón y una piña."` (alinea narración con opción `"El melón"`).
   - `extra_37117591.mp3` — `"¿A dónde viaja primero el gato astronauta?"` (sustituye error astronómico *"planeta"*).
   - `extra_8817d11a.mp3` — `"Toca la figura que es una estrella."` (sustituye *"un estrella"*).
   - `extra_a173f550.mp3` — `"¿Cuál de estos pertenece al grupo de Lugares?"` (desbloquea `lugares_extra` en cuarentena §40).
2. **`P1_alta` (`47` clips por voz / `94` totales):**
   - `5` clips de `Yoyo` (llana mexicana `/ˈʝo.ʝo/`, sustituyendo aguda *"Yoyó"*): `abc_y_v2.mp3`, `sel_y_v2.mp3`, `extra_e5f9b685.mp3`, `extra_8ecef39e.mp3`, `phono_practice_count_oral_yoyo_v2.mp3`.
   - `33` palabras `es-MX` aprobadas (`word_<id>.mp3`; `ocho_vocab` **no** se graba porque reutiliza `num_8.mp3`).
   - `9` instrucciones dedicadas (pista de trazo, laberinto, `SentenceComposer` ×4 y `WritingWordsGame` ×3).
3. **`P2_media` (`65` clips por voz / `130` totales):**
   - `2` intros de secciones renombradas (`Familias silábicas`, `Palabras y frases`).
   - `2` consignas explícitas sonido vs grafía (§12).
   - `27` nombres oficiales aislados de letras (`letter_name_<key>.mp3`).
   - `34` conteos silábicos para los reemplazos `es-MX` (`phono_practice_count_<id>.mp3`, incluyendo palabras de 1–5 sílabas admitidas por `practicePhonology.ts`).
4. **`P3_baja` (`6` clips por voz / `12` totales, opcionales):**
   - `hielo_r4` (`muñeco de nieve`) y `reinoDragones_r1..r5` (los `r6..r10` ya existen en disco y **no** se incluyen).

---

## 4. Pautas prosódicas por categoría (`es-MX`)

- **Tono general:** adulto juvenil cálido, alegre y tranquilo, pensado para una niña mexicana de 6 años (velocidad natural ~`0.94×`–`1.0×`, sin robotización ni gritos).
- **Equivalencias mexicanas obligatorias (NO exagerar ni diferenciar artificialmente):**
  - `B` y `V`: ambas suenan `/b/` natural.
  - `S`, `C` (`ce/ci`) y `Z`: seseo mexicano natural `/s/`.
  - `LL` y `Y` consonántica: yeísmo mexicano natural `/ʝ/`.
  - `H`: siempre muda (salvo en dígrafo `CH` `/tʃ/`).
  - `Ñ`: sonido nasal palatal `/ɲ/` claro (nunca confundir con `N`).
  - `GÜE / GÜI`: pronunciar la `u` (`pingüino`); en `GUE / GUI`: `u` muda (`guerrero`).
- **Nombres oficiales de letras (`letter_name_<key>.mp3`):** leer **únicamente** el nombre oficial (`a`, `be`, `ce`, `de`, `e`, `efe`, `ge`, `hache`, `i`, `jota`, `ka`, `ele`, `eme`, `ene`, `eñe`, `o`, `pe`, `cu`, `erre`, `ese`, `te`, `u`, `uve`, `doble u`, `equis`, `ye`, `zeta`), sin añadir *"de..."* ni deletrear.
- **Palabras aisladas (`word_<id>.mp3`):** pronunciar de corrido con dicción limpia `es-MX`, **sin** silabear artificialmente. Atención especial: **`Yoyo`** llana (`YO-yo`), **`chícharo`** esdrújula (`CHÍ-cha-ro`), **`meñique`** (`me-ÑI-que`), **`ajonjolí`** (`a-jon-jo-LÍ`).
- **Preguntas de conteo silábico (`phono_practice_count_*.mp3`):** ritmo lento y amable, pero pronunciar la palabra objetivo **fluida** (no separarla en sílabas, para no regalar la respuesta).
- **Instrucciones y cuentos:** pausas naturales en puntuación, entonación interrogativa amable en preguntas y cero matiz punitivo.
- **Formato técnico:** MP3 válido (`44.1 kHz` o `24 kHz`, mono recomendado, volumen normalizado, sin recortes al inicio ni silencio excesivo al final, tamaño esperado > `2,500` B).

---

## 5. Checklist de escucha humana dirigida (`175` archivos activos)

Antes de aprobar definitivamente el paquete completo, escuchar ambas voces de [MUSE_AUDIO_REVISION_PENDIENTE.csv](MUSE_AUDIO_REVISION_PENDIENTE.csv):
- **Prioridad `P1_alta` (`26` archivos):**
  - `word_masa.mp3` (anomalía binaria: femenina `33,534` B vs masculina `87,678` B, ratio **`2.61×`**).
  - `Ñ`: `abc_nn.mp3`, `sel_nn.mp3` y clip de `"Ñandú"` (`revisar_fase8_nandu_frecuencia`).
  - `W`: `abc_w.mp3`, `sel_w.mp3` y clip de `"Waffle"` (`revisar_fase8_waffle_prestamo`).
  - Sílabas sensibles (`ce/ci`, `ge/gi`, `gue/gui`, `que/qui`, `z`, `v`, `h`, `ll`, `ñ`, `x`, `r`).
- **Prioridad `P2_media` (`149` archivos):** resto de `abc_*`/`sel_*`, resto de `sil_*`, números clave (`num_0`, `num_1`, `num_16`, `num_22`, `num_23`, `num_26`, `num_100`), mexicanismos, hiatos, diéresis, préstamos y pares homógrafos (`word_uno.mp3` vs `num_1.mp3`, `word_nu_animal.mp3` vs `sil_nnu.mp3`).

---

## 6. Procedimiento exacto de integración (cuando el propietario entregue los MP3)

1. Copiar **únicamente** los MP3 nuevos/versionados con nombre exacto en `public/audio/femenina-natural/` y `public/audio/masculina/` (**nunca** borrar ni sobrescribir archivos existentes).
2. Ejecutar `node scripts/sync-muse-manifest.mjs` (valida paridad exacta entre ambas voces y que ningún archivo anterior se haya eliminado).
3. Actualizar en `src/audio/voiceCatalog.ts` los nombres de caché de `lea-voice-femenina-v3` / `lea-voice-masculina-v3` a **`lea-voice-femenina-v4` / `lea-voice-masculina-v4`** y añadir `'lea-voice-femenina-v3'`, `'lea-voice-masculina-v3'` a `LEGACY_VOICE_CACHE_NAMES` para purgar cachés viejas sin tocar el progreso del usuario.
4. Enlazar los `*_v2.mp3` en `curriculum.ts` (activar `Yoyo`), `stories.ts` (`story_mono_mapa_p2_v2.mp3` + `"melón"`), `vocabularyPolicy.ts` (promover los `34` reemplazos `es-MX` una vez validados visual y auditivamente) y `exerciseGenerator.ts` (levantar cuarentena de `lugares_extra` tras integrar `extra_a173f550.mp3`).
5. Ejecutar `npm run lint`, `npm test`, `npm run build`, `npx tsx scripts/export-muse-package.ts` y validación auditiva humana real de las muestras integradas.
