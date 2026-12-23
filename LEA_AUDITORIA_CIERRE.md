# Auditoría de cierre LEA — 13 de diciembre de 2026

Base: main 819f2b7. Rama: lea-cierre. Esta revisión no equivale a una certificación de todo el producto. Se revisó la especificación maestra y el código relevante a las 11 observaciones; se distinguen pruebas de unidad, pruebas de navegador y aceptación física. No se sustituye ninguna grabación original.

## Matriz de revisión de todas las secciones

| Regla de la especificación | Estado y evidencia | Pendiente |
|---|---|---|
| 1 Rol y misión | Producto educativo local, no servicio externo | Aceptación global |
| 2 Conservación | Rama separada; 1260 MP3 idénticos por ruta y SHA frente a main 819f2b7 | Regresión de todos los flujos |
| 3 Público | Interfaz infantil, perfil y dificultades | Ergonomía y comprensión con niños |
| 4 Bienestar | Sin penalización por perder; ayudas, avance por esfuerzo separado de dominio | Revisión de mensajes, autonomía y accesibilidad física |
| 5 Configuración y perfiles | Onboarding, perfiles, preferencias persistentes | Recorrido de alta, cambio y restauración |
| 6 Adaptación | Motor de dominio por ítem, confusiones, repasos y pistas; pruebas de unidad existentes | Validación longitudinal con uso real |
| 7 Niveles | 165 niveles y prerrequisitos; continuación | Verificar todos los niveles en ejecución y progresión sostenida |
| 8.1 Conciencia fonológica | Rimas, sílabas, letra inicial; cuatro locuciones cambiadas sin reutilizar clips incompatibles | Grabar cuatro instrucciones corregidas en ambas voces; revisar ayudas y distractores |
| 8.2 Vocales | Catálogo y actividades de lectura/escritura | Audición y revisión de progresión |
| 8.3 Abecedario | 27 letras simultáneas, Ñ, cinco columnas vertical / nueve horizontal, colores | CI de 12 tamaños y aceptación visual |
| 8.4 Familias silábicas | Catálogo, escucha, burbujas, completar; ampliación de imagen y palabra | Revisión de todas las familias y calidad de dibujos |
| 8.5 Construcción de palabras | Selección y orden de sílabas, catálogo curricular | Revisión interactiva y fonética |
| 8.6 Sílabas complejas | Datos y progresión de familias | Comprobar cobertura real de todos los grupos |
| 8.7 Frases | Tres modos de lectura, 28 frases en catálogo | Comprensión sin respuestas ambiguas; audios nuevos |
| 8.8 Cuentos | Ocho historias interactivas | Audición íntegra y continuidad por historia |
| 9 Escritura | 65 guías, puntos secuenciales, final tras levantar dedo cerca de extremo, indicador de inicio | Prueba táctil real de todos los tipos, no sólo línea inicial |
| 10.1 Números | Conteo, números hasta 100, estrellas numéricas incorporadas al menú y alternancia | Validar cantidades altas y narración de cada objeto |
| 10.2 Sumas | Dibujos y estrellas, generador según rango | Validación completa de apoyos y niveles |
| 10.3 Restas | Retiro visual y estrellas | Validación completa de apoyos y niveles |
| 10.4 Otras habilidades | Juegos de secuencia, comparación, clasificación y patrones | Cobertura de decenas/unidades, problemas y representación |
| 11.1 Memorama | 12 variantes y cantidad progresiva de cartas | Revisión visual y táctil de cada variante |
| 11.2 Rompecabezas | Piezas reales de imagen dividida; niveles de cantidad | Encaje, ayuda y gesto táctil en todas las cantidades |
| 11.3 Lógica | 11 clases en plan de sesión | Probar diferencias, laberinto, sombras y secuencia sonora individualmente |
| 12 Mecánicas | Planificador alterna mecánicas según área y dificultad; opción fija; estrellas numéricas añadidas | No se certifican 25 mecánicas cualitativamente distintas sólo por nombres de código; faltan experiencias originales y revisión integral |
| 13.1 Princesas/fantasía | Motivos originales; cerezos, grillo azul, torres y alfombras | Aprobar cada composición, no reproducir personajes protegidos |
| 13.2 Aventuras | Dinosaurios reconocibles, planetas, naves, ciudades y estadio | Aprobar cada mundo y su arte |
| 13.3 Motor | 32 mundos, paletas, música y objetos asociados | Verificar compatibilidad de todas las mecánicas |
| 14 Guía | Avatar elegido conservado en inicio, accesorio y estado; coneja temática conservada | Atuendos temáticos específicos para los demás avatares, revisión de reacciones |
| 15.1–15.4 Voz | Dos paquetes Muse intactos; índice de archivos reales y búsqueda normalizada; saludo grabado y reintento tras gesto; cola existente | Auditar oído, generar faltantes sin reemplazar originales; TTS español sigue disponible; saludo grabado es genérico |
| 16 Motivación | Catálogo de frases y selección contextual existente | Escuchar y revisar frecuencia/repetición |
| 17 Recompensas | 320 registros; condiciones visibles ahora coinciden con entrega secuencial | Personalizar ilustración y nombre de los premios genéricos restantes; probar narración de estrellas/premio |
| 18 Interfaz | Inicio previo conservado, ampliación de letras, sílabas y estrellas | Comparar capturas con referencia aprobada; contraste de todo el flujo |
| 19 Efectos | Efectos y movimiento reducido existente, aplicado a matemática y lectura; actores SVG adicionales | Rendimiento y calidad visual física |
| 20 Responsive/PWA | 27 letras sin paginación; pruebas Chromium y capturas; meta theme-color dinámico | Confirmar instalación, actualización y modo avión real; Android decide barras del sistema; no se garantiza color inferior |
| 21 Persistencia | Progreso, perfiles y migraciones existentes, sin cambios destructivos | Recarga, cierre abrupto y respaldo/restauración física |
| 22 Padres | Configuración, audio, accesibilidad y progreso | Verificar todos los controles y protección de acceso |
| 23 Arquitectura | React/TypeScript, Web Audio, SVG y recursos locales; sin nuevo servicio de pago | Revisar rendimiento y tamaño en Android |
| 24 Fases | Correcciones publicadas en bloques de commits | Completar aceptación pendiente |
| 25 Pruebas | CI de compilación, tipos y 46 pruebas; nueva prueba de navegador | No atribuir al HEAD resultados de commits anteriores; consultar ejecución exacta |
| 26 Entrega | Historial de cambios y esta matriz | Aceptación del dueño antes de fusionar |
| 27 Ejecución | npm install, npm run dev, npm test, npm run build | Probar instalación PWA |
| 28.1 Rotación | Mundo fijo por sesión salvo continuidad/fijo; selector temporal | Recorrido de inicio, seis rondas, nueva sesión y retorno automático |
| 28.2 Integración | Diez objetos por mundo; 76 claves de arte en base, nuevas capas ambientales | Variar más objetos activos y decoración por mecánica; evaluación visual |
| 28.3 Continuidad | Recompensas e historial separados por mundo | Comprobar historias y álbum |
| 29.1 Identidad | Estilo vectorial pastel, formas orgánicas, mayor riqueza de escena | Juicio artístico humano, no basta contar elementos |
| 29.2 Sistema visual | Componentes y tokens reutilizables | Ajustar escala de todos los objetos e iconos |
| 29.3 Capas | 30 mundos enriquecidos, hielo y baile conservan composición propia; terrenos específicos por familia | Algunos comparten capas y actores; todavía no son 32 composiciones artísticas plenamente aprobadas |
| 29.4 Microinteracciones | Movimiento SVG, estrellas, guía, efectos | Revisar cada mundo y rendimiento físico |
| 29.5 Verificación | CI genera capturas reales de 32 mundos, 12 resoluciones de ABC y casos de trazo/estrellas | Revisar resultados y aprobación visual; no confundir screenshot generado con aprobado |
| Anexo A | Contratos y estructuras TypeScript | Revisar integridad de todos los catálogos |
| Anexo B | Flujo base funcional | Aceptación con niña y adulto |
| Anexo C | Preservación exacta de 630 MP3 por voz (1260) | Calidad sonora humana y grabaciones nuevas |
| Anexo D | Inicio y rotación conservados; mejoras anteriores y nuevas | Verificar 12 tamaños, mundo fijo, cada escena, guía personalizado, contraste, audio y offline |

