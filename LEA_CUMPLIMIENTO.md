# LEA 2.0 — Auditoría Honesta de Cumplimiento (`LEA_ESPECIFICACION.md` + Revisión Integral)

> **Aviso de vigencia:** las pruebas históricas de este documento no validan el rediseño del commit 86b7d69 ni la rama lea-refinamiento. Consultar la sección final de estado vigente.

Este documento evalúa sección por sección el cumplimiento real de **LEA 2.0** frente a `/LEA_ESPECIFICACION.md` (secciones 1–29 + Anexos A, B y C) y los requisitos de la revisión integral, separando estrictamente **lo verificado de forma automatizada** de **lo que requiere validación presencial en hardware físico y audición humana**.

### Criterios de clasificación

- **`verificado (auto)`**: Implementado de extremo a extremo, validado por pruebas unitarias (`npm test`, 39/39), `tsc --noEmit`, `vite build` y/o verificación automatizada en Chromium headless (`scripts/e2e-verify.sh`).
- **`requiere prueba física/humana`**: Implementado y verificado automáticamente en emulación de navegador/pruebas unitarias, pero su validación definitiva exige hardware Android físico, modo avión real o prueba presencial con una niña de 6 años.
- **`decisión de producto (Anexo C)`**: Ajustado explícitamente por decisión del propietario (2 voces naturales oficiales de 630 MP3 cada una en lugar de 4 voces con voces infantiles simuladas).

---

## 1. Matriz de Cumplimiento (`LEA_ESPECIFICACION.md`)

| Sección | Área / Requisito | Estado | Evidencia real y observaciones honestas |
|---|---|---|---|
| **§1–§2** | Visión, misión y conservación del proyecto base | `verificado (auto)` | `juego-de-aprendizaje-exportable.html`, `documento-juego-de-aprendizaje.md` y el orden de las 5 áreas base permanecen intactos; migración automática de `leah_progress_v2` probada en `storage.test.ts`. |
| **§3** | Público objetivo (6 años, no lectora inicial) | `requiere prueba física/humana` | Navegación visual, instrucciones habladas, botones táctiles amplios, botón Escuchar y pistas verificados en 12 viewports; pendiente prueba presencial con Leah. |
| **§4** | Bienestar educativo sin frustración | `verificado (auto)` | Sin vidas ni cronómetros punitivos, 1–3 estrellas garantizadas, andamiaje a los 2 y 3 errores, sin penalizar aciertos asistidos como autónomos (`adaptive.test.ts`). |
| **§5** | Onboarding inicial y perfiles | `verificado (auto)` | `OnboardingWizard.tsx` de 4 pasos (nombre, edad, mundos, acompañante + 2 voces y ritmo) persistido en `onboardingCompleted`, verificado con recarga en `scripts/e2e-verify.sh`. |
| **§6** | Motor de aprendizaje adaptativo | `verificado (auto)` | Seguimiento por ítem (`ItemMastery`), confusiones dirigidas (`mi↔me`), repaso espaciado, dominio reciente vs. histórico y deduplicación por sesión (`adaptive.test.ts`, `exerciseGenerator.test.ts`, `sessionDeduplicator.test.ts`). |
| **§7** | 165 niveles progresivos y Mapa de Aventuras | `verificado (auto)` | 165 etapas reales con objetivos y parámetros propios, desbloqueo estricto por dominio `>= 70%`, 6 estados explícitos (`LevelStatus`), botón «Continuar» garantizado post-sesión y modo opcional `parentUnlockAllLevels` (`lea2Overhaul.test.ts`). |
| **§8** | Lectoescritura completa (8.1–8.8) | `verificado (auto)` | Conciencia fonológica, vocales, 27 letras, 20 familias silábicas (incluyendo Ñ), 61 palabras con bloqueo por familias e ilustraciones validadas sin estrella fallback, **28 frases decodificables** en 3 modos con pregunta hablada y **8 cuentos interactivos** con resaltado y velocidad normal/lenta. |
| **§9** | Escritura táctil con el dedo | `requiere prueba física/humana` | **65 guías de trazo** (`strokes.ts`), lienzo responsive cero-scroll, guía direccional y evaluación tolerante verificados en pruebas unitarias; falta prueba táctil con dedo en pantalla física. |
| **§10** | Matemáticas (conteo, sumas, restas, burbujas) | `verificado (auto)` | Conteo interactivo con cola FIFO de voz, burbujas iridiscentes y estrellas 5 puntas (`MagicalBubbleStage.tsx`), sumas y restas animadas sin desplazamiento obligatorio en las 12 resoluciones. |
| **§11** | Memorama (12 variantes), Rompecabezas (2–36) y Lógica (11 mecánicas) | `verificado (auto)` | **12 variantes reales de Memorama** (4–24 cartas con claves visuales únicas sin ambigüedad), **Rompecabezas real de imagen dividida** `600×400` en 2, 4, 6, 9, 12, 16, 25 y 36 piezas con guía y vista previa, y **11 juegos reales de Lógica** verificados en `lea2Overhaul.test.ts` y Chromium. |
| **§12** | Variedad de mecánicas por sesión | `verificado (auto)` | `planSessionRoundMechanics` alterna mecánicas compatibles dentro de cada sesión y respeta `fixedMechanicMode` desde el Panel de Padres (`lea2Overhaul.test.ts`). |
| **§13 y §28** | 32 mundos dinámicos y Jardín de las Hadas | `verificado (auto)` | 32 mundos originales (14 Fantasía + 18 Aventura, incluyendo `hadas`), rotación automática entre sesiones sin cambiar a mitad de actividad, favoritos/exclusiones y escenario abierto 2.5D. |
| **§14** | Personaje guía | `verificado (auto)` | 30 avatares originales animados en `CompanionArt.tsx`, 8 emociones y 10 accesorios desbloqueables sin restar `totalStarsEarned`. |
| **§15 y Anexo C** | Sistema de voz natural (2 voces oficiales, 1,260 MP3) | `decisión de producto (Anexo C)` / `requiere prueba física/humana` | **630 MP3 `femenina-natural` + 630 MP3 `masculina` = 1,260 MP3 intactos en disco** (verificado en `lea2Overhaul.test.ts`), 0 voces infantiles en UI, cola determinista `SpeechQueueController`, bloqueo estricto de inglés y descarga offline por voz (`maxEntries: 750`). **Pendiente humano**: audición real de los clips y prueba de descarga offline en modo avión físico. |
| **§16** | Frases motivacionales originales | `verificado (auto)` | 255+ frases originales en español sin colisiones de clips compartidos (`exerciseGenerator.test.ts`). |
| **§17** | Recompensas, álbum y estrellas independientes | `verificado (auto)` | `totalStarsEarned` independiente del gasto/desbloqueo de accesorios, álbum de 32 mundos y vestuario de 30 avatares. |
| **§18–§19** | Interfaz infantil, navegación segura y microinteracciones | `verificado (auto)` | Logotipo oficial LEA, escenario abierto sin bloques opacos, History API (`useLeaRouter`) + `ExitConfirmModal` con botones Atrás/Inicio separados, partículas GPU y SFX en cada acierto individual. |
| **§20** | Diseño responsive (12 resoluciones) y PWA offline | `requiere prueba física/humana` | **12/12 resoluciones CSS verificadas automáticamente** (`320×568` a `1920×1080`) con 0 overflow en `scripts/e2e-verify.sh`; Service Worker Workbox con cachés dedicados de 750 entradas por voz. **Pendiente físico**: instalación PWA y prueba real en modo avión en Android físico. |
| **§21** | Persistencia robusta y recuperación | `verificado (auto)` | IndexedDB v4 + espejo `localStorage` con resolución de conflictos por `updatedAt` (`pickNewestDatabase`), banner de aviso ante errores de guardado y exportación/importación JSON validada. |
| **§22** | Panel para Padres | `verificado (auto)` | Puerta aritmética/pulsación larga, métricas reales por área/ítem, selector exclusivo de 2 voces + descarga offline de 630 MP3 por voz con progreso/cancelación/cuota, `parentUnlockAllLevels`, `fixedMechanicMode`, reapertura del onboarding y gestión de perfiles/respaldos. |

