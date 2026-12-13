# LEA 2.0 — Registro de Desarrollo y Continuidad Técnica

Este documento registra con precisión y honestidad el estado actual de **LEA 2.0** (*Aprender a leer, escribir y contar jugando*) tras la ronda de auditoría y mejoras integrales. Para el detalle requisito por requisito frente a `LEA_ESPECIFICACION.md`, consultar también **`LEA_CUMPLIMIENTO.md`**.

---

## 1. Resumen Ejecutivo del Estado Actual

- **Versión base conservada**: `juego-de-aprendizaje-exportable.html` y `documento-juego-de-aprendizaje.md` permanecen intactos en la raíz del proyecto como referencia estable y respaldo accesible desde el Panel de Padres.
- **Migración de progreso previo y esquema v3**: `src/storage/storage.ts` conserva la migración automática de `localStorage["leah_progress_v2"]` y normaliza perfiles v2→v3 (`itemMastery`, `levelStars`, 12 mundos y métricas recientes/históricas) sin perder ningún dato previo.
- **Estado técnico**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + `vite-plugin-pwa`, 100% libre de servicios o APIs de pago recurrente, con **21/21 pruebas automatizadas aprobadas**.

---

## 2. Funcionalidades Implementadas y Mejoradas (Auditoria LEA 2.0)

### 2.1 Mapa de Aventuras Real de 165 Niveles Progresivos (`src/data/levels.ts`, `src/components/AdventureMap.tsx`, `src/App.tsx`)

- Los **165 niveles** (15 etapas progresivas por cada una de las 11 áreas) ya están **integrados de extremo a extremo** en el flujo principal de `App.tsx`:
  - **Mapa interactivo (`AdventureMap.tsx`)**: selector por área (`X/15`), 5 capítulos por dificultad, tarjeta destacada del **siguiente nivel recomendado** (`getNextRecommendedLevel`), acceso directo a **Repaso mágico adaptativo**, estados visuales de desbloqueado/completado/bloqueado, estrellas por etapa (`levelStars`), objetivo educativo hablado y opción de **repetir niveles** o entrar a **práctica libre**.
  - **Parámetros educativos reales por etapa (`LevelParams`)**: rangos numéricos exactos (`numberRange`), topes de sumas/restas (`mathMax`), familias silábicas permitidas (`allowedFamilies`), letras permitidas (`allowedLetters`), tipo de conciencia fonológica (`rhyme` / `initialSound` / `syllableCount`), cantidad de pares de memorama, piezas de rompecabezas, cuentos específicos (`storyId`) y trazos de escritura (`targetItemIds`).
  - **Progresión y persistencia real**: al completar una etapa se actualizan `completedLevels`, `levelStars[levelId]` y `sessions` con `levelId`, y la tarjeta de resultado ofrece continuar directamente a la siguiente etapa desbloqueada.

### 2.2 Motor de Aprendizaje Adaptativo Granular (`src/engine/adaptive.ts`, `src/engine/exerciseGenerator.ts`)

- **Seguimiento individual por ítem (`ItemMastery`)**: registra intentos, aciertos autónomos en primer intento, aciertos asistidos, ventana reciente (`recentAutonomous`), dominio reciente (`recentMastery`) vs. histórico (`historicalMastery`), confusiones específicas (`confusions`) y fecha de repaso espaciado (`nextReviewAt`) para letras, vocales, fonemas, sílabas, palabras, frases, números, operaciones, trazos, memorama, rompecabezas y cuentos.
- **Generadores realmente adaptativos (`selectAdaptiveItem`)**:
  - Si un niño confunde `mi` con `me`, el generador selecciona `mi` con mucha mayor frecuencia e **inyecta `me` como distractor de contraste** para entrenar la discriminación auditiva y visual.
  - Prioriza ítems con baja precisión reciente y elementos cuyo repaso espaciado (`nextReviewAt <= now`) ya venció.
