# LEA — Instrucciones Oficiales de Grabación para Muse (`es-MX`)

> **Estado:** **Lote 3 (`1a8c318`: `122`/voz = `244` totales) integrado + Micro-lote 4 correctivo pendiente (`6` `*_v2.mp3` / `7` grabaciones efectivas: `3` fem + `4` masc)** · **Fecha:** 2026-12-22  
> **Estándar lingüístico:** Español mexicano (`es-MX`) natural, infantil, cálido y sin exageraciones fonéticas.  
> **Regla de oro:** **NO sobrescribir ni eliminar** los `1,260` MP3 originales (`630`/voz en `manifest.json`), los `3,467` MP3/voz del lote 2 ni los `122` MP3/voz del lote 3 (**`4,219` MP3/voz = `8,438` totales**). Toda regeneración usa nombre versionado (`*_v2.mp3` o nuevo hash `extra_*.mp3`).

---

## 1. Voces oficiales (únicamente dos)

| Voz LEA (`voiceId`) | ID en Muse | Carpeta destino | Archivos actuales | Tamaño actual |
|---|---|---|---|---|
| `femenina-natural` | `avocado_v2:vdc_11859_es_mx` | `public/audio/femenina-natural/` | **`4,219`** MP3 | `184.64 MiB` (`193,613,995` B · `194 MB` dec.) |
| `masculina` | `avocado_v2:vdc_NOID15_es_mx` | `public/audio/masculina/` | **`4,219`** MP3 | `176.97 MiB` (`185,561,759` B · `186 MB` dec.) |

- **No** usar voces infantiles artificiales (ni subir el pitch de voces adultas).
- **No** sustituir Muse por TTS del navegador ni otros generadores de voz.

---

## 2. Resumen exacto de trabajo pendiente (sin duplicados)

| Lote / CSV | Voz | Cantidad pendiente | Estado |
|---|---|---:|---|
| [lotes-femenina/MUSE_FEMENINA_REGENERAR.csv](lotes-femenina/MUSE_FEMENINA_REGENERAR.csv) | `femenina-natural` | **`3`** | Micro-lote 4 correctivo (`letter_name_c_v2`, `letter_name_q_v2`, `sil_qui_v2`) |
| [lotes-femenina/MUSE_FEMENINA_NUEVOS.csv](lotes-femenina/MUSE_FEMENINA_NUEVOS.csv) | `femenina-natural` | **`0`** | Completado en `1a8c318` (`114` entregados) |
| [lotes-masculina/MUSE_MASCULINA_REGENERAR.csv](lotes-masculina/MUSE_MASCULINA_REGENERAR.csv) | `masculina` | **`4`** | Micro-lote 4 correctivo (`word_masa_v2`, `letter_name_q_v2`, `sil_vi_v2`, `sil_gue_v2`) |
| [lotes-masculina/MUSE_MASCULINA_NUEVOS.csv](lotes-masculina/MUSE_MASCULINA_NUEVOS.csv) | `masculina` | **`0`** | Completado en `1a8c318` (`114` entregados) |
| **Total efectivo pendiente** | **Ambas voces** | **`7` grabaciones** (`3` fem + `4` masc) | **`6` archivos `*_v2.mp3` · `5` contrapartes limpias por copia** · `pendingCatalogFiles: []` |

Archivos consolidados y de control:
- [MUSE_AUDIO_NUEVOS.csv](MUSE_AUDIO_NUEVOS.csv) (`0` filas pendientes)
- [MUSE_AUDIO_REGENERAR.csv](MUSE_AUDIO_REGENERAR.csv) (`6` filas `P1_alta` de Micro-lote 4)
- [MUSE_AUDIO_CONSERVAR.csv](MUSE_AUDIO_CONSERVAR.csv) (`3,697` filas: `3,687` `CONSERVAR` + `10` `REUTILIZAR`)
- [MUSE_AUDIO_RETIRAR.csv](MUSE_AUDIO_RETIRAR.csv) (`338` filas preservadas en disco, incl. `14` clips bloqueados §40)
- [MUSE_AUDIO_REVISION_PENDIENTE.csv](MUSE_AUDIO_REVISION_PENDIENTE.csv) (`178` filas para escucha humana dirigida: `27` `P1_alta` + `151` `P2_media`)
- [MUSE_AUDIO_MANIFEST.json](MUSE_AUDIO_MANIFEST.json) (resumen auditable, paridad y `parityCopyCleanVoiceSpecs`)