## Evidencia asociada a commits

- 8ad1e3a: ejecución 49128029845 exitosa (44 pruebas).
- 5ee12b8: ejecución 49128244122 falló en tipo y variedad musical; corregido en a28cd65.
- a28cd65: ejecución 49128404316 exitosa (46/46).
- 9faaa89: ejecución 49128640994 exitosa; escenas ampliadas.
- bfc367a: ejecución 49129014193 exitosa; avatar, accesibilidad, premios e instrucciones.
- 1d46d70: nueva prueba Chromium; ejecución 49129094935 iniciada, no aprobada en el momento de redactar.
- 2b681e9: acceso explícito a estrellas numéricas, variación y marcador de trazo.

Ver resultados de la revisión exacta en https://github.com/davidmelo95/LEA-APP/actions. El arte, calidad auditiva, modo avión y ergonomía no quedan certificados por aprobar pruebas.

## Grabaciones pendientes

Los prompts de letra inicial en el catálogo usan nombres nuevos terminados en _letra.mp3 para no reproducir la instrucción antigua de sonido inicial. Consultar src/audio/audioCatalog.ts y src/audio/recordedFiles.ts; grabar las cuatro instrucciones en cada paquete Muse y actualizar el índice de archivos tras incorporarlas. No sobrescribir los 1260 originales. Las locuciones dinámicas sin equivalente exacto todavía requieren síntesis española. Generar un inventario con buildFullAudioCatalog/getAudioCoverageSummary; su cobertura mide presencia de archivos, no calidad auditiva.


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
Auditar la revisión exacta de la rama lea-ajustes-prueba-android: comparar con f8d638eb9c7003daa078a0d33fa2ce9daeefa540, verificar mundos no solicitados, 320 IDs, render de motivos nuevos, tipografía, navegación, trazos y dominio numérico. La clonación al entorno local no fue posible por falta de acceso de red; cambios vía conector GitHub. No se ejecutaron lint, test, build ni Chromium localmente. Prueba física Android y aprobación estética pendientes.


