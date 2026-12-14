# LEA 2.0 — Registro de Desarrollo y Continuidad Técnica (Entrega Definitiva)

> **Aviso de vigencia:** las pruebas históricas de este documento no validan el rediseño del commit 86b7d69 ni la rama lea-refinamiento. Consultar la sección final de estado vigente.

Este documento registra con precisión y honestidad el estado final de **LEA 2.0** (*Aprender a leer, escribir y contar jugando*) tras la revisión integral, rediseño 2.5D de escenario abierto, cierre de brechas pedagógicas y conservación total de los paquetes de voz oficiales. Para la auditoría requisito por requisito frente a `LEA_ESPECIFICACION.md`, consultar **`LEA_CUMPLIMIENTO.md`**.

---

## 1. Resumen Ejecutivo

- **Paquetes de audio oficiales preservados al 100%**: se mantienen intactos los **1,260 archivos MP3** integrados en el commit de referencia (`630` en `public/audio/femenina-natural/` + `630` en `public/audio/masculina/`, verificados en disco por prueba automatizada). Se retiraron definitivamente las voces infantiles simuladas de toda la interfaz, conservando migración sin pérdida para perfiles heredados.
- **Versión base y progreso conservados**: `juego-de-aprendizaje-exportable.html` y `documento-juego-de-aprendizaje.md` permanecen intactos. `src/storage/storage.ts` (IndexedDB **v4** + espejo `localStorage`) incluye resolución de conflictos por marca de tiempo (`updatedAt`), migración automática de `leah_progress_v2` y contador independiente `totalStarsEarned` (gastar o desbloquear accesorios jamás reduce las estrellas totales).
- **Estado técnico verificado**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + `vite-plugin-pwa`, 100% local-first sin servidores ni APIs de pago, con **39/39 pruebas unitarias aprobadas** (`npm test`), **0 errores de TypeScript** (`tsc --noEmit`), **compilación de producción exitosa** (`vite build`) y **verificación E2E reproducible en Chromium headless** (`scripts/e2e-verify.sh`) con **0 errores de consola** y **0 desbordamientos en las 12 resoluciones CSS objetivo**.

---

## 2. Arquitectura y Mejoras Clave de la Entrega Definitiva

### 2.1 Audio Natural de 2 Voces, Cola Determinista y Caché Offline Real (`src/audio/voiceCatalog.ts`, `src/audio/audioEngine.ts`, `vite.config.ts`)
- **Catálogo oficial de 2 voces**: solo `femenina-natural` y `masculina` en Onboarding y Panel de Padres; `normalizeVoiceId()` migra automáticamente `infantil-femenina` → `femenina-natural` e `infantil-masculina` → `masculina`.
- **Cola determinista (`SpeechQueueController`)**: elimina recortes, solapamientos y promesas colgadas; soporta conteo secuencial FIFO (`enqueueCount`) y limpieza segura al cambiar de pantalla o interrumpir.
- **Caché offline por voz (`lea-voice-femenina-v3` y `lea-voice-masculina-v3`)**: Workbox configurado con `maxEntries: 750` por voz (suficiente para los 630 MP3 de cada paquete). El Panel de Padres permite descargar los 630 MP3 de cada voz con progreso real, cancelación (`AbortController`) y manejo explícito de `QuotaExceededError`.

### 2.2 Escenario Vivo 2.5D Abierto, Burbujas y Microinteracciones (`src/index.css`, `src/components/WorldStage.tsx`, `src/components/MagicalBubbleStage.tsx`, `src/components/EffectsLayer.tsx`)
- **Diseño abierto sobre los 32 mundos**: los juegos se presentan directamente sobre el mundo animado (con podios translúcidos suaves en lugar de bloques blancos opacos gigantes), escalando dinámicamente el tamaño de los dibujos y botones mediante `getDynamicObjectSize()` en `useViewportFit.ts`.
- **Burbujas iridiscentes y estrellas reales de 5 puntas (`MagicalBubbleStage.tsx`)**: movimiento orbital/flotante suave respetando `reducedMotion`, estallido con partículas y SFX en cada acierto individual.
- **Protección contra colisiones en móvil**: los adornos interactivos laterales (`WorldInteractiveProps`) se reservan para Inicio y menús, liberando por completo el espacio en juego activo para evitar solapamientos en teléfonos compactos (`360×640`, `640×360`).

### 2.3 Navegación Segura, Onboarding Inicial y Continuidad Post-Sesión (`src/hooks/useLeaRouter.ts`, `src/components/OnboardingWizard.tsx`, `src/components/GameHud.tsx`, `src/engine/sessionPlanner.ts`)
- **History API + protección botón Atrás Android**: `useLeaRouter` gestiona historial real (`pushState` / `popstate`), separa los botones `Atrás` e `Inicio` en `ChildTopBar`, y muestra `ExitConfirmModal` al intentar salir de una sesión con progreso activo.
- **Asistente inicial de 4 pasos (`OnboardingWizard.tsx`)**: solicita nombre, edad, mundos preferidos, acompañante + prueba real de las 2 voces y ritmo inicial; persiste `onboardingCompleted: true` y puede reabrirse desde el Panel de Padres.
- **Continuación garantizada (`SessionResultCard` + `getPostSessionContinuation`)**: al terminar cualquier actividad o nivel aparece siempre un botón primario claro **«Continuar»** que avanza al siguiente nivel, repaso o práctica adaptativa.
- **Variación automática de mecánicas (`planSessionRoundMechanics`)**: alterna mecánicas compatibles entre rondas de una misma sesión (con opción `fixedMechanicMode` en Panel de Padres para mantener una mecánica fija).