---

## 2. Resumen de Evidencia Automatizada vs. Validación Presencial

### Comprobado automáticamente en esta entrega
- **Integridad de audio en disco**: `630` MP3 en `public/audio/femenina-natural/` y `630` MP3 en `public/audio/masculina/` con nombres idénticos (`1,260` archivos totales intactos).
- **Pruebas unitarias (`npm test`)**: **39/39 aprobadas (0 fallos)**.
- **Compilación y tipado**: `tsc --noEmit` (**0 errores**) y `vite build` (**exitoso**).
- **Navegador real Chromium headless (`bash scripts/e2e-verify.sh`)**:
  - Onboarding 4 pasos + persistencia tras recarga + ausencia total de voces infantiles.
  - 12/12 resoluciones CSS en juego activo con 0 desbordamiento horizontal/vertical y 0 botones recortados.
  - Intento interactivo -> `ExitConfirmModal` -> Rompecabezas de imagen dividida -> Puerta de Padres -> Grid de exactamente 2 voces.
  - 0 errores de consola y 0 excepciones de página; inspección visual realizada sobre capturas de escritorio, móvil vertical (`360×640`) y móvil horizontal (`640×360`).

### Pendiente de validación presencial (no automatizable en contenedor)
1. Instalación PWA real en pantalla de inicio de celular y tablet Android de 11" y sensación del gesto físico «Atrás».
2. Descarga completa de un paquete de 630 MP3 desde Panel de Padres sobre Wi-Fi y prueba de juego en modo avión real.
3. Escucha humana de los audios en uso cotidiano y sesión de juego presencial con una niña de 6 años (incluyendo escritura táctil con el dedo).
4. Sincronización Git en `https://github.com/davidmelo95/LEA-APP` (el contenedor de ejecución no incluye directorio `.git`).

