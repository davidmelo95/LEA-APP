# LEA — Auditoría Integral del Catálogo de Audio (`Fase 8`)

> **Fecha:** 2026-12-21 · **Rama:** `feat/auditoria-linguistica-pedagogica`  
> **Estándar:** Español mexicano (`es-MX`) · **Voces oficiales:** `femenina-natural` y `masculina` (Muse)  
> **Alcance cumplido:** Auditoría estructural y binaria de `8,194` MP3 en disco, corrección de bugs reales de silencio en runtime, implementación de guardas temporales §40 y generación del paquete oficial para Muse en [muse-entrega/](muse-entrega/). **Cero MP3 generados, regenerados ni eliminados.**

---

## 1. Inventario exacto y reconciliación de origen

| Métrica | Por voz | Total (2 voces) | Verificación |
|---|---:|---:|---|
| MP3 presentes en disco | `4,097` | `8,194` | Paridad exacta `femenina-natural` ↔ `masculina` ↔ `MUSE_RECORDED_FILES` |
| Origen `orig_630` (`manifest.json`) | `630` | `1,260` | 100 % presentes e intactos byte a byte |
| Origen `lote2_3467` (`Muse Audios/LEA-audios-pendientes-Muse.json`) | `3,467` | `6,934` | `0` diferencias de texto entre lote 2 y el catálogo vigente |
| Tamaño total en disco | `180.71 MB` (fem) / `173.12 MB` (masc) | `353.83 MB` | `0` cabeceras MP3/ID3 inválidas · `0` archivos `< 2,500` B |
| Anomalía binaria de ratio (`> 2.5×`) | `1` archivo | `2` clips | **`word_masa.mp3`**: fem `33,534` B vs masc `87,678` B (`2.61×`) |
| Entradas en `buildFullAudioCatalog()` | `3,852` (`3,851` archivos únicos) | — | `2` pendientes temporales §40 (`extra_37117591.mp3`, `extra_8817d11a.mp3`) |

### Aclaración de `public/audio/pending-audio-report.json` (`2026-12-13`)
- El archivo histórico reportaba `630` MP3 por voz frente a `631` entradas de catálogo porque **`hello.mp3` se comparte** entre `instrucciones/hello` y `motivacion/rg_1` (mismo texto exacto: `"¡Hola! Elige un juego para aprender y divertirte."`).
- Incluía además dos *placeholders* históricos (`infantil-femenina` e `infantil-masculina` con `0` archivos), descartados posteriormente para mantener únicamente las dos voces oficiales de Muse.
- El reporte histórico se preserva intacto (no se sobrescribe).

### Diagnóstico de `text` grabado y archivos fuera de catálogo (`248`)
- **`batch2TextDiffs = []`**: los `3,223` clips del lote 2 aún presentes en `buildFullAudioCatalog()` coinciden exactamente con su texto grabado registrado en `Muse Audios/LEA-audios-pendientes-Muse.json`.
- De los **`248`** MP3 en disco fuera de `buildFullAudioCatalog()`:
  - `4` de `orig_630`: `phono_phoneme_{l,m,p,s}.mp3` (sustituidos históricamente por `phono_phoneme_*_letra.mp3`).
  - `77` `extra_*.mp3` de `lote2_3467`: `70` instrucciones de trazo de palabras excluidas, `2` intros de áreas obsoletas (`extra_27e23754.mp3` *"Monosílabos..."*, `extra_9bb58024.mp3` *"Sílabas..."*), `2` errores corregidos (`extra_f9564f35.mp3` *"planeta"*, `extra_d562f3f9.mp3` *"un estrella"*) y `3` nombres históricos de premios (`pingüino amigo`, `farol de papel`, `abanico`).
  - `167` `phono_practice_*.mp3` de `lote2_3467`: `85` de conteo + `76` iniciales + `6` rimas retiradas en Fases 2–3.

---

## 2. Partición exacta y mutuamente excluyente (`4,097` MP3 por voz)

Validada automáticamente por [scripts/export-muse-package.ts](scripts/export-muse-package.ts) con aserción estricta de unicidad (`0` huérfanos, `0` duplicados):