## Anexo T
Auditar rama lea-cierre-publicacion contra dfa4c07d. PR #8 CI 49174291517 fue exitosa, pero no valida los cambios de T ni demuestra comportamiento físico. Prioridad: Atrás consecutivo sin nuevas entradas; barra Android; integridad de sirena y posición de zapatilla; SVG educativos idénticos (diagnóstico, no toda coincidencia es error); escucha de clips y alcance de TTS; progresión por evidencia, opciones iniciales y separación de objetivos. No hay escucha/inspección gráfica integral ni ejecución local de pruebas. Nube excluida.


## Anexo U
Hallazgos: aprobaciones por resultado global sin evidencia del objetivo en áreas distintas de mono, registros numéricos de escritura y reconocimiento compartidos, mezcla de comprensión escuchada y leída, ABC con fallback fuera de ámbito, resta concreta puntuable sin quitar. Implementación y regresiones documentadas en desarrollo. Verificar CI exacta, sesiones reales, retrocompatibilidad y ayudas; estructura 165 no equivale a auditoría semántica integral de los 165. No borrar progreso ni activar nube. Pendiente evidencia de revisión visual, audible y física.


### Anexo U. Hallazgos adicionales
La regresión detectó un objetivo bloqueado por tier fonológico; corregido y validado en c32bb40e, CI 49179486762. También se detectaron calificación de exploración de memorama como aciertos autónomos para desbloqueo, valor 70% sin preguntas en cuentos y colisión de IDs numéricos de memorama. Se separa finalización del tablero, se elimina valor artificial, se distinguen registros y se añaden pruebas. Falta validar revisión posterior, inspección física y revisión del conjunto gráfico/audio.


## Anexo V
Evidencia de referencia: artefacto 16703254817 de CI 49179817738. 617 palabras, 628 claves educativas registradas y dibujadas, cero grupos SVG idénticos según comparación literal; esto no descarta dibujos similares o ambiguos. Revisión directa de nueve hojas y mosaico de las 32 portadas 390x844; se detectan fallos de significado y exceso de geometría. Redibujos prioritarios de 34 claves en OrganicCardArt, detalles en desarrollo. Captura actividad sirenas muestra unión cintura-cola y captura inicio baile muestra zapatilla elevada. No prueba de barra nativa. Pendiente inspección postcambio y segunda pasada; no fusionar sin validación y autorización.


### Anexo V. Segunda pasada
Fallo 49180769569 localizado en regex de prueba, corregido y validado por 49181063950 (8f489eca). Artefacto 16703512911 permite inspección de 34 redibujos renderizados; informe: 628 claves educativas, cero ausentes y cero grupos SVG idénticos, sin afirmar equivalencia semántica. Se identificaron manos poligonales y acciones poco claras, y se redibujaron 16 claves, total 50 en fase 3. Se añade cobertura de palabras homónimas y decisiones de cuentos. Pendiente CI y revisión posterior de los 16, motivos/recompensas y Android real; no alterar escenarios aprobados ni habilitar nube.


