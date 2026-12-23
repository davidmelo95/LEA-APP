# LEA — Auditoría Integral del Catálogo de Audio (`Fase 8` + integración `Fase 11` Lote 3)

> **Fecha:** 2026-12-22 · **Rama:** `main` (`e94cb4d`: PR #29 `5f6c42d` y PR #30 `e94cb4d` fusionados)  
> **Estándar:** Español mexicano (`es-MX`) · **Voces oficiales:** `femenina-natural` y `masculina` (Muse)  
> **Alcance cumplido:** Integración verificada del **Lote 3 de Muse (`1a8c318`: `122` MP3/voz = `244` totales)** sobre los `8,194` MP3 existentes → **`8,438` MP3 en disco (`4,219`/voz)**, **`0` pendientes de catálogo**, cuarentena §40 de `lugares_extra` levantada y caché PWA migrada **`v3 → v4`**. **Cero MP3 generados, regenerados ni eliminados por el asistente.**

---

## 1. Inventario exacto y reconciliación de origen

| Métrica | Por voz | Total (2 voces) | Verificación |
|---|---:|---:|---|
| MP3 presentes en disco | **`4,219`** | **`8,438`** | Paridad exacta `femenina-natural` ↔ `masculina` ↔ `MUSE_RECORDED_FILES` |
| Origen `orig_630` (`manifest.json`) | `630` | `1,260` | 100 % presentes e intactos byte a byte |
| Origen `lote2_3467` (`Muse Audios/LEA-audios-pendientes-Muse.json`) | `3,467` | `6,934` | Preservados intactos byte a byte |
| Origen `lote3_122` (`1a8c318`) | `122` | `244` | `114` `NUEVA` + `8` `REGENERAR` (100 % presentes e integrados) |
| Tamaño total en disco | `184.64 MiB` (`193,613,995` B, `194 MB` dec.) fem / `176.97 MiB` (`185,561,759` B, `186 MB` dec.) masc | `361.61 MiB` (`379.18 MB` dec.) | `0` cabeceras MP3/ID3 inválidas · `0` archivos `< 2,500` B |
| Anomalía binaria de ratio (`> 2.5×`) | `1` archivo | `2` clips | **`word_masa.mp3`**: fem `33,534` B vs masc `87,678` B (`2.61×`) |
| Entradas en `buildFullAudioCatalog()` | `3,967` (`3,966` archivos únicos) | — | **`0` pendientes de catálogo** (`pendingCatalogFiles: []`) |

### Aclaración de `public/audio/pending-audio-report.json` (`2026-12-13`)
- El archivo histórico reportaba `630` MP3 por voz frente a `631` entradas de catálogo porque **`hello.mp3` se comparte** entre `instrucciones/hello` y `motivacion/rg_1` (mismo texto exacto: `"¡Hola! Elige un juego para aprender y divertirte."`).
- Incluía además dos *placeholders* históricos (`infantil-femenina` e `infantil-masculina` con `0` archivos), descartados posteriormente para mantener únicamente las dos voces oficiales de Muse.
- El reporte histórico se preserva intacto (no se sobrescribe).

### Preservación de `a` y `Ese` en `'palabras'` (revisión Fase 11)
- Al agregar los `27` `letter_name_<key>.mp3` en `audioCatalog.ts`, el conjunto `known` excluye `letter_name_*` para que **`extra_e40c292c.mp3`** (`"a"`) y **`extra_6799a9e4.mp3`** (`"Ese"`) permanezcan catalogados en `'palabras'` / `CONSERVAR`, preservando el aislamiento cruzado (`findRecordedText('a', 'letras') === 'letter_name_a.mp3'` vs `findRecordedText('a', 'palabras') === 'extra_e40c292c.mp3'`, `findRecordedText('ese', 'letras') === 'letter_name_s.mp3'` vs `findRecordedText('ese', 'palabras') === 'extra_6799a9e4.mp3'`, y búsqueda sin tipo `undefined`).

---

## 2. Partición exacta y mutuamente excluyente (`4,219` MP3 por voz)

Validada automáticamente por [scripts/export-muse-package.ts](scripts/export-muse-package.ts) con aserción estricta de unicidad (`0` huérfanos, `0` duplicados) e idempotencia SHA-256:

| Estado en disco | Archivos únicos / voz | Origen / Detalle |
|---|---:|---|
| `CONSERVAR` | **`3,687`** | Activos y alineados con `es-MX`, integridad binaria válida (`0` `lote3_122` retirados) |
| `REUTILIZAR` | **`10`** | `hello.mp3`, `num_{2,3,8,13,15}.mp3`, `extra_6227f5bf.mp3`, `extra_dce8548e.mp3`, `extra_e079764f.mp3`, `count_q.mp3` |
| `REGENERAR` (origen en disco, Micro-lote 4) | **`6`** | Los `8` reemplazos de Lote 3 ya están integrados (`1a8c318`); **`6` originales** quedan en cola de reemplazo versionado (`*_v2.mp3`) tras escucha humana del `22-12-2026` (`word_masa.mp3`, `letter_name_c.mp3`, `letter_name_q.mp3`, `sil_vi.mp3`, `sil_gue.mp3`, `sil_qui.mp3`; preservados y activos hasta integrar Micro-lote 4) |
| `RETIRAR_ACTIVO` | **`338`** | Preservados byte a byte en disco; incluye los `14` `BLOCKED_CONTRADICTORY_CLIP_FILES` (los `8` previos + los `6` sustituidos por Lote 3: `story_mono_mapa_p2.mp3`, `abc_y.mp3`, `sel_y.mp3`, `extra_79f90c81.mp3`, `extra_1ace3d02.mp3`, `phono_practice_count_oral_yoyo.mp3`) |
| `REVISION_AUDITIVA_PENDIENTE` | **`178`** | **`27` `P1_alta`** (`5` clips cortos restantes de Lote 3, `sil_re.mp3`, `Ñ` ×3, `W` ×3, resto de sílabas sensibles) + **`151` `P2_media`** |
| **Total exacto en disco** | **`4,219`** | **Verificado e idempotente (SHA-256)** |

### Lote 3 entregado e integrado (`122` clips / voz = `244` totales) y Micro-lote 4 pendiente

- **`MUSE_AUDIO_NUEVOS.csv`:** **`0`** pendientes (`114` entregados e integrados en `1a8c318`).
- **`MUSE_AUDIO_REGENERAR.csv`:** **`6`** pendientes `P1_alta` (`Micro-lote 4`: **`3`** `femenina-natural` + **`4`** `masculina` = **`7` grabaciones efectivas**; ver §7).
- **`7` clips cortos de Lote 3** (según `public/audio/informe-audios.md`): `letter_name_c.mp3` y `letter_name_q.mp3` pasaron a Micro-lote 4 (`REGENERAR`); los otros `5` (`letter_name_b.mp3`, `letter_name_j.mp3`, `letter_name_n.mp3`, `word_bicho.mp3`, `word_enojo.mp3`) permanecen en `REVISION_AUDITIVA_PENDIENTE` (`P1_alta`).

---

## 3. Cambios de runtime y cierre de guardas §40 en Fase 11

1. **`BLOCKED_CONTRADICTORY_CLIP_FILES` ampliado a `14` MP3:** conserva los `8` anteriores y añade los `6` sustituidos por Lote 3 (`story_mono_mapa_p2.mp3`, `abc_y.mp3`, `sel_y.mp3`, `extra_79f90c81.mp3`, `extra_1ace3d02.mp3`, `phono_practice_count_oral_yoyo.mp3`), todos preservados byte a byte en disco.
2. **Cuarentena §40 levantada:** `PENDING_AUDIO_QUARANTINED_CLASSIFY_GROUP_IDS` queda vacío; `lugares_extra` está activo con `extra_a173f550.mp3`.
3. **Cuentos y abecedario alineados:** `mono_mapa` página `m2` usa `"melón"` + `story_mono_mapa_p2_v2.mp3`; `cohete_estrellas` página `e2` limpia su bandera y resuelve `extra_37117591.mp3`; `ALPHABET` `Y` y `oral_yoyo` usan `"Yoyo"`/`"yoyo"` con sus `5` clips versionados; `letra_Y` en `strokes.ts` apunta a `abc_y_v2.mp3`.
4. **Nombres oficiales de letras (`letter_name_*.mp3`):** `resolveRecordedClip` resuelve `contentType === 'letter'` sin `clipFile` vía `SPANISH_LETTER_NAMES` (`'M'`/`'eme'` → `letter_name_m.mp3`, `'a'` → `letter_name_a.mp3`, `'ese'` → `letter_name_s.mp3`), sin fuga desde `'palabras'`.
5. **Instrucciones y premios dedicados:** eliminados `10` alias temporales de `audioEngine.ts` + fallback `'toca la figura que es una estrella'` + fallback `phrase_pr_2.mp3` en `reinoDragones`/`munecoNieve` (los `6` premios `hielo_r4` y `reinoDragones_r1..r5` usan ahora su clip propio). Actualizados `levels.ts` (`mono`/`silabas`), `WritingTraceGame.tsx` (`"Toca el punto verde y sigue el camino."`) y `ActivityCard.tsx` (incluida la observación diferida de `writing:writeWord` en línea `21`).
6. **Caché PWA migrada `v3 → v4`:** `src/audio/voiceCatalog.ts` y `vite.config.ts` sirven ahora `lea-voice-femenina-v4` / `lea-voice-masculina-v4` y purgan `v1/v2/v3` (`VOICE_CACHE_MIGRATION_PLAN.nextCachesOnMuseDelivery` queda en `v5`).
7. **Promoción controlada de los `34` reemplazos `es-MX`:** integrados en `ACTIVE_PRACTICE_WORDS` (`420`), `ACTIVE_PRACTICE_DECODABLE_WORDS` (`286`), `ACTIVE_WORDS` (`432`) y `ACTIVE_DECODABLE_WORDS` (`431`). Se excluyen de `TRACE_GUIDES` (`addedWords`) y como *prompt* de `initialSound` porque Lote 3 no incluyó clips `"Traza la palabra ..."` ni `phono_practice_initial_*` para ellos; sí participan como opciones/distractores, conteo silábico (`1,015` fonológicos), escritura (`1,034` ejercicios) y estudio.

---

## 4. Entregables oficiales actualizados (`8` + `4` lotes por voz)

1. [muse-entrega/MUSE_AUDIO_NUEVOS.csv](muse-entrega/MUSE_AUDIO_NUEVOS.csv) (`0` filas pendientes)
2. [muse-entrega/MUSE_AUDIO_REGENERAR.csv](muse-entrega/MUSE_AUDIO_REGENERAR.csv) (`6` filas `P1_alta` de Micro-lote 4)
3. [muse-entrega/MUSE_AUDIO_CONSERVAR.csv](muse-entrega/MUSE_AUDIO_CONSERVAR.csv) (`3,697` filas: `3,687` `CONSERVAR` + `10` `REUTILIZAR`)
4. [muse-entrega/MUSE_AUDIO_RETIRAR.csv](muse-entrega/MUSE_AUDIO_RETIRAR.csv) (`338` filas preservadas en disco)
5. [muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv](muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv) (`178` filas: `27` `P1_alta` + `151` `P2_media`)
6. [muse-entrega/MUSE_AUDIO_MANIFEST.json](muse-entrega/MUSE_AUDIO_MANIFEST.json)
7. [muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md](muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md)
8. [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) *(este documento)*
- Lotes operativos por voz: `muse-entrega/lotes-femenina/MUSE_FEMENINA_{NUEVOS,REGENERAR}.csv` (`0` / **`3`**) y `muse-entrega/lotes-masculina/MUSE_MASCULINA_{NUEVOS,REGENERAR}.csv` (`0` / **`4`**).

Todos los CSV comparten las 14 columnas exactas: `id,archivo_mp3,categoria,texto_anterior,texto_nuevo,pronunciacion_esperada,separacion_silabica,contexto_uso,indicaciones_muse,motivo_cambio,voz_requerida,estado,prioridad,origen_mp3`.

---

## 5. Limitaciones honestas y pendientes humanos

- Esta auditoría verificó existencia, paridad, correspondencia texto↔archivo, cabeceras MP3/ID3, tamaños, ratios y resolución en runtime, **pero no sustituye la escucha humana** de los `8,438` archivos MP3 (especialmente los **`178`** restantes en `MUSE_AUDIO_REVISION_PENDIENTE.csv`: `27` `P1_alta` y `151` `P2_media`).
- No se afirma `"100% correcto"`. No se comprobó reproducción física en Android ni modo offline con Service Worker instalado (`v4`) en dispositivo real.

---

## 6. Chequeo acústico PCM de los `33` clips `P1_alta` (`66` MP3, 22-12-2026)

Decodificación real de los `66` archivos (`femenina-natural/` + `masculina/`) mediante Chromium `OfflineAudioContext.decodeAudioData` (sin modificar ni eliminar ningún MP3):

- **Resumen global (`66/66` decodificados):** **`0` silencios totales**, **`0` muestras clipeadas (`>= 0.995`)** y **`0` cortes abruptos de inicio/fin** (`L: 65–137 ms`, `T: 33–388 ms`).
- **`26/33` limpios y parejos entre ambas voces (`1.00×–1.49×`):** incluidos **`5/7` clips cortos del Lote 3** (`letter_name_b.mp3`, `letter_name_j.mp3`, `letter_name_n.mp3`, `word_bicho.mp3`, `word_enojo.mp3`: `532–836 ms`, ratio `1.00×–1.24×`, `-17.5` a `-20.5 dB`).
- **`7` clips prioritarios para escucha humana dirigida** (ordenados por severidad acústica):

| # | Archivo | Origen | Texto | Femenina (dur / act / L-T / RMS) | Masculina (dur / act / L-T / RMS) | Ratio dur. | Alerta acústica |
|---|---|---|---|---|---|---|---|
| 1 | `word_masa.mp3` | `orig_630` | `"masa"` | `836 ms` / `567 ms` / `L102 T166` / `-26.2 dB` | **`4,227 ms`** / `3,934 ms` / `L97 T196` / `-24.4 dB` | **`5.06×`** (`6.94×` act) | Muy larga en masculina (`2.61×` en bytes) |
| 2 | `letter_name_c.mp3` | `lote3_122` | `"ce"` | **`1,401 ms`** / `1,161 ms` / `L97 T143` / `-20.9 dB` | `532 ms` / `303 ms` / `L97 T132` / `-21.0 dB` | **`2.63×`** (`3.83×` act) | Muy larga en femenina para una sílaba |
| 3 | `letter_name_q.mp3` | `lote3_122` | `"cu"` | **`1,184 ms`** / `913 ms` / `L87 T184` / `-16.1 dB` | **`1,966 ms`** / `1,817 ms` / `L117 T33` / `-18.4 dB` | `1.66×` | Ambas muy largas (`T33 ms` en masculina) |
| 4 | `sil_vi.mp3` | `orig_630` | `"vi"` | `705 ms` / `411 ms` / `L72 T223` / `-26.2 dB` | **`1,532 ms`** / `1,275 ms` / `L88 T169` / `-23.1 dB` | **`2.17×`** (`3.10×` act) | Muy larga en masculina |
| 5 | `sil_gue.mp3` | `orig_630` | `"gue"` | `705 ms` / `446 ms` / `L95 T164` / `-22.1 dB` | **`1,271 ms`** / `1,067 ms` / `L79 T125` / `-20.4 dB` | `1.80×` (`2.39×` act) | Larga en masculina |
| 6 | `sil_qui.mp3` | `orig_630` | `"qui"` | **`1,184 ms`** / `811 ms` / `L104 T269` / `-27.2 dB` | `618 ms` / `477 ms` / `L83 T58` / `-22.3 dB` | `1.92×` | Larga y RMS bajo (`-27.2 dB`) en femenina |
| 7 | `sil_re.mp3` | `orig_630` | `"re"` | `1,401 ms` / `900 ms` / `L113 T388` / `-20.5 dB` | `1,184 ms` / `948 ms` / `L88 T147` / `-22.9 dB` | `1.18×` | Ambas largas para sílaba aislada (`T388 ms` fem) |

- **Límite honesto:** este análisis PCM acota la prioridad de revisión, **no** sustituye la escucha humana de pronunciación, naturalidad y prosodia. **Cero MP3 modificados ni eliminados.**

---

## 7. Veredicto de escucha humana (`22-12-2026`) y Micro-lote 4 de Muse (`7` grabaciones)

Tras revisar en `revisor_audio_p1.html` los clips prioritarios señalados en §6, el propietario confirmó **`6` defectos audibles** (`7` grabaciones individuales) y se registró el **Micro-lote 4** con nombres versionados `*_v2.mp3` (`orig_630` y `lote3_122` preservados byte a byte y activos hasta integrar la entrega para no dejar actividades mudas):

| # | Original (preservado) | Reemplazo destino | Texto | Voz afectada / a grabar | Defecto confirmado por oído | Contraparte limpia (copia por paridad al integrar) |
|---|---|---|---|---|---|---|
| 1 | `word_masa.mp3` (`orig_630`) | `word_masa_v2.mp3` | `"masa"` | **masculina** | Larga (`4.23 s`) y se duplica | `femenina-natural/word_masa.mp3` |
| 2 | `letter_name_c.mp3` (`lote3_122`) | `letter_name_c_v2.mp3` | `"ce"` | **femenina-natural** | Dice `"ce-puase"`, no `"ce"` | `masculina/letter_name_c.mp3` |
| 3 | `letter_name_q.mp3` (`lote3_122`) | `letter_name_q_v2.mp3` | `"cu"` | **ambas** | Ambas mal | *(ninguna: grabar ambas)* |
| 4 | `sil_vi.mp3` (`orig_630`) | `sil_vi_v2.mp3` | `"vi"` | **masculina** | Pronunciada en inglés | `femenina-natural/sil_vi.mp3` |
| 5 | `sil_gue.mp3` (`orig_630`) | `sil_gue_v2.mp3` | `"gue"` | **masculina** | Pronuncia `"gue-e"` | `femenina-natural/sil_gue.mp3` |
| 6 | `sil_qui.mp3` (`orig_630`) | `sil_qui_v2.mp3` | `"qui"` | **femenina-natural** | Pronuncia `"quim"` | `masculina/sil_qui.mp3` |

- **Totales efectivos del Micro-lote 4:** **`3`** grabaciones `femenina-natural` ([muse-entrega/lotes-femenina/MUSE_FEMENINA_REGENERAR.csv](muse-entrega/lotes-femenina/MUSE_FEMENINA_REGENERAR.csv)) + **`4`** grabaciones `masculina` ([muse-entrega/lotes-masculina/MUSE_MASCULINA_REGENERAR.csv](muse-entrega/lotes-masculina/MUSE_MASCULINA_REGENERAR.csv)) = **`7` grabaciones** en total y **`5` contrapartes limpias** listadas en `parityCopyCleanVoiceSpecs` de [muse-entrega/MUSE_AUDIO_MANIFEST.json](muse-entrega/MUSE_AUDIO_MANIFEST.json).
- **Pendiente de confirmación humana:** `#7` **`sil_re.mp3`** no fue reportado como defectuoso; junto con los otros `26` clips `P1_alta` (**`27` `P1_alta`** y **`151` `P2_media`** = **`178`** totales), permanece en `MUSE_AUDIO_REVISION_PENDIENTE.csv` hasta confirmación del propietario.
- **No se modificó, sobrescribió ni bloqueó todavía ningún MP3 en `public/audio/*`.** El bloqueo de los `6` originales y el salto de caché `v4 → v5` se realizarán al integrar Micro-lote 4.