### 2.4 Niveles con Dominio Real y Cobertura Pedagógica Completa
- **165 etapas reales (`src/data/levels.ts`)**: desbloqueo estricto condicionado a dominio autónomo (`>= 70%`, `didMasterLevel`), **6 estados explícitos** (`locked`, `available`, `in_progress`, `practiced`, `mastered`, `needs_review`) visibles en `AdventureMap.tsx`, e interruptor opcional `parentUnlockAllLevels` en el Panel de Padres.
- **Memorama completo (`src/engine/exerciseGenerator.ts`, `src/games/MemoryAndPuzzleGames.tsx`)**: las **12 variantes reales** (`imagen_imagen`, `letra_letra`, `mayus_minus`, `letra_dibujo`, `silaba_silaba`, `silaba_imagen`, `numero_cantidad`, `palabra_imagen`, `suma_resultado`, `resta_resultado`, `sonido_imagen`, `sonido_letra`), de 4 hasta **24 cartas**, garantizando claves visuales únicas entre pares distintos.
- **Rompecabezas real de imagen dividida (`MemoryAndPuzzleGames.tsx`)**: ilustración maestra SVG `600×400` dividida en piezas reales recortadas por cuadrícula para **2, 4, 6, 9, 12, 16, 25 y 36 piezas**, con guía translúcida, botón «Ver imagen» y bandeja paginada sin scroll.
- **Lectoescritura, Escritura, Lógica y Cuentos**:
  - **28 frases decodificables** agrupadas por familias aprendidas en 3 modos (`listen_comprehend`, `read_comprehend`, `read_with_me`) con pregunta hablada obligatoria (`buildPhraseSpokenSequence`).
  - **65 guías de escritura táctil** (`src/data/strokes.ts`): trazos previos, 27 mayúsculas, 27 minúsculas, números 0–9 y vocales acentuadas.
  - **11 mecánicas de Lógica** (`compare`, `pattern`, `oddOneOut`, `classify`, `sequence`, `memoryOrder`, `visualDiff`, `shadows`, `shapes`, `maze`, `soundSeq`).
  - **8 cuentos interactivos** (`src/data/stories.ts`) con lectura automática de página y pregunta de comprensión, resaltado palabra por palabra y velocidad normal/lenta.

---

## 3. Verificación Automatizada Reproducible

1. **Pruebas unitarias y de regresión (`npm test`)**: **39/39 pruebas aprobadas** en 7 archivos (incluyendo `src/engine/lea2Overhaul.test.ts`, que audita en disco los **630 + 630 MP3**, catálogo de 2 voces, cola de audio FIFO, resolución de conflictos de almacenamiento, dominio `>= 70%`, 12 Memoramas sin colisiones, Rompecabezas 2..36, 11 Lógicas, 28 Frases, 65 Escrituras y 8 Cuentos).
2. **Tipado y compilación**: `npm run lint` (`tsc --noEmit`: 0 errores) y `npm run build` (`vite build`: exitoso).
3. **Verificación real en navegador (`bash scripts/e2e-verify.sh`)**: script reproducible sobre Chromium headless (`playwright-cli`) que valida:
   - Onboarding de 4 pasos, presencia exclusiva de las 2 voces oficiales (0 menciones a voces infantiles) y persistencia tras recarga.
   - **12/12 resoluciones CSS objetivo** en juego activo (`320×568`, `360×640`, `390×844`, `412×915`, `640×360`, `844×390`, `768×1024`, `1024×768`, `800×1280`, `1280×800`, `1440×900`, `1920×1080`) con 0 desbordamiento horizontal/vertical y todas las opciones visibles dentro del viewport.
   - Interacción real de juego, activación y confirmación de `ExitConfirmModal`, tablero de Rompecabezas de imagen dividida, puerta aritmética de adultos y selector de 2 voces en Panel de Padres.
   - **0 errores de consola ni excepciones de página**, además de inspección visual de capturas en 2 rondas.

---

## 4. Qué Requiere Verificación Humana / en Hardware Físico