## Anexo W
Artefacto 16704775343 de CI 49181506337: 628 claves educativas, cero ausentes y cero grupos SVG idénticos; inspección de 16 acciones finales y capturas de actividades de 32 mundos. Pez decorativo de sirenas no se incluye literalmente en las actividades, sí otras variantes; decisión de conservar arte aprobado. Inicio auditoría auditiva: límite anterior de 12 podía eliminar locuciones en secuencia larga, clips ABC usados para textos de mayúscula/minúscula y dibujo. Correcciones de cola, cancelación, velocidad y tipo de contenido. 3467 pendientes únicos en CSV Muse; no se ha realizado escucha acústica. Pendiente CI y comprobación física.


### Anexo W. Segunda pasada
Primera tanda auditiva validada por CI 49182933948. Hallazgos adicionales: coincidencia por texto entre sílaba y palabra; voz inglesa disponible antes que española; narración extensa limitada a 12 s; errores TTS no informados al adulto. Correcciones y pruebas registradas; falta CI exacta y prueba audible en dispositivo. No habilitar nube ni fusionar sin autorización.


## Anexo X
Se detectan entradas fantasma por cierre de selector sin consumir historial; callbacks de partidas antiguas sin guardia; promesas de guardado ok:false tratadas como éxito; cola de IndexedDB que retrasa escritura local y reasigna marcas temporales; respaldo CSS morado antes del montaje. Correcciones y pruebas registradas. Evidencia: CI 49183276136 fase 4, 49183907104 protección de sesiones, 49183979636 router inicial. Resto de CI pendiente; Android real no probado. Mantener alcance de publicación, sin más funcionalidad ni nube.


## Anexo Y
Evidencia CI 49184361244: fase 5 automatizada exitosa. Solicitud del propietario: respaldo manual de absolutamente todo el progreso y configuración. Inspección de tipos y exportador confirma serialización de base completa. Restauración anterior podía anunciar éxito prematuro/reemplazar sin confirmación. Se corrige, se incorporan pruebas de igualdad de todos los campos persistidos con dos perfiles y restauración desde navegador. CI exacta pendiente. Límites de historial detallado existentes y exclusión de cachés/partida en curso se documentan; no prometer datos que no se hayan almacenado.


## Anexo Z
Auditoría exhaustiva de árboles 49198220345: 1408 archivos intactos, 0 eliminados; 6934 nuevos audios exactamente esperados, 2 informes, sólo recordedFiles.ts modificado. 4097 archivos por voz; sin vacíos ni duplicados por SHA. CI posterior fallaba por prueba de 4 pendientes, catálogo real cero. PR #10 corrige prueba, voz del sistema desactivada, composición con grabaciones, descarga y mensajes; CI y prueba física pendientes. Muse declara voces sintéticas juveniles y 134 ajustes fonéticos, no escucha humana total.


## Anexo AA · Tablet y panorama (13 dic 2026)
Por solicitud de David: conservar las 31 ilustraciones verticales vigentes y sus animaciones; en horizontal, composición SVG panorámica proporcional por cada uno de los 32 mundos, con extensiones laterales temáticas y sin estirar el dibujo central. Sustituir solo Reino de los Dragones Mágicos por Isla de los Amigos Estelares (recreación vectorial tropical de la referencia, conserva ID interno reinoDragones, diez motivos y diez IDs de tesoros). Trazos: papel proporcional, controles completos y rejilla adaptable a dimensiones reales. Mínimo tres respuestas distintas en conteo, operaciones, sílabas y comparación; construcción de palabras con distractor cuando procede; respetar decisiones narrativas y actividades que por naturaleza no son selección múltiple. Se preservan 165 niveles, progreso, 320 IDs de recompensas y 8194 MP3; anuncio de recompensa de la isla usa locución existente. Verificación de geometría y capturas en móvil y tablet añadida; resultados de CI y revisión física pendientes de esta revisión. No modificar main sin autorización de David.