| Estado en disco | Archivos únicos / voz | Origen / Detalle |
|---|---:|---|
| `CONSERVAR` | `3,573` | Activos y alineados con `es-MX`, integridad binaria válida |
| `REUTILIZAR` | `10` | `hello.mp3`, `num_{2,3,8,13,15}.mp3`, `extra_6227f5bf.mp3`, `extra_dce8548e.mp3`, `extra_e079764f.mp3`, `count_q.mp3` |
| `REGENERAR` (origen en disco preservado) | `8` | `3` `orig_630` (`story_mono_mapa_p2.mp3`, `abc_y.mp3`, `sel_y.mp3`) + `5` `lote2_3467` (`extra_f9564f35.mp3`, `extra_d562f3f9.mp3`, `extra_79f90c81.mp3`, `extra_1ace3d02.mp3`, `phono_practice_count_oral_yoyo.mp3`) |
| `RETIRAR_ACTIVO` | `331` | `6` `orig_630` (`phono_phoneme_{l,m,p,s}.mp3`, `word_banana.mp3`, `word_pomo.mp3`) + `325` `lote2_3467` (`79` `extra_`, `167` `phono_practice_`, `1` `phrase_exp_dame_pomo.mp3`, `78` `word_`) |
| `REVISION_AUDITIVA_PENDIENTE` | `175` | `26` `P1_alta` (`word_masa.mp3`, `Ñ` ×3, `W` ×3, sílabas sensibles) + `149` `P2_media` (resto `abc_*`/`sel_*`, `sil_*`, números clave, diéresis/X/préstamos/hiatos/mexicanismos/homógrafos) |
| **Total exacto en disco** | **`4,097`** | **Verificado e idempotente (SHA-256)** |

### Trabajo efectivo entregado a Muse (`122` clips / voz = `244` totales)

- **`MUSE_AUDIO_NUEVOS.csv`:** **`114`** clips por voz
  - `P0_critica` (`1`): `extra_a173f550.mp3` (*"¿Cuál de estos pertenece al grupo de Lugares?"*, desbloquea `lugares_extra`).
  - `P1_alta` (`42`): `33` palabras de `PENDING_ES_MX_REPLACEMENTS` (`ocho_vocab` reutiliza `num_8.mp3`) + `9` instrucciones dedicadas (pista de trazo, laberinto, `SentenceComposer` ×4 y `WritingWordsGame` ×3).
  - `P2_media` (`65`): `2` intros de secciones renombradas + `2` consignas sonido vs grafía (§12) + `27` nombres oficiales aislados (`letter_name_<key>.mp3`) + `34` conteos silábicos para los reemplazos `es-MX` (`practicePhonology.ts` admite `1..5` sílabas, incluidos `refrigerador` y `resbaladilla`).
  - `P3_baja` (`6`): premios opcionales sin clip propio (`hielo_r4` y `reinoDragones_r1..r5`; los `r6..r10` ya existen en disco y fueron excluidos para evitar duplicación).
- **`MUSE_AUDIO_REGENERAR.csv`:** **`8`** clips por voz (`P0`: `3`, `P1`: `5`), todos con nombre versionado o hash nuevo para preservar los `1,260` originales.
- **Lotes separados por voz:** `muse-entrega/lotes-femenina/` y `muse-entrega/lotes-masculina/`.

---

## 3. Bugs reales de audio mudo corregidos y guardas §40 implementadas

