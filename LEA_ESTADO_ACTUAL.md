# LEA: estado actual y relevo

Corte: 13 de diciembre de 2026. Última versión funcional comprobada: main 01945553f33cda8e4acd11303ba572433bba5db2, [PR #4](https://github.com/davidmelo95/LEA-APP/pull/4). Esta actualización documental no cambia código. Verificar HEAD y CI al retomar.

## Misión y arquitectura
PWA educativa local-first de lectoescritura y matemáticas tempranas; español latinoamericano, 11 áreas y 165 niveles, aprendizaje adaptativo, perfiles y progreso local (IndexedDB y espejo localStorage), respaldo JSON. React/TypeScript/Vite/Tailwind y vite-plugin-pwa; Node 24 en CI. Referencia de inicio y actividades: LEA_diseno_aprobado.html. La app clásica se conserva. No hay necesidad de pagar APIs o servidores para el funcionamiento educativo local.

## Decisiones vigentes (resumen; consultar anexos D–I)
- 32 mundos: 15 niña y 17 niño; rotación al empezar sesión, no dentro de seis rondas. Selección por grupo, personalizada y fija; previsualización temporal sin cambiar preferencias.
- Ocho mascotas: conejita, gatita, osita, perrita, dinosaurio, león, perrito y osito. Luna conserva línea visual; Dino redibujado. Modo manual de seis prendas sin accesorios automáticos del mundo; conjunto fijo independiente.
- 320 tesoros (10 por mundo) con IDs preservados, 32 conjuntos, 102 prendas (96 de desbloqueo educativo + 6 tienda), 72 decoraciones (64 + 8 tienda), 40 trofeos, 16 colecciones de cuatro estampitas, ocho misiones y ocho cuentos existentes. Casita de ocho zonas; vestidor y casita con vista previa persistente en móvil. Tienda opcional de 2–4 estrellas; saldo separado del acumulado histórico. Sin dinero real, caducidad o azar compulsivo.
- Dos voces oficiales Muse (630 + 630 MP3 originales intactos, preservación obligatoria). Algunos textos nuevos aún necesitan grabaciones; respaldo TTS en español. No se certifica naturalidad de todo el audio. Música local, independiente y constante por sesión.
- Inicio y navegación aprobados como referencia, tarjetas ABC blancas de borde pastel con las 27 letras visibles, panel de padres por siete tareas y etiquetas ilustradas legibles.
- Renovación de 25 mundos con 50 motivos originales, siete composiciones conservadas. Los nuevos motivos se comparten en actividades y premios y, cuando corresponde, prendas, muebles y estampitas; no reemplazan el significado pedagógico. Océano: barco café con vela crema, flores rosa suave, cerdito blanco manchado, olas, conchas y estrellas de mar. Torre: torre visible, camaleón verde animado, luciérnagas y faroles amarillos. Consultar Anexo I para los otros mundos. Referencias conceptuales sin personajes oficiales.
- theme-color e inset inferior gestionados por PWA; barra inferior nativa depende del navegador/sistema.

## Evidencia de la versión funcional
- PR #4, head de421eae9903dca4eeb828ec4932bc238567a05c: [CI exitosa](https://github.com/davidmelo95/LEA-APP/actions/runs/49147688854).
- main 01945553f33cda8e4acd11303ba572433bba5db2: [CI posterior a fusión](https://github.com/davidmelo95/LEA-APP/actions/runs/49148432961) completada con éxito. Se verificaron estados de pasos: tipos, pruebas, build, exportación Muse, Chromium y capturas/reporte. No se ha contado manualmente el total de pruebas ni inspeccionado todas las capturas en este relevo.
- Esto no certifica estética, calidad auditiva, rendimiento físico ni modo avión real. No reutilizar números históricos de pruebas como si fueran de HEAD.

## Siguiente paso
1. Revisar main actualizado y sincronizar Google AI Studio o entorno local con GitHub.
2. Probar versión instalada en Android real: barra de navegación del sistema, avatar manual, vestidor/casita, los mundos renovados y sus motivos en actividades y premios. Revisar artefactos de CI y registrar observaciones con captura, dispositivo, ruta y SHA.
3. Priorizar correcciones observadas, sin rediseños arbitrarios. Completar locuciones faltantes y pruebas físicas de offline, guardado y tacto. Ver [pendientes](LEA_PENDIENTES.md).
4. Actualizar estos documentos por cada bloque de trabajo.

## Decisiones sustituidas que no deben reaparecer
30 avatares y luego Luna única fueron etapas sustituidas por ocho mascotas; cuatro voces y voces infantiles simuladas se retiraron. La prohibición absoluta de gasto de estrellas del Anexo H se ajustó sólo para la tienda opcional del I, no para los premios educativos. Rotar entre actividades de una misma sesión contradice Anexo D. La app de demostración visual no reemplaza la lógica educativa. Los textos históricos del README y de auditorías no son el estado vigente.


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


## Anexo S: revisión posterior a PR #7
Cambios de prueba física en rama lea-ajustes-prueba-android; no fusionados. Fútbol sustituye tema ninja conservando IDs; ajustes puntuales de baile, océano, sirenas y arquera, audio, tipografía, fonología, conteo, trazos, navegación y progresión libre de números. Ver especificación Anexo S y desarrollo. La barra nativa inferior sigue pendiente de prueba física; no modificar otros mundos. Validación CI de esta rama pendiente de comprobar, nube en pausa.


## Anexo T: primera ronda de cierre
PR #8 fusionado (dfa4c07); CI 49174291517 exitosa. Rama lea-cierre-publicacion: ajustes de navegación real, tema negro Android, sirena y zapatilla, cinco dibujos de actividades, auditoría de SVG duplicados, robustez de voz y mejoras iniciales de aritmética y lectura. Nube explícitamente fuera de la publicación actual. La revisión física del propietario encontró persistencia de Atrás y barra morada en S; no declarar solucionados hasta repetir prueba. CI de T y revisión semántica/auditiva completa pendientes.


## Anexo U: fase 2
PR #9 fase 1 validada por CI 49178035038 (SHA c794ea64). Fase 2 implementada parcialmente: evidencia autónoma por objetivo en 90 niveles, conteo inicial, alcance ABC, lectura independiente, trazos separados de reconocimiento, resta concreta y pruebas de auditoría de los 165 niveles. Pendiente CI del SHA final y revisión de resultados, ajustes según fallos, cobertura de comprensión en cuentos y de habilidades auxiliares, escucha e ilustraciones y Android real. No fusionado; nube excluida.


### Anexo U. Segunda validación y ampliación
Fallo inicial en abc_lv_5 corregido; CI 49179486762 exitosa para SHA c32bb40e2fd5fa5342b324a543a611a0287aeac6. La prueba de objetivos de 90 niveles centrales pasó. Cambios posteriores en juegos auxiliares, cuentos y separación de registros requieren CI de su propio SHA; PR #9 sigue abierto. Sin nube ni fusión.


## Anexo V. Fase 3 iniciada
Fase 2 validada en CI 49179817738, SHA 9fed5eb4. Artefacto visual descargado e inspeccionado: nueve hojas con 628 claves y 32 portadas móviles. Redibujadas 34 ilustraciones de uso educativo, preservando catálogo, mundos, progreso. Pendiente CI del SHA actualizado y revisión visual posterior; otros dibujos requieren segunda pasada. PR #9 abierto, sin nube ni fusión.


### Anexo V. Segunda pasada
CI 49181063950 exitosa en 8f489eca, corrección de la prueba gráfica y validación de los 34 redibujos. Los 34 se inspeccionaron en hoja renderizada del artefacto 16703512911. Se incorporaron 16 acciones adicionales (50 redibujos en fase 3) y mayor cobertura de auditoría. Pendiente CI exacta y revisión gráfica de la última ampliación. Sin nube ni fusión.


## Anexo W
Fase 3: CI exitosa 49181506337 del SHA e76e098f; 50 redibujos inspeccionados en dos pasadas, 32 capturas de actividad revisadas y 628 claves sin arte ausente. Se cierra alcance gráfico de publicación con limitaciones de estilo y sin prueba física. Fase 4 iniciada: correcciones de cola y asignación de locuciones, pruebas adicionales, CI de nueva revisión pendiente. CSV 3467 locuciones pendientes de Muse; respaldo TTS español, no inglés. No fusionado ni nube.


### Anexo W. Segunda pasada
Primera revisión auditiva validada (CI 49182933948). Segunda revisión de selección de clips, reintentos de TTS español y límites de narración guardada en rama de cierre; CI exacta pendiente. Sin nube ni fusión.


## Anexo X
Fase 4 CI 49183276136 exitosa; escucha física pendiente. Fase 5 iniciada: protección de sesión/guardado (CI 49183907104) y primera corrección de historial de diálogos/Inicio (CI 49183979636) validadas. Guardado inmediato, respaldo negro de arranque y nuevas pruebas de regresión guardados; CI exacta posterior pendiente. PR #9 sin fusionar.


## Anexo Y
Fase 5 supera CI 49184361244 (949e60c5). Respaldo manual integral confirmado por inspección de Profile/LeaDatabase y exportador; mejoras de confirmación, validación de archivo y guardado verificable implementadas, nuevas pruebas de ciclo multiperfil y navegador pendientes de CI. Sin nube, sin fusión. Pendiente prueba física y autorización de publicación.


## Anexo Z
Muse incorporado: 8194 MP3 verificados por nombres y blobs, originales intactos (auditoría 49198220345). PR #10 en rama lea-cierre-audios integra reproducción sólo grabada, descarga completa y corrige prueba obsoleta. CI exacta pendiente; prueba física Android y pronunciación pendientes. Sin nube.


## Anexo AA · Tablet y panorama (13 dic 2026)
Por solicitud de David: conservar las 31 ilustraciones verticales vigentes y sus animaciones; en horizontal, composición SVG panorámica proporcional por cada uno de los 32 mundos, con extensiones laterales temáticas y sin estirar el dibujo central. Sustituir solo Reino de los Dragones Mágicos por Isla de los Amigos Estelares (recreación vectorial tropical de la referencia, conserva ID interno reinoDragones, diez motivos y diez IDs de tesoros). Trazos: papel proporcional, controles completos y rejilla adaptable a dimensiones reales. Mínimo tres respuestas distintas en conteo, operaciones, sílabas y comparación; construcción de palabras con distractor cuando procede; respetar decisiones narrativas y actividades que por naturaleza no son selección múltiple. Se preservan 165 niveles, progreso, 320 IDs de recompensas y 8194 MP3; anuncio de recompensa de la isla usa locución existente. Verificación de geometría y capturas en móvil y tablet añadida; resultados de CI y revisión física pendientes de esta revisión. No modificar main sin autorización de David.


## Anexo AB · Escenarios completos por orientación (13 dic 2026)
David rechazó el panorama anterior por las dos uniones verticales, el collage y la repetición de motivos. Su criterio: escenas continuas, naturales, con más detalle en horizontal y espacio libre en vertical; conservar identidad y elementos clave. Aprobó las primeras diez ilustraciones de referencia, solicitó nieve con muñeco sin sombrero y nariz de zanahoria en vez de pingüinos, y pidió aplicar los cambios en el proyecto. Se retiró la criatura de la isla de todo arte activo; el primer tesoro se convierte en ramo tropical, conservando su ID. La variante móvil tiene tres motivos principales y la horizontal siete, integrados a su paisaje. Hielo conserva el ID de su cuarto tesoro y sustituye el motivo por muñeco de nieve. Los otros 31 fondos verticales se conservan (salvo motivos de hielo). La nueva ruta de render horizontal no monta el escenario vertical, máscara ni extensiones: diez ilustraciones WebP locales optimizadas y 22 composiciones completas SVG temáticas, incluida la isla. Los SVG son una implementación nativa, no los 22 archivos raster adicionales que aún faltan producir con el estilo exacto de las diez referencias aprobadas. Sin estirar imágenes; los WebP se encuadran proporcionalmente, con recorte periférico según pantalla. Las figuras de las diez ilustraciones raster son estáticas; los otros mundos conservan movimiento decorativo. Pruebas de proporción, carga real, ausencia de paneles y variantes de isla añadidas. Conserva 32 mundos, 165 niveles, 320 IDs de tesoros, 8194 MP3 y almacenamiento. El anuncio de los premios renombrados usa locución genérica existente sin introducir TTS. Respaldo anterior a panoramas: respaldo/2026-12-13-antes-panoramas. Validación de CI y revisión física pendientes para esta revisión; no fusionar sin autorización y pruebas aprobadas.


## Actualización 17-12-2026: nube reanudada
Rama feature/firebase-sync separada de main; respaldo backup/pre-firebase-2026-12-17. Firebase configurado por David según su confirmación. Primera fase de código: Google Auth y respaldo automático por instalación/UID con consentimiento, descarga JSON, reglas preparadas. No constituye sincronización bidireccional ni integración verificada en producción. Validar CI exacta del PR, publicar reglas desde consola del proyecto, probar con datos ficticios y Android real. Pendientes: reconciliación multidispositivo, tamaño de respaldo >750000 bytes, recuperación de conflictos y aceptación del propietario. No fusionar ni desplegar hasta validar.


## Firebase fase 2 (17-12-2026, PR #27)
La revisión anterior 8ff723c6 obtuvo CI exitosa 50227430635; no valida esta fase. Nuevo formato multipartes: hasta 12 fragmentos de 180000 unidades UTF-16 (sin cortar pares sustitutos), límite adicional 6000000 bytes UTF-8; capacidad efectiva depende del contenido, hasta 2.16 millones de unidades UTF-16. Escritura atómica de manifiesto/partes, eliminación de sobrantes, verificación SHA-256 al leer, compatibilidad de lectura con formato antiguo. Reglas UID Google actualizadas para manifiesto y partes. Copia compartida por cuenta y base de sincronización por instalación; comparación de contenido completo salvo updatedAt global, CAS por revisión, consulta de manifiesto cada 30 segundos con respaldo habilitado; si sólo un lado cambió, avance unidireccional automático según lado, recepción sólo en Inicio/Padres y guardia contra cambios locales durante la lectura. Consentimiento separado de sincronización. Si ambos cambiaron o la instalación no tiene base común, no sumar ni fusionar: adulto elige local/nube y archiva la otra copia antes del reemplazo, con nueva verificación de revisión. Se sincroniza el perfil completo incluidas preferencias; no se distingue aún preferencias locales por dispositivo. Conserva copias independientes y JSON. Pruebas escritas para particionado, Unicode, tamaño, integridad, comparación de base y economía de estrellas; faltan CI exacta, emulador/reglas reales, prueba Android/PWA, interrupciones y conflictos reales, conciliación de eventos divergentes sin pérdida de aprendizaje activo, política de borrado de archivos antiguos/cuotas y autorización de despliegue. No se publica a main ni Firebase ni Netlify en esta fase.


## Validación de seguridad Firebase
Se añade flujo Seguridad Firebase LEA con Java 25, Firebase Emulator Suite y proyecto ficticio demo-lea-rules. Cinco pruebas de reglas (cuentas distintas, anónimo y proveedor ajeno; revisiones, tipos, digest, fragmentos y rutas cerradas; lote de 12 fragmentos y limpieza). Se prepara configuración de emulador e índices y [guía de pruebas reales](LEA_FIREBASE_PRUEBAS.md). Sin acceso a consola Firebase o Netlify desde este entorno: no se publicaron reglas ni vista previa. Comprobar ambas CI del SHA final antes de conectar datos reales. Sigue pendiente fusión automática de avances divergentes.

### Correcciones tras las primeras pruebas reales de Firebase
- El propietario confirmó inicio de sesión Google y respaldo real. Reportó que el segundo dispositivo no recibía avances y dudas sobre premios. No se inspeccionaron datos privados de Firebase.
- Una instalación sin evidencia de progreso puede recuperar la copia compartida automáticamente tras archivar su configuración. Perfiles con avances, compras o múltiples perfiles requieren decisión explícita; no se fusionan divergencias.
- El motor reintenta al enfocar, recuperar conectividad o volver a Inicio/Padres; el fallo del respaldo individual no bloquea el intento de sincronización. Huella del progreso normalizada al comparar.
- La celebración muestra solo premios realmente ganados, incluidos trofeos, muebles y estampitas, y distingue calificación de estrellas añadidas al saldo. Trofeos específicos de juegos reconocen niveles completados sin conceder moneda educativa.
- Se agregaron pruebas de incorporación, normalización y persistencia de premios. Pendiente verificar CI y repetir las pruebas reales en dos dispositivos, conflictos y funcionamiento offline antes de aprobar fusión.

### Diseños de Vestidor, Casita y Trofeos aprobados mediante referencias visuales
- Cambios aislados a estas tres salas; sin modificar menú, Tesoros, Mascotas, Estampitas, actividades ni Firebase.
- Vestidor: filtros agrupados, escenario y catálogo de altura acotada, desplazamiento dentro del catálogo.
- Casita: paneles iguales en horizontal, categorías ilustradas compactas, muebles reducidos y suelo ampliado. Conserva las coordenadas de decoraciones guardadas en el mismo sistema 360×300; no se modifica el esquema de datos.
- Trofeos: tarjetas horizontales y páginas adaptadas al viewport; se conserva la colección completa y el filtro de ganados.
- Auditoría de navegador ampliada para verificar las tres salas a seis resoluciones, igualdad de paneles de Casita, límites de pantalla y acceso a todos los trofeos. Pendiente validación de CI y aceptación visual antes de fusionar a main.

## Relevo vigente — 18-12-2026
**Leer primero [LEA_RELEVO_ANTIGRAVITY.md](LEA_RELEVO_ANTIGRAVITY.md).** El propietario solicita integrar PR #27 para continuar en Antigravity, porque el diseño responsivo no ha quedado resuelto. Estado real: login Google y respaldo automático confirmados por propietario; fallo multidispositivo reportado, correcciones escritas y CI anterior aprobada, falta prueba real posterior. Diseños conceptuales de Vestidor, Casita y Trofeos aprobados, implementación no aceptada visualmente. No recuperar rediseño global rechazado 30138c7b. La CI e5040bc9 completó tipos, unitarias, build y exportaciones; seguridad exitosa, auditoría navegador pendiente al iniciar relevo. Revisar ejecución final y SHA de main. Respaldo de main: backup/pre-antigravity-main-2026-12-18. Los estados históricos anteriores no describen necesariamente HEAD.

## Auditoría responsiva — Bloque 1 (Mis tesoros y seis salas, 19-12-2026)
- Rama de trabajo `fix/responsive-ui-audit` desde `76c0ce7` (respaldo `backup/pre-responsive-audit-2026-12-19`). Modo horizontal obligatorio confirmado por el propietario (decisión A1).
- Completado en código y verificado visualmente en Chromium (`568×320` a `1920×1080`): menú de colección sin solape con barra inferior; **Casita** con contenedor exacto `6:5` (`.lea-room-viewport`) sin franjas moradas ni mascota flotando, 8 pestañas sin recorte (`@container`), `Quitar decoración` visible y `catalogBodyH` 84/83/124/363/388/625 px; **Vestidor** compacto en horizontal con tarjetas visibles y filtros 1 fila desde 620 px; **Trofeos** en cuadrícula `2×2` (`568×320`/`640×360`) hasta `4×5` (`1280×800`) sin doble opacidad; **Mascotas** en 1 fila de 4 tarjetas; **Tesoros** con insignias `"Por descubrir"` sin cortes y paneles independientes; **Estampitas** con libro, índice 1–16 y paginación visibles en `568×320`.
- Validación local (Node v22.23.5; CI usa Node 24): `npm run lint` (0 errores), `npm test` (166/166), `npm run build` exitoso. Pendientes Bloques 2–5, actualización de `scripts/verify-ui.mjs` y pruebas físicas en Android.

## Auditoría responsiva — Bloque 2 (Inicio, selector de mundos, submenús y Aventura, 19-12-2026)
- `world-preview-modal`: dos columnas con desplazamiento independiente en horizontal (`568×320` y `640×360` sin desbordamiento vertical; `height: min(86dvh, 620px)` en `>= 520px` alto para mostrar 7+ mundos en escritorio).
- **Inicio** (`568×320`): `Estudiar por temas` despeja `.lea-bottom-nav` (+16 px) sin añadir estilos dependientes del mundo.
- **`MonoSelectorHub`**, **`StudyHub`**, submenús de categoría y **`AdventureMap`**: banner de oraciones en 2 columnas, barra de búsqueda de estudio en 1 fila en horizontal `568×320`, héroe horizontal y 4 grupos de `AdventureMap` en 1 fila desde `520px`. Ajuste final del icono altavoz (`bottom: 38px`) en tarjetas de temas para no tocar los 6 puntos de dominio (por reconfirmar en captura del Bloque 3/final).
- Validación local (Node v22.23.5): `lint`, `test` (166/166), `build` y capturas `after-b2` verificadas en Chromium.

## Auditoría responsiva — Bloque 3 (Gameplay, celebración y salida, 19-12-2026)
- Eliminados los **21** hallazgos de `.lea-ambient-pet` recortado (incluyendo `game-cuentos-1` a `1280×800`), los **2** solapamientos de estrellas flotantes (`game-sumas-15` a `568×320` y `640×360`) y los **2** desbordamientos del dock de trazos (`game-trace-1` y `15` a `568×320`).
- `SessionResultCard`: retirados bordes verdes heredados de `[data-earned=true]` en las estrellas de celebración; compactación en horizontal baja para mostrar `"Más actividades"` completo a `568×320`. Reconfirmado altavoz de `StudyHub` despejando los 6 puntos de dominio.
- Auditoría `after-b3`: `pageErrors=0`, **cero** problemas en juego/celebración/salida/colección/selector de mundos (sólo restan los 2 avisos de `adult-gate`, que se resuelven en Bloque 4). Nota: el script de auditoría también lista `room-casita` por el borde CSS de `4 px` (`letterboxY:4, letterboxX:5`), no por franjas SVG.

## Auditoría responsiva — Bloque 4 (Padres, Onboarding y pantalla de giro, 19-12-2026)
- `AdultGateModal` reorganizado en 2 columnas en horizontal bajo (`<= 450 px`): sin desbordamiento (`207 px` alto a `568×320` y `640×360`, escritorio sin cambios en `392 px`).
- `ParentPanel`: cabecera compacta en una sola fila en horizontal baja (`568×320`), conservando intactas las 8 secciones y `data-parent-tab`.
- `OnboardingWizard`: paso 1 en 2 columnas desde `520 px`, espaciado compacto en horizontal baja (`568×320`: `cardH=278`, botón `Siguiente` en `305 px`, holgura de 15 px; `640×360` y `1280×800` limpios y sin recorte).
- `LandscapeGate`: `.lea-landscape-app` limitado a `max-height: 100dvh; overflow: hidden` en vertical, eliminando desbordamiento fantasma (`scrollHeight === innerHeight` exacto en `320×568`, `360×640`, `390×844` y `768×1024`).
- Validación local (Node v22.23.5): `npm run lint` (0 errores), `npm test` (166/166), `npm run build` exitoso y capturas `after-b4` verificadas en Chromium (`v2` de Onboarding y pantalla de giro). Siguiente: Bloque 5 (`scripts/verify-ui.mjs`, suite completa y cierre documental).

## Auditoría responsiva — Bloque 5 y cierre local (19-12-2026)
- Commits en `fix/responsive-ui-audit` desde `76c0ce7` (respaldo `backup/pre-responsive-audit-2026-12-19`): `f192065` (B1), `e0f9fb6` (B2), `5c4975d` (B3), `ba00501` (B4) y este commit final (B5: `scripts/verify-ui.mjs`, ajuste `min-height: 34px` en `.lea-trace-actions button` y documentación).
- Regresión detectada y corregida en `partB`: `.lea-trace-actions button` tenía `min-height: 30px` en horizontal baja (`<= 400 px`), causando 30 fallos `smallTargets: ["trace_done"]` en `escritura` (`568×320` y `844×390`). Restaurado a `min-height: 34px`; capturas `after-final/game-trace-*.png` limpias y sin desbordamiento.
- **Validación local (Node `v22.23.5`; CI usa Node 24):** `npm run lint` (0 errores), `npm test` (`166/166`), `npm run build` (`7.57s`), exportaciones (`617` vocabulario, `500` decodificables, `628` claves, `0` faltantes, `0` pendientes Muse). En Chromium (`scripts/verify-ui.mjs`, ver nota de lotes): `72/72` ejecución principal + `17/17` `partA` + `540/540` `partC` (`math`/`games`) + `450/450` `partB` tras ajuste de trazos (`reading`/`writing`) = **90/90 comprobaciones y 990/990 casos** (`0` errores, `0` 404). Nota: localmente se dividió el tramo final por el límite de 600 s por comando del entorno; el script oficial no se recortó y CI ejecuta el total bajo su límite de 15 min (referencia CI `50437411222`: 9m41s). El ajuste de `min-height: 34px` en `.lea-trace-actions button` sólo afecta botones de trazos y quedó revalidado en `partB` y `after-final`.
- Auditoría `after-final`: `pageErrors=0`, `issues=8` (únicamente el borde CSS de `4 px` + `1 px` de redondeo en `room-casita`; visualmente sin franjas moradas; bajó desde `issues=36` iniciales).
- **Pendiente (no sustituido por pruebas locales):** CI en Node 24 sobre el SHA final, aprobación visual del propietario, pruebas físicas en celular/tablet Android, pruebas reales multidispositivo en Firebase y autorización explícita antes de fusionar a `main`.







## Iteración 2 · Bloque A — Premios en celebración y HUD unificado (19-12-2026)
- Rama `fix/responsive-ui-audit` desde `1b4547c` (respaldo `backup/pre-iter2-2026-12-19`).
- **Observación 1 (`src/App.tsx`, `src/components/GameHud.tsx`, `src/index.css`):** `finishSession` ahora lee `beforeProfile` síncronamente desde `dbRef.current` para evitar cierres obsoletos al calcular premios y estrellas acreditadas. `SessionResultCard` muestra ilustración SVG real (`WorldObjectArt`, `WearableIcon`, `FurnitureIcon`, `ResultTrophySvg` o `CelebrationStarEmblemSvg`), círculo dorado hero, insignia `+N ★`, saldo exacto, selector multi-premio (`1/N` con puntos y flechas), CTA `Ver N premios en Mis tesoros` hacia la sala correcta, y celebración con próximo regalo cuando no se desbloquea artículo nuevo.
- **Observación 9 (`src/components/GameHud.tsx`, `src/index.css`):** eliminada regla previa `#root [data-hud-topbar] button[data-testid="hud-back"]` (línea `2108`) y unificada la barra `.lea-topbar-unified` con `--lea-hud-btn-h` (`38–48 px`): los 4 controles (`Regresar`, `Inicio`, `Ayuda`, `Sonido`) miden exactamente la misma altura (`0 px` diff en las 8 resoluciones horizontales `568×320`–`1920×1080`) y `Regresar` es `1.48×` más ancho.
- **Verificación local (Node `v22.23.5`):** `npm run lint`, `npm test` (`167/167`, incluye prueba de persistencia multi-premio en `src/data/motivation.test.ts`), `npm run build` (`6.45s`) y `audit-iter2.mjs` Bloque A (`pageErrors=0`, `24` pantallas, `horizOverflow=false`, capturas `result-earned-trophy`, `result-multi`, `result-no-new` y `hud-sumas` revisadas visualmente sin recorte en `568×320`–`1280×800`).


## Iteración 2 · Bloque B — Tesoros, Vestidor 1:1 + selector y Casita 1:1 + mascota libre (19-12-2026)
- **Observación 3 (`src/components/RewardsAlbum.tsx`, `src/index.css`):** tarjetas de Tesoros con padding interno equilibrado (`8 px` en `568×320`, `11–12 px` en escritorio, estable por `dvh` entre `1280` y `1920`), ilustraciones y nombres escalados a 2 líneas y pestañas `Todos`/`Fantasía`/`Aventuras` en una sola fila.
- **Observación 4 (`src/components/MotivationCollection.tsx`, `src/components/RewardsAlbum.tsx`, `src/index.css`):** tarjetas cuadradas `1:1` (`66×66` en `568×320`, `100×100` en `1280×800` y `1920×1080`) en Vestidor, Conjuntos y Casita; eliminadas las leyendas visibles `"Ganado"`, `"Por ganar"`, `"Puesto"` y `"Colocado"`, sustituidas por opacidad, borde/anillo, candado/check en esquina y precio `★`, manteniendo `aria-label` completo.
- **Observación 5 (`src/components/MotivationCollection.tsx`, `src/components/RewardsAlbum.tsx`):** eliminado el listado de conjuntos al final de prendas; añadido selector superior compacto `Prendas individuales` | `Conjuntos temáticos` conservando la vista previa de mascota y la exclusión entre atuendo personalizado y ropa del mundo.
- **Observación 6 (`src/types/lea.ts`, `src/data/motivation.ts`, `src/cloud/syncPolicy.ts`, `src/components/MotivationCollection.tsx`, `src/index.css`):** añadida coordenada opcional `rewardProgress.petPosition` (`360×300`, límites `0..306 × 0..240`, omitida si no existe para preservar `progressHash` histórico), protegida en `canJoinSharedAutomatically`. Mascota libremente arrastrable con dedo/lápiz/ratón y flechas de teclado en Casita normal y ampliada, sin interferir con muebles.
- **Verificación local (Node `v22.23.5`):** `npm run lint`, `npm test` (`170/170`), `node --import tsx --test src/cloud/*.test.ts` (`12/12`), `npm run build`, auditoría `iter2-after-b` (`pageErrors=0`, `33` pantallas; sin desbordamiento; capturas de Tesoros, Vestidor prendas/conjuntos y Casita normal/ampliada revisadas en `568×320` y `1280×800`) y prueba de arrastre real de mascota (`153,226 → 254,75 → 306,0 → recarga 306,0`).


## Iteración 2 · Bloque C — Mi aventura, Monosílabos y Ajustes (19-12-2026)
- **Observación 2 (`src/components/AdventureMap.tsx`, `src/components/MotivationCollection.tsx`, `src/index.css`):** rediseñado Mi aventura con banda superior horizontal (`.lea-adventure-hero`), espacio de trabajo de 2 columnas desde `520 px` (`Mis caminos` + `Repaso mágico` a la izquierda; camino visual por etapas con línea punteada e indicadores `1..5` a la derecha) y `Misiones mágicas` + `Biblioteca de aventuras` compactas en paralelo, preservando todos los `data-*` y etiquetas.
- **Observación 7 (`src/components/MonoSelectorHub.tsx`, `src/App.tsx`, `src/index.css`):** franja superior compacta `Forma tus oraciones`, barra horizontal `.lea-mono-top-strip` con los 3 modos y `¡De todo un poco!`, y cuadrículas multi-columna adaptativas para familias principales (`245 px`) y avanzadas (`215 px`) con botones silábicos de 5 columnas compactos.
- **Observación 13 (`src/components/ParentPanel.tsx`, `src/components/CloudBackupPanel.tsx`, `src/index.css`):** mayor densidad horizontal en Ajustes: resumen compacto en una línea, menú en `2/3/4` columnas (`520/720/1024 px`), 4 KPIs en una fila en `Progreso`, selectores auditivo/visual emparejados por área en `Aprendizaje`, 2 tarjetas de voz lado a lado y deslizadores `2×2` en `Voz`, y respaldo compacto, conservando `'Todos los ajustes'` y todos los controles.
- **Verificación local (Node `v22.23.5`):** `npm run lint`, `npm test` (`170/170`), `npm run build` (`3.66s`) y `audit-iter2.mjs` Bloque C (`pageErrors=0`, `40` pantallas, `overflows=[]`; capturas `adventure-map`, `mono-hub`, `parent-menu`, `parent-aprendizaje`, `parent-voz`, `parent-progreso`, `parent-respaldo` revisadas en `568×320` y `1280×800`).


## Iteración 2 · Bloque D — Escritura, Memorama dinámico, Clasificar y El diferente (19-12-2026)
- **Observación 8 (`src/games/WritingWordsGame.tsx`, `src/games/WritingTraceGame.tsx`, `src/index.css`):** diseño horizontal de 2 zonas `.lea-writing-split` restaurando la ilustración visible en la columna izquierda junto con `Escuchar`, `Dedo`/`Teclado` y estado; en la derecha se mantienen el papel adaptativo con `ResizeObserver` (`minW = paperSize.w < 430 ? 48 : 64`, `minH = paperSize.h < 120 ? 58 : 72` para compatibilidad con verificación en `844×390+`), gomas sin recorte y fila única de acciones. `WritingTraceGame` agrega una insignia ilustrada compacta junto a la palabra modelo.
- **Observación 10 (`src/engine/boardLayout.ts`, `src/games/MemoryAndPuzzleGames.tsx`, `src/index.css`):** `computeMemoryGrid(totalCards, availW, availH)` + `ResizeObserver` en `.lea-memory-board-wrap` para pistas centradas con proporciones cercanas al cuadrado en `4..24` cartas y las 8 resoluciones horizontales (`memorama-12`: `130×95` en `568×320`, `145×176` en `1280×800`; `memorama-24`: `63×62` en `568×320`, `164×146` en `1280×800`).
- **Observación 11 (`src/games/LogicAndStoriesGames.tsx`, `src/index.css`):** `Clasificar objetos` renovado como nidos pastel temáticos (`.lea-classify-nest`) con amuleto del mundo activo, tarjetas tipo Polaroid inclinadas, ranura `?`/emparejada y bandeja táctil (`.lea-classify-tray`), conservando la lógica de evaluación y dificultad.
- **Observación 12 (`src/engine/boardLayout.ts`, `src/games/LogicAndStoriesGames.tsx`, `src/index.css`):** `computeBalancedSquareGrid` + `ResizeObserver` en `El diferente` (`oddOne`) para fichas cuadradas sin recortes ni deformaciones (`129×129` en `568×320`, `156×156` en `1280×800`).
- **Verificación local (Node `v22.23.5`):** `npm run lint`, `npm test` (`171/171`, +1 prueba de `boardLayout` en `src/engine/mobileUX.test.ts`), `npm run build` (`4.14s`, `index-BfD31GRU.css`, `index-DvwMdUMm.js`) y `iter2-after-d` (`pageErrors=0`, `52` pantallas, `ISSUES: []`; capturas `writing-word`, `writing-trace-palabras`, `memorama-12`, `memorama-24`, `logic-classify` y `logic-oddOne` confirmadas visualmente en `568×320` y `1280×800`).