## Anexo AB · Escenarios completos por orientación (13 dic 2026)
David rechazó el panorama anterior por las dos uniones verticales, el collage y la repetición de motivos. Su criterio: escenas continuas, naturales, con más detalle en horizontal y espacio libre en vertical; conservar identidad y elementos clave. Aprobó las primeras diez ilustraciones de referencia, solicitó nieve con muñeco sin sombrero y nariz de zanahoria en vez de pingüinos, y pidió aplicar los cambios en el proyecto. Se retiró la criatura de la isla de todo arte activo; el primer tesoro se convierte en ramo tropical, conservando su ID. La variante móvil tiene tres motivos principales y la horizontal siete, integrados a su paisaje. Hielo conserva el ID de su cuarto tesoro y sustituye el motivo por muñeco de nieve. Los otros 31 fondos verticales se conservan (salvo motivos de hielo). La nueva ruta de render horizontal no monta el escenario vertical, máscara ni extensiones: diez ilustraciones WebP locales optimizadas y 22 composiciones completas SVG temáticas, incluida la isla. Los SVG son una implementación nativa, no los 22 archivos raster adicionales que aún faltan producir con el estilo exacto de las diez referencias aprobadas. Sin estirar imágenes; los WebP se encuadran proporcionalmente, con recorte periférico según pantalla. Las figuras de las diez ilustraciones raster son estáticas; los otros mundos conservan movimiento decorativo. Pruebas de proporción, carga real, ausencia de paneles y variantes de isla añadidas. Conserva 32 mundos, 165 niveles, 320 IDs de tesoros, 8194 MP3 y almacenamiento. El anuncio de los premios renombrados usa locución genérica existente sin introducir TTS. Respaldo anterior a panoramas: respaldo/2026-12-13-antes-panoramas. Validación de CI y revisión física pendientes para esta revisión; no fusionar sin autorización y pruebas aprobadas.


## Auditoría inicial Firebase, 17-12-2026
La base local v4 contiene perfiles completos, intentos y sesiones acotados, dominio granular, estrellas históricas, gastos y preferencias. No se puede sumar ni tomar máximos de todas las métricas sin semántica de eventos. Se evita merge automático en primera fase; cada instalación guarda su propia copia y usa revisión confirmada antes de reemplazarla. Riesgos pendientes: datos grandes, conciliación, pestañas simultáneas, auth popup en PWA, reglas en proyecto real, revocación/borrado y cambios entre cuentas. No se considera sincronización completada. CI y pruebas físicas pendientes.


## Firebase fase 2 (17-12-2026, PR #27)
La revisión anterior 8ff723c6 obtuvo CI exitosa 50227430635; no valida esta fase. Nuevo formato multipartes: hasta 12 fragmentos de 180000 unidades UTF-16 (sin cortar pares sustitutos), límite adicional 6000000 bytes UTF-8; capacidad efectiva depende del contenido, hasta 2.16 millones de unidades UTF-16. Escritura atómica de manifiesto/partes, eliminación de sobrantes, verificación SHA-256 al leer, compatibilidad de lectura con formato antiguo. Reglas UID Google actualizadas para manifiesto y partes. Copia compartida por cuenta y base de sincronización por instalación; comparación de contenido completo salvo updatedAt global, CAS por revisión, consulta de manifiesto cada 30 segundos con respaldo habilitado; si sólo un lado cambió, avance unidireccional automático según lado, recepción sólo en Inicio/Padres y guardia contra cambios locales durante la lectura. Consentimiento separado de sincronización. Si ambos cambiaron o la instalación no tiene base común, no sumar ni fusionar: adulto elige local/nube y archiva la otra copia antes del reemplazo, con nueva verificación de revisión. Se sincroniza el perfil completo incluidas preferencias; no se distingue aún preferencias locales por dispositivo. Conserva copias independientes y JSON. Pruebas escritas para particionado, Unicode, tamaño, integridad, comparación de base y economía de estrellas; faltan CI exacta, emulador/reglas reales, prueba Android/PWA, interrupciones y conflictos reales, conciliación de eventos divergentes sin pérdida de aprendizaje activo, política de borrado de archivos antiguos/cuotas y autorización de despliegue. No se publica a main ni Firebase ni Netlify en esta fase.

## Auditoría vigente de relevo 18-12-2026
CI del diseño global rechazado 30138c7b falló en navegador (50433440804); fue revertido. Nueva revisión e5040bc9: seguridad 50436331988 exitosa, tipos/unitarias/build aprobados en 50436332059, Chromium pendiente al inicio del relevo. Revisar conclusión final y SHA de main. La validación física y aceptación visual no están completadas. Prioridad: medir geometría real, recortes y controles alcanzables en cada sala, sin cambiar otras áreas; conservar datos y pedagogía. Ver [LEA_RELEVO_ANTIGRAVITY.md](LEA_RELEVO_ANTIGRAVITY.md).