1. **Bloqueo en runtime de clips contradictorios (§40):** [src/audio/audioGovernance.ts](src/audio/audioGovernance.ts) y [src/audio/audioEngine.ts](src/audio/audioEngine.ts) bloquean `BLOCKED_CONTRADICTORY_CLIP_FILES` (`8` MP3s: `extra_f9564f35.mp3`, `extra_d562f3f9.mp3`, `extra_27e23754.mp3`, `extra_9bb58024.mp3` y `phono_phoneme_{l,m,p,s}.mp3`), aunque siguen preservados en disco.
2. **Aislamiento de categoría `'letter'`:** `resolveRecordedClip` ya no permite que `supplementalClipFile` devuelva clips de `'palabras'` cuando `contentType === 'letter'` (evita que `"a"` → `extra_e40c292c.mp3` o `"ese"` → `extra_6799a9e4.mp3` se reproduzcan como nombre de letra).
3. **Palabras-número mudas corregidas (`5` casos reales + `ocho_vocab`):** `resolveRecordedClip` respalda `contentType: 'word'` con categoría `'numeros'`, resolviendo `dos` (`num_2.mp3`), `tres` (`num_3.mp3` en `sirena_perla`), `trece` (`num_13.mp3`), `quince` (`num_15.mp3`) y `ocho` (`num_8.mp3`). El par homógrafo `uno` conserva `word_uno.mp3` para palabra y `num_1.mp3` para número.
4. **Cuarentena §40 de `lugares_extra`:** [src/engine/exerciseGenerator.ts](src/engine/exerciseGenerator.ts) exporta `ACTIVE_CLASSIFY_GROUPS` (excluyendo `lugares_extra` en `generateLogicRound`) para que ningún niño prelector reciba una ronda *"Lugares"* cuya consigna solo decía `inst_catch.mp3`. `EXPANDED_CLASSIFY_GROUPS` conserva los `8` grupos para compatibilidad de pruebas.
5. **Altavoces de menú mudos en [src/components/ActivityCard.tsx](src/components/ActivityCard.tsx):** antes enviaban `title + ". " + sub` (sin clip grabado). Ahora `resolveActivityCardSpeech` mapea cada categoría, área, variante de escritura, `12` variantes de memorama, rompecabezas, `11` variantes de lógica y los `16` cuentos a clips Muse existentes en ambas voces.
6. **Altavoces de [src/components/AdventureMap.tsx](src/components/AdventureMap.tsx):** héroe y tarjetas de nivel usan ahora secuencias Muse grabadas (`spokenIntro` + `numberToSpanish(stageNumber)` / `"Mi aventura. Elige tu siguiente nivel."`).
7. **Temas `word:*` en [src/components/StudyHub.tsx](src/components/StudyHub.tsx):** prioriza `contentType: 'word'` antes de `'instruction'`, corrigiendo `word:uno` y `word:nu_animal`.
8. **Avance manual y pista en [src/games/WritingTraceGame.tsx](src/games/WritingTraceGame.tsx):** el avance manual usa `"¡Buen intento! Vamos al siguiente trazo para seguir practicando."` (`extra_6227f5bf.mp3`) y la pista `"Toca el punto verde. Sigue el camino."` cuenta con alias temporal §40 a `inst_writing.mp3` hasta la grabación dedicada.
9. **Colisiones documentadas (`11` pares en catálogo):** `ñu` (`sil_nnu.mp3` vs `word_nu_animal.mp3`), `uno` (`num_1.mp3` vs `word_uno.mp3`) y los `9` pares de fonología ya desambiguados por `findRecordedText` con categoría explícita.

---

## 4. Entregables oficiales generados (`8` + `4` lotes por voz)

1. [muse-entrega/MUSE_AUDIO_NUEVOS.csv](muse-entrega/MUSE_AUDIO_NUEVOS.csv)
2. [muse-entrega/MUSE_AUDIO_REGENERAR.csv](muse-entrega/MUSE_AUDIO_REGENERAR.csv)
3. [muse-entrega/MUSE_AUDIO_CONSERVAR.csv](muse-entrega/MUSE_AUDIO_CONSERVAR.csv)
4. [muse-entrega/MUSE_AUDIO_RETIRAR.csv](muse-entrega/MUSE_AUDIO_RETIRAR.csv)
5. [muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv](muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv)
6. [muse-entrega/MUSE_AUDIO_MANIFEST.json](muse-entrega/MUSE_AUDIO_MANIFEST.json)
7. [muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md](muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md)
8. [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) *(este documento)*
- Lotes operativos por voz: `muse-entrega/lotes-femenina/MUSE_FEMENINA_{NUEVOS,REGENERAR}.csv` y `muse-entrega/lotes-masculina/MUSE_MASCULINA_{NUEVOS,REGENERAR}.csv`.

Todos los CSV comparten las 14 columnas exactas: `id,archivo_mp3,categoria,texto_anterior,texto_nuevo,pronunciacion_esperada,separacion_silabica,contexto_uso,indicaciones_muse,motivo_cambio,voz_requerida,estado,prioridad,origen_mp3`.

---

## 5. Limitaciones honestas y pendientes humanos

- Esta auditoría verificó existencia, paridad, correspondencia texto↔archivo, cabeceras MP3/ID3, tamaños, ratios y resolución en runtime, **pero no sustituye la escucha humana** de los `8,194` archivos MP3 (especialmente los `175` listados en `MUSE_AUDIO_REVISION_PENDIENTE.csv`, comenzando por `word_masa.mp3`).
- `Yoyó` (en `curriculum.ts`) y `story_mono_mapa_p2` (*"un tomate y una piña."* en `stories.ts`) permanecen temporalmente sincronizados con sus MP3 vigentes hasta que el propietario entregue los nuevos archivos de Muse (§40).
- El salto de caché PWA (`lea-voice-*-v3` → `lea-voice-*-v4`) y la integración mediante `scripts/sync-muse-manifest.mjs` quedan documentados y listos para ejecutarse cuando lleguen las nuevas grabaciones.
- No se comprobó reproducción física en Android ni modo offline con Service Worker instalado en dispositivo real.
