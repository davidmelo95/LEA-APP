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