## Auditoría responsiva `fix/responsive-ui-audit` (19-12-2026)
- **Antes (`76c0ce7`):** CI `50437411222` (y `50436332059` en `e5040bc`) falló únicamente en `Diseños aprobados` porque probaba `390×844` vertical bajo `LandscapeGate`. La auditoría inicial `scratch/before/` registró `36` hallazgos (`pageErrors=0`): franjas y mascota flotando en Casita, pestañas recortadas, `world-preview-modal` y `adult-gate` con desbordamiento vertical, Inicio tocando barra inferior en `568×320`, `StudyHub` con icono cerca de puntos, `.lea-ambient-pet` recortada (21 ocurrencias), solape de estrellas flotantes (`sumas` lv 15), dock de trazos alto y bordes verdes heredados en estrellas de celebración, más botón `Siguiente` recortado en Onboarding `568×320` y desbordamiento oculto de `LandscapeGate` en vertical.
- **Hallazgo adicional detectado por la matriz de 165 niveles (`partB`):** 30 avisos `smallTargets: ["trace_done"]` en `escritura` (`568×320` y `844×390`) introducidos al bajar `.lea-trace-actions button` a `30px` en Bloque 3. Corregido en Bloque 5 (`min-height: 34px`).
- **Después (`after-final` + `verify-ui.mjs`):** `pageErrors=0`, `issues=8` (únicamente borde CSS de `4 px` + `1 px` redondeo en `room-casita`, sin franjas moradas reales). Suite local (Node `v22.23.5`, lotes de ≤600 s): `90/90` comprobaciones y `990/990` casos (`0` fallos, `0` errores, `0` 404). Pendiente CI Node 24 sobre el SHA final, revisión visual del propietario y pruebas físicas en Android y Firebase.

## Auditoría Iteración 2 `fix/responsive-ui-audit` (19-12-2026)
- **Hallazgos resueltos durante la verificación:**
  1. `SessionResultCard` (`54ceb4a`): eliminación de cierre obsoleto leyendo `dbRef.current`, SVG real por premio desbloqueado, switcher multi-premio y compactación en `<= 430 px` / `<= 350 px` para evitar recorte inferior en `568×320`.
  2. HUD unificado (`54ceb4a`): eliminada regla `#root [data-hud-topbar] button[data-testid="hud-back"]` heredada que rompía la igualdad de altura.
  3. Vestidor (`cdb36f6`): corregido colapso `0×0` del SVG `ThematicCompanion` dentro de `.lea-outfit-grid` y retiradas 3 reglas `pointer-events: none` que impedían arrastrar la mascota en Casita.
  4. `WritingWordsGame` (`861d4a0`): retiradas dos reglas `.lea-writing-art{display:none}` y acotadas celdas adaptativas (`minW = 64` en `>= 430 px`) para mantener compatibilidad con `verify-ui.mjs:625`.
  5. `Composición creativa` (Bloque E, `partA2`): detectado recorte del texto `'Crear oración · N comb.'` en `src/App.tsx:1736` respecto al selector `/Crear mi propia oración/`; restaurado a `'Crear mi propia oración · '+creative.length`.
- **Resultados finales locales (Node `v22.23.5`):** `lint` (`0` errores), `test` (`171/171`), `src/cloud/*.test.ts` (`12/12`), `build` (`5.45s`), exportaciones (`617`/`500`/`628`, `0` faltantes, `0` pendientes Muse) y `verify-ui.mjs` en 4 lotes (`partA1` `54/54` previo a `src/App.tsx:1736`, `partA2` `36/36`, `partB` `450/450`, `partC` `540/540` = `92/92` comprobaciones y `990/990` casos, `0` fallos, `0` errores, `0` 404; únicos 4 avisos esperados en `rompecabezas` 25/36 piezas a `568×320` aprobados por `zoomVerified`). Sin `firebase` CLI local (reglas validadas por CI `Seguridad Firebase LEA`).



## Auditoría Iteración 3 `fix/responsive-ui-audit` (19-12-2026)
- **Fallos CI `50518530634` (`2aab9dd`) resueltos:**
  1. `scripts/verify-ui.mjs:937` (`rotate-screen` detached) -> verificado `OK` en `partA1`.
  2. `escritura` lv 5 y 8 en `844×390` (`smallTargets: ["trace_done"]`) -> verificado `smallTargets: []`, `ok: true` en `partC`.