---

## 3. Micro-lote 4 correctivo pendiente (`6` archivos `*_v2.mp3`, `7` grabaciones)

Derivado de la escucha humana del propietario del `22-12-2026`. Los `6` originales siguen activos y preservados byte a byte en disco hasta integrar Micro-lote 4 (para no dejar mudas las actividades).

| Archivo destino | Texto | Voz(ces) a grabar | Defecto detectado | Indicaciones específicas para Muse | Contraparte limpia (no regrabar) |
|---|---|---|---|---|---|
| `word_masa_v2.mp3` | `"masa"` | **masculina** | `4.23 s`, palabra duplicada | Una sola emisión natural y nítida `MA-sa` (~`0.7–0.9 s`), sin repetir ni alargar. | `femenina-natural/word_masa.mp3` (`0.84 s`) |
| `letter_name_c_v2.mp3` | `"ce"` | **femenina-natural** | Dice `"ce-puase"` (`1.40 s`) | Solo el nombre de la letra C en `es-MX`: `"ce"` (`/se/`, ~`0.5–0.7 s), **sin etiquetas de pausa** ni texto extra. Si el motor requiere ancla de idioma, usar frase portadora breve en `es-MX` y recortar dejando solo `"ce"`. | `masculina/letter_name_c.mp3` (`0.53 s`) |
| `letter_name_q_v2.mp3` | `"cu"` | **ambas** | Defecto en ambas (`1.18 s` / `1.97 s`) | Solo el nombre de la letra Q en `es-MX`: `"cu"` (`/ku/`, una sola sílaba, ~`0.5–0.7 s), **nunca** `"kyu"` en inglés. Si requiere ancla de idioma, usar frase portadora breve (p. ej. `"La letra es cu."`) y recortar dejando solo `"cu"`. | *(ninguna: grabar ambas)* |
| `sil_vi_v2.mp3` | `"vi"` | **masculina** | Pronunciada en inglés (`1.53 s`) | Sílaba española `"vi"` (`/bi/`, mismo sonido bilabial que `"bi"` en `es-MX`, ~`0.5–0.7 s), **nunca** en inglés (`"vee"`/`"six"`). Usar frase portadora `es-MX` + recorte limpio si hace falta. | `femenina-natural/sil_vi.mp3` (`0.71 s`) |
| `sil_gue_v2.mp3` | `"gue"` | **masculina** | Pronuncia `"gue-e"` (`1.27 s`) | Una sola emisión corta de la sílaba `"gue"` (`/ge/`, `u` muda como en `"guerrero"`, ~`0.5–0.7 s), sin duplicar vocal. | `femenina-natural/sil_gue.mp3` (`0.71 s`) |
| `sil_qui_v2.mp3` | `"qui"` | **femenina-natural** | Pronuncia `"quim"` (`1.18 s`, `-27.2 dB`) | Sílaba abierta `"qui"` (`/ki/`, `u` muda como en `"quince"`, **sin `m`/`n` final**, ~`0.5–0.7 s), normalizada a `-16 LUFS`. | `masculina/sil_qui.mp3` (`0.62 s`) |

### Lote 3 ya integrado (`122` clips / voz = `244` totales)

1. **`P0_critica` (`4`/voz):** `story_mono_mapa_p2_v2.mp3`, `extra_37117591.mp3`, `extra_8817d11a.mp3`, `extra_a173f550.mp3` (cuarentena `lugares_extra` levantada).
2. **`P1_alta` (`47`/voz):** `5` clips de `Yoyo` (llana `es-MX`), `33` palabras `es-MX` (`ocho_vocab` reutiliza `num_8.mp3`) y `9` instrucciones dedicadas (pista de trazo, laberinto, `SentenceComposer` ×4 y `WritingWordsGame` ×3).
3. **`P2_media` (`65`/voz):** `2` intros de secciones renombradas, `2` consignas sonido vs grafía (§12), `27` nombres oficiales aislados (`letter_name_<key>.mp3`) y `34` conteos silábicos.
4. **`P3_baja` (`6`/voz):** `hielo_r4` y `reinoDragones_r1..r5`.

---

## 4. Pautas prosódicas de referencia (`es-MX`)

- **Tono general:** adulto juvenil cálido, alegre y tranquilo (~`0.94×`–`1.0×`).
- **Equivalencias mexicanas:** `B`/`V` → `/b/`; `S`/`C(ce,ci)`/`Z` → `/s/` (seseo); `LL`/`Y` → `/ʝ/` (yeísmo); `H` muda (salvo `CH`); `Ñ` → `/ɲ/`; `GÜE/GÜI` pronuncia la `u`, `GUE/GUI` `u` muda.
- **Formato técnico:** MP3 válido (`44.1 kHz` mono `128 kbps`, `loudnorm I=-16`, sin recortes, > `2,500` B).

---

## 5. Checklist de escucha humana dirigida (`178` archivos restantes)

Escuchar ambas voces de [MUSE_AUDIO_REVISION_PENDIENTE.csv](MUSE_AUDIO_REVISION_PENDIENTE.csv) (los `6` ya confirmados defectuosos salieron hacia Micro-lote 4 para evitar duplicación):
- **Prioridad `P1_alta` (`27` archivos):**
  - `5` clips cortos restantes de Lote 3: `letter_name_b.mp3`, `letter_name_j.mp3`, `letter_name_n.mp3`, `word_bicho.mp3`, `word_enojo.mp3`.
  - `sil_re.mp3` (alerta acústica #7: `1.40 s` fem / `1.18 s` masc — confirmar al oído si suena natural).
  - `Ñ`: `abc_nn.mp3`, `sel_nn.mp3` y clip de `"Ñandú"` (`revisar_fase8_nandu_frecuencia`).
  - `W`: `abc_w.mp3`, `sel_w.mp3` y clip de `"Waffle"` (`revisar_fase8_waffle_prestamo`).
  - Resto de sílabas sensibles (`ce/ci`, `ge/gi`, `gui`, `que`, `z`, `v`, `h`, `ll`, `ñ`, `x`, `r`).
- **Prioridad `P2_media` (`151` archivos):** resto de `abc_*`/`sel_*`, resto de `sil_*`, números clave (`num_0`, `num_1`, `num_16`, `num_22`, `num_23`, `num_26`, `num_100`), mexicanismos, hiatos, diéresis, préstamos y pares homógrafos (`word_uno.mp3` vs `num_1.mp3`, `word_nu_animal.mp3` vs `sil_nnu.mp3`).

---

## 6. Estado de integración y cachés PWA

- Estado actual: `src/audio/recordedFiles.ts` (`4,219` entradas) y cachés **`lea-voice-femenina-v4` / `lea-voice-masculina-v4`** (`v1/v2/v3` purgadas).
- **Al recibir Micro-lote 4 (`3` fem + `4` masc):**
  1. Copiar las `3` grabaciones nuevas a `public/audio/femenina-natural/` y las `4` nuevas a `public/audio/masculina/`.
  2. **Copia por paridad 1:1** (sin tocar los originales):
     - `femenina-natural/{word_masa,sil_vi,sil_gue}.mp3` → `femenina-natural/{word_masa,sil_vi,sil_gue}_v2.mp3`.
     - `masculina/{letter_name_c,sil_qui}.mp3` → `masculina/{letter_name_c,sil_qui}_v2.mp3`.
  3. Apuntar el runtime/catálogo a los `6` `*_v2.mp3`, agregar los `6` originales a `BLOCKED_CONTRADICTORY_CLIP_FILES`, correr `node scripts/sync-muse-manifest.mjs` (`4,225` entradas) y `npx tsx scripts/export-muse-package.ts`.
  4. Subir cachés PWA de **`v4` → `v5`** (`lea-voice-femenina-v5` / `lea-voice-masculina-v5`, añadiendo `v4` a `LEGACY_VOICE_CACHE_NAMES`).