- **Errores críticos corregidos**:
  1. **Primer intento estricto**: un acierto posterior a un error en la misma ronda (aunque sea sin pista) **nunca** se cuenta como `firstTry: true`.
  2. **Memorama y Rompecabezas reales**: ambos juegos registran cada emparejamiento o colocación de pieza vía `onAttemptLog` en lugar de omitir intentos.
  3. **Comprensión lectora real en Cuentos**: `InteractiveStoryGame` evalúa cada respuesta de comprensión y calcula la precisión real en vez de asignar 100% automático.
  4. **Dominio reciente vs. histórico**: el cálculo ponderado (72% reciente / 28% histórico) evita que errores antiguos bloqueen el avance de un niño que ya mejoró.
  5. **Evidencia de contenidos antes de avanzar**: `evaluateLevelContentEvidence` exige evidencia real sobre los ítems objetivo del nivel antes de subir de nivel adaptativo.

### 2.3 Ruta Pedagógica Completa de Lectoescritura (`src/data/curriculum.ts`, `src/data/stories.ts`, `src/games/LiteracyGames.tsx`)

- **Conciencia fonológica (`phonological`)**: 13 ejercicios ilustrados y hablados de rimas, sonido inicial y palmas silábicas.
- **Vocales y 27 letras del abecedario**: 5 mecánicas progresivas con pistas fonéticas.
- **20 familias silábicas**: 7 principales (`M, P, S, L, T, N, D`) + 13 ampliadas/complejas (`F, B, V, R, J, Ñ, CH, C, G, INV, PL, TR, BR`).
- **61 palabras decodificables con bloqueo estricto de familias (`getWordsForFamilies`)**: cada palabra declara `requiredFamilies` para garantizar que un niño que practica solo `M` o `M+P` nunca reciba palabras con consonantes aún no enseñadas.
- **8 frases decodificables con comprensión ilustrada (`phraseRead`)**: lectura palabra por palabra tocable + verificación de significado.
- **5 cuentos interactivos graduados**: *La luna y el sapo*, *El mono y el mapa*, *La sirena y la perla*, *El dado del dinosaurio* y *La mariposa y el faro*, con palabras tocables, modo tortuga y comprensión evaluada.

### 2.4 Audio Natural, 255 Frases Originales y Generador Offline (`src/audio/`, `src/data/phrases.ts`, `scripts/generate-audio-pack.mjs`)

