# LEA 2.0 — Aprender a leer, escribir y contar jugando

Aplicación web educativa progresiva (PWA) diseñada en **español mexicano (`es-MX`)** para niños de 4 a 8 años (foco principal: niña mexicana de 6 años) que aún no saben leer, optimizada en orientación horizontal para tablets Android de 11", móviles y escritorio, con dos voces oficiales naturales de Muse, motor de aprendizaje adaptativo local y mundos temáticos que rotan automáticamente entre sesiones.

> La versión clásica original se conserva intacta en `juego-de-aprendizaje-exportable.html` y sigue accesible en `/juego-de-aprendizaje-exportable.html` (o `/legacy`).

## Características principales

- **11 áreas educativas**:
  - **5 áreas originales en su orden exacto**: Números, Sumas, **Familias silábicas** (`id: 'mono'`), **Palabras y frases** (`id: 'silabas'`, *"Formar palabras"*) y Abecedario (27 letras oficiales RAE/ASALE con **Ñ**).
  - **6 aventuras adicionales**: Restas, Escritura con dedo (tolerancia de tilde en escritura inicial con `Ñ ≠ N` y `Ü ≠ U`), Memorama (12 variantes), Rompecabezas (2 a 36 piezas), Lógica y Cuentos interactivos (`16` cuentos clasificados como comprensión oral).
- **Motor lingüístico `es-MX` centralizado**: distingue letra, nombre, grafema, fonema, dígrafo, sílaba oral/escrita, acento, rima tónica y decodificabilidad real sin subcadenas (`src/engine/linguisticsEsMx.ts`, `src/data/vocabularyPolicy.ts`, `src/data/curriculumProgression.ts`).
- **Navegación sin necesidad de leer**: instrucciones habladas al entrar, botón grande para repetir audio, pista visual amable y acompañante animado.
- **Motor adaptativo local sin frustración**: **13 dimensiones** de evidencia independientes (oralidad separada de lectura autónoma), ayudas ≠ dominio autónomo, descartado de intentos ambiguos y antimemorización repetitiva, conservando la ronda 1 elegida al rotar sesiones.
- **Rotación dinámica de mundos**: 32 mundos (15 grupo Niña y 17 grupo Niño), 320 asignaciones de objetos y 320 tesoros con identificadores preservados, además de 34 SVGs `es-MX` en estilo pastel orgánico (`src/art/EsMxVisualArt.tsx`).
- **Voz en español mexicano (Muse)**: **`4,219` MP3 por voz** (`8,438` totales: `630` `orig_630` + `3,467` `lote2_3467` + `122` `lote3_122` integrados en Fase 11 desde `1a8c318`, preservando intactos los **1,260 MP3 originales**), **`0` pendientes de catálogo**, descarga offline (`lea-voice-*-v4`), **Micro-lote 4 correctivo pendiente (`6` `*_v2.mp3` / `7` grabaciones: `3` fem + `4` masc)** en `muse-entrega/` y escucha humana dirigida pendiente sobre `178` clips en `muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv`.
- **Panel de Padres protegido**: puerta de adultos, múltiples perfiles, métricas de dominio, configuración de voces/mundos/accesibilidad y respaldo JSON; respaldo y sincronización opcionales con Google/Firebase (`evidenceByDimension` protegido, conciliación 3v/2v, retención Spark y preferencias locales fusionados en `main` `e94cb4d` vía PR #30; prueba física multidispositivo pendiente).
- **PWA instalable y offline**: Service Worker (`lea-voice-*-v4`), manifest y caché local en IndexedDB (`DB_VERSION = 4`) + `localStorage`.

## Comandos de desarrollo

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo en http://localhost:3000
npm test         # Ejecutar pruebas unitarias (node:test via tsx)
npm run lint     # Verificar tipos TypeScript (tsc --noEmit)
npm run build    # Compilar producción + Service Worker PWA en dist/
npm start        # Servir dist/ en producción con Express (puerto 3000)
```

## Continuidad del proyecto

**Empieza por [AGENTS.md](AGENTS.md), [LEA_ESTADO_ACTUAL.md](LEA_ESTADO_ACTUAL.md) y [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md)** si eres un desarrollador o una IA que retoma LEA. Consulta [LEA_PENDIENTES.md](LEA_PENDIENTES.md) para próximos pasos y [CHANGELOG.md](CHANGELOG.md) para el historial. Las pruebas y limitaciones están en [LEA_CUMPLIMIENTO.md](LEA_CUMPLIMIENTO.md) y [LEA_AUDITORIA_CIERRE.md](LEA_AUDITORIA_CIERRE.md). Los anexos recientes de [LEA_ESPECIFICACION.md](LEA_ESPECIFICACION.md) prevalecen ante contradicciones históricas.

## Documentación técnica y auditoría `es-MX`

- `LEA_ESPECIFICACION.md`: especificación maestra funcional, pedagógica y artística (incluye **Anexo AF** + **AF.9 Fase 11** + **Anexo AG Firebase Fase 3**).
- `LEA_DESARROLLO.md`: registro detallado de lo implementado, arquitectura, pruebas, limitaciones honestas y siguientes pasos.
- `LEA_PLAN_MAESTRO_PEDAGOGICO.md` y `LEA_CHECKPOINT_PEDAGOGICO.md`: plan rector por fases y checkpoint operativo.
- `LEA_ESTANDAR_LINGUISTICO_ES_MX.md`: estándar léxico, fonológico y ortográfico mexicano.
- `LEA_MODELO_PEDAGOGICO.md` y `LEA_MATRIZ_CURRICULAR.md`: progresión flexible de 18 habilidades y matriz curricular.
- `LEA_CATALOGO_DE_ACTIVIDADES.md`: ficha de las 12 familias de actividades (14 atributos).
- `LEA_AUDITORIA_LINGUISTICA.md`: informe consolidado de hallazgos, métricas §47 y evidencias CI.
- `LEA_AUDITORIA_VOCABULARIO.csv`: auditoría fila por fila de las `618` entradas.
- `LEA_AUDITORIA_ILUSTRACIONES.md`: auditoría semántica visual y `34` SVGs `es-MX`.
- `LEA_AUDITORIA_AUDIO.md` y `muse-entrega/`: auditoría binaria de `8,438` MP3 (`0` pendientes de catálogo, Micro-lote 4: `6` `*_v2.mp3` / `7` grabaciones pendientes, `178` en revisión humana dirigida).
- `documento-juego-de-aprendizaje.md`: documentación histórica de la versión original.

## Relevo vigente y estado actual (22-12-2026)
Empezar por [LEA_RELEVO_ANTIGRAVITY.md](LEA_RELEVO_ANTIGRAVITY.md), además de [AGENTS.md](AGENTS.md). Responsividad (PR #28), auditoría lingüística `es-MX` + Lote 3 de Muse (PR #29, `5f6c42d`, CI `51084504181` 4/4 `success`) y **Firebase Fase 3 + fix de `Escritura` + registro de Micro-lote 4** (PR #30, **`e94cb4d`**, CI `51121264559` 4/4 `pass`, `51121264577` `emulator` `pass`, Netlify `pass`) ya están fusionados en `main`. Pendientes: grabación e integración de Micro-lote 4 (`7` grabaciones, `v4 → v5`), escucha humana de `178` MP3, prueba física Firebase en 2 dispositivos, prueba física Android/offline y decisión sobre PR #26.
