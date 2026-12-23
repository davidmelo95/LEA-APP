# Historial de cambios de LEA

## 22 de diciembre de 2026 — PR #30 fusionado en `main` (`e94cb4d`: Firebase Fase 3 + fix Escritura + Micro-lote 4)
- **Micro-lote 4 correctivo de Muse tras escucha humana ([src/audio/audioGovernance.ts](src/audio/audioGovernance.ts), [scripts/export-muse-package.ts](scripts/export-muse-package.ts), [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) §7):** registrados `6` reemplazos versionados `*_v2.mp3` (`P1_alta`) confirmados por oído del propietario: `word_masa_v2.mp3` (masc), `letter_name_c_v2.mp3` (fem), `letter_name_q_v2.mp3` (ambas), `sil_vi_v2.mp3` (masc), `sil_gue_v2.mp3` (masc) y `sil_qui_v2.mp3` (fem) = **`7` grabaciones efectivas** (`3` `femenina-natural` + `4` `masculina`). Filtrados `lotes-femenina/MUSE_FEMENINA_REGENERAR.csv` (`3`) y `lotes-masculina/MUSE_MASCULINA_REGENERAR.csv` (`4`) con `entryRequiresVoice`; `parityCopyCleanVoiceSpecs` documenta las `5` contrapartes limpias por copia al integrar; `MUSE_AUDIO_REVISION_PENDIENTE.csv` baja de `184` a `178` (`27` `P1_alta` + `151` `P2_media`). Originales preservados byte a byte y activos en `public/audio/*` hasta integrar Micro-lote 4 (`v4 → v5`). Pruebas `audioAudit.test.ts` y `M29` actualizadas.
- **Fix de banner inicial en Escritura y chequeo acústico `P1_alta` ([src/App.tsx](src/App.tsx), [scripts/verify-ui.mjs](scripts/verify-ui.mjs), [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md) §6):** `initialPromptForPlayMeta` fija la consigna desde el primer render de `WritingWordsGame` (elimina el destello de `"¡Listos para jugar!"` observado en `1920×1080`) con aserción inmediata en `verify-ui.mjs` (`Fase 9`). Decodificados con Web Audio API los `66` MP3 de `33` clips `P1_alta`: `0` silencios, `0` clipping, `0` cortes abruptos; `26/33` parejos (`5/7` cortos de Lote 3 limpios) y `7` prioritarios para escucha humana (`word_masa.mp3` `5.06×`, `letter_name_c.mp3` `2.63×`, `letter_name_q.mp3`, `sil_vi.mp3`, `sil_gue.mp3`, `sil_qui.mp3`, `sil_re.mp3`). Cero MP3 alterados.
- **Conciliación segura de avances divergentes ([src/cloud/reconcileProgress.ts](src/cloud/reconcileProgress.ts), [src/cloud/baseSnapshotStore.ts](src/cloud/baseSnapshotStore.ts)):** conciliación **3 vías** (instantánea base en IndexedDB `lea_cloud_meta_idb` separada de `lea_app_idb`/`DB_VERSION = 4`) y **2 vías** (conservadora sin base). Suma deltas sin duplicar estrellas ni compras de tienda (`SHOP_PRICE_BY_ID`), une sesiones/niveles/premios/perfiles, preserva debilidades (`itemMastery`, `skills`, `confusions`, `nextReviewAt` más urgente), `13` dimensiones adaptativas, `dispenser`, `topicStudy` y fusión por campo de cosméticos/`petPosition`. Fix de idempotencia en `recentCategories`.
- **Retención de copias y control Spark ([src/cloud/retentionPolicy.ts](src/cloud/retentionPolicy.ts), [src/cloud/firebaseClient.ts](src/cloud/firebaseClient.ts)):** archivos `archive-...` (`^[a-zA-Z0-9-]{16,64}$`), límites `6` archivos (`2` mínimos, `30 d`), `4` otros dispositivos (`60 d`), `14` totales (nunca borra `shared-progress-v1`, este dispositivo ni la única copia), `listCopyHeads` y `deleteCopy` atómico en `writeBatch` con confirmación en 2 pasos en [src/components/CloudBackupPanel.tsx](src/components/CloudBackupPanel.tsx).
- **Preferencias locales por dispositivo ([src/cloud/devicePreferences.ts](src/cloud/devicePreferences.ts), [src/cloud/syncPolicy.ts](src/cloud/syncPolicy.ts)):** `audio` y `accessibility` se conservan localmente por omisión al sincronizar y se excluyen del hash de conflicto con `{ ignoreDevicePreferences: true }` (manteniendo `progressHash(db)` retrocompatible).
- **Validación y merge certificado en `main` (`e94cb4d` / `e94cb4dea66cf49d3cfd7272af6914856254d783`, autorizado explícitamente):** checks sobre head `9748cc4` — `Validación LEA` [`51121264559`](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264559) (**4/4 `pass`**), `Seguridad Firebase LEA` [`51121264577`](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264577) (`emulator` **`pass`**, `59s`) y Netlify Deploy Preview ([`6b2ab12581be3ea337d8a9dc`](https://app.netlify.com/projects/leajdrm/deploys/6b2ab12581be3ea337d8a9dc), **`pass`**, https://deploy-preview-30--leajdrm.netlify.app). Local (`Node v22.23.5`): `lint` `0`, `npm test` `283/283`, `src/cloud/*.test.ts` `25/25`, `npm run build` `7.64 s` (`49` precache / `13,318.88 KiB`, `v4` OK, `public/` restaurado). Sin cambios en `firestore.rules`, `public/audio/*`, `Muse Audios/`, `package-lock.json`, 7 SHA-1 ni PR #26. Pendientes: grabación e integración de Micro-lote 4 (`7` grabaciones, `v4 → v5`), escucha humana de `178` MP3, prueba física Firebase 2 dispositivos y prueba física Android/offline.

## 22 de diciembre de 2026 — PR #29 fusionado en `main` (`5f6c42d`, Fase 11 Lote 3 de Muse)
- Fusionado [PR #29](https://github.com/davidmelo95/LEA-APP/pull/29) (`1a8c318` + `132843e`) en `main` (`5f6c42d3d4b51f5782c26d1ab38d5a489d08c8b2`) con autorización explícita del propietario: `4,219` MP3/voz (`8,438` totales), `0` pendientes en `muse-entrega/`, caché PWA `lea-voice-*-v4`, `34` reemplazos `es-MX` promovidos, cuarentena `lugares_extra` levantada, `Yoyo`/`melón`/`ActivityCard.tsx:21` cerrados. `Validación LEA` [`51084504181`](https://github.com/davidmelo95/LEA-APP/actions/runs/51084504181) en `main`: **4/4 `success`**.

## 21 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 10 (documentación final, PR y Deploy Preview, sin fusionar)
- **Certificación CI exacta del SHA de código `e9f2a97` (`e9f2a978789c45801bd1529d732aa76fc9fcdd79`, `85` archivos modificados en `origin/main..e9f2a97`, `+16,474 / -271`):**
  - `Validación LEA` run [`50914622746`](https://github.com/davidmelo95/LEA-APP/actions/runs/50914622746) (Node 24): **4/4 jobs `success`** (`validate` `1m22s`, `verify-ui (core)` `11m56s`, `verify-ui (worlds)` `7m45s`, `verify-ui (levels)` `11m45s`; `0` `FAIL`, `"errors": []`, `"missing": []`, `vocabulary: 617`, `decodable: 500`, `educationalKeys: 628`, `worlds: 32`, `worldMissing: []`).
  - `Seguridad Firebase LEA` run [`50914626640`](https://github.com/davidmelo95/LEA-APP/actions/runs/50914626640): `emulator` **`success`** (`53 s`).
- **Informe integral y actualización de continuidad (commit puramente Markdown):** creado [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md) (§45/§47) y actualizados `AGENTS.md`, `README.md`, `LEA_ESPECIFICACION.md` (`Anexo AF`), `LEA_PLAN_MAESTRO_PEDAGOGICO.md` (`v3.0`), `LEA_CHECKPOINT_PEDAGOGICO.md`, `LEA_ESTADO_ACTUAL.md`, `LEA_DESARROLLO.md`, `LEA_PENDIENTES.md`, `LEA_CUMPLIMIENTO.md`, `LEA_AUDITORIA_CIERRE.md` y `LEA_FIREBASE_PRUEBAS.md`. `0` cambios en `src/`, `scripts/`, `.github/`, `public/`, `Muse Audios/`, `firestore.rules`, `package-lock.json`, `LEA_AUDITORIA_VOCABULARIO.csv` ni `muse-entrega/`.
- **Publicación y pendientes honestos:** PR hacia `main` y Deploy Preview de Netlify listos para revisión (**sin fusionar a `main` `20719d0`**; PR #26 intacto). Quedan pendientes grabación Muse (`114` `NUEVA` + `8` `REGENERAR` = `122`/voz / `244` totales), escucha humana de `175` MP3 (`word_masa.mp3` `2.61×` primero), salto de caché `v3`→`v4`, observación menor `src/components/ActivityCard.tsx:21`, etiquetas menores en SHA-1 bloqueados, pruebas físicas Android/offline y sincronización física Firebase.

## 21 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 9 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **Matriz independiente de 36 pruebas y auditoría generativa ([src/engine/linguisticMatrix36.test.ts](src/engine/linguisticMatrix36.test.ts), [src/engine/generativePedagogicalAudit.test.ts](src/engine/generativePedagogicalAudit.test.ts)):** `+38` pruebas (`38/38` pass), cubriendo exhaustivamente los bancos finitos activos (`Bloque A`) y de forma representativa multi-semilla (`1..15`) los generadores dinámicos, dificultades `1..5`, familias, ayudas `LearningAids`, `12` memoramas (tope único de `4` pares en dificultad `1`, Anexo N), `11` lógicas, planificación y `30/30` distractores `practice_initial_*`.
- **UI y verificación Chromium real ([src/games/LogicAndStoriesGames.tsx](src/games/LogicAndStoriesGames.tsx), [scripts/verify-ui.mjs](scripts/verify-ui.mjs)):** añadido `data-reading-modality` al escenario activo `data-game-stage="cuentos"`, soporte opcional `VERIFY_UI_FILTER` (sin efecto en CI) y bloque `Fase 9` cubriendo las 8 resoluciones horizontales (`568×320`–`1920×1080`). `6` capturas `ui-audit/fase9-*.png` inspeccionadas visualmente sin recortes ni solapamientos.
- **Validación local (Node `v22.23.5`):** `lint` (`0`), `npm test` (`272/272`, `pipefail`), `src/cloud/*.test.ts` (`14/14`), `build` PWA (`5.10s`, `49` precache / `13,269.99 KiB`, `public/` restaurado), 5 exportadores idempotentes (`a19af2a3…`, `muse-entrega/` sin diff). En Chromium local, la corrida completa alcanzó `600 s` avanzando por los 135 PNG de 27 mundos; la corrida focalizada (`VERIFY_UI_FILTER`) pasó `Fase 9`, `Iteración 3`, `Respaldo`, `Abecedario`, `Trazos`, `Composición creativa` y `Estudio temático` (`errors: []`, `missing: []`).
- **Corrección tras CI `50904772733` (`9b0ba32`):** `firebase-rules.yml` (`50904777632`) pasó (`1m04s`), mientras `lea-ci.yml` (`50904772733`) reveló un bug real en [src/engine/sessionPlanner.ts](src/engine/sessionPlanner.ts) (al rotar con `sessionIndex > 0` movía la ronda 1 fuera de `primaryMechanic`, ej. `monoComplete` → `monoListen`) y superó `timeout-minutes: 15` tras `OK Composición creativa`. Fijada la ronda 0 a la mecánica elegida (+ regresiones en [src/engine/sessionDeduplicator.test.ts](src/engine/sessionDeduplicator.test.ts)); revalidado local (`272/272`, `14/14`, `build` `6.15s` / `13,270.26 KiB`, repro Chromium `4/4` OK).
- **Paralelización CI (`b771ae8` → matriz 3×):** `firebase-rules.yml` (`50909047776`) pasó (`51s`) y `lea-ci.yml` (`50909043636`) cerró con **`0` `FAIL`** (`OK Atrás`, `32/32` mundos, `990/990` casos) pero agotó `25m0s` en serial. Particionado [scripts/verify-ui.mjs](scripts/verify-ui.mjs) con `VERIFY_UI_GROUP` (`core` ⊔ `worlds` ⊔ `levels`, `reporte-<group>.json` y guarda no-vacía) y matriz paralela `verify-ui` en `.github/workflows/lea-ci.yml` sin omitir ninguna comprobación. `public/audio/*`, `Muse Audios/*`, `firestore.rules` y 7 SHA-1 intactos. Pendientes: CI Node 24/emulador de este commit, Fase 10, grabación Muse/escucha humana y pruebas físicas.

## 21 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 8 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **Auditoría binaria y paquete oficial para Muse ([src/audio/audioGovernance.ts](src/audio/audioGovernance.ts), [scripts/export-muse-package.ts](scripts/export-muse-package.ts), [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md)):** reconciliados los **`8,194` MP3** en disco (`4,097`/voz: `630` `orig_630` + `3,467` `lote2_3467`, `0` cabeceras inválidas, `0` `<2,500` B, `1` anomalía `word_masa.mp3` `2.61×`). Partición exacta `CONSERVAR: 3,573`, `REUTILIZAR: 10`, `REGENERAR` (origen en disco preservado): `8`, `RETIRAR_ACTIVO: 331`, `REVISION_AUDITIVA_PENDIENTE: 175`. Generados los `8` entregables oficiales + `4` lotes femenino/masculino en `muse-entrega/` (`114` `NUEVA` + `8` `REGENERAR` = **`122`/voz** / **`244` totales**; excluidos `r6..r10` de `reinoDragones` ya grabados). **Cero MP3 regenerados ni eliminados.**
- **Guardas §40 y silencios UI corregidos:** bloqueo de `8` `BLOCKED_CONTRADICTORY_CLIP_FILES` y aislamiento `contentType: 'letter'` en [audioEngine.ts](src/audio/audioEngine.ts); respaldo `word`→`numeros` (`dos`, `tres`, `ocho`, `trece`, `quince`; `uno` conserva `word_uno.mp3`); cuarentena §40 de `lugares_extra` (`ACTIVE_CLASSIFY_GROUPS` en [exerciseGenerator.ts](src/engine/exerciseGenerator.ts)); altavoces de [ActivityCard.tsx](src/components/ActivityCard.tsx) y [AdventureMap.tsx](src/components/AdventureMap.tsx) conectados a clips Muse reales; `word:*` en [StudyHub.tsx](src/components/StudyHub.tsx) y avance manual/pista en [WritingTraceGame.tsx](src/games/WritingTraceGame.tsx).
- **Validación local (Node `v22.23.5`):** `lint` (`0`), `npm test` (`234/234`, `+5` pruebas en [audioAudit.test.ts](src/audio/audioAudit.test.ts)), `src/cloud/*.test.ts` (`14/14`), `build` PWA (`3.92s`, `49` precache / `13,269.91 KiB`, `public/` restaurado), `export-muse-package.ts` idempotente SHA-256, CSV léxico intacto `a19af2a3…` y exportadores OK (`2` pendientes §40). `public/audio/*`, `Muse Audios/*`, `firestore.rules` y 7 SHA-1 intactos. Pendientes: Fases 9–10, grabación Muse/escucha humana, CI Node 24 y pruebas físicas.

## 21 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 7 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **13 dimensiones y guardas §31 ([src/types/lea.ts](src/types/lea.ts), [src/engine/adaptive.ts](src/engine/adaptive.ts), [src/App.tsx](src/App.tsx)):** separadas las 13 dimensiones educativas (`ALL_EVIDENCE_DIMENSIONS`, `inferEvidenceDimensions`, `recordAttemptOnDimension`/`recordAttemptOnDimensions`), evitando contaminar `autonomous_reading` con comprensión oral (`cuentos`/`listen_*`). Corregida categoría `practice_*` → `'phoneme'`; ayudas ≠ dominio autónomo; intentos ambiguos descartados; antimemorización repetitiva (`distinctContextKeys`, `distinctSessionIds`, `isConsolidatedMastery`, `applySessionOutcomeToSkill`).
- **Variedad pedagógica y migración idempotente ([sessionPlanner.ts](src/engine/sessionPlanner.ts), [sessionDeduplicator.ts](src/engine/sessionDeduplicator.ts), [pedagogicalMigration.ts](src/engine/pedagogicalMigration.ts)):** eliminadas repeticiones consecutivas en `sumas`/`restas` y en `numeros` `numericMax > 10` (cierre de `findNum`), añadidos `sessionIndex`, `isObjectiveScopedPlan`, `rng` determinista y balance por categoría. Migración v0→v1 idempotente preservando `DB_VERSION = 4`, progreso, estrellas, premios, compras y `firestore.rules`; `canJoinSharedAutomatically` protege `evidenceByDimension`.
- **Validación local (Node `v22.23.5`):** `lint` (`0`), `npm test` (`229/229`), `src/cloud/*.test.ts` (`14/14`), `build` PWA (`26.14 s`, `49` precache / `13,246.45 KiB`, `public/` restaurado), CSV idempotente `a19af2a3…` y exportadores OK (`2` pendientes §40). Pendientes: Fases 8–10, CI Node 24 y pruebas físicas/emulador Firebase.

## 20 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 6 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **Auditoría visual completa e informe [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md) (`F6.1`–`F6.6`):** inspeccionadas en Chromium (`/usr/bin/google-chrome`) las **9** hojas `vocabulario-01..09.html` (`617` vocablos / `628` claves educativas, `0` fallbacks) y las **8** hojas `motivos-01..08.html` (`32` mundos, `worldMissing: []`, `actorGaps: ["pez"]` y etiquetas menores dentro de SHA-1 documentadas sin alterar escenarios aprobados Anexo R).
- **Nuevo módulo [src/art/EsMxVisualArt.tsx](src/art/EsMxVisualArt.tsx) (34 SVGs pastel orgánicos):** **10** nuevas ilustraciones de `PENDING_ES_MX_REPLACEMENTS` (`ruleta`, `ocho_vocab`, `pavo`, `guerrero`, `menique`, `lechuga`, `ninera`, `noche`, `bicho`, `feliz`), **4** correcciones semánticas obligatorias (`cometa` celeste, `copa` de cristal, `lima` dulce mexicana, `limon` verde mexicano), **3** refinamientos (`pote`→frasco, `polo`→playera, `quema`→fogata) y **17** mejoras activas (`brazo`, `brocha`, `codo`, `dulce`, `elfo`, `ninita_vocab`, `mesita`, `nudo`, `puno_vocab`, `pipa`, `sueter`, `tela`, `traje`, `trapo`, `zapato` en `ALPHABET Z`, `bano_vocab`, `miel`).
- **Cuarentena §40 y pruebas:** `PENDING_ES_MX_NEW_ART_KEYS` en [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) mantiene las 10 claves nuevas fuera de `UNIQUE_IMAGE_GALLERY` (`472`) y `EXPANDED_CLASSIFY_GROUPS` hasta Fase 8 (audios Muse). Metadatos actualizados en `illustrationCatalog.ts`, `VocabularyExpansionArt.tsx` y `PracticeVocabularyArt.tsx`. Añadidas 2 pruebas independientes en [src/art/visualAudit.test.ts](src/art/visualAudit.test.ts) verificando unicidad, separación de pares y cuarentena §40. Sin tocar `public/audio/*`, `firestore.rules` ni los 7 archivos bloqueados por SHA-1.

## 20 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 5 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **Catálogo §18:** creado [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md) con las 12 familias de actividades y sus 14 atributos pedagógicos obligatorios.
- **Frases, escritura y `buildWord` (`F5.4`–`F5.6`):** excluidas `phrase_exp_dame_pomo` de los pools activos (`ACTIVE_DECODABLE_PHRASES` `310`, `283` guiadas, `WRITING_EXERCISES` `1,024`, preservando `DECODABLE_PHRASES` `311` históricos); eliminados `7` distractores duplicados por tilde y `30` homófonos en `buildWord` (`getWrittenSyllableKey` en `LiteracyGames.tsx`); feedback amable de tildes y leyenda `"Una letra por cuadro. Tildes opcionales."` sin reducir áreas táctiles PR #28.
- **Memorama, cuentos, matemáticas y lógica (`F5.7`–`F5.10`):** `0` colisiones fonéticas en `letra_dibujo` y `silaba_silaba`; `cuentos_lv_6` → `"El reino de cristal"`, `cohete_estrellas` `e2` → `"¿A dónde viaja primero el gato astronauta?"` (§40), bandera Fase 8 en `mono_mapa` `m2`, subtítulos honestos y `data-reading-modality`; concordancia singular en resta/acierto de matemáticas; `UNIQUE_IMAGE_GALLERY` depurada a `472` concretos (100 % con clip Muse), `EXPANDED_CLASSIFY_GROUPS` depurado y `shapes` corregido a `"una estrella"` (§40).
- **Validación local (Node `v22.23.5`):** `lint` (`0`), `npm test` (`218/218`, nueva suite `src/engine/activityAudit.test.ts`), `src/cloud/*.test.ts` (`13/13`), `build` PWA (`6.89 s`, `49` precache / `13,202.60 KiB`, `public/` restaurado), CSV idempotente (`a19af2a3…`) y exportadores OK (`2` pendientes transparentes §40 para Fase 8 con respaldo grabado de Muse en ambas voces). Pendientes: Fases 6–10, CI Node 24 y pruebas físicas.

## 20 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 4 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **Módulo curricular [src/data/curriculumProgression.ts](src/data/curriculumProgression.ts) y [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md) (`F4.1`–`F4.5`):** formalizadas las **18** habilidades flexibles acíclicas (`CURRICULUM_SKILLS`), metadatos estructurales de las **20** familias (`SYLLABLE_FAMILY_METADATA`), **12** grupos futuros sin cuotas artificiales y helpers de verificación real (`verifyPhraseDecoding`, `resolvePhraseReadingMode`, `classifyStoryReadingModality`).
- **Nomenclatura y preservación de IDs:** `"Monosílabos"` → **`"Familias silábicas"`** (conservando `id: 'mono'`, `spokenIntro` → `inst_mono_choose.mp3`); `id: 'silabas'` → **`"Palabras y frases"`** (`"Formar palabras"` en submenú Lectura, `inst_word_build.mp3`); `abc_lv_2` → `"Sonido inicial"`; `cuentos_lv_14` → `"Lectura acompañada"`. Selectores actualizados en `scripts/verify-ui.mjs`.
- **Abecedario `es-MX` (27 letras oficiales, sin `CH`/`LL`):** añadido `officialName`, `soundKind`, `phonemesEsMx`, `orthographicNote` y banderas Fase 8 (`Ñ`, `W`, `Y`). Por §40 (Opción A), `Y` conserva `word: 'Yoyó'` sincronizado con sus 5 MP3 grabados y declara `preferredSpellingEsMx: 'Yoyo'`.
- **Verificación real por contenido:** `500/500` `DECODABLE_WORDS`, `requiredFamilies` corregidas en `27` frases clásicas (`0` familias faltantes en `311/311` frases), guarda `resolvePhraseReadingMode` en `LiteracyGames.tsx` (`phraseRead`) degradando las `18` frases con sílabas no enseñadas a `listen_comprehend`, y `STORY_READING_INFO` para los `16/16` cuentos (`comprension_oral`/`lectura_acompanada`).
- **Validación local (Node `v22.23.5`):** `lint` (`0`), `npm test` (`212/212`, nueva suite `curriculumProgression.test.ts`), `src/cloud/*.test.ts` (`13/13`), `build` PWA (`8.07 s`, `49` precache / `13,200.25 KiB`, `public/` restaurado), CSV idempotente (`b5d5e381…`) y exportadores OK (`0` pendientes Muse en catálogo actual). Pendientes: Fases 5–10, CI Node 24 y pruebas físicas.

## 20 de diciembre de 2026 — Auditoría lingüística `es-MX`: Fase 3 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **Motor centralizado [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts) (`F3.0`–`F3.14`):** 27 letras oficiales, 5 dígrafos, ortografía estricta (`ñ≠n`, `ü≠u`), fonología `es-MX` (`B/V`, seseo `S/C/Z`, `C/Q/K`, `G/J`, `GU/GÜ`, yeísmo `LL/Y` + `Y` vocálica, `R/RR` posicional, `H` muda, `X` contextual, `W`, `K`), silabeo real RAE/ASALE (`0` discrepancias en `617/617` palabras), rima tónica real, validación `initial_tolerant`/`strict_orthography`, detector de distractores ambiguos y decodificabilidad sin subcadenas.
- **Fonología, escritura y generador:** `0` conflictos de grafía mixta en los `367` `practice_initial_*` (eliminados los 2 singletons `oral_zapato`/`oral_koala` → `980` ejercicios activos), `73/73` rimas consonantes sin distractores asonantes/consonantes, `Ü ≠ U` preservada en `writingPractice.ts` y `handwriting.ts`, y `comparePhonological`/`toPhonologicalEsMx` en `exerciseGenerator.ts`.
- **Validación local (Node `v22.23.5`):** `lint` (`0`), `npm test` (`208/208`, nueva suite `linguisticsEsMx.test.ts`), `src/cloud/*.test.ts` (`13/13`), `build` PWA (`49` precache / `13,187.68 KiB`), CSV idempotente y exportadores OK (`0` pendientes Muse en catálogo actual). Pendientes: Fases 4–10, CI Node 24 y pruebas físicas.

## 20 de diciembre de 2026 — Auditoría lingüística y pedagógica `es-MX`: Fases 0, 1 y 2 (`feat/auditoria-linguistica-pedagogica`, sin fusionar)
- **Fase 0–1 (`27e5fa4`, `cac0bcb`):** respaldo `backup/pre-auditoria-linguistica-2026-12-19`, [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md), [LEA_CHECKPOINT_PEDAGOGICO.md](LEA_CHECKPOINT_PEDAGOGICO.md), [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) y [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md).
- **Fase 2 (`F2.0`–`F2.17`):** auditoría palabra por palabra de las `618/618` entradas ([LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv): `CONSERVAR:527, RELEGAR_ORAL:41, SUSTITUIR:29, RETIRAR_ACTIVO:15, CORREGIR:6`), nueva política léxica [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) y bancos jugables `ACTIVE_*` (`421` palabras activas, `420` decodificables activas, `532` únicas activas, `982` ejercicios fonológicos activos, `1,026` escritura, `468` trazos, `791` temas de estudio) preservando intactos los IDs históricos (`WORDS` 501 / `DECODABLE_WORDS` 500 / `PRACTICE_WORDS` 467).
- **Cuarentena §40:** `34` reemplazos/refuerzos `es-MX` registrados en `PENDING_ES_MX_REPLACEMENTS` con `audioStatus: 'pendiente_muse'` sin inyectarse antes de sus SVGs (Fase 6) y grabaciones Muse (Fase 8). `0` MP3 regenerados.
- **Fixes incluidos:** `SYLLABLE_FAMILIES.PL:pli` (`plisado` → `aplica`), `CLASSIFY_GROUPS.frutas` (`banana` → `platano`) y normalización de claves base en `pickUnusedArt` de `oddOne` (`cognitiveVariety.test.ts` `seed=8`).
- **Validación local (Node `v22.23.5`):** `lint` (`0`), `npm test` (`193/193`), `src/cloud/*.test.ts` (`13/13`), `build` PWA (`49` precache), CSV idempotente y exportadores OK (`0` pendientes Muse en catálogo actual). Pendientes: Fases 3–10, CI Node 24, pruebas físicas Android/audio/Firebase y autorización para fusionar a `main`.

## 13 de diciembre de 2026 — plan integral autorizado (Anexo L)
- CI del PR #6 previo aprobada; ampliar de manera incremental sin fusionar revisiones no comprobadas.
- Continuidad de Inicio por área/familia, refuerzo con retorno al objetivo de lectura, selección adaptativa con evidencia y menor repetición.
- +69 palabras (150 totales), +59 SVG originales, +267 oraciones (311 totales). Composición propia guiada y retos matemáticos opcionales hasta 100.
- Pruebas unitarias y navegador ampliadas. Pendiente nueva CI, 350 palabras, auditoría visual, nube y aceptación física.


Registro acumulativo por bloque y PR. No confundir fechas de registro con fechas de cada commit. El historial Git conserva los cambios granulares; esta síntesis inicial no pretende reconstruir conversaciones ausentes ni cada commit antiguo. Las decisiones completas están en LEA_ESPECIFICACION.md y la evidencia en LEA_CUMPLIMIENTO.md y LEA_AUDITORIA_CIERRE.md.

## En curso — revisión física y refuerzo pedagógico (13 de diciembre de 2026)
- Anexo K: correcciones de escenarios, hadas/sirenas/palacio, barra inferior negra, estados de propiedad, continuidad por contenido, formación guiada de oraciones, variedad y progresión.
- 20 palabras adicionales con ilustraciones existentes y 16 frases adicionales; pruebas nuevas de continuidad, sílabas, catálogo, anclaje y operaciones. CI y aceptación física pendientes. Nube consultada, no implementada.

## Continuidad documental (PR #5, CI exitosa, fusión pendiente) (13 de diciembre de 2026)
- Propietario aprueba memoria portable para cambiar de IA sin perder el hilo: AGENTS.md, LEA_ESTADO_ACTUAL.md, LEA_PENDIENTES.md y este historial.
- Actualizar README y enlaces de continuidad; preservar historial, añadir evidencia de CI de main tras PR #4. Sin cambios funcionales ni audio.
- Actualizar estado de integración y evidencia al comprobar PR/CI; no afirmar aprobación física.

## 13 de diciembre de 2026 — renovación UX y mundos (PR #4)
- Merge 01945553f33cda8e4acd11303ba572433bba5db2; head de421eae9903dca4eeb828ec4932bc238567a05c.
- 25 ambientes rediseñados, 50 motivos compartidos, siete ambientes sin renovación; motivos de océano y torre según preferencias del propietario; arte en recompensas, juegos y personalización.
- Atuendo manual independiente, nuevo Dino, vestidor/casita persistentes y edición de ocho zonas, panel parental de siete secciones con etiquetas, tienda opcional de 2–4 estrellas y saldo histórico separado.
- Actualización theme-color e inset; no garantía universal de barra nativa Android. Sin cambio de MP3 originales ni motor musical.
- Anexo I. CI de rama 49147688854 y CI de main 49148432961 exitosas; aceptación física pendiente.

## Bloque anterior — audio, mascotas y motivación (PR #3)
- Merge 08ddd184e3f6fa8ac82396acf31b448bdfe7e0c4.
- Catálogo Muse ampliado, exportación de faltantes, cache y selector persistente de mundos, ABC blanco, aviso offline discreto.
- Luna única fue una etapa intermedia; ocho mascotas y vestuario persistente (370cb21), Aventura/Tesoros ilustrados (8d99795).
- 96 prendas, 64 muebles, 40 trofeos, 16 álbumes, ocho misiones, biblioteca progresiva, combinación de seis prendas y color; próxima aventura hacia regalo. Anexos F–H. Conservación de niveles, IDs y audios.

## Bloque anterior — correcciones de uso y auditoría (PR #2)
- Merge 3df3b1ce5c1e49c2cb2a1ab20c7b51cf843655e8.
- Entornos enriquecidos, avatar elegido, reducción de movimiento, instrucciones, condiciones de premios, trazos, estrellas numéricas y corrección de altura en Chromium.
- Pruebas de 12 tamaños, trazos, estrellas y galería de 32 mundos; auditoría detallada. Anexos D–E.

## Base histórica — LEA 2.0 y versión clásica
- Migración de aplicación clásica HTML a PWA modular, 11 áreas, 165 niveles, 32 mundos, adaptación local, progreso y respaldo, dos voces Muse con 1260 MP3. Consultar LEA_DESARROLLO.md y Git para detalles; cifras de pruebas históricas no acreditan HEAD.
- Diseño de referencia LEA_diseno_aprobado.html, criterios pedagógicos y visuales en la especificación. No recuperar requisitos sustituidos.

## Cómo registrar cambios
Añadir arriba fecha/bloque, petición/decisión, alcance, archivos o PR/SHA, pruebas y pendientes. No inventar fechas ni marcar propuestas como aprobadas.


## 13 de diciembre de 2026 — variedad por objetivo (Anexo M)
- +220 contextos ilustrados, +163 SVG, +106 palabras decodificables; 256 decodificables/370 vocablos contextuales únicos/311 oraciones.
- Práctica silábica contextual con rotación y persistencia de ejemplos, segmentación exacta, dominio por familia; fonología oral ampliada y rangos numéricos consistentes.
- Pruebas y reporte de cobertura por tema incorporados; pendiente comprobar CI del head final, completar 244 palabras y auditoría de las otras áreas, revisión física, mundos y nube.


## 13 de diciembre de 2026: Anexo N
- Variedad generativa en memoria y lógica, 100 sílabas y palabras cortas trazables, 4 composiciones de rompecabezas por mundo y 8 cuentos nuevos con 16 preguntas.
- Pruebas nuevas y reporte cognitivo; verificar CI exacta, revisión física y pendientes de vocabulario, mundos y nube.


## 13 de diciembre de 2026: Anexo O
- Ayudas auditivas y visuales permanentes e independientes por perfil y 11 materias; conteo autónomo por omisión, registro de apoyos y normalización de respaldos. Pruebas de reglas y navegador; revisión física pendiente.


## 13 de diciembre de 2026: Anexo P
- Meta de 500 palabras estrictamente decodificables y 617 vocablos ilustrados totales; +247 dibujos, 100 sílabas con contexto real.
- Ejemplos corregidos, ELEFANTE sólo oral, nivel avanzado con las 20 familias y repaso de sílabas pendientes. Reporte de cobertura separado por objetivo; revisión humana y CI final pendientes.


## 13 de diciembre de 2026: Anexo Q
- 32 mundos integrados en sistema de motivos compartidos, 15 SVG temáticos nuevos, gema de ámbar explícita, posiciones corregidas, rompecabezas con motivos en entorno apropiado y 320 tesoros conservados.
- Auditoría real de 617 vocablos y 628 claves educativas; exportación de 17 hojas de contacto y reporte gráfico. Validación exacta del último SHA e inspección física pendientes.


## 13 de diciembre de 2026: Anexo R
- Restauración exacta del arte previo a Q, 29 redibujos orgánicos de tarjetas, palabras visibles, audio discreto, preguntas silábicas naturales, navegación Atrás y manifiesto PWA negro. Conserva currículo y progreso. Revisión física y aprobación estética pendientes; nube en pausa.


## 13 de diciembre de 2026: Anexo S (rama de trabajo)
- Fútbol en lugar de ninja, mejoras puntuales de baile real, océano, sirenas y arquera; conserva IDs históricos.
- Audio sin texto, tipografía más suave, separación fonológica, objetos de conteo delimitados, trazos tolerantes y borrado de gestos rechazados, historial interno y progresión numérica libre por evidencia.
- Pendiente validar CI y Android, incluida barra inferior nativa; no fusionado.


## 13 de diciembre de 2026: Anexo T
- Primera ronda de cierre: historial real sin reinsertar entradas al regresar, tema Android negro, sirena y zapatilla, cinco dibujos, diagnóstico de arte idéntico, recuperación de fallo de audio, progresión de aritmética libre y objetivos de lectura.
- Nube excluida de publicación. CI, auditoría visual/auditiva integral y prueba física pendientes.


## 13 de diciembre de 2026: Anexo U
- Fase 2 de cierre: avance por evidencia de objetivos de 90 niveles centrales, conteo inicial gradual, alcance de ABC, lectura independiente separada de escucha, escritura de cifras separada de reconocimiento y corrección de resta concreta.
- Pruebas de alcance de objetivos y estructura 165 niveles. CI fase 2 pendiente; fase 1 validada. Sin nube ni fusión.


### 13 de diciembre de 2026: Anexo U, corrección y ampliación
- Objetivo de contar sílabas de tomate vuelve a ser alcanzable; CI 49179486762 exitosa en c32bb40e.
- Tableros completados habilitan continuación, sin confundir exploración de memoria con lectura/cálculo. Cuentos sin preguntas no se aprueban por defecto. Separación de registros, prerrequisitos de frases y pruebas de actividades auxiliares.
- Validación de la revisión posterior pendiente; no fusionado.


## 13 de diciembre de 2026: Anexo V
- Fase 2 supera CI 49179817738; inicio de fase 3 con inspección de hojas de contacto y 32 portadas.
- 34 ilustraciones educativas redibujadas, incluida raíz de jengibre, sirena completa, animales, objetos cotidianos e iconos de cuentos/rompecabezas. IDs preservados; CI y revisión visual posterior pendientes.


### 13 de diciembre de 2026: segunda pasada Anexo V
- Corrige expresión regular del test SVG; CI 49181063950 exitosa para 34 redibujos, inspeccionados en hoja real.
- 16 acciones redibujadas con contexto y gestos, 50 claves redibujadas acumuladas en fase 3.
- Amplía auditoría a todas las claves de vocabulario, palabras decodificables y decisiones narrativas. Validación de la revisión posterior pendiente.


## Anexo W. Cierre visual e inicio de fase auditiva
- CI 49181506337 exitosa para 50 redibujos; inspección de las 16 acciones y 32 actividades.
- Cola de voz conserva secuencias largas y conteo rápido, velocidad por elemento, protección de cancelación y respaldo español ante bloqueo.
- Se corrigen asignaciones de locuciones de letras, mayúsculas/minúsculas e imágenes de memorama. Pruebas nuevas; validación de revisión de audio pendiente. MP3 originales conservados.


### Anexo W. Segunda pasada
- Primera tanda auditiva pasa CI 49182933948.
- Respaldo español reintenta voces tardías, no mezcla categorías de clips, informa errores y permite narraciones largas. Nuevas pruebas; validación exacta pendiente.


## Anexo X. Estabilidad
- Cierra validación automatizada de fase 4: CI 49183276136.
- Protege registros y recompensas de callbacks tardíos/duplicados, informa fallos de guardado y mejora historial de selectores e Inicio (CI parciales 49183907104, 49183979636).
- Guarda localStorage inmediatamente, replica IndexedDB en orden y elimina color morado de respaldo al arrancar. Nuevas pruebas de regresión; CI exacta y Android real pendientes.


## Anexo Y. Respaldo manual integral
- CI 49184361244 exitosa de estabilidad.
- Respaldo de todos los perfiles y datos persistidos, confirmación previa al reemplazo, rechazo de perfiles duplicados y versiones futuras, éxito sólo tras guardado verificado.
- Nuevas pruebas de ciclo multiperfil y navegador. CI exacta pendiente; sin nube ni fusión.


## Anexo Z. Integración definitiva de Muse
- 8194 MP3 reconocidos; 1260 originales intactos, 6934 nuevos verificados.
- Reproducción sólo MP3; secuencias grabadas para cálculo y órdenes dinámicas; avisos de ausencias sin TTS.
- Descarga offline de 4097 por voz, caché Unicode, cuatro solicitudes simultáneas y estado parcial correcto. Pruebas actualizadas; CI exacta y Android real pendientes.


## Anexo AA · Tablet y panorama (13 dic 2026)
Por solicitud de David: conservar las 31 ilustraciones verticales vigentes y sus animaciones; en horizontal, composición SVG panorámica proporcional por cada uno de los 32 mundos, con extensiones laterales temáticas y sin estirar el dibujo central. Sustituir solo Reino de los Dragones Mágicos por Isla de los Amigos Estelares (recreación vectorial tropical de la referencia, conserva ID interno reinoDragones, diez motivos y diez IDs de tesoros). Trazos: papel proporcional, controles completos y rejilla adaptable a dimensiones reales. Mínimo tres respuestas distintas en conteo, operaciones, sílabas y comparación; construcción de palabras con distractor cuando procede; respetar decisiones narrativas y actividades que por naturaleza no son selección múltiple. Se preservan 165 niveles, progreso, 320 IDs de recompensas y 8194 MP3; anuncio de recompensa de la isla usa locución existente. Verificación de geometría y capturas en móvil y tablet añadida; resultados de CI y revisión física pendientes de esta revisión. No modificar main sin autorización de David.


## Anexo AB · Escenarios completos por orientación (13 dic 2026)
David rechazó el panorama anterior por las dos uniones verticales, el collage y la repetición de motivos. Su criterio: escenas continuas, naturales, con más detalle en horizontal y espacio libre en vertical; conservar identidad y elementos clave. Aprobó las primeras diez ilustraciones de referencia, solicitó nieve con muñeco sin sombrero y nariz de zanahoria en vez de pingüinos, y pidió aplicar los cambios en el proyecto. Se retiró la criatura de la isla de todo arte activo; el primer tesoro se convierte en ramo tropical, conservando su ID. La variante móvil tiene tres motivos principales y la horizontal siete, integrados a su paisaje. Hielo conserva el ID de su cuarto tesoro y sustituye el motivo por muñeco de nieve. Los otros 31 fondos verticales se conservan (salvo motivos de hielo). La nueva ruta de render horizontal no monta el escenario vertical, máscara ni extensiones: diez ilustraciones WebP locales optimizadas y 22 composiciones completas SVG temáticas, incluida la isla. Los SVG son una implementación nativa, no los 22 archivos raster adicionales que aún faltan producir con el estilo exacto de las diez referencias aprobadas. Sin estirar imágenes; los WebP se encuadran proporcionalmente, con recorte periférico según pantalla. Las figuras de las diez ilustraciones raster son estáticas; los otros mundos conservan movimiento decorativo. Pruebas de proporción, carga real, ausencia de paneles y variantes de isla añadidas. Conserva 32 mundos, 165 niveles, 320 IDs de tesoros, 8194 MP3 y almacenamiento. El anuncio de los premios renombrados usa locución genérica existente sin introducir TTS. Respaldo anterior a panoramas: respaldo/2026-12-13-antes-panoramas. Validación de CI y revisión física pendientes para esta revisión; no fusionar sin autorización y pruebas aprobadas.


## 2026-12-17 — Firebase (rama de trabajo, no publicado)
- Inicio de sesión opcional de adulto con Google, consentimiento y respaldos JSON por dispositivo, consulta/descarga, reglas Firestore por UID y pruebas de revisión/tamaño.
- Mantiene guardado local y restauración manual. Sin fusión automática de progresos ni publicación. Pendiente CI y validación física.


## Firebase fase 2 (17-12-2026, PR #27)
La revisión anterior 8ff723c6 obtuvo CI exitosa 50227430635; no valida esta fase. Nuevo formato multipartes: hasta 12 fragmentos de 180000 unidades UTF-16 (sin cortar pares sustitutos), límite adicional 6000000 bytes UTF-8; capacidad efectiva depende del contenido, hasta 2.16 millones de unidades UTF-16. Escritura atómica de manifiesto/partes, eliminación de sobrantes, verificación SHA-256 al leer, compatibilidad de lectura con formato antiguo. Reglas UID Google actualizadas para manifiesto y partes. Copia compartida por cuenta y base de sincronización por instalación; comparación de contenido completo salvo updatedAt global, CAS por revisión, consulta de manifiesto cada 30 segundos con respaldo habilitado; si sólo un lado cambió, avance unidireccional automático según lado, recepción sólo en Inicio/Padres y guardia contra cambios locales durante la lectura. Consentimiento separado de sincronización. Si ambos cambiaron o la instalación no tiene base común, no sumar ni fusionar: adulto elige local/nube y archiva la otra copia antes del reemplazo, con nueva verificación de revisión. Se sincroniza el perfil completo incluidas preferencias; no se distingue aún preferencias locales por dispositivo. Conserva copias independientes y JSON. Pruebas escritas para particionado, Unicode, tamaño, integridad, comparación de base y economía de estrellas; faltan CI exacta, emulador/reglas reales, prueba Android/PWA, interrupciones y conflictos reales, conciliación de eventos divergentes sin pérdida de aprendizaje activo, política de borrado de archivos antiguos/cuotas y autorización de despliegue. No se publica a main ni Firebase ni Netlify en esta fase.

## 2026-12-18 — relevo a Antigravity
- Firebase multipartes y sincronización opcional con conflictos protegidos; correcciones de incorporación de dispositivo y detección de premios en 54f4e13c. Login/respaldo reales confirmados, sincronización física pendiente.
- Rediseño general de Mis tesoros rechazado y revertido. Implementación aislada de tres conceptos aprobados: Vestidor, Casita, Trofeos; resultado físico no aceptado todavía.
- Relevo documentado en LEA_RELEVO_ANTIGRAVITY.md, respaldo de main y autorización expresa para integración de continuidad. Pendiente responsividad integral, CI exacta y aceptación real.

## 2026-12-19 — auditoría responsiva Bloque 1 (`fix/responsive-ui-audit`)
- Base `76c0ce7` (respaldo `backup/pre-responsive-audit-2026-12-19`). Modo horizontal confirmado por el propietario (A1).
- Casita: contenedor exacto `6:5` sin franjas moradas ni mascota flotando, 8 pestañas adaptables sin recorte, `Quitar decoración` fijo y catálogo utilizable en `568×320`–`1920×1080`. Coordenadas `360×300` preservadas.
- Vestidor, Trofeos, Mascotas, Tesoros, Estampitas y menú de colección ajustados en horizontal compacto sin alterar proporciones en tablet/escritorio ni datos/audio/Firebase.
- Verificación local (Node v22.23.5): `lint`, `test` (166/166), `build` y revisión visual de capturas en Chromium. Siguiente: Bloque 2 (Inicio, modales, submenús y Aventura).

## 2026-12-19 — auditoría responsiva Bloque 2 (`fix/responsive-ui-audit`)
- Selector de mundos (`world-preview-modal`) reorganizado en 2 columnas con scroll independiente sin desbordamiento en `568×320`/`640×360` y altura cómoda en escritorio.
- Inicio en `568×320` despeja `.lea-bottom-nav` (+16 px) sin estilos por mundo; `MonoSelectorHub`, `StudyHub`, submenús y `AdventureMap` compactados en horizontal.
- Verificación local (Node v22.23.5): `lint`, `test` (166/166), `build` y capturas `after-b2`. Siguiente: Bloque 3 (gameplay, celebraciones y modal de salida).

## 2026-12-19 — auditoría responsiva Bloque 3 (`fix/responsive-ui-audit`)
- `.lea-ambient-pet` oculto en escenarios `< 380 px` y medido con altura real para evitar recortes (incl. `game-cuentos-1` a `1280×800`).
- `MagicalBubbleStage`: distribución en 1 fila en escenarios anchos/bajos y repulsión en píxeles sin solapamientos en `sumas` lv 15.
- `.lea-trace-dock` compacto sin desbordamiento en `568×320`; `SessionResultCard` sin bordes verdes heredados en estrellas y con `"Más actividades"` visible.
- Verificación local (Node v22.23.5): `lint`, `test` (166/166), `build` y `after-b3`. Siguiente: Bloque 4 (Padres, Onboarding y pantalla de giro).

## 2026-12-19 — auditoría responsiva Bloque 4 (`fix/responsive-ui-audit`)
- `AdultGateModal` en 2 columnas en horizontal baja (`<= 450 px`, sin desbordamiento a `568×320`/`640×360`); `ParentPanel` con cabecera compacta en una sola fila.
- `OnboardingWizard` paso 1 en 2 columnas desde `520 px` y espaciado ajustado para mostrar `Siguiente` completo (`nextBottom: 305 <= 320` en `568×320`).
- `LandscapeGate` sin desbordamiento oculto en vertical (`scrollHeight === innerHeight` exacto en `320×568`, `360×640`, `390×844` y `768×1024`).
- Verificación local (Node v22.23.5): `lint`, `test` (166/166), `build` y capturas `after-b4` (`v2`). Siguiente: Bloque 5 (`scripts/verify-ui.mjs`, suite completa y cierre documental).

## 2026-12-19 — auditoría responsiva Bloque 5 y cierre local (`fix/responsive-ui-audit`)
- `scripts/verify-ui.mjs`: soporte opcional `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`, `Diseños aprobados` alineado a modo horizontal (decisión A1: `568×320`–`1920×1080`) y nueva regresión `Responsividad móvil horizontal y pantalla de giro`.
- `src/index.css:2465`: restaurado `min-height: 34px` en `.lea-trace-actions button` tras fallo `smallTargets: ["trace_done"]` en 30 casos de `escritura` (`568×320` y `844×390`).
- Validación local (Node `v22.23.5`): `lint`, `test` (`166/166`), `build` (`7.57s`), 3 exportaciones sin faltantes ni pendientes Muse, `verify-ui.mjs` (`90/90` comprobaciones y `990/990` casos en lotes acotados por límite local de 600 s; `partB` revalidado tras corrección de trazos) y `after-final` (`pageErrors=0`, 0 hallazgos reales; 8 avisos esperados por borde CSS en `room-casita`).
- Pendientes: CI en Node 24 sobre el SHA final, revisión visual del propietario, pruebas físicas Android/Firebase y autorización explícita para fusionar a `main`.







## 2026-12-19 — Iteración 2 Bloque A: premios en celebración y HUD unificado (`fix/responsive-ui-audit`)
- Corregida la pantalla de finalización (`SessionResultCard` + `finishSession` con `dbRef.current`): SVG real por premio (trofeo, prenda, mueble, estampita, tesoro), selector multi-premio (`1/N`), `+N ★` y celebración de estrella cuando no hay desbloqueo nuevo, sin recorte en `568×320`.
- Unificada altura exacta (`--lea-hud-btn-h`: `38–48 px`) en `Regresar`, `Inicio`, `Ayuda` y `Sonido`, con `Regresar` `1.48×` más ancho en las 8 resoluciones horizontales (`568×320`–`1920×1080`).
- Validación local (Node `v22.23.5`): `lint`, `test` (`167/167`, +1 prueba multi-premio), `build` y auditoría `iter2-after-a` (`pageErrors=0`, `24` pantallas).


## 2026-12-19 — Iteración 2 Bloque B: Tesoros, Vestidor 1:1 + selector y Casita con mascota libre (`fix/responsive-ui-audit`)
- Tesoros con padding interno equilibrado (`8–12 px`, estable entre `1280` y `1920`) y pestañas de filtro en una sola fila.
- Vestidor, Conjuntos y Casita con tarjetas cuadradas `1:1` sin leyendas visibles `"Ganado"`/`"Por ganar"`/`"Puesto"`/`"Colocado"`, diferenciación visual por opacidad, borde e iconos/precio `★`, y etiquetas `aria-label` accesibles.
- Vestidor incorpora selector superior `Prendas individuales` | `Conjuntos temáticos` manteniendo la vista previa de mascota y sin conjuntos al final del listado de prendas.
- Mascota arrastrable libremente en Casita (normal y ampliada) con `rewardProgress.petPosition` en espacio `360×300`, compatible con perfiles heredados y sincronización (`syncPolicy.ts`).
- Validación local (Node `v22.23.5`): `lint`, `test` (`170/170`), `src/cloud/*.test.ts` (`12/12`), `build`, `iter2-after-b` (`pageErrors=0`, `33` pantallas) y prueba real de arrastre/recarga (`153,226 → 254,75 → 306,0 → 306,0`).


## 2026-12-19 — Iteración 2 Bloque C: Mi aventura, Monosílabos y Ajustes (`fix/responsive-ui-audit`)
- Mi aventura redistribuido en 2 columnas horizontales con camino visual de etapas, `Repaso mágico` y extras (`Misiones mágicas` y `Biblioteca de aventuras`) en paralelo.
- Monosílabos compacto: franja horizontal `Forma tus oraciones`, 3 modos + `¡De todo un poco!` en fila, y cuadrículas multi-columna de familias y sílabas.
- Ajustes (`ParentPanel` / `CloudBackupPanel`) con mayor densidad móvil horizontal (`2/3/4` columnas, 4 KPIs en línea, ayudas auditiva/visual emparejadas, voces lado a lado y deslizadores `2×2`).
- Validación local (Node `v22.23.5`): `lint`, `test` (`170/170`), `build` y auditoría `iter2-after-c` (`pageErrors=0`, `40` pantallas, `0` desbordamientos).


## 2026-12-19 — Iteración 2 Bloque D: Escritura, Memorama dinámico, Clasificar y El diferente (`fix/responsive-ui-audit`)
- `Escribe la palabra` reorganizado en 2 zonas con ilustración visible y celdas adaptadas al espacio real (`ResizeObserver`); `Traza la palabra` añade insignia ilustrada junto al modelo.
- Nuevo `src/engine/boardLayout.ts`: `computeMemoryGrid` (Memorama equilibrado para `4..24` cartas en las 8 resoluciones) y `computeBalancedSquareGrid` (fichas cuadradas proporcionales en `El diferente`).
- `Clasificar objetos` renovado con nidos pastel temáticos del mundo activo, tarjetas estilo Polaroid inclinadas, ranura `?`/emparejada y bandeja táctil.
- Validación local (Node `v22.23.5`): `lint`, `test` (`171/171`), `build` (`4.14s`) y auditoría `iter2-after-d` (`pageErrors=0`, `52` pantallas, `ISSUES: []`).


## 2026-12-19 — Iteración 2 Bloque E: cobertura `verify-ui.mjs`, etiqueta restaurada y cierre documental (`fix/responsive-ui-audit`)
- Restaurada la etiqueta `'Crear mi propia oración · '+creative.length` en `src/App.tsx:1736` tras detectarse en `partA2`.
- Actualizado `scripts/verify-ui.mjs`: aserciones del selector superior de Vestidor (`Prendas individuales` | `Conjuntos temáticos`), `[740,360]` en `Diseños aprobados` y nuevo check integral `'Iteración 2: premios en celebración, HUD unificado, tarjetas 1:1, mascota libre y juegos adaptativos'`.
- Validación local (Node `v22.23.5`): `lint`, `test` (`171/171`), `src/cloud/*.test.ts` (`12/12`), `build` (`5.45s`), exportaciones (`617`/`500`/`628`, `0` faltantes, `0` pendientes Muse) y `verify-ui.mjs` en 4 lotes (`partA1` `54/54` previo a `src/App.tsx:1736`, `partA2` `36/36`, `partB` `450/450`, `partC` `540/540` = `92/92` comprobaciones y `990/990` casos, `0` errores, `0` 404). Sin `firebase` CLI local (reglas delegadas a CI `Seguridad Firebase LEA`).
- Actualizados todos los documentos de continuidad afectados (`LEA_ESPECIFICACION.md`, `LEA_RELEVO_ANTIGRAVITY.md`, `LEA_ESTADO_ACTUAL.md`, `LEA_DESARROLLO.md`, `LEA_CUMPLIMIENTO.md`, `LEA_AUDITORIA_CIERRE.md`, `LEA_PENDIENTES.md` y `CHANGELOG.md`). Sin fusión a `main`.



## 2026-12-19 — Iteración 3 Bloque F: fixes CI, auditoría de audio y variedad en «El diferente» (`fix/responsive-ui-audit`)
- Corregidos los 2 fallos de CI `50518530634` (`rotate-screen` detached en `scripts/verify-ui.mjs` y `flex: none` / `min-height: 36px` para `trace_done` en `844×390`).
- Audio sin silencios: colisiones sólo entre categorías distintas (`9` prompts de fonología recuperados), alias verificados en ambas voces (`4098`/`4098` MP3), `playerAudio` reutilizable con `unlock()`, ignorado limpio de `AbortError`/silencio intencional, fallback offline `CacheStorage`, `clipFile` exacto en cuentos y nuevo `src/audio/audioAudit.test.ts`.
- «El diferente» (`oddOne`): 5 rasgos alternados (`object`, `category`, `size`, `color`, `orientation`), historial por sesión sin repeticiones consecutivas, 6 objetivos distintos por sesión y test automatizado de 30 sesiones.
- Validación local (Node `v22.23.5`): `lint`, `test` (`178/178`), `build` OK.

## 2026-12-19 — Iteración 3 Bloque G: recompensas equilibradas y celebración única (`fix/responsive-ui-audit`)
- Dispensador equilibrado (`grantSessionReward`): 1 coleccionable nuevo por sesión educativa elegible (`6+` = 1/sesión, `1..5`/4 = 1 cada 2 sesiones, juegos excluidos, méritos simultáneos en `pendingMeritIds`, idempotencia por `sessionId`, agotamiento sin duplicados, estrellas intactas).
- Celebración sin tarjeta duplicada: eliminada `.lea-next-gift`; la tarjeta izquierda `.lea-result-prize-card` navega directamente al destino exacto (Vestidor/Conjuntos/Casita/Estampitas/Trofeos/Tesoros) con resaltado dorado temporal (`3.5s`).
- 16/16 pruebas obligatorias añadidas (`motivation.test.ts`, `storage.test.ts`, `syncPolicy.test.ts`). Validación local (Node `v22.23.5`): `lint`, `test` (`190/190`), `src/cloud/*.test.ts` (`13/13`), `build` OK y capturas reales en Chromium (`568×320` y `1280×800`).

## 2026-12-19 — Iteración 3 Bloque H: gestos en Trofeos, padding móvil y escritura en tablet (`fix/responsive-ui-audit`)
- Trofeos: deslizamiento horizontal táctil/ratón con `turnTo`, clamp en bordes, toque seguro en tarjetas y respeto a `reducedMotion` (`data-reduced-motion="true"`, `animationName: none`).
- Padding y visibilidad móvil (`568×320` y `844×390`): `Estampitas` `0/16` recortes y fila 2 dentro del marco del libro; `Tesoros` pestañas `Todos`/`Fantasía`/`Aventuras` sin recorte; `Vestidor` filtros en una fila, detalle compacto y azulejo resaltado `inView: true` tras navegar desde la celebración.
- Escritura tablet/PC sin regresiones en ninguna de las 8 resoluciones (`writingRegression: []`): `<canvas>` `754×628` (`1280×800`) y `860×717` (`1920×1080`); celdas de palabra `126×156` en `1024×768`–`1920×1080`.
- Validación local (Node `v22.23.5`): `lint`, `test` (`190/190`), `build` (`5.81s`, 49 precache), Chromium `verify-h.mjs` (`errors: []`).

## 2026-12-19 — Iteración 3 Bloque I: optimización densa móvil de Ajustes (`fix/responsive-ui-audit`)
- Eliminada fila duplicada `← Todos los ajustes` (fusionada en `<header>`, `44px → 38px`) y reemplazados quiebres `sm:` (`640px`) por cuadrículas semánticas desde `520px`.
- Reducción de altura `scrollH` a `568×320`: `progreso` `-43%` (`2008→1142`), `perfiles` `-39%` (`525→320`), `aprendizaje` `-28%` (`1170→839`), `voz` `-44%` (`866→489`, `2/2` voces visibles), `mundos` `-33%` (`475→320`), `accesibilidad` `-33%` (`475→320`, `4/4` visibles), `premios` `-46%` (`1261→680`, `4/4` ritmos visibles), `respaldo` `-28%` (`617→446`). `0` overflow horizontal en las 8 resoluciones y sin regresiones en `1280×800`.
- Validación local (Node `v22.23.5`): `lint`, `test` (`190/190`), `build` (`4.91s`, 49 precache), Chromium `verify-i.mjs` (`errors: []`).

## 2026-12-19 — Iteración 3 Bloque J: `verify-ui.mjs`, proporción Estampitas, Anexo AE y cierre documental (`fix/responsive-ui-audit`)
- Ajustada proporción `.96` de `.lea-book-stamps .lea-sticker` bajo `max-height: 430px` (`src/index.css`) y reubicado `audioNotice` debajo de `voice-selector-grid` (`src/components/ParentPanel.tsx`).
- Añadido check integral `'Iteración 3'` y `await home()` en `'Iteración 2'` dentro de `scripts/verify-ui.mjs`.
- Validación local (Node `v22.23.5`, lotes acotados): `lint` (0), `test` (`190/190`), `src/cloud/*.test.ts` (`13/13`), `build` (`7.24s`, 49 precache), exportaciones (`617`/`500`/`628`, `0` faltantes, `0` pendientes Muse), y `verify-ui.mjs` (`92/92` comprobaciones y `990/990` casos, `0` errores, `0` 404; `escritura` lv 5/8 en `844×390` `smallTargets: []`; `rotate-screen` `OK`; 4 avisos esperados en `rompecabezas` 25/36 a `568×320` aprobados por `zoomVerified`). Sin `firebase` CLI local.
- Formalizado **Anexo AE** en `LEA_ESPECIFICACION.md` y actualizados todos los documentos de continuidad. Sin fusión a `main`.

## 2026-12-22 — Fase 11: integración de Lote 3 de Muse (`1a8c318`), caché `v4` y activación `es-MX` (`feat/auditoria-linguistica-pedagogica`)
- Integrados los `244` MP3 (`122`/voz) entregados en `1a8c318` sin modificar ni eliminar ningún archivo previo: **`4,219` MP3/voz (`8,438` totales)**, `0` cabeceras inválidas, `0` `<2,500 B`, `0` pendientes en `muse-entrega/` y `export-muse-pending.ts`.
- Cachés PWA migradas **`v3 → v4`** (`lea-voice-femenina-v4`, `lea-voice-masculina-v4`, `maxEntries: 4319`, `194`/`186` MB dec., `v1/v2/v3` purgadas).
- `BLOCKED_CONTRADICTORY_CLIP_FILES` ampliado a `14` (preservados en disco); cuarentena `lugares_extra` levantada (`extra_a173f550.mp3`); `mono_mapa` `m2` (`"melón"` + `story_mono_mapa_p2_v2.mp3`); `cohete_estrellas` `e2` (`extra_37117591.mp3`); `ALPHABET` `Y`/`oral_yoyo`/`letra_Y` (`"Yoyo"`/`"yoyo"` + clips `v2`); `27` `letter_name_*.mp3` aislados preservando `"a"`/`"Ese"` en `'palabras'`; `6` premios `hielo_r4`/`reinoDragones_r1..r5`; observación diferida `ActivityCard.tsx:21` (`writing:writeWord`) cerrada.
- Promovidos los `34` reemplazos `es-MX` y `10` SVGs nuevos (`ACTIVE_WORDS: 432`, `ACTIVE_DECODABLE_WORDS: 431`, `ACTIVE_PRACTICE_WORDS: 420`, `ACTIVE_PRACTICE_DECODABLE_WORDS: 286`, `566` únicas activas, `PHONOLOGICAL_EXERCISES: 1,015`, `WRITING_EXERCISES: 1,034`).
- `export-muse-package.ts` idempotente (`CONSERVAR: 3,687`, `REUTILIZAR: 10`, `REGENERAR: 0`, `RETIRAR_ACTIVO: 338`, `REVISION_AUDITIVA_PENDIENTE: 184` — `33` `P1_alta` incl. `7` clips cortos Lote 3 + `word_masa.mp3` `2.61×`, `151` `P2_media`).
- Validación local (`Node v22.23.5`): `lint` `0`, `npm test` `272/272`, `src/cloud/*.test.ts` `14/14`, `npm run build` `20.61 s` (`49` precache / `13,280.67 KiB`, `v4` OK). Sin fusión a `main`.