- **Catálogo auditable completo (`src/audio/audioCatalog.ts`)**: separa `visibleText`, `spokenText`, `phoneticGuide` y `status` (`grabado_por_auditar` vs. `pendiente`).
- **Normalización de español hablado (`audioEngine.normalizeSpanishForSpeech`)**: convierte `+` → `más`, `−` → `menos`, `×` → `por` y `=` → `igual a` antes de sintetizar.
- **4 categorías de voz claras y honestas (`src/audio/voiceCatalog.ts`)**: **Mujer** (prioridad #1), **Hombre**, **Niña** y **Niño**. Se documenta y aplica la regla de **no simular voces infantiles alterando artificialmente el `pitch` de una voz adulta**.
- **255 frases motivacionales originales (`src/data/phrases.ts`)**: 13 contextos pedagógicos, `id` y `audioId` únicos, cero colisiones de MP3 compartidos entre frases diferentes.
- **Sistema funcional de generación por lotes sin costo recurrente (`scripts/generate-audio-pack.mjs`)**:
  - `node scripts/generate-audio-pack.mjs --report` genera `/public/audio/pending-audio-report.json`.
  - Reporte real actual para **Mujer (`femenina-natural`)**: **631 clips totales** en catálogo, **144 entradas cubiertas** por los 138 MP3 físicos reutilizados (marcados `grabado_por_auditar`) y **487 clips pendientes** (`77%`).
  - Soporta generación por lotes local con `--engine=edge-tts` (`es-MX-DaliaNeural` / `es-MX-JorgeNeural`) o `--engine=piper` (100% offline).

### 2.5 Dirección Artística Viva y 12 Mundos Originales (`src/data/worlds.ts`, `src/components/WorldStage.tsx`, `src/components/WorldInteractiveProps.tsx`)

- Catálogo ampliado de 8 a **12 mundos originales completos** (6 Niña + 6 Niño):
  - **Niña (6)**: *Reino de las Sirenas*, *Palacio de Hielo*, *Bosque Encantado*, *Torre de las Luciérnagas*, *Salón de Baile Mágico* y *Biblioteca de Cuentos*.
  - **Niño (6)**: *Ciudad de Héroes*, *Aventura de Plataformas*, *Exploradores del Espacio*, *Mundo de Dinosaurios*, *Fondo del Océano* y *Fábrica de Robots*.
- **Escenarios vivos con elementos interactivos (`WorldInteractiveProps.tsx`)**: cada uno de los 12 mundos incluye 3 elementos escénicos animados tocables (peces, burbujas, cristales, luciérnagas, hadas, cometas, engranajes, etc.) que reaccionan con sonido suave y micro-animación sin interrumpir el ejercicio (se desactivan en modo calmado o movimiento reducido).

### 2.6 Panel de Padres Mejorado (`src/components/ParentPanel.tsx`)

- Muestra progreso real del Mapa de Aventuras (`X / 165` niveles completados), comparativa de **desempeño reciente vs. histórico** por área, listado de **ítems específicos con confusión o bajo dominio**, estado honesto de cobertura de audio para `Mujer / Hombre / Niña / Niño`, y gestión de los 12 mundos.

---

## 3. Arquitectura Actual del Proyecto

```text
/
├── LEA_ESPECIFICACION.md               # Especificación maestra original
├── LEA_CUMPLIMIENTO.md                 # Auditoría honesta de las 29 secciones + Anexos A y B
├── LEA_DESARROLLO.md                   # Este registro técnico de continuidad
├── juego-de-aprendizaje-exportable.html# Versión original conservada intacta
├── documento-juego-de-aprendizaje.md   # Documentación original conservada
├── scripts/
│   └── generate-audio-pack.mjs         # CLI gratuito para reporte y generación por lotes de MP3
├── public/
│   └── audio/
│       ├── femenina-natural/           # 138 MP3 reutilizados (por auditar al oído) + manifest.json
│       └── pending-audio-report.json   # Lista exacta de los 487 clips pendientes de Mujer
└── src/
    ├── types/lea.ts                    # Contratos v3 (12 mundos, ItemMastery, levelStars, SessionRecord.levelId)
    ├── data/
    │   ├── curriculum.ts               # 27 letras, 20 familias, 61 palabras bloqueadas por familia, 13 fonología, 8 frases
    │   ├── levels.ts                   # 165 niveles con parámetros reales, prerrequisitos y recomendador
    │   ├── phrases.ts                  # 255 frases motivacionales originales únicas
    │   ├── stories.ts                  # 5 cuentos interactivos decodificables
    │   ├── strokes.ts                  # Guías de trazado y evaluador tolerante
    │   └── worlds.ts                   # 12 mundos temáticos (6 Niña + 6 Niño)
    ├── engine/
    │   ├── adaptive.ts (+ .test.ts)    # Motor adaptativo por ítem, confusiones, reciente/histórico y repaso espaciado
    │   ├── exerciseGenerator.ts (+ .test.ts) # Generadores adaptativos + pruebas estadísticas mi↔me
    │   └── worldRotation.ts (+ .test.ts)# Rotación anti-repetición para 12 mundos
    ├── audio/
    │   ├── voiceCatalog.ts             # 4 categorías (Mujer, Hombre, Niña, Niño) con estado honesto
    │   ├── audioCatalog.ts             # Catálogo completo auditable (631 clips)
    │   └── audioEngine.ts              # Normalizador español + reproducción secuencial + Cache API + SFX
    ├── storage/
    │   └── storage.ts (+ .test.ts)     # IndexedDB + localStorage + migración v2→v3 y legacy + JSON backup
    ├── art/                            # Fondos 2.5D, 40+ objetos SVG, 6 acompañantes e ilustraciones educativas
    ├── components/
    │   ├── AdventureMap.tsx            # Mapa interactivo de 165 etapas + repaso adaptativo
    │   ├── WorldStage.tsx              # Escenarios multicapa (6 fondos 2.5D + 6 paisajes SVG originales)
    │   ├── WorldInteractiveProps.tsx   # Elementos escénicos tocables para los 12 mundos
    │   ├── GameHud.tsx                 # HUD fijo + tarjeta de resultados con siguiente etapa
    │   ├── MonoSelectorHub.tsx         # Hub de 20 familias silábicas
    │   ├── RewardsAlbum.tsx            # Álbum de los 12 mundos y vestuario del acompañante
    │   └── ParentPanel.tsx             # Panel de padres con métricas por ítem, mapa y voces
    └── games/                          # 24 mecánicas educativas conectadas al motor adaptativo
```

---

## 4. Pruebas Ejecutadas y Errores Corregidos

### Errores de auditoría corregidos
- Integración completa del catálogo `ADVENTURE_LEVELS` (165 niveles) en `App.tsx`, con desbloqueo real y actualización de `completedLevels` / `levelStars`.
- Eliminación del conteo erróneo de `firstTryCorrect` tras un error sin pista en todos los juegos.
- Registro real de intentos en Memorama y Rompecabezas; evaluación real de comprensión lectora en Cuentos (sin 100% hardcodeado).
- Eliminación del uso compartido de los mismos archivos MP3 (`praise_*.mp3` / `win.mp3`) entre frases motivacionales con textos distintos.
- Actualización del título de `RewardsAlbum.tsx` para reflejar dinámicamente los 12 mundos.

### Pruebas automatizadas verificadas
- **Pruebas unitarias (`npm test`)**: **21/21 pruebas aprobadas** en 4 suites (`adaptive.test.ts`, `exerciseGenerator.test.ts`, `worldRotation.test.ts`, `storage.test.ts`), incluyendo:
  - Demostración estadística de que confundir `mi` con `me` genera `>= 110/200` rondas de `mi` (frente al 20% base) e incluye `me` como opción de contraste el 100% de las veces.
  - Demostración estadística de prioridad a ítems con repaso espaciado vencido.
  - Verificación de bloqueo estricto de familias silábicas en palabras decodificables.
  - Verificación de 165 niveles únicos, prerrequisitos válidos, 255 frases únicas sin colisiones de clip, normalización matemática a voz española y normalización de respaldos v2→v3.
- **Compilación y tipado**: verificados con `tsc --noEmit` (`npm run lint`) y `vite build` (`npm run build`).
- **Verificación real en navegador (Playwright)**: recorrido completo en escritorio (`1440×900`) y móvil (`390×844`) validando Inicio, clic en elementos interactivos del escenario, Mapa de Aventuras (165 niveles), lanzamiento de actividad de conciencia fonológica, Panel de Padres (Puerta de adultos, avance de niveles, voces y mundos), 0 errores de consola y 0 desbordamiento horizontal.

---

## 5. Limitaciones Honestas y Siguientes Pasos

1. **Generación y audición real de paquetes MP3**:
   - Ejecutar `node scripts/generate-audio-pack.mjs --engine=edge-tts --voice=femenina-natural` en un equipo con `edge-tts` o `piper` instalado para completar primero los **487 clips pendientes** de la voz **Mujer** y auditar al oído los 138 MP3 existentes (especialmente vocales, letras y sílabas aisladas).
   - Después generar los paquetes de **Hombre** (`es-MX-JorgeNeural`) y grabar/adquirir voces infantiles reales para **Niña** y **Niño** (sin usar cambios artificiales de `pitch`).
2. **Enriquecer los 6 mundos con paisajes SVG**:
   - *Torre de las Luciérnagas*, *Mundo de Dinosaurios*, *Salón de Baile Mágico*, *Biblioteca de Cuentos*, *Fondo del Océano* y *Fábrica de Robots* tienen paisajes SVG multicapa + elementos interactivos; pueden recibir fondos 2.5D rasterizados en una próxima fase.
3. **Pruebas presenciales y control de versiones**:
   - Probar en tablet Android física de 11" (trazado con dedo, instalación PWA y modo avión) y con Leah.
   - Integrar estos archivos en una rama independiente dentro de `https://github.com/davidmelo95/LEA-APP` (este entorno no cuenta con carpeta `.git`).