---

## 3. Estado de la revisión posterior al rediseño (13 de diciembre de 2026)

**Alcance:** base `86b7d69` y cambios de la rama `lea-refinamiento`. La matriz y los resultados de 39 pruebas/12 resoluciones de las secciones anteriores se conservan sólo como historial de una versión anterior. No son evidencia del código actual. El propietario confirmó interrupción de Carbon antes de pruebas. Estado vigente:

| Requisito | Estado | Evidencia / pendiente |
|---|---|---|
| Inicio y saludo | Parcial, pendiente visual | Se conservan logo, avatar, saludo oscuro, continuar blanco; CSS compactado. Capturas del propietario confirman scroll excesivo en base. |
| Barra inferior | Implementado, no probado | CSS fixed, cuatro columnas, iconos 24 px y reserva de espacio en vistas que la muestran. |
| Submenús | Parcial, no probado | Dimensiones SVG y seis iconos de Lectura; demás submenús necesitan inspección visual. |
| Preguntas, operaciones y respuestas | Implementación CSS, no probada | Reglas de tamaños y contraste; revisar recortes en altura corta y textos largos. |
| Manipulables matemáticos | Parcial, no probado | Ajuste por cantidad y espacio estimado; verificar grupos y cantidades altas. |
| 32 mundos | Parcial | 32 ramas en WorldScenes32, 2 nuevas composiciones dedicadas (hielo y baile); las otras 30 comparten fondo base; calidad/animación no certificada. |
| Selector de revisión | Parcial | Botón y lista temporal de 32 mundos, retorno automático; faltan miniaturas/filtros/galería, integración parental y validación de navegación. |
| Permanencia del mundo | Implementación parcial | Rotación al lanzamiento, vista previa temporal; revisar cambios de escena de cuentos, perfiles y álbum. |
| Avatares | Parcial | Diez familias de vestuario; ThematicCompanion no recibe companionId. |
| Objetos temáticos | Catálogo presente, calidad pendiente | 10 por mundo; 320 asignaciones, 76 claves distintas y etiquetas de caso; revisar representación. |
| Recompensas | Parcial | 320 registros; 29 mundos usan plantillas; condición anunciada no siempre coincide con desbloqueo secuencial. |
| Pronunciación Leah | Ajuste inicial, pendiente oído | Saludo manda Lea a TTS; nombre visible intacto. |
| Narración de estrellas | Integrada en código, no probada | buildStarRewardAnnouncement y llamada en App; escuchar 1/2/3 y premios. |
| Música | Integrada en código, no probada | Diez patrones, volumen/ducking; falta escuchar y verificar variedad. |
| Iconos Android | Parcial | SVG normal/maskable/monochrome referenciados; instalación y compatibilidad Material You sin verificar. |
| Progreso y offline | Pendiente regresión | No modificar MP3 ni eliminar datos; validar migraciones, respaldo, instalación y modo avión. |
| Pruebas | NO ejecutadas para esta revisión | Pendiente npm run lint, npm test, npm run build, navegador y hardware físico. |

No declarar entrega definitiva ni fusionar main hasta verificar los cambios. La rama contiene correcciones incrementales, no la totalidad del prompt de refinamiento.

## 4. Revisión de cierre posterior a observaciones del propietario

La matriz vigente se encuentra en [LEA_AUDITORIA_CIERRE.md](LEA_AUDITORIA_CIERRE.md). Las afirmaciones históricas de esta página no acreditan la rama nueva. En particular, CI aprobó 46 pruebas en a28cd65 y los bloques siguientes de escenarios y accesibilidad superaron CI; las pruebas de navegador se incorporaron después. No se ha certificado aprobación visual, auditiva ni física total.

## 5. Actualización de requisitos: Luna, audio y preferencias

Consultar Anexo F de la especificación. El requisito anterior de elegir 30 avatares queda sustituido por mascota única Luna. Aviso offline sin recuadro persistente, tarjetas ABC blancas, selector de grupo y selección personalizada persistente. El audio conserva respaldo TTS mientras se completa el catálogo de Muse; no declarar voz totalmente natural hasta grabar y verificar los faltantes. La CI exporta inventario de textos pendientes.

## 6. Mascotas y navegación de colección

El Anexo G sustituye la mascota única por ocho animales de la familia visual Luna. Se mantienen niveles, tesoros y accesorios; se agregan conjuntos fijos ganados y elección de mascota. Aventura y Tesoros tienen estructura ilustrada y navegación simplificada. Verificar CI del commit exacto y aceptación visual en Android; no equivale a aprobación artística.

## 7. Motivación ampliada