Con total honestidad, las pruebas automatizadas no sustituyen las siguientes comprobaciones presenciales que corresponde validar en los dispositivos reales:
1. **Instalación PWA y gesto «Atrás» nativo en Android físico** (celular y tablet Android de 11").
2. **Modo avión real tras descarga offline**: pulsar «Descargar sin internet» en el Panel de Padres sobre Wi-Fi, activar modo avión en el dispositivo y confirmar reproducción local de los 630 MP3.
3. **Auditoría auditiva humana**: revisión al oído de la pronunciación natural de los 1,260 MP3 en uso real con una niña de 6 años, así como la ergonomía táctil del trazo con dedo en pantalla real.

---

## 5. Registro incremental: refinamiento visual (13 de diciembre de 2026)

Base publicada: `86b7d699c478e2cf0911c302cf7de1d53b805c9b` (27 archivos modificados/añadidos; +6190/-3120). La ejecución de Carbon se interrumpió antes de las pruebas, según el propietario. Las evidencias de las secciones anteriores son históricas y NO validan esta base ni la rama actual.

Rama de trabajo: `lea-refinamiento`. main no se modifica ni se fusiona sin revisión.

### Auditoría estática de la base
- WorldScenes32.tsx contiene 32 casos con hitos diferentes, pero reutiliza cielo, sol y colinas para casi todos, incluso interiores y mundos acuáticos. No equivale a 32 composiciones finales aprobadas.
- worlds.ts declara 10 objetos por cada mundo (320 asignaciones, 76 claves distintas compartidas); WorldObjectArt.tsx tiene 76 etiquetas de caso. Reconocibilidad, encuadre y correspondencia visual no comprobados en navegador.
- rewardsCatalog.ts construye 320 registros: 10 por mundo, personalizados explícitamente para hadas/sirenas/hielo y plantillas genéricas para otros 29. El desbloqueo es secuencial por sesión, no comprueba todas las condiciones específicas anunciadas en unlockHint. Revisar nombre/imagen y condición efectiva antes de darlo por finalizado.
- ThematicCompanion usa diez familias de vestuario, un personaje base; no recibe companionId. La identidad del acompañante elegido y las 32 variantes necesitan revisión.
- musicEngine implementa diez patrones (incluye home/result), Web Audio local y ducking; audioEngine integra narración y App la invoca. La calidad de melodía y pronunciación requiere audición.
- La navegación y SVG de categorías carecían de dimensiones explícitas; preguntas, operación y respuestas sin padding/altura/tamaño suficientes. Math limitaba objetos a 44–66 px. Salón de baile representado por templete exterior.

### Cambios publicados en la rama (revisión estática, sin compilación ejecutada)
- 19b154d: reglas de navegación flotante, cuatro columnas, iconos, tamaño y tipografía, compactación de inicio, pregunta y operación, respuesta y feedback.
- 4b353b2 y bc6ee35: selector temporal de mundo en inicio, rotación automática sin persistir el cambio de revisión, reserva de navegación en inicio/submenús/mapa/álbum, restauración de volumen tras panel de padres y locución del saludo «Lea».
- af03619: estilos de selector y contenedor de conteo.
- 7ab1f91: tamaño de objetos matemáticos dependiente de cantidad, ancho y altura; eliminar topes artificiales y ampliar agrupaciones.
- ac52dd0: composición propia de palacio de hielo con terreno, camino y 24 copos; salón de baile interior. Pendiente evaluar orientación horizontal (composición extendida) y aprobación artística.
- b68fb4c: nueva silueta de zapatilla de cristal.
- 9d472a6 y ac5661e: seis iconos específicos para submenú Lectura y conexión en App.

### Próximos pasos
1. Compilar y abrir rama en navegador: npm ci (si existe lockfile) / npm install, npm run lint, npm test, npm run build, npm run dev. Verificar inicio, selector, lectura y conteo/sumas/restas en resoluciones objetivo; ajustar cualquier recorte.
2. Completar revisión de selector (miniaturas, filtro, acceso desde padres, teclado, gesto Atrás y cambios de perfil). No afirmar que existe galería completa.
3. Revisar las otras 30 composiciones, actores y proporciones, preservar mundo durante cuentos; corregir avatares y vincular acompañante elegido.
4. Corregir catálogo de premios y reglas de desbloqueo, validar sonido y voz, variar música.
5. Ejecutar pruebas completas, incluida PWA/offline y conservación de MP3 por SHA. Actualizar cumplimiento con evidencia de esta revisión.

Limitación: cambios realizados vía conector GitHub, sin checkout ni entorno de dependencias ejecutable disponible en esta sesión. No se han ejecutado pruebas, compilación, revisión gráfica ni audición independiente.

## 6. Cierre funcional tras pruebas del propietario (13 de diciembre de 2026)

Rama lea-cierre. Se corrigen las 11 observaciones por bloques. Ver LEA_AUDITORIA_CIERRE.md para matriz completa, cambios, evidencia y pendientes. Se verificó igualdad de ruta y SHA de los 1260 archivos MP3 respecto de main 819f2b7. La nueva prueba de Chromium genera reporte y capturas como artefacto de GitHub Actions. El código de bfc367a superó CI; las revisiones posteriores deben validar su propio SHA. No declarar concluida la revisión artística, física ni sonora.

## 7. Audio, Luna y preferencias de mundos

Rama lea-audio-mascota desde main 3df3b1c. Retiro de selectores de avatar sin borrar accesorios/progreso, mascota única Luna, fondo blanco en ABC, aviso offline accesible sin superposición, ajustes persistentes de mundos desde inicio y padres. Catálogo ampliado de instrucciones, preguntas, escritura, palabras, cuentos, premios y fragmentos de operaciones; corrección de número 0–100 y locución de OSO. Los 1260 MP3 existentes se conservan. Los textos nuevos no están grabados: exportar desde Padres > Voz > Descargar lista de audios pendientes o mediante npx tsx scripts/export-muse-pending.ts. Entregar a Muse el nombre exacto y texto por archivo, añadir las mismas grabaciones de cada voz en sus carpetas y ejecutar node scripts/sync-muse-manifest.mjs; luego CI. No usar el generador anterior de otras voces para sustituir los originales. Las pruebas de navegador no certifican naturalidad de la voz. La música no se ha modificado.

## 8. Familia de ocho mascotas, aventura y álbum

Sobre lea-audio-mascota: 370cb21 incorpora mascotas y vestuario; 8d99795 rediseña Aventura/Tesoros. Se preserva el inicio de referencia. Se mantienen los 165 niveles, 320 tesoros, recompensas y progreso. Se añaden pruebas de migración y bloqueo de ropa, navegación y persistencia de mascotas en Chromium. Los 1260 MP3 y el trabajo previo de catálogo permanecen sin cambios en esta etapa. Pendiente aprobación visual por el propietario.

## 9. Recompensas, vestidor, casita y motivación

Se añade src/data/motivation.ts como fuente única de reglas, catálogo y migración. 96 accesorios, 64 muebles, 40 trofeos, 16 álbumes (64 estampitas), ocho misiones y biblioteca progresiva de ocho cuentos existentes. WardrobeArt y RoomArt dibujan formas vectoriales reutilizables, variantes temáticas y tres colores; el vestidor permite equipar por ranura sin bloquear el resto. Se preservan los identificadores antiguos, las estrellas y los premios. La celebración muestra la nueva prenda o el avance al siguiente regalo. Los logros y metas se calculan con sesiones, tesoros y niveles dominados, no con rachas; se conserva progreso acumulado tras truncar sesiones. Las pruebas de unidad comprueban conteos, requisitos, bloqueo, persistencia y migración; las pruebas Chromium comprueban elección de seis prendas, color, meta, recarga y navegación de colecciones. No se afirma aprobación estética ni equilibrio validado con niños. Los cuentos progresivos reutilizan narraciones actuales, no son ocho nuevos capítulos de una historia continua; sin cambios a las voces.

## 10. Renovación de escenarios y experiencia móvil

Rama lea-mundos-ux desde main 08ddd18. Anexo I documenta las decisiones. worldMotifs centraliza los 25 catálogos, WorldMotifArt añade 50 motivos; RevisedWorldScenes usa terreno ilustrado y actores relativos al viewport. PuzzleMasterIllustration usa el terreno de los mundos renovados; WardrobeArt y RoomArt incorporan emblemas. Se mantiene el total de 32 mundos y 320 IDs de tesoro; algunos nombres/arte de los premios genéricos se actualizan al nuevo motivo. Ninguna grabación MP3 ni motor de música cambia. Economía de saldo separado y compras pequeñas; se mantiene el total acumulado. ParentPanel tiene menú de siete secciones, LearningItemLabel convierte claves internas a imágenes/etiquetas. Se incluyen pruebas del catálogo, compras, migración, vistas móviles y navegación. La validación artística y las barras del sistema requieren comprobar Android físico.


## Evidencia posterior a la fusión de PR #4 (13 de diciembre de 2026)

La versión funcional `main 01945553f33cda8e4acd11303ba572433bba5db2` superó [GitHub Actions 49148432961](https://github.com/davidmelo95/LEA-APP/actions/runs/49148432961). Se comprobaron los estados exitosos de TypeScript, pruebas, compilación, exportación de locuciones pendientes, Chromium y capturas/reporte. El head `de421eae9903dca4eeb828ec4932bc238567a05c` también superó [49147688854](https://github.com/davidmelo95/LEA-APP/actions/runs/49147688854). No se inspeccionaron todas las capturas ni se verificó el total exacto de pruebas en este relevo. Anexo I y [LEA_ESTADO_ACTUAL.md](LEA_ESTADO_ACTUAL.md) recogen el estado de producto vigente; [LEA_PENDIENTES.md](LEA_PENDIENTES.md) separa validación física, locuciones y mantenimiento. La evidencia anterior se mantiene como historia, no como certificado del HEAD futuro. Pendiente Android real y aprobación visual/auditiva.

## 11. Protocolo de continuidad

El propietario aprobó documentación portable entre asistentes. Ver [AGENTS.md](AGENTS.md), [LEA_ESTADO_ACTUAL.md](LEA_ESTADO_ACTUAL.md), [LEA_PENDIENTES.md](LEA_PENDIENTES.md) y [CHANGELOG.md](CHANGELOG.md). Actualizar estos archivos junto con código y requisitos afectados; no depender de chats. Esta revisión es sólo documental.


## Nueva revisión en curso: lea-refuerzo-pedagogico (13 de diciembre de 2026)

Base: versión funcional main 01945553 + documentación de PR #5 (CI 49149085517 exitosa, PR todavía no fusionado al crear la rama). Requisitos en Anexo K. Cambios de esta rama, aún no certificados por CI: actores terrestres y barcos reubicados, palmeras en arena, hadas SVG nuevas, corales y 38 burbujas, palacio mogol de fantasía; inset negro y fondo del documento negro, theme-color superior conserva tema; recompensas con estados visuales (bordes sólidos/dashed, gris, iconos/etiquetas). Continuar preserva metadatos de práctica libre y misma área, no cambia a recomendación global; niveles mono requieren evidencia de contenido. Evitar frases insertadas en práctica guiada de palabras; nuevos 20 términos ilustrados reutilizan SVG existentes y 16 frases nuevas; práctica de ordenar oraciones desde Monosílabos desbloqueada por evidencia de dos aciertos autónomos y dominio reciente >=70 por sílaba requerida, vocales como base. Se usa subconjunto de frases controladas; no es composición abierta de oraciones. Completar palabra usa alternativas disponibles y coloca hueco según posición; matemáticas reducen sesgo de operaciones pregrabadas y conservan variedad/dificultad adaptativa. Se agregan pruebas de regresión. No se han cambiado MP3 ni sus IDs, esquema de almacenamiento ni dependencias.

Pendiente: CI de la nueva rama, inspección física de geometría en distintos formatos, calidad del arte, barra nativa, contraste y ergonomía, cobertura pedagógica acumulativa entre áreas y sesiones, más palabras e ilustraciones originales y ejercicios no repetitivos de todos los módulos, revisión de la progresión de dificultad y de las locuciones nuevas. La nube es propuesta, no implementación. No declarar las mejoras aceptadas hasta evidencia.

## Plan integral autorizado: avance de la iteración (Anexo L)

Se verificó PR #6 en head dbf6712685261ee973475aa944aa9438e283e7b9: [CI 49153383511](https://github.com/davidmelo95/LEA-APP/actions/runs/49153383511) completada con éxito (TypeScript, pruebas, compilación, exportación Muse, Chromium, capturas). Versiones intermedias 944657d4905205a3b1f86edc7386eabd1e9ac30d (49154793504) y 6cbba40b86574ec3b6927ed095c741b6ebf80b8b (49154847014) y 2e43f25aafeaebafa300997be9a537ff5d4ebde0 (49154959798) también reportaron éxito. No atribuir esos resultados a los commits posteriores de retos y composición.

Cambios posteriores en lea-refuerzo-pedagogico / [PR #6](https://github.com/davidmelo95/LEA-APP/pull/6): continuidad en Inicio y retorno desde prerrequisitos de lectura, enfriamiento de ítems dominados, prioridad de evidencia faltante, bancos curriculares estrictos; src/data/vocabularyExpansion.ts + src/art/VocabularyExpansionArt.tsx incorporan 69 palabras y 59 ilustraciones nuevas (150 palabras totales); src/data/sentenceExpansion.ts añade 267 frases con evidencia silábica (311 totales), sin regenerar los 1260 MP3. src/components/SentenceComposer.tsx agrega composición por elecciones compatibles, separada de evaluación. src/engine/advancedMath.ts agrega retos 30/50/100 con desbloqueo por dominio, persistente. Se añaden pruebas en contextualProgression.test.ts y fixture de Chromium en scripts/verify-ui.mjs. Metadatos opcionales en sesión/perfil mantienen compatibilidad hacia atrás; no se modificó esquema IndexedDB ni borró datos.

Estado: etapas 2 y 3 implementadas parcialmente; meta cuantitativa de oraciones alcanzada en catálogo, no aprobación de calidad final; 150/500 palabras, faltan 350. Hay 9,900 operaciones positivas ordenadas teóricamente posibles en rangos hasta 100, no un banco de audios grabados para cada operación. Los retos y composición necesitan nueva CI de este SHA y prueba física. Falta auditoría visual humana de 32 mundos y sincronización nube. No se ha fusionado main en esta iteración. No hay trabajos ejecutándose fuera de GitHub Actions ni promesa de continuación autónoma desde el chat.


## Iteración de variedad por tema — Anexo M

Rama lea-refuerzo-pedagogico, PR #6; no fusionada. Base anterior validada e85f4553226053c3f70dc43c5d2998879b9fce31, CI 49155508194; nueva CI intermedia 49157009064 para fdf17a264e789d70eb96f711191714e4a370ddad y 49157322673 para 29309fedf91596edd205039e3770ee9a7410e08a concluyeron con éxito. La última revisión de pruebas, selector y cobertura todavía requiere verificar su ejecución específica.

- src/data/practiceVocabulary.ts y src/art/PracticeVocabularyArt.tsx: 220 entradas adicionales, 163 ilustraciones SVG originales nuevas, 57 artKeys existentes; 106 entradas decodificables añadidas a WORDS. Totales medidos por catálogo: 256 palabras decodificables, 370 vocablos ilustrados únicos, 311 oraciones. Faltan 244 palabras decodificables para 500. No se contaron varias formas de ejercicios como palabras nuevas.
- src/engine/syllablePractice.ts y LiteracyGames: banco con segmentación exacta, selección de ejemplos evitando los vistos recientemente, escucha aislada, burbujas, palabra oral con posición, selección de imagen de inicio, completar huecos sólo con contexto ya dominado. Familia M: 26/11/8/15/7 asociaciones por ma/me/mi/mo/mu; 99/100 sílabas con al menos un ejemplo exacto; vu se practica sin palabra ilustrada cuando no hay ejemplo fiable. Brechas <3 ejemplos: fu, vu, ñi, ñu, el, un, ple, pli, plo, plu, tra. Diferenciar cantidad de asociaciones y vocablos únicos. No se muestra escritura ajena al dominio en ejercicios orales nuevos. MonoSelectorHub indica dominio y vocabulario por familia; sesión guarda practiceExampleIds opcionales, máximo 40 por sesión y ventana de ocho sesiones recientes, sin migración destructiva.
- src/data/practicePhonology.ts: banco de conteo, rimas explícitas, comienzo silábico; conserva preguntas antiguas. El nuevo catálogo de audio agrega locuciones pendientes sin modificar archivos grabados. src/engine/exerciseGenerator.ts, NumbersAndMathGames, sessionPlanner y App: identificación count/num correcta y alcance numérico consistente, distractores dentro de máximo, sin conteo masivo >10 en rotación de reconocimiento.
- Nuevas pruebas en practiceCoverage.test.ts (seis casos), prueba de navegador del monosílabo ma, script de cobertura integrado al workflow. Verificar run del SHA final, no atribuirle el éxito de CI intermedia. Mantener recursos originales (1,260 MP3, 165 niveles, 32 mundos, progreso y premios). No se añadió servicio de pago ni se configuró Firebase.

Pendiente: completar 244 vocablos decodificables, revisar sílabas raras y semántica/estética/locuciones del nuevo arte, medir variedad de todas las otras materias y ampliar estructuras sintácticas reales. Auditoría física, 32 mundos, nube y fusión siguen pendientes.


## Iteración cognitiva y biblioteca (Anexo N)

PR #6, rama lea-refuerzo-pedagogico. CI anterior completa 49157659405 para 6039e7fd3c5b239e7c90d3711c122995147e0458: éxito. Cambios iniciales de memoria/lógica/escritura hasta 228adbe701517d58995b25761ac00c03eb79cbf4 también aprobados en 49158442545. Hubo dos fallos intermedios: aserción anterior de ocho cuentos (actualizada a dieciséis) y atributo key duplicado en App (corregido en 5466f6e99234f74c895bd58d4afcdeca43b5af88). No presentar esos intentos como éxitos. Verificar nueva ejecución exacta de las pruebas cognitivas y documentación.

Se amplió generateMemoryDeck (bancos ilustrados, sílaba inicial real, operaciones generativas acotadas con respuestas únicas), generateLogicRound (estructuras de patrón, cantidades, clasificación, laberinto, secuencia sonora), TRACE_GUIDES (100 sílabas y palabras cortas), PuzzleMasterIllustration (4 variantes por mundo compartidas por todas las piezas) y biblioteca (16 cuentos, 8 nuevos, 16 preguntas adicionales). App mantiene objetivo lógico y reinicia componentes en sesión nueva. Las preguntas de cuentos mezclan orden sin cambiar respuesta; se añadieron pruebas cognitiveVariety.test.ts y métricas al reporte export-practice-coverage.ts. No se modificaron los 1260 MP3, mundos base ni los 165 niveles. Las cifras de trazos y galería se obtendrán de CI, no por extrapolación.

Pendiente: comprobar UI real, en particular composición de rompecabezas y trazos cortos, confirmar semántica y locuciones; completar 244 palabras de lectura y brechas raras, ampliar estructuras de frases, auditoría de 32 mundos y nube. No fusionado ni Firebase configurado.


## Iteración de ayudas por materia (Anexo O)

Rama lea-refuerzo-pedagogico PR #6, sin fusionar. CI anterior completa de Anexo N 49158875873 (60148f6c0d9f83cf5276aa28b33e28e5efcf78ab) exitosa. Nueva preferencia persistente learningAids en Profile, normalizeLearningAids en storage y panel de 11 áreas. Por omisión: sin ayuda auditiva extra y apoyo visual adaptativo; no es cambio de volumen global ni dificultad. Math: voz y total de conteo condicionados separadamente, sin mostrar total ni etiqueta de partícula cuando no corresponde; el conteo autónomo no usa locuciones de números por cada toque; al recibir el conteo se marca evidencia asistida. Visual mínima oculta marcas de conteo y pistas; en escritura conserva modelo tenue necesario. Lectura/lógica/memoria/rompecabezas/cuentos condicionan pistas, demostración, narración guiada, conteo de parejas/piezas autónomas. App aplica por área y reinicia señal en ronda siguiente. Instrucciones esenciales y retroalimentación permanecen. Pruebas nuevas learningAids.test.ts y flujo real de panel/conteo en verify-ui.mjs. CI intermedia 49159537843 para d78561f46120e8165db69b7c74e220664b730df9 aprobada; verificar nueva ejecución del SHA final. No se ha comprobado escucha en teléfono real. Conservados 1260 MP3, 165 niveles, 32 mundos, 320 tesoros. Vocabulario 256/500, 311 oraciones, 708 ejercicios fonológicos, 16 cuentos; no ampliado en esta iteración. Pendientes: auditoría de mundos, vocabulario, Firebase y fusión.


## Iteración de vocabulario (Anexo P)

PR #6, rama lea-refuerzo-pedagogico, no fusionada. Anexo O validado por CI 49159902115 (2285d362ec576ea193a88b6ded7708cb8275598e), éxito. Ampliaciones intermedias de vocabulario validadas en 49160990150 (0d2594759c07d0d6cf15de7a2e72a69d25cd80c2) y 49161379682 (93d050e7a83cf56520155d7a381b6866d8867816). Revisión dd7090e73c47f6109838ac5ab020de0e58018b83, CI 49161602203: TypeScript, pruebas, compilación, reporte de cobertura y exportación de audios aprobados; navegador todavía en ejecución en el último chequeo. Prueba adicional de prerrequisitos y acceso a 500 palabras en 106018ad38c4493c860e4d3c9277d6fbb171c871; confirmar CI exacta de esta revisión y documentos.

Meta de catálogo lograda por recuento estático y pruebas de la revisión citada: 500 decodificables únicos, 617 vocablos contextuales únicos, +247 dibujos, 467 entradas PRACTICE_WORDS y 410 dibujos PRACTICE_ILLUSTRATIONS. Se conserva ELEFANTE (FAN fuera del temario) para reconocimiento oral, por lo que WORDS.length=501 y DECODABLE_WORDS.length=500. 100/100 sílabas con al menos un contexto real; ma/me/mi/mo/mu = 37/16/14/25/9, brechas escasas vu/ñi/ñu/el/un (1/2/1/2/1). Corrección de 27 ejemplos representativos. Nivel avanzado acepta todas las familias después de dominio; desvío de práctica prioriza objetivos faltantes. Se amplía el reporte de cobertura con número de palabras estrictamente decodificables y desglose por sílaba. Fonología y trazos derivados se amplían automáticamente; consultar cifras del reporte CI de la revisión final. 311 oraciones, 16 cuentos y los recursos originales se mantienen. La meta numérica no sustituye una revisión pedagógica/visual humana. Pendiente auditoría gráfica de los 32 mundos y arte nuevo, locuciones Muse, nube Google/Firebase, pruebas físicas y fusión validada. No se habilitó ningún servicio externo.


## Iteración gráfica integral (Anexo Q)

PR #6, rama lea-refuerzo-pedagogico. La revisión anterior a la auditoría (a3a5891fe5dc707195849ac044b8f924984648cd) terminó correctamente en CI 49161778643. Anexo Q: quince motivos adicionales, 32/32 mundos con terreno y actores compartidos, motivos anteriores retenidos como variantes adicionales; 320 tesoros con IDs originales y sus estados de propiedad, no se altera desbloqueo. Corrige posiciones, límites y puzzle compartido. La auditoría del código ed06591a051843d6a1059c28f1ed6e2b9d278033 (49164141777) comprobó 617 palabras, 500 decodificables, 628 claves educativas, cero faltantes educativos, y detectó gemaAmbar en el fallback y aserciones antiguas de 25 mundos/10 objetos; se corrigieron en commits siguientes. El run 49164258661 (061a59b193815418bb38e097d529d3dcc68880a2) aprobó TypeScript, pruebas, build y exportación gráfica; verificación de navegador en curso al último chequeo. Revisión posterior baf9b631fd9d655e8e522b07b256f7dc4ad7166c retiene los motivos anteriores, separa terreno de cerezo, corrige pulpo y añade hoja de otros dibujos. Confirmar su CI exacta y la del último head. No atribuir a un SHA nuevo la validación anterior.

Nueva cobertura: src/art/visualAudit.ts/.test.ts, scripts/export-visual-audit.ts, CI y scripts/verify-ui.mjs. Reporte JSON por mundo, 17 hojas de contacto HTML, medición de dibujos/actores y capturas de los escenarios, conteo y álbum. Los 617 vocablos tienen SVG registrado y renderizado, cero fallback educativo según run citado; no certifica revisión semántica o artística individual. Faltan inspección humana de imágenes y Android, confirmar prueba final de navegador y revisar posibles dibujos que excedan viewBox. Se preservan 1260 MP3 originales, 165 niveles, 32 mundos y 320 tesoros. No se configuró nube ni se fusionó main. Pendientes: locuciones Muse, sincronización Google/Firebase, aceptación física y fusión validada.


## Anexo R: correcciones tras prueba móvil

PR #7, rama lea-correcciones-movil, desde main 40d009e0fc19bfcace2e178e21e3c54f5f27fcf8. Restauración de los 7 archivos de escenarios/catálogos al SHA a3a5891fe5dc707195849ac044b8f924984648cd con igualdad de blob. No se revierte la mejora pedagógica. Se restaura el catálogo anterior de 320 ranuras y 320 tesoros; auditoría 617 vocablos, 500 decodificables, 628 claves efectivas, sin faltantes educativos ni de motivos, pez decorativo fuera del catálogo como diagnóstico conocido. 29 dibujos rediseñados (OrganicCardArt), etiquetas de lectura y botón Escuchar, nueva redacción de preguntas sin revelar sílabas. Navegación atrás cierra selector y puerta de padres y vuelve a pantalla anterior; guardia de historial. Manifiesto PWA y área inferior negros, tema superior dinámico donde sea compatible; prueba física pendiente. CI 49168430204 y 49168481683 exitosas (90 pruebas); segunda confirmó «Atrás: selector de mundos, puerta de padres y pantallas anidadas» y «Manifiesto PWA: barra nativa solicitada en negro». Cambios posteriores y pruebas de regresión exacta, etiquetas y pronunciación requieren confirmación CI del SHA final. No afirmar aprobación visual humana ni color de barra nativa comprobado en Android. Pausa de nube confirmada; no sincronización ni eliminación de datos.


## Anexo S: implementación incremental
Rama lea-ajustes-prueba-android, base f8d638eb9c7003daa078a0d33fa2ce9daeefa540 (PR #7 fusionado). Fútbol reutiliza ID ninja para preservar perfiles y tesoros. Escenarios y arte se editaron sólo para los cuatro mundos solicitados además de fútbol. Se introdujo sirena como motivo compartido, se conservaron los diez slots por mundo. Nunito como fuente redondeada de títulos, botones de audio compactos con aria-label, separación fonológica y fichas de conteo. Router actualiza referencia sincrónicamente y rearma el historial al regresar. Trazos: tolerancia 14–16 unidades, deshacer gesto rechazado sin borrar trazos anteriores. Reconocimiento libre numérico: inicia 1–5, amplía según dominio consecutivo (70% reciente y dos primeros aciertos por número) sin alterar niveles explícitos. Pruebas y aceptación pendientes; el manifiesto previo ya pide negro, no se garantiza barra nativa Android desde web.


## Anexo T: primera ronda de cierre
Base dfa4c07d302dc8270eef7ff1029d1d506dbfcb72 (PR #8 fusionado tras CI 49174291517 exitosa). Rama lea-cierre-publicacion. Router elimina centinela artificial en montaje y pushState en popstate, usa history.back en retorno interno y forward para restaurar juego protegido. Chromium documenta que entradas insertadas tras regresar sin nueva activación pueden hacer que se salten todas las entradas del documento: https://chromium.googlesource.com/chromium/src/+/HEAD/docs/history_manipulation_intervention.md. Android meta theme-color negro; ambos bares podrían quedar negros. Sirena cintura continua y zapatilla elevada; pulpo ocho brazos, mejilla, momia, mina, sube redibujados. Diagnóstico de SVG idénticos en auditoría. Cola de voz tolera fallos de reproducción y registro de cancelación tardío. Aritmética libre limitada por evidencia de operaciones y dos opciones iniciales; resta admite quitar todo, sesiones de construcción de palabras no insertan frases. Práctica concreta inicial mantiene objetos al faltar dominio de conteo. Se preservan niveles, perfiles, MP3 y mundos restantes. No se ha realizado escucha o revisión visual integral ni probado Android físico; CI pendiente.


## Anexo U: implementación fase 2
Continúa rama lea-cierre-publicacion, PR #9; fase 1 SHA c794ea64d3ec2cfdd2b1f792fb01e6e1a7725b42 pasó CI 49178035038. Fase 2: evaluateLevelContentEvidence exige todos los objetivos únicos y dos aciertos autónomos recientes (umbral 70%). Se usa para nuevas aprobaciones de 90 niveles centrales. Se preservan completedLevels anteriores. Generador respeta ámbito ABC, limita conteo libre a 3 y escala con evidencia, conserva límites explícitos, evita filtro de operaciones grabadas en objetivos guiados. Sesiones guiadas numéricas, ABC y aritméticas conservan mecánica; refuerzo no cambia conteo por cifra ni operación concreta por simbólica. Directo a nivel de palabras comprueba prerrequisito silábico. Lectura de comprensión no reproduce oración automáticamente; escucha y orden usan claves separadas, ayudas de locución cuentan como asistidas. Escritura numérica usa trace_num_* para no ampliar reconocimiento; conserva registro antiguo de escritura si se identifica por área. Historial antiguo mezclado no se puede descomponer con certeza. Se impide puntuar resta concreta antes de quitar cantidad pedida y se evita doble toque simultáneo; objetos hasta 12. Se corrigen indicaciones de sonido inicial, no letra inicial. Pruebas nuevas en pedagogicalAudit.test.ts: estructura 165 niveles, generación determinista de todos los objetivos de 90 niveles centrales, trazos no acreditan cifras, lectura sin locución de respuesta; otras regresiones en adaptive/practiceCoverage. Pendiente ejecución CI y revisión funcional/infantil; no demostrar dominio real sólo con tests.


### Anexo U. Corrección de validación y juegos auxiliares
CI 49179138796 falló únicamente en la nueva prueba de alcance de objetivos: abc_lv_5 exigía sylcount_tomate, nivel 2, pero el ejercicio tenía tier 3. Se conserva el objetivo y se incluye explícitamente en el filtro fonológico. SHA c32bb40e2fd5fa5342b324a543a611a0287aeac6 pasó CI 49179486762, incluida prueba de 90 niveles. Ampliación posterior: terminación de memorama/rompecabezas permite avanzar sin confundir exploración de cartas con dominio académico; el mapa muestra Completado, precisión y estrellas se mantienen. masteryEvidenceId separa números de memorama y escritura, restas de memorama y frases de cuentos; conserva evidencia anterior identificable al colisionar. No es posible reconstruir registros antiguos ya mezclados. Se evita recomendar números cuando el repaso pendiente es de un juego auxiliar; se restringe selección de repaso automático a áreas centrales compatibles. Cuentos sin preguntas no reciben 70% por defecto, se revisan descripciones y prerrequisitos de sus niveles de frases. Nuevas pruebas de tamaños y pares de los 30 tableros guiados, mecánicas de lógica, rutas y preguntas de 16 cuentos y continuación de tableros. Pendiente CI exacta de esta ampliación y revisión de usuario; no afirmar validación visual/sonora real.


## Anexo V. Primera revisión gráfica con capturas reales
CI 49179817738 de 9fed5eb47fe152ddfdf328d9d85553bfedddf30d completó con éxito la fase 2. Se descargó el artefacto 16703254817 y se revisaron las nueve hojas de contacto (617 palabras, 628 claves educativas; ninguna ausente según JSON), así como mosaicos de las 32 portadas móviles a 390x844 y capturas individuales de baile y actividad sirenas. La sirena del escenario aparece con cintura continua en la captura de actividad; en inicio parte queda detrás de tarjetas. Zapatilla elevada visible en inicio de baile. No se ha probado Android físico. Se detectaron semántica errónea (jengibre representado por galleta), tuna/melón ambiguos, sirena de vocabulario incompleta, animales y objetos esquemáticos, icono de rompecabezas casi invisible. Se redibujaron 34 claves mediante OrganicCardArt (sirena, jengibre, tuna, guitarra, almohada, rompecabezas, cuentos, dino, jirafa, ballena, elefante, vaca, leon, tigre, mono, iguana, abeja, bota, dedo, pelo, chef, mesa, casa, pelota, mama, papa, mano, nene, sopa, pala, melon, foca, lobo, queso). No se alteran mundos ni IDs ni audios. Se ajusta descripción de jengibre/sirena/almohada. Nuevas regresiones estructurales para los 34 SVG. Pendiente nueva CI y comparación de hojas generadas después del cambio. Resto de ilustraciones esquemáticas aún no redibujadas; no afirmar regeneración total ni aprobación semántica de todo el catálogo.


### Anexo V. Segunda pasada gráfica
CI 49180769569 falló por escape doble de la expresión regular de la prueba de SVG, no por un SVG ausente. Se corrigió en 8f489eca9eb27628d4c21ee90c39a6386107722a y CI 49181063950 pasó completa. Se extrajeron las hojas HTML del artefacto 16703512911 y se renderizó/inspeccionó una hoja específica de los 34 redibujos a 80 px. Los 34 estaban presentes y distinguibles en la inspección. Después se revisaron las acciones del catálogo y se redibujaron 16: apaga, aplica, amasa, apila, cose, dibuja, lava, mide, cava, pela, pide, saca, tira, toca, baja y nada. Total 50 claves redibujadas en fase 3. Se añade prueba de regresión de representación y registro de las 16, y se amplía educationalKeys a todas las palabras sin deduplicar por texto, palabras decodificables y opciones de decisiones de cuentos. El informe anterior confirma 628 claves, cero ausentes, 32 escenarios sin arte faltante; el nuevo alcance puede aumentar el total. Se preservan los 165 niveles, 32 mundos, 320 recompensas y banco de audio. Pendiente CI exacta posterior, inspección de los 16 nuevos y revisión de motivos de actividades/recompensas; no se certifica reconocimiento por niños ni Android real.


## Anexo W. Cierre visual de esta publicación e inicio de auditoría auditiva
CI 49181506337, SHA e76e098f6614966d7d2cffab1d644cd8d13fc210, éxito. Artefacto 16704775343: inspección directa de las 16 acciones redibujadas (SVG renderizados a 125 px) y mosaicos de las 32 capturas de actividad. Informe: 617 palabras, 628 claves educativas, cero ausencias, cero SVG idénticos y 32 mundos sin arte faltante. El pez genérico decorativo de sirenas no figura en actividades, pero las variantes pez rayado y pez globo sí; se conserva el escenario aprobado y sus diez motivos. Cierre visual para esta publicación sin afirmar que todos los dibujos sean perfectos ni que se haya verificado Android físico. Fase 4: secuencias prioritarias de voz ya no descartan elementos por límite de cola, cola de toques admite 128 pendientes y no elimina los primeros, prioridad de velocidad por elemento coherente, cancelación evita iniciar voz obsoleta, fallo de autoplay intenta respaldo TTS español. Se distingue letra de palabra (Y, nombre de letra más contexto), se retiran clips ABC incorrectos de tarjetas mayúscula/minúscula e imagen de memorama, se indica tipo de contenido al TTS. Regresiones de secuencias de 35 elementos y conteo rápido de 100, velocidad y normalización. CSV de referencia tiene 3467 archivos pendientes únicos (1138 fonología, 882 instrucciones, 687 palabras, 405 frases, 201 motivación, 81 letras, 72 cuentos, 1 números). Los 1260 MP3 originales permanecen intocados. No se ha escuchado su contenido acústico: la revisión es de catálogo, asignación y reproducción. Pendiente CI exacta, prueba audible del respaldo español y navegación física.


### Anexo W. Segunda pasada auditiva
CI 49182933948 exitosa para SHA 2a5aed77bb7dfcfce5d87db26616695817a53df2, incluidas pruebas unitarias y navegador. Después: findRecordedText no usa grabaciones de otra categoría cuando la solicitud es letra/sílaba/palabra/número; waitForVoices espera voces españolas y permite reintentos tras tiempo agotado; se comunica ausencia de API y errores de TTS al adulto, se amplía el tiempo máximo según longitud/velocidad de narración (12–90 s). Se agregan pruebas de voz española tardía tras catálogo inglés y de categoría la/sílaba/número/letra. No se modifican los MP3 ni se certifica su contenido audible. CI de esta segunda pasada pendiente.
