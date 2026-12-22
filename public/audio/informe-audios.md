# Informe de grabación Muse — LEA (2026-12-21)

Paquete: `muse-entrega/` del PR #29 (commit 4854fb7), punto 3 del mensaje de Antigravity.

- Femenina (`avocado_v2:vdc_11859_es_mx`): **122/122** MP3 en `audio/femenina-natural/`
- Masculina (`avocado_v2:vdc_NOID15_es_mx`): **122/122** MP3 en `audio/masculina/`
- Total: **244 MP3**, nombres exactos de los lotes (114 NUEVA + 8 REGENERAR por voz), sin duplicados, sin faltantes, sin archivos extra.
- Formato: MP3 mono, 44.1 kHz, 128 kbps, volumen normalizado (loudnorm I=-16). Tamaño total aprox. 7.8 MiB.
- No se tocó ningún audio existente; los regenerados usan los nombres versionados del lote.
- Ajustes mínimos por detección de idioma del motor en clips muy cortos (14): se generó con punto final o exclamación conservando la palabra exacta. Escuchar en revisión: letter_name_b.mp3, letter_name_c.mp3, letter_name_j.mp3, letter_name_n.mp3, letter_name_q.mp3, word_bicho.mp3, word_enojo.mp3.
- Sin validación auditiva humana de los 244; pendiente la escucha dirigida de MUSE_AUDIO_REVISION_PENDIENTE.csv.
- Integración (Antigravity): copiar a `public/audio/femenina-natural/` y `public/audio/masculina/`, correr `node scripts/sync-muse-manifest.mjs`, subir caché de voz v3 → v4 y levantar cuarentena §40 según MUSE_INSTRUCCIONES_DE_GRABACION.md §6.