Anexo H: catálogo de 96 prendas combinables, 64 decoraciones, 40 trofeos, 16 colecciones de estampitas, ocho misiones y biblioteca progresiva. Se conserva el catálogo original de 320 tesoros y 32 conjuntos. Requisitos deterministas, sin caducidad ni gasto. Validación del SHA exacto mediante CI; revisión de arte, ergonomía y equilibrio de desbloqueos con uso real todavía necesaria. Las prendas y muebles comparten formas base con variaciones de color y tema; no afirmar 160 siluetas dibujadas individualmente.

## 8. Revisión UX y ambientes

Anexo I: 25 mundos renovados, 50 motivos añadidos y compartidos con actividades y recompensas. El resto conserva su arte. Modo personalizado independiente, Dino, casita y vestidor con vista previa, siete secciones de padres y saldo separado de estrellas. Verificar CI del SHA exacto; no equivale a validación artística humana ni color de navegación nativa. Los premios genéricos actualizados mantienen ID y propiedad; posibles locuciones pendientes para sus nombres nuevos. Audios originales intactos.


## Evidencia posterior a la fusión de PR #4 (13 de diciembre de 2026)

La versión funcional `main 01945553f33cda8e4acd11303ba572433bba5db2` superó [GitHub Actions 49148432961](https://github.com/davidmelo95/LEA-APP/actions/runs/49148432961). Se comprobaron los estados exitosos de TypeScript, pruebas, compilación, exportación de locuciones pendientes, Chromium y capturas/reporte. El head `de421eae9903dca4eeb828ec4932bc238567a05c` también superó [49147688854](https://github.com/davidmelo95/LEA-APP/actions/runs/49147688854). No se inspeccionaron todas las capturas ni se verificó el total exacto de pruebas en este relevo. Anexo I y [LEA_ESTADO_ACTUAL.md](LEA_ESTADO_ACTUAL.md) recogen el estado de producto vigente; [LEA_PENDIENTES.md](LEA_PENDIENTES.md) separa validación física, locuciones y mantenimiento. La evidencia anterior se mantiene como historia, no como certificado del HEAD futuro. Pendiente Android real y aprobación visual/auditiva.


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


## Anexo S
Implementación incremental en rama lea-ajustes-prueba-android, no fusionada. Conservación de ID ninja y slots de tesoros, cambios limitados a mundos solicitados, interfaz y mecanismos enumerados en la especificación. Se añadieron regresiones de motivos y de reconocimiento inicial. Sin evidencia de compilación, CI o revisión física en esta sesión; no declarar cumplimiento integral. La PWA no garantiza el control independiente de las barras nativas de Android.


## Anexo T
Primera ronda de cambios de cierre, no fusionada. Pruebas nuevas de navegación consecutiva, fallo de cola de audio, aritmética libre inicial y objetivos de sesión. Revisión estática de cinco dibujos y dos escenarios; informe de formas idénticas añadido. Sin pruebas ejecutadas localmente, sin aprobación de todo el banco gráfico/audio y sin verificación física Android. El tema de sistema negro puede afectar la barra superior. No declarar lista la publicación.


## Anexo U
Fase 1 de PR #9 validada por CI 49178035038 del SHA c794ea64. La implementación de fase 2 añade controles y tests de objetivos para 90 niveles centrales y estructura 165; no afirmar que los tests nuevos han pasado hasta confirmar CI exacta. Auditoría de escritura, cuentos y juegos auxiliares no concluida; los umbrales son heurísticas de LEA, requieren prueba con usuarios y no certifican eficacia pedagógica.


### Anexo U. Evidencia de regresión
La prueba de objetivos de 90 niveles pasó tras corregir el filtro fonológico (CI 49179486762, SHA c32bb40e2fd5fa5342b324a543a611a0287aeac6). Se añadió cobertura de juegos auxiliares y cuentos después de ese SHA. No considerar validadas las nuevas pruebas ni la eficacia pedagógica real hasta disponer de evidencia correspondiente. Sin cambios de nube.


## Anexo V
CI 49179817738 exitosa en 9fed5eb4. Inspección visual de las nueve hojas de contacto originales y 32 portadas móviles. 34 redibujos, conservando identificadores; las pruebas de SVG no certifican reconocimiento por niños. Pendiente CI y revisión visual de los redibujos, otras imágenes, actividades y recompensas; sin verificación física de Android. No declarar completa la fase visual.


### Anexo V. Segunda pasada
CI 49181063950 valida 34 redibujos y prueba corregida en 8f489eca. Inspección visual de hoja renderizada de 34 claves. La segunda pasada añade 16 acciones y amplía el alcance de auditoría sin cambiar vocabulario, niveles, IDs ni mundos. CI exacta e inspección de redibujos adicionales pendientes; sin validación física.


## Anexo W
Fase visual CI 49181506337 exitosa y comprobación de los 50 redibujos en hojas renderizadas y 32 capturas de actividad. No afirmar validación estética universal ni verificación física. Inicio fase auditiva con cambios en programación de voz y pruebas; 3467 locuciones pendientes de grabación, respaldo español del dispositivo; 1260 MP3 preservados. CI de cambios de audio pendiente. Ninguna grabación se declara escuchada o fonéticamente certificada.


### Anexo W. Segunda pasada
CI 49182933948 válida para primera tanda de audio. Se incorporan mejoras de respaldo y pruebas de categoría/voz tardía después de ese SHA. Falta CI exacta y verificación audible/física. No se alteran grabaciones originales.


## Anexo X
CI 49183276136 válida para fase 4. CI 49183907104 y 49183979636 válidas para primeras correcciones de estabilidad. Cambios adicionales de almacenamiento y pruebas de navegador pendientes de CI exacta. No se altera catálogo, niveles, mundos ni 1260 MP3; no se declara verificado Android real. Los errores de guardado se comunican al adulto. No se habilita nube ni se fusiona main.


## Anexo Y
CI 49184361244 exitosa de estabilidad. Exportación integral de base verificada por código; nueva confirmación de reemplazo y persistencia antes de éxito. Pruebas de ida y vuelta y navegador incorporadas, pendientes de CI. Historial conservado (80 sesiones/120 intentos recientes), acumulados y configuración íntegros; cachés y partida en curso no incluidos. Sin prueba física ni fusión.


## Anexo Z
Integridad comprobada en 49198220345 (8eb0ffb0); 8194 MP3, 1260 originales intactos. PR #10 elimina voz del sistema en reproducción y mantiene alternativa grabada para operaciones/órdenes dinámicas. CI exacta pendiente. No afirmar validación auditiva humana ni cobertura de toda situación dinámica; si falta un clip se registra aviso, sin TTS. Descarga de paquetes preserva caché válida. Sin nube ni cambios a datos.


## Anexo AA · Tablet y panorama (13 dic 2026)
Por solicitud de David: conservar las 31 ilustraciones verticales vigentes y sus animaciones; en horizontal, composición SVG panorámica proporcional por cada uno de los 32 mundos, con extensiones laterales temáticas y sin estirar el dibujo central. Sustituir solo Reino de los Dragones Mágicos por Isla de los Amigos Estelares (recreación vectorial tropical de la referencia, conserva ID interno reinoDragones, diez motivos y diez IDs de tesoros). Trazos: papel proporcional, controles completos y rejilla adaptable a dimensiones reales. Mínimo tres respuestas distintas en conteo, operaciones, sílabas y comparación; construcción de palabras con distractor cuando procede; respetar decisiones narrativas y actividades que por naturaleza no son selección múltiple. Se preservan 165 niveles, progreso, 320 IDs de recompensas y 8194 MP3; anuncio de recompensa de la isla usa locución existente. Verificación de geometría y capturas en móvil y tablet añadida; resultados de CI y revisión física pendientes de esta revisión. No modificar main sin autorización de David.


## Anexo AB · Escenarios completos por orientación (13 dic 2026)
David rechazó el panorama anterior por las dos uniones verticales, el collage y la repetición de motivos. Su criterio: escenas continuas, naturales, con más detalle en horizontal y espacio libre en vertical; conservar identidad y elementos clave. Aprobó las primeras diez ilustraciones de referencia, solicitó nieve con muñeco sin sombrero y nariz de zanahoria en vez de pingüinos, y pidió aplicar los cambios en el proyecto. Se retiró la criatura de la isla de todo arte activo; el primer tesoro se convierte en ramo tropical, conservando su ID. La variante móvil tiene tres motivos principales y la horizontal siete, integrados a su paisaje. Hielo conserva el ID de su cuarto tesoro y sustituye el motivo por muñeco de nieve. Los otros 31 fondos verticales se conservan (salvo motivos de hielo). La nueva ruta de render horizontal no monta el escenario vertical, máscara ni extensiones: diez ilustraciones WebP locales optimizadas y 22 composiciones completas SVG temáticas, incluida la isla. Los SVG son una implementación nativa, no los 22 archivos raster adicionales que aún faltan producir con el estilo exacto de las diez referencias aprobadas. Sin estirar imágenes; los WebP se encuadran proporcionalmente, con recorte periférico según pantalla. Las figuras de las diez ilustraciones raster son estáticas; los otros mundos conservan movimiento decorativo. Pruebas de proporción, carga real, ausencia de paneles y variantes de isla añadidas. Conserva 32 mundos, 165 niveles, 320 IDs de tesoros, 8194 MP3 y almacenamiento. El anuncio de los premios renombrados usa locución genérica existente sin introducir TTS. Respaldo anterior a panoramas: respaldo/2026-12-13-antes-panoramas. Validación de CI y revisión física pendientes para esta revisión; no fusionar sin autorización y pruebas aprobadas.


## Firebase: primera fase, 17-12-2026
Código y pruebas unitarias de política de respaldo escritos en feature/firebase-sync. No se certifica compilación, CI, autenticación real, reglas publicadas, restauración física ni sincronización bidireccional sin evidencia del SHA y pruebas correspondientes. El propietario confirma configuración inicial de Firebase; no se ha accedido a su consola. No hay fusión a main ni despliegue de producción en este bloque.


## Firebase fase 2 (17-12-2026, PR #27)
La revisión anterior 8ff723c6 obtuvo CI exitosa 50227430635; no valida esta fase. Nuevo formato multipartes: hasta 12 fragmentos de 180000 unidades UTF-16 (sin cortar pares sustitutos), límite adicional 6000000 bytes UTF-8; capacidad efectiva depende del contenido, hasta 2.16 millones de unidades UTF-16. Escritura atómica de manifiesto/partes, eliminación de sobrantes, verificación SHA-256 al leer, compatibilidad de lectura con formato antiguo. Reglas UID Google actualizadas para manifiesto y partes. Copia compartida por cuenta y base de sincronización por instalación; comparación de contenido completo salvo updatedAt global, CAS por revisión, consulta de manifiesto cada 30 segundos con respaldo habilitado; si sólo un lado cambió, avance unidireccional automático según lado, recepción sólo en Inicio/Padres y guardia contra cambios locales durante la lectura. Consentimiento separado de sincronización. Si ambos cambiaron o la instalación no tiene base común, no sumar ni fusionar: adulto elige local/nube y archiva la otra copia antes del reemplazo, con nueva verificación de revisión. Se sincroniza el perfil completo incluidas preferencias; no se distingue aún preferencias locales por dispositivo. Conserva copias independientes y JSON. Pruebas escritas para particionado, Unicode, tamaño, integridad, comparación de base y economía de estrellas; faltan CI exacta, emulador/reglas reales, prueba Android/PWA, interrupciones y conflictos reales, conciliación de eventos divergentes sin pérdida de aprendizaje activo, política de borrado de archivos antiguos/cuotas y autorización de despliegue. No se publica a main ni Firebase ni Netlify en esta fase.

## Relevo 18-12-2026: no certificación integral
Responsividad: no cumple aún expectativas del propietario; conceptos de tres salas aprobados, no resultado real. Firebase: login y respaldo confirmados por propietario, sincronización real falló antes de correcciones y falta repetir. Recompensas: correcciones escritas, falta prueba física. CI e5040bc9: tipos, pruebas unitarias, build y seguridad exitosos; navegador pendiente al relevo. Consultar [LEA_RELEVO_ANTIGRAVITY.md](LEA_RELEVO_ANTIGRAVITY.md) para matriz y evidencia; no atribuir CI previa a main nuevo. Integración autorizada para continuidad, no aprobación de calidad.

## Auditoría responsiva local — 19-12-2026 (`fix/responsive-ui-audit`)
- Implementados y verificados visualmente en Chromium los Bloques 1–5 (`f192065`, `e0f9fb6`, `5c4975d`, `ba00501` y commit final Bloque 5), respetando decisión A1 (solo horizontal + `LandscapeGate` limpio en vertical). No se alteraron 1260 MP3 originales, 8194 MP3 totales, 165 niveles, 32 mundos, 320 IDs de tesoros, 8 mascotas, coordenadas `360×300` de Casita, economía ni Firebase.
- Evidencia local (Node `v22.23.5`, no sustituye CI en Node 24): `npm run lint` (0 errores), `npm test` (`166/166`), `npm run build` (`7.57s`), `export-practice-coverage.ts`, `export-visual-audit.ts` (`617`/`500`/`628`, `0` faltantes), `export-muse-pending.ts` (`0` pendientes), `scripts/verify-ui.mjs` (`90/90` comprobaciones y `990/990` casos de 165 niveles × 6 resoluciones en lotes acotados por límite local de 600 s; `partB` revalidado tras restaurar `min-height: 34px` en trazos) y auditoría `after-final` (`pageErrors=0`, `0` hallazgos reales; 8 avisos esperados por borde CSS de `4 px` + `1 px` de redondeo en `room-casita`).
- **No certificado todavía:** CI en GitHub Actions (Node 24) sobre el SHA final, aceptación visual del propietario, pruebas físicas en Android real y validación multidispositivo de Firebase.

## Iteración 2 — 13 observaciones locales (`fix/responsive-ui-audit`, 19-12-2026)
- Implementadas y verificadas visualmente en Chromium (`568×320`–`1920×1080`) las 13 observaciones tras la prueba física móvil (`54ceb4a`, `cdb36f6`, `6befde2`, `861d4a0` y Bloque E). Conservados 1260 MP3 originales, 8194 MP3 totales, 165 niveles, 32 mundos, 320 IDs de tesoros, 8 mascotas, coordenadas `360×300` de Casita, economía y seguridad Firebase (`petPosition` opcional, omitido si no existe para preservar `progressHash`, y protegido en `canJoinSharedAutomatically`).
- Evidencia local (Node `v22.23.5`, no sustituye CI en Node 24): `npm run lint` (0 errores), `npm test` (`171/171`), `node --import tsx --test src/cloud/*.test.ts` (`12/12`), `npm run build` (`5.45s`), 3 exportaciones (`617`/`500`/`628`, `0` faltantes, `0` pendientes Muse), y `scripts/verify-ui.mjs` en 4 lotes acotados (`partA1` `54/54` antes de restaurar la etiqueta `'Crear mi propia oración'` en `src/App.tsx:1736`, `partA2` `36/36`, `partB` `450/450` y `partC` `540/540` después = **92/92 comprobaciones y 990/990 casos**, `0` errores, `0` 404; únicos 4 avisos esperados en `rompecabezas` 25/36 piezas a `568×320` aprobados por `zoomVerified`). Sin `firebase` CLI local: `scripts/test-firestore-rules.mjs` se valida en CI `Seguridad Firebase LEA`.
- **No certificado todavía:** CI Node 24 y `Seguridad Firebase LEA` sobre el SHA final, revisión física en celular de las 13 observaciones sobre el Deploy Preview de Netlify, prueba real multidispositivo en Firebase y autorización explícita de fusión a `main`.



## Iteración 3 — 8 observaciones + fixes CI `50518530634` (`fix/responsive-ui-audit`, 19-12-2026)
- Implementadas y verificadas localmente (ver **Anexo AE** en `LEA_ESPECIFICACION.md`): gestos en Trofeos, padding y visibilidad móvil (`Estampitas`, `Tesoros`, `Vestidor`), auditoría/corrección de audio (`4098`/`4098` MP3, 0 colisiones de `fonologia`, desbloqueo `playerAudio` + caché offline), dispensador equilibrado de recompensas (1 coleccionable/sesión `6+`, 1 cada 2 en `4`/cortas, juegos excluidos, `pendingMeritIds`, 16/16 pruebas obligatorias), celebración única clicable con navegación directa y resaltado dorado `3.5s`, escritura en tablet/PC sin reducción (`writingRegression: []` en 8 resoluciones), variedad de 5 rasgos en `El diferente` (`30` sesiones en tests) y rediseño denso móvil de Ajustes (`-28%` a `-46%` menos `scrollH` en `568×320`, `0` overflow en 8 resoluciones).
- Evidencia local (Node `v22.23.5`, no sustituye CI en Node 24): `lint` (0), `test` (`190/190`), `src/cloud/*.test.ts` (`13/13`), `build` (`7.24s`, `49` precache), 3 exportaciones (`617`/`500`/`628`, `0` faltantes, `0` pendientes Muse), `scripts/verify-ui.mjs` (`92/92` comprobaciones y `990/990` casos en lotes acotados + revalidaciones focalizadas, `0` errores, `0` 404; `escritura` lv 5/8 en `844×390` `smallTargets: []`; `rotate-screen` `OK`; 4 avisos esperados en `rompecabezas` 25/36 a `568×320` aprobados por `zoomVerified`). Sin `firebase` CLI local (`Seguridad Firebase LEA` corre en CI).
- **No certificado todavía:** CI Node 24 y `Seguridad Firebase LEA` sobre el SHA final, revisión física en celular sobre Deploy Preview de Netlify (`https://deploy-preview-28--leajdrm.netlify.app`), escucha real de audio en dispositivo, prueba real multidispositivo en Firebase y autorización explícita de fusión a `main`.

## Auditoría lingüística y pedagógica `es-MX` — Fases 0–10 (`feat/auditoria-linguistica-pedagogica`, 21-12-2026)
- Implementadas y verificadas en CI las Fases 0–9 (commits `27e5fa4`..`e9f2a97`, ver **Anexo AF** en `LEA_ESPECIFICACION.md` y [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md)). Preservados `1,260` MP3 originales (`8,194` MP3 en disco), `165` niveles, `32` mundos, `320` IDs de tesoros, `8` mascotas, `DB_VERSION = 4`, `firestore.rules`, `package-lock.json` y los `7` archivos bloqueados por SHA-1.
- **Evidencia exacta en SHA `e9f2a97`:**
  - Local (Node `v22.23.5`): `npm run lint` (`0`), `npm test` (`272/272`, `pipefail`), `src/cloud/*.test.ts` (`14/14`), `npm run build` (`6.15 s`, `49` precache / `13,270.26 KiB`), 5 exportadores idempotentes (`LEA_AUDITORIA_VOCABULARIO.csv` SHA-256 `a19af2a3…`, `export-muse-pending.ts` `2`, `muse-entrega/` sin diff).
  - GitHub Actions `Validación LEA` ([50914622746](https://github.com/davidmelo95/LEA-APP/actions/runs/50914622746), Node `24`): `4/4` jobs `success` (`validate` `1m22s`, `verify-ui (core)` `11m56s`, `verify-ui (worlds)` `7m45s`, `verify-ui (levels)` `11m45s`; `0` `FAIL`, `"errors": []`, `"missing": []`).
  - GitHub Actions `Seguridad Firebase LEA` ([50914626640](https://github.com/davidmelo95/LEA-APP/actions/runs/50914626640), emulador Firestore): `emulator` `success` (`53 s`).
  - Inspección visual directa de 9 hojas `vocabulario-01..09.html`, 8 hojas `motivos-01..08.html`, `fase6-after-34.png` y 6 capturas `ui-audit/fase9-*.png`.
- **No certificado todavía:** no se declara `"100% correcto"` (las pruebas dinámicas usan `15` semillas representativas). Siguen pendientes: grabación Muse de `122`/voz (`244` totales), escucha humana de `175` MP3 (`word_masa.mp3` `2.61×`), salto de caché `v3`→`v4`, alineación de `ActivityCard.tsx:21`, pruebas físicas Android/offline, aprobación estética humana, sincronización física multidispositivo Firebase y autorización explícita de fusión a `main`.

## Fase 11 — Integración de Lote 3 de Muse (`1a8c318`, 22-12-2026)
- Integrados los `244` MP3 (`122`/voz) subidos por el propietario en `1a8c318` → **`4,219`/voz (`8,438` totales)**, `0` cabeceras rotas, `0` `<2,500 B`, `0` `M`/`D` en `public/audio/`, `0` pendientes en `muse-entrega/` y `export-muse-pending.ts`, caché PWA **`v3 → v4`** (`lea-voice-*-v4`), cuarentena `lugares_extra` levantada, `14` clips sustituidos/obsoletos bloqueados y preservados, `34` reemplazos `es-MX` + `10` SVGs promovidos (`432`/`431`/`420`/`286`/`566`, `1,015` fonológicos, `1,034` escritura) y `ActivityCard.tsx:21` cerrada.
- **Evidencia local (`Node v22.23.5`):** `npm run lint` (`0`), `npm test` (`272/272`, `pipefail`), `src/cloud/*.test.ts` (`14/14`), `npm run build` (`20.61 s`, `49` precache / `13,280.67 KiB`, `dist/sw.js` `v4` únicamente, `public/` restaurado con `4,219`+`4,219` MP3), `export-muse-package.ts` idempotente SHA-256 (`3,687+10+0+338+184=4,219`).
- **No certificado todavía:** Chromium/CI/Netlify de Fase 11 en PR #29 (en ejecución), escucha humana de los **`184`** MP3 (`7` clips cortos Lote 3 + `word_masa.mp3` `2.61×`), pruebas físicas Android/offline (`v4`), sincronización física Firebase y aprobación explícita de fusión a `main`.


## Cierre PR #29 (`5f6c42d`) y PR #30 (`e94cb4d`, Firebase Fase 3 + Micro-lote 4, 22-12-2026)
- **PR #29 fusionado y certificado en `main` (`5f6c42d`):** `Validación LEA` ([51084504181](https://github.com/davidmelo95/LEA-APP/actions/runs/51084504181)) **`4/4 success`** (`4,219` + `4,219` = `8,438` MP3, `0` pendientes de catálogo, caché `v4`).
- **PR #30 fusionado y certificado en `main` (`e94cb4d`):** incluye Firebase Fase 3 (Anexo AG: conciliación 3v/2v, retención Spark con borrado atómico, preferencias locales por dispositivo sin tocar `firestore.rules` ni `DB_VERSION = 4`), fix de banner inicial en `Escritura` (`1920×1080`), chequeo acústico PCM de `66` MP3 `P1_alta` y registro de Micro-lote 4 (`6` `*_v2.mp3` / `7` grabaciones: `3` fem + `4` masc; `5` copias por paridad).
- **Evidencia certificada sobre head `9748cc4`:** `Validación LEA` ([51121264559](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264559), Node `24`) **`4/4 pass`** (`validate` `1m13s`, `verify-ui (core)` `12m41s`, `verify-ui (levels)` `10m26s`, `verify-ui (worlds)` `12m30s`), `Seguridad Firebase LEA` ([51121264577](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264577)) `emulator` **`pass`** (`59s`) y Netlify Deploy Preview ([6b2ab12581be3ea337d8a9dc](https://app.netlify.com/projects/leajdrm/deploys/6b2ab12581be3ea337d8a9dc)) **`pass`**. Local (`Node v22.23.5`): `lint` `0`, `npm test` `283/283`, `src/cloud/*.test.ts` `25/25`, `build` `7.64 s` (`49` precache / `13,318.88 KiB`, `v4` OK).
- **Requiere validación externa/física:** grabación e integración de Micro-lote 4 (`7` grabaciones, `v4 → v5`), escucha humana de `178` MP3 restantes (`27` `P1_alta` + `151` `P2_media`), prueba real de sincronización en 2 dispositivos Android/escritorio y prueba física Android/offline.
