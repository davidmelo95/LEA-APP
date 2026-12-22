# LEA — Instrucciones Oficiales de Grabación para Muse (`es-MX`)

> **Estado:** **Lote 3 (`1a8c318`: `122`/voz = `244` totales) entregado e integrado en Fase 11** · **Fecha:** 2026-12-22  
> **Estándar lingüístico:** Español mexicano (`es-MX`) natural, infantil, cálido y sin exageraciones fonéticas.  
> **Regla de oro:** **NO sobrescribir ni eliminar** los `1,260` MP3 originales (`630`/voz en `manifest.json`), los `3,467` MP3/voz del lote 2 ni los `122` MP3/voz del lote 3 (**`4,219` MP3/voz = `8,438` totales**). Toda regeneración futura usa nombre versionado (`*_v2.mp3` o nuevo hash `extra_*.mp3`).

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
| [lotes-femenina/MUSE_FEMENINA_REGENERAR.csv](lotes-femenina/MUSE_FEMENINA_REGENERAR.csv) | `femenina-natural` | **`0`** | Completado en `1a8c318` (`8` entregados) |
| [lotes-femenina/MUSE_FEMENINA_NUEVOS.csv](lotes-femenina/MUSE_FEMENINA_NUEVOS.csv) | `femenina-natural` | **`0`** | Completado en `1a8c318` (`114` entregados) |
| [lotes-masculina/MUSE_MASCULINA_REGENERAR.csv](lotes-masculina/MUSE_MASCULINA_REGENERAR.csv) | `masculina` | **`0`** | Completado en `1a8c318` (`8` entregados) |
| [lotes-masculina/MUSE_MASCULINA_NUEVOS.csv](lotes-masculina/MUSE_MASCULINA_NUEVOS.csv) | `masculina` | **`0`** | Completado en `1a8c318` (`114` entregados) |
| **Total efectivo pendiente** | **Ambas voces** | **`0` por voz (`0` totales)** | **`pendingCatalogFiles: []`** |

Archivos consolidados y de control:
- [MUSE_AUDIO_NUEVOS.csv](MUSE_AUDIO_NUEVOS.csv) (`0` filas pendientes)
- [MUSE_AUDIO_REGENERAR.csv](MUSE_AUDIO_REGENERAR.csv) (`0` filas pendientes)
- [MUSE_AUDIO_CONSERVAR.csv](MUSE_AUDIO_CONSERVAR.csv) (`3,697` filas: `3,687` `CONSERVAR` + `10` `REUTILIZAR`)
- [MUSE_AUDIO_RETIRAR.csv](MUSE_AUDIO_RETIRAR.csv) (`338` filas preservadas en disco, incl. `14` clips bloqueados §40)
- [MUSE_AUDIO_REVISION_PENDIENTE.csv](MUSE_AUDIO_REVISION_PENDIENTE.csv) (`184` filas para escucha humana dirigida)
- [MUSE_AUDIO_MANIFEST.json](MUSE_AUDIO_MANIFEST.json) (resumen auditable y paridad)

---

## 3. Lote 3 ya integrado (`122` clips / voz = `244` totales)

1. **`P0_critica` (`4`/voz):** `story_mono_mapa_p2_v2.mp3`, `extra_37117591.mp3`, `extra_8817d11a.mp3`, `extra_a173f550.mp3` (cuarentena `lugares_extra` levantada).
2. **`P1_alta` (`47`/voz):** `5` clips de `Yoyo` (llana `es-MX`), `33` palabras `es-MX` (`ocho_vocab` reutiliza `num_8.mp3`) y `9` instrucciones dedicadas (pista de trazo, laberinto, `SentenceComposer` ×4 y `WritingWordsGame` ×3).
3. **`P2_media` (`65`/voz):** `2` intros de secciones renombradas, `2` consignas sonido vs grafía (§12), `27` nombres oficiales aislados (`letter_name_<key>.mp3`) y `34` conteos silábicos.
4. **`P3_baja` (`6`/voz):** `hielo_r4` y `reinoDragones_r1..r5`.

---

## 4. Pautas prosódicas de referencia (`es-MX`, futuras entregas)

- **Tono general:** adulto juvenil cálido, alegre y tranquilo (~`0.94×`–`1.0×`).
- **Equivalencias mexicanas:** `B`/`V` → `/b/`; `S`/`C(ce,ci)`/`Z` → `/s/` (seseo); `LL`/`Y` → `/ʝ/` (yeísmo); `H` muda (salvo `CH`); `Ñ` → `/ɲ/`; `GÜE/GÜI` pronuncia la `u`, `GUE/GUI` `u` muda.
- **Formato técnico:** MP3 válido (`44.1 kHz` mono `128 kbps`, `loudnorm I=-16`, sin recortes, > `2,500` B).

---

## 5. Checklist de escucha humana dirigida (`184` archivos activos)

Escuchar ambas voces de [MUSE_AUDIO_REVISION_PENDIENTE.csv](MUSE_AUDIO_REVISION_PENDIENTE.csv) antes de la aprobación final:
- **Prioridad `P1_alta` (`33` archivos):**
  - **`7` clips cortos de Lote 3** señalados en `public/audio/informe-audios.md` por puntuación auxiliar: `letter_name_b.mp3`, `letter_name_c.mp3`, `letter_name_j.mp3`, `letter_name_n.mp3`, `letter_name_q.mp3`, `word_bicho.mp3`, `word_enojo.mp3`.
  - `word_masa.mp3` (anomalía binaria: femenina `33,534` B vs masculina `87,678` B, ratio **`2.61×`**).
  - `Ñ`: `abc_nn.mp3`, `sel_nn.mp3` y clip de `"Ñandú"` (`revisar_fase8_nandu_frecuencia`).
  - `W`: `abc_w.mp3`, `sel_w.mp3` y clip de `"Waffle"` (`revisar_fase8_waffle_prestamo`).
  - Sílabas sensibles (`ce/ci`, `ge/gi`, `gue/gui`, `que/qui`, `z`, `v`, `h`, `ll`, `ñ`, `x`, `r`).
- **Prioridad `P2_media` (`151` archivos):** resto de `abc_*`/`sel_*`, resto de `sil_*`, números clave (`num_0`, `num_1`, `num_16`, `num_22`, `num_23`, `num_26`, `num_100`), mexicanismos, hiatos, diéresis, préstamos y pares homógrafos (`word_uno.mp3` vs `num_1.mp3`, `word_nu_animal.mp3` vs `sil_nnu.mp3`).

---

## 6. Estado de integración y cachés PWA

- `scripts/sync-muse-manifest.mjs` sincronizó `src/audio/recordedFiles.ts` (`4,219` entradas).
- Cachés PWA migradas de `lea-voice-*-v3` a **`lea-voice-femenina-v4` / `lea-voice-masculina-v4`** (`v1/v2/v3` en `LEGACY_VOICE_CACHE_NAMES`).
- Próximo salto si hubiera una entrega correctiva tras la escucha humana: **`lea-voice-femenina-v5` / `lea-voice-masculina-v5`**.