- **Hallazgos adicionales detectados y cerrados en Bloque J:**
  1. `Colección: proporciones estables al ampliar el ancho` (`partA1`): `aspect-ratio: auto` dejaba `1.24 > 1.05` en `Estampitas` `640×360` -> restaurado `aspect-ratio: .96!important` con `max-width: clamp(54px, 17.6dvh, 69px)` (verificado `OK` en `verify-ui.mjs` y visualmente en `568×320` y `640×360`).
  2. `Iteración 2` en lote aislado (`partA2`): faltaba `await home()` antes de `localStorage.getItem` -> corregido y verificado `OK`.
  3. `Iteración 3` check: aislado `completedLevels: []` / `dispenser` de `Composición creativa`, excluidos `start_*` gratuitos al contar coleccionables nuevos, y espera determinista con `[data-answer-option="odd_target"]`.
  4. `ParentPanel > Voz` en `568×320`: `audioNotice` encima de `voice-selector-grid` podía empujar las 2 voces fuera de `320px` tras actividad previa -> movido debajo de `voice-selector-grid` (verificado `2/2` voces visibles e `Iteración 3` `OK`).
- **Resultados finales locales (Node `v22.23.5`):** `lint` (0), `test` (`190/190`), `src/cloud/*.test.ts` (`13/13`), `build` (`7.24s`, `49` precache), exportaciones (`617`/`500`/`628`, `0` faltantes, `0` pendientes Muse), `verify-ui.mjs` (`92/92` comprobaciones y `990/990` casos en lotes acotados, `0` errores, `0` 404). Sin `firebase` CLI local.

## Auditoría de cierre lingüística y pedagógica `es-MX` (`feat/auditoria-linguistica-pedagogica`, 21-12-2026)
- **Hallazgos críticos/altos cerrados (ver detalle completo en [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md)):**
  1. `28` `practice_initial_*` con grafías mixtas + `2` singletons (`oral_zapato`, `oral_koala`) → motor `linguisticsEsMx.ts` (`0` conflictos en `367`).
  2. `85` vocablos regionales/raros excluidos del banco activo (`618/618` auditadas, `421`/`420`/`532` activas, `34` reemplazos en cuarentena §40, IDs históricos preservados).
  3. Diéresis `Ü` preservada (`Ñ ≠ N`, `Ü ≠ U`), `buildWord` sin duplicados/homófonos, Memorama sin colisiones fonéticas, `311/311` frases sin familias faltantes, guarda `resolvePhraseReadingMode` (`18` frases) y `16/16` cuentos `comprension_oral`.
  4. `13` dimensiones adaptativas §30, guardas §31, migración `v0→v1` idempotente (`DB_VERSION = 4`), `syncPolicy.ts` protegiendo `evidenceByDimension`.
  5. `8,194` MP3 verificados (`0` cabeceras rotas, `0` `<2,500 B`, `1` anomalía `word_masa.mp3` `2.61×`), `8` clips contradictorios bloqueados, cuarentena `lugares_extra`, silencios UI resueltos y paquete oficial `muse-entrega/` (`122`/voz, `0` regeneraciones).
  6. **Bug real detectado por CI `50904772733` (`9b0ba32`):** `sessionPlanner.ts` rotaba la ronda 1 fuera de `primaryMechanic` con `sessionIndex > 0`; corregido en `b771ae8` fijando ronda `0` a la mecánica elegida.
  7. **Timeout serial de CI (`50909043636`):** partición paralela disjunta `VERIFY_UI_GROUP` (`core` ⊔ `worlds` ⊔ `levels`) en `e9f2a97`, sin omitir pruebas.
- **Evidencia certificada en SHA `e9f2a97`:** `lint` (`0`), `npm test` (`272/272`), `src/cloud/*.test.ts` (`14/14`), `build` (`6.15 s` / `49` precache / `13,270.26 KiB`), `Validación LEA` ([50914622746](https://github.com/davidmelo95/LEA-APP/actions/runs/50914622746): `4/4` `success`, `0` `FAIL`, `"errors": []`, `"missing": []`) y `Seguridad Firebase LEA` ([50914626640](https://github.com/davidmelo95/LEA-APP/actions/runs/50914626640): `emulator` `success`, `53 s`).
- **Brechas residuales honestas:** `ActivityCard.tsx:21` (`'writing:writeWord'` → `inst_word_build.mp3`), `actorGaps: ["pez"]` y 4 etiquetas dentro de SHA-1, grabación Muse (`122`/voz) y escucha humana (`175` clips), pruebas físicas Android/offline y sincronización física Firebase. Sin fusión a `main`.

## Auditoría de cierre Fase 11 — Lote 3 de Muse (`1a8c318`, 22-12-2026)
- **Hallazgos resueltos durante Fase 11:**
  1. `LOTE3_DELIVERED_REWARD_IDS` explícitos en `audioGovernance.ts` para evitar perder los `6` premios P3 (`hielo_r4`, `reinoDragones_r1..r5`) al sincronizar `recordedFiles.ts`.
  2. `known` en `audioCatalog.ts` excluye `letter_name_*` para evitar que `"a"` (`extra_e40c292c.mp3`) y `"Ese"` (`extra_6799a9e4.mp3`) se clasificaran `RETIRAR_ACTIVO` al agregar los `27` nombres de letra.
  3. `cohete_estrellas` `e2` limpio (`extra_37117591.mp3`), `letra_Y` en `strokes.ts` apuntando a `abc_y_v2.mp3`, `ActivityCard.tsx:21` (`writing:writeWord`) alineada a su clip dedicado y metadatos `previousText`/`category` limpios en `MUSE_AUDIO_RETIRAR.csv` para los `6` archivos sustituidos.
  4. `34` reemplazos `es-MX` promovidos con resguardo (§40): excluidos de `TRACE_GUIDES` (`addedWords`) y como *prompt* `initialSound` al no incluir Lote 3 esos clips; `ocho_vocab` y `feliz` excluidos de `UNIQUE_IMAGE_GALLERY`.
- **Resultados locales (`Node v22.23.5`):** `lint` (`0`), `npm test` (`272/272`, `pipefail`), `src/cloud/*.test.ts` (`14/14`), `build` (`20.61 s`, `49` precache / `13,280.67 KiB`, `v4` OK), `export-muse-package.ts` idempotente SHA-256 (`3,687+10+0+338+184=4,219`, `0` pendientes).
- **Brechas residuales honestas:** escucha humana de los `184` clips (`7` cortos de Lote 3 + `word_masa.mp3` `2.61×`), `actorGaps: ["pez"]` y 4 etiquetas dentro de SHA-1, pruebas físicas Android/offline (`v4`) y sincronización física Firebase. Sin fusión a `main`.


## Auditoría de cierre PR #29 (`5f6c42d`) y PR #30 (`e94cb4d`, Firebase Fase 3 + Micro-lote 4, 22-12-2026)
- **PR #29 fusionado en `main` (`5f6c42d`):** `Validación LEA` ([51084504181](https://github.com/davidmelo95/LEA-APP/actions/runs/51084504181)) **`4/4 success`** (`4,219` + `4,219` = `8,438` MP3).
- **Bug real detectado y corregido durante Firebase Fase 3:** `mergeDispenser` concatenaba `recentCategories` consigo mismo al conciliar dos instantáneas idénticas (detectado por la prueba de idempotencia en `reconcileProgress.test.ts`); corregido verificando igualdad estructural antes de fusionar.
- **Hallazgos adicionales cerrados en PR #30 (`e94cb4d`):** destello de `"¡Listos para jugar!"` en `Escritura` `1920×1080` corregido con `initialPromptForPlayMeta` en `src/App.tsx` (+ aserción inmediata en `verify-ui.mjs`); chequeo acústico PCM de `66` MP3 `P1_alta` y escucha humana del propietario → registrados `6` reemplazos `*_v2.mp3` (**Micro-lote 4**: `3` fem + `4` masc = `7` grabaciones, `5` copias por paridad, `MUSE_AUDIO_REVISION_PENDIENTE.csv` reducido a `178`).
- **Evidencia certificada sobre head `9748cc4` de PR #30:** `Validación LEA` ([51121264559](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264559)) **`4/4 pass`**, `Seguridad Firebase LEA` ([51121264577](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264577)) `emulator` **`pass`** (`59s`) y Netlify Deploy Preview ([6b2ab12581be3ea337d8a9dc](https://app.netlify.com/projects/leajdrm/deploys/6b2ab12581be3ea337d8a9dc)) **`pass`**. Local (`Node v22.23.5`): `lint` `0`, `npm test` `283/283`, `src/cloud/*.test.ts` `25/25`, `npm run build` `7.64 s` (`49` precache / `13,318.88 KiB`, `v4` OK). Sin cambios en `firestore.rules`, `public/audio/*`, `Muse Audios/`, `package-lock.json`, 7 SHA-1 ni PR #26.
- **Brechas residuales honestas:** grabación e integración de Micro-lote 4 (`7` grabaciones, `v4 → v5`), escucha humana de `178` MP3 restantes (`27` `P1_alta` + `151` `P2_media`), validación física Firebase en 2 dispositivos y prueba física Android/offline.
