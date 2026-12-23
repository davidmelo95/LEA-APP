# LEA: pendientes y criterios de aceptación

Corte 13 de diciembre de 2026; base funcional 01945553f33cda8e4acd11303ba572433bba5db2. Prioridad propuesta para el relevo; no implica nuevas funcionalidades aprobadas. Un pendiente sólo se cierra con evidencia pertinente y, cuando corresponda, aceptación del propietario.

## P0 — revisión de la última entrega en dispositivo físico
- [ ] Sincronizar versión actual de main en Google AI Studio o entorno local y comprobar que Android ejecuta esa versión (evitar caché PWA antigua; respaldar progreso antes de operaciones de almacenamiento).
- [ ] Barra inferior de gestos/botones Android: comparar temas claros/oscuros, navegador e instalación PWA; registrar modelo/versión y captura. Mantener contraste y áreas seguras, sin prometer control nativo si el sistema no lo admite.
- [ ] Avatar manual con seis prendas, cambio de mundo, celebración y recarga: sin superposición automática ni pérdida de ropa; conjunto fijo conserva el elegido.
- [ ] Dino y demás mascotas: aprobación visual, proporción, animación y legibilidad en móvil/tablet.
- [ ] Vestidor/casita: vista previa siempre útil al seleccionar, ocho zonas tocables, controles sin taparse, persistencia al recargar, ninguna pérdida de artículos.
- [ ] Océano y torre: barco/vela, flores, cerdito, olas, conchas, estrellas; torre visible, camaleón verde animado, luciérnagas y faroles amarillos; revisar los 25 ambientes según Anexo I y comprobar que motivos aparecen en actividades y recompensas pertinentes. Inspeccionar galería completa de 32 mundos y capturas CI. Revisar que los otros siete no sufran regresiones.
- [ ] Panel parental: siete tareas accesibles, textos comprensibles e imágenes de memorama, sin claves internas visibles.
- [ ] Tienda: compras de 2–4 estrellas, sin saldo negativo/doble cobro, total histórico intacto, desbloqueos gratuitos conservados y respaldo/restauración de propiedad.

## P1 — voz, offline y experiencia pedagógica
- [ ] Exportar inventario actual de Muse desde Padres > Voz o npx tsx scripts/export-muse-pending.ts; contar faltantes reales en ambas voces, incluir nombres nuevos de motivos/premios. No asumir que los 1260 originales cubren todas las frases.
- [ ] Grabar faltantes en Muse con voz y nombres exactos, integrar sin tocar originales, ejecutar node scripts/sync-muse-manifest.mjs y CI; auditar pronunciación de Leah, OSO, instrucciones, conteos y premios al oído. No usar generadores sustitutos.
- [ ] Descargar cada voz, comprobar modo avión físico e instalación PWA en celular/tablet Android; guardar/recargar progreso y probar exportación/importación JSON. Registrar fallos y versión.
- [ ] Comprobar trazo con dedo, ABC de 27 letras simultáneas, navegación y botón atrás; tamaños, instrucciones de letra inicial, manipulables, estrellas y avance de dificultad. Prueba de usabilidad infantil supervisada, sin certificar aprendizaje acelerado.
- [ ] Evaluar música, volumen independiente, atenuación al hablar y continuidad de mundo/sonido durante las seis rondas.
- [ ] Revisar calidad gráfica, contraste, rendimiento y balance de motivación mediante uso real. No afirmar aceptación artística por aprobar CI.

## P2 — mantenimiento y evidencia
- [ ] Mantener documentos y matriz de auditoría vigentes cuando cambien requisitos; vincular evidencia al SHA exacto. Consolidar contradicciones históricas sin borrar decisiones anteriores.
- [ ] Verificar CI de cualquier cambio posterior; la última versión funcional ya superó 49148432961 (tipos, pruebas, build y Chromium). No es pendiente repetir esa ejecución salvo nueva modificación.
- [ ] Registrar nuevas peticiones del propietario con criterio de aceptación, estado y evidencia, sin inventar preferencias.

## Cerrado en código / pendiente de aceptación
PR #4 fusionado: renovación de mundos, Dino, atuendos, vistas móviles, panel parental, saldo separado y tienda. CI posterior aprobada; pendientes P0 son validación física, no afirmación de defectos demostrados.

## Plantilla para próximos pendientes
- [ ] ID/fecha, petición y alcance; prioridad; criterio de aceptación; SHA/PR y estado (propuesto, aprobado, en curso, implementado, verificado auto, aceptado físicamente o bloqueado); evidencia y siguiente acción.


## Nueva lista de aceptación del Anexo K (pendiente de validar)
- [ ] Revisar en Android bosque, arquera, deseos y océano en vertical/horizontal: suelo, agua y orillas, sin figuras suspendidas; revisar hadas, corales/burbujas y palacio con cúpulas/arcos. Las coordenadas modificadas y pruebas unitarias no certifican visualmente la escena.
- [ ] Confirmar negro inferior nativo donde el sistema lo permita; distinguir barra propia de LEA de navegación Android.
- [ ] Verificar ganado/no ganado/equipado en vestidor, casita, conjuntos, tesoros, estampitas, trofeos y cuentos; contraste y botones táctiles.
- [ ] Probar terminar sesión de sílaba individual y familia, presionar Continuar y comprobar que mantiene selección, metadatos, alcance y nivel adecuado; repetir en matemáticas, escritura, memorama y cuentos. No recomendar otra área por defecto.
- [ ] Probar desbloqueo de oraciones guiadas con evidencia autónoma de cada sílaba, formación por fichas y lectura audible. Revisar pronunciaciones pendientes. Probar progresión de dominios y familias entre áreas; no convertir práctica libre explícita en bloqueo arbitrario.
- [ ] Ampliar todavía más vocabulario ilustrado, fraseo, operaciones y mecánicas con deduplicación entre sesiones, dificultad medible y cobertura de prerrequisitos; establecer métricas y probar sin aburrimiento ni saltos de contenido. Lo añadido ahora es una primera ampliación, no objetivo terminado.
- [ ] Investigar/decidir sincronización opcional, privacidad de perfiles infantiles, reglas de seguridad, conflictos simultáneos y límites del plan gratuito; no habilitar servicios hasta decisión del propietario. Firebase Spark: https://firebase.google.com/docs/firestore/quotas ; Drive: https://developers.google.com/workspace/drive/api/guides/appdata .


## Etapas autorizadas (Anexo L): estado y siguientes pasos
- [x] Validación anterior PR #6: 49153383511, éxito para dbf67126; nuevas revisiones requieren CI propia.
- [ ] Motor acumulativo: continuidad entre sesiones, retorno al objetivo, alcance estricto y prioridad de evidencia implementados en rama; comprobar integración y cobertura de todas las áreas, revisar objetivos no alcanzables y evitar bucles de refuerzo. Comprobar progreso y retorno tras recarga/actualización.
- [ ] Vocabulario: 150/500, faltan 350 palabras únicas ilustradas, semánticamente claras y silabeadas. No contar sinónimos/diminutivos únicamente para rellenar; comprobar dificultad y audio.
- [x] Meta cuantitativa inicial de oraciones: 311/300 en catálogo (267 nuevas por matriz curada); pendiente revisión humana, variedad sintáctica, distractores, pronunciación y comprensión.
- [ ] Retos hasta 100: universo teórico 9,900 operaciones; verificar UI móvil, exactitud, audio y desbloqueos, no usar visuales masivas. Composición propia guiada por elecciones y no evaluada: verificar usabilidad, separación de métricas y persistencia.
- [ ] Auditar individualmente 32 mundos (capturas CI + observación humana de terreno, agua, altura, perspectiva, movimiento, contraste y motivos); no dar estética por aprobada sólo por CI.
- [ ] Firebase Spark autorizado como objetivo, no configurado: diseño de reglas por UID, autenticación de adulto, respaldo cifrado en tránsito, resolución de conflictos de progreso y premios, exclusión de datos sensibles innecesarios, uso dentro de cuota y pruebas offline. Requiere proyecto/configuración por el propietario; nunca habilitar pago obligatorio.
- [ ] Integración final: comprobar CI exacta, revisar diff/audio y respaldos, fusionar cambios validados; prueba física Android, audio Muse faltante, offline y experiencia infantil. No afirmar terminadas las seis etapas.


## Anexo M: variedad real dentro de cada tema
- [ ] Objetivo 500 palabras decodificables ilustradas: 256/500, faltan 244. Banco contextual oral 370 vocablos únicos; no sumar ambos bancos como si fueran disjuntos.
- [ ] Cobertura por sílaba: las siete familias base tienen >=3 ejemplos por sílaba, M >=7. Reforzar brechas medidas (fu, vu, ñi, ñu, el, un, ple, pli, plo, plu, tra). Para casos raros mantener práctica aislada si no existen palabras concretas fiables; no inventar ni tratar diptongos como sílabas simples.
- [ ] Probar práctica repetida M/P/etc., ejemplo no repetido si hay alternativa, respuesta de misma familia, hueco sin letras futuras y persistencia de historial. Validar semántica de 163 nuevos SVG en teléfono y escuchar nuevas locuciones. Revisión de rimas y segmentación por humano.
- [ ] Auditar por tema y nivel: leer reporte cobertura-pedagogica.json generado en CI; verificar variedad de las 11 áreas, ampliar trazos/escritura, memoramas, rompecabezas, lógica y cuentos donde haya brechas. Separar cantidad de mecanismos y cantidad de ejercicios únicos; matemáticas dentro del rango enseñado y exactitud de itemId count/num.
- [ ] Verificar CI final del PR #6, incluida nueva prueba de navegador y reporte. No cerrar el incremento antes de esa evidencia ni fusionar una revisión no validada. La prueba física sigue aparte.


## Anexo N: variedad cognitiva
- [ ] CI exacta nueva de memoria/lógica/escritura/rompecabezas/cuentos; revisar reporte y pruebas cognitiveVariety.test.ts, incluidos rangos y asociaciones correctas.
- [ ] Prueba móvil: trazos de 2–5 caracteres, precisión, galerías de memoria/sombras, caminos y secuencias, rompecabezas con cada composición, lectura y preguntas de 8 cuentos añadidos. No equiparar variación de objetos con nuevos escenarios pintados.
- [ ] Escritura guiada por objetivo acumulativo y letras minúsculas completas; revisar secuencias temporales y laberinto real como posibles mejoras de alcance. Los mecanismos actuales ampliados no agotan todas las modalidades.
- [ ] Mantener 256/500 palabras decodificables (faltan 244), brechas silábicas Anexo M, locuciones nuevas, auditoría de 32 mundos y Firebase. No marcar todo como terminado.


## Anexo O: ayudas persistentes
- [ ] Validar CI exacta con learningAids.test.ts y navegador, comprobando cambios de perfil y recarga. Escuchar en Android conteo sin voz acumulativa vs guiado; comprobar visual mínima sin contador ni etiqueta, independiente de volumen. Verificar que pistas y guía se contabilicen como asistencia, y que instrucciones esenciales y audio de reconocimiento permanezcan.
- [ ] Revisar físicamente escritura con modelo tenue, apoyo tras atasco, lectura, cuentos, memoria y rompecabezas; distinguir ayuda que revela solución y feedback neutral. Sin configuración por sesión. Mantener pendientes M/N y nube.


## Anexo P: seguimiento de la meta de vocabulario
- [x] Recuento estático de 500 palabras estrictamente decodificables únicas y 617 contextos ilustrados únicos. No sumar los bancos; ELEFANTE permanece oral por FAN. CI de código dd7090e73c47f6109838ac5ab020de0e58018b83 pasó pruebas y compilación; comprobar CI exacta posterior.
- [x] 100 objetivos silábicos con contexto real y ejemplos representativos corregidos; 247 nuevas ilustraciones registradas. Se mantienen todos los archivos Muse originales.
- [ ] Validación integral de la revisión final, pruebas en Android, revisión semántica de vocabulario y calidad de ilustraciones/locuciones. Revisar brechas vu, ñi, ñu, el, un; aceptar escasez lingüística sin inventar ejemplos. Verificar recuperación de sílabas faltantes y nivel avanzado.
- [ ] Siguiente bloque: auditoría gráfica de los 32 mundos, con posiciones apropiadas de actores y motivos, y revisión física; después sincronización Google/Firebase opcional, límites gratuitos, seguridad y respaldo local. Fusionar únicamente SHA validado. No se necesita configurar Firebase todavía.


## Anexo Q: auditoría gráfica
- [x] Verificación de renderizado de 617 palabras / 628 claves educativas sin faltantes según CI anterior. Revisar semántica, tamaño y estilo en hojas de contacto.
- [x] Integración de 32 mundos en catálogo compartido; 15 nuevos motivos, gemaAmbar explícita, actividades adicionales y 320 tesoros con IDs conservados. Corregir cualquier regresión visual identificada.
- [ ] Confirmar CI del head final, revisar reporte auditoria-grafica.json, geometría y capturas (32 mundos × 3 tamaños, conteo y álbum por mundo, 17 hojas). Las pruebas de existencia y geometría no reemplazan inspección de las capturas ni prueba física Android.
- [ ] Siguiente bloque: sincronización Google/Firebase opcional y gratuita, respaldo local y seguridad; locuciones pendientes de Muse. Fusionar sólo SHA validado.


## Anexo R
- [x] Restauración exacta de siete archivos de escenarios, catálogos y premios previos a Q; conserva datos y avances pedagógicos. No repetir la ampliación de Q sin aprobación estética.
- [x] Pruebas iniciales de navegación interna y manifiesto negro en Chromium. Confirmar SHA final antes de fusionar.
- [ ] Revisar la colección de 29 dibujos orgánicos y las restantes ilustraciones que David identifique; prueba en celular de etiquetas, audio, navegación Atrás y barra inferior nativa. No borrar datos de sitio sin respaldo.
- [ ] Sincronización Google/Firebase en pausa por petición explícita. Locuciones Muse pendientes, revisión de dispositivo real y aceptación visual.


## Anexo S
- [ ] Confirmar CI del SHA final y revisar capturas de los cinco mundos modificados, tipografía, audio y tarjetas en móvil.
- [ ] Reproducir Atrás en Android desde Inicio > Lectura > Abecedario, incluidos gestos, salida de juego y overlays.
- [ ] Validar borrado de trazo incorrecto, tolerancia y progresión numérica con perfil nuevo y existente.
- [ ] Barra nativa inferior morada reportada pese al manifiesto negro: comprobar PWA instalada y actualización de WebAPK sin borrar datos; comprobar barra superior.
- [ ] Fusionar sólo tras validación y autorización de David. Nube en pausa.


## Anexo T: salida local sin nube
- [ ] CI del SHA final: lint, test, build, Chromium; prueba real de dos retornos consecutivos en Android desde Abecedario, juego protegido, overlays y color del sistema.
- [ ] Inspeccionar hojas de contacto de todas las imágenes educativas, grupos idénticos, geometría y reconocimiento semántico; redibujar las restantes que fallen. Cinco dibujos revisados por código no equivalen a auditoría visual integral.
- [ ] Escucha de ambos bancos Muse y TTS de locuciones pendientes; corregir semántica/pronunciación sin regenerar los 1260 originales.
- [ ] Comprobar progresión guiada y libre, evidencia autónoma, cero, conteo, decodificación y casos de ayuda. Conservar los 165 niveles y datos históricos.
- [ ] Validación física y autorización antes de fusionar. Progreso local; nube fuera del alcance de esta publicación.


## Anexo U
- [ ] Ejecutar CI de fase 2 y revisar alcance de cada objetivo de los 90 niveles centrales, además de estructura de los 165. Corregir fallos antes de fusionar.
- [ ] Comprobar físicamente que dos aciertos autónomos por objetivo son razonables con sesiones de seis rondas, recuperación de errores, perfiles antiguos y ayudas configurables. No penalizar ni revocar niveles históricos; niveles con metas muestreadas no prueban dominio de todo el intervalo.
- [ ] Completar revisión de cuentos, escritura, lógica, memorama y rompecabezas; comprobar rutas alternativas, separar escuchar de leer y alcance de símbolos, conteo, comparación y operaciones.
- [ ] Fase 3 arte, fase 4 escucha completa, fase 5 estabilidad Android y datos. Nube fuera del alcance.


### Anexo U. Regresiones
- [x] Identificar y corregir objetivo fonológico inaccesible en abc_lv_5; CI 49179486762 exitosa de c32bb40e.
- [ ] Confirmar CI de ampliación: tableros, lógica, cuentos, etiquetas de finalización, trazos y separación de evidencia histórica. Prueba con un perfil nuevo y uno existente; evaluar ritmo y ayudas sin exigir caligrafía perfecta. No borrar niveles ni recompensas.
- [ ] Fases de auditoría visual/auditiva y Android real pendientes.


## Anexo V
- [x] Validación de fase 2 (49179817738, 9fed5eb4).
- [x] Inspeccionar nueve hojas originales de vocabulario y mosaicos de 32 portadas.
- [ ] Validar los 34 redibujos con CI y nuevas capturas a tamaño de tarjeta. Revisar especialmente guitarra, manos y animales.
- [ ] Segunda pasada: claridad de acciones (apaga, aplica, amasa, pide, tira), términos abstractos, figuras de personas, objetos especializados y coherencia de estilos restantes. Revisar motivos de actividades y recompensas y distintas resoluciones. Evitar alterar escenarios ya aprobados.
- [ ] Fases 4 y 5: escucha de locuciones, navegación/Android físico y rendimiento. Nube fuera del alcance.


### Anexo V. Segunda pasada
- [x] Corregir fallo de expresión regular de test e inspeccionar hoja de 34 redibujos; CI 49181063950 exitosa en 8f489eca.
- [x] Redibujar 16 acciones prioritarias y ampliar alcance de claves de auditoría (código guardado).
- [ ] Verificar CI exacta y hoja de las 16 acciones; comprobar nuevas claves, motivos de actividades y recompensas. Ajustar sólo deficiencias relevantes para publicación.
- [ ] Auditoría de voz y prueba Android física; conservar progreso local. No fusionar sin autorización.


## Anexo W
- [x] Validar 50 redibujos, revisar 16 acciones y 32 capturas de actividad (CI 49181506337, artefacto 16704775343).
- [ ] Validar revisión de cola de voz, pronunciación contextual y tarjetas de memorama. Auditar escuchando las locuciones originales y respaldo TTS español en dispositivo real; 3467 archivos pendientes según CSV, no se exige grabarlos todos para publicar si el respaldo funciona.
- [ ] Verificar Android físico, navegación, barra inferior y persistencia de progreso. No fusionar sin autorización.


### Anexo W. Segunda pasada
- [x] Primera revisión de audio, CI 49182933948 exitosa.
- [ ] Validar segunda revisión de categorías, carga tardía de voz, avisos y temporización. Comprobar grabaciones y respaldo TTS de forma audible en Android real antes de publicación definitiva.
- [ ] Estabilidad: regresar desde submenús, salida protegida, barra inferior y persistencia.


## Anexo X
- [x] CI de segunda auditoría auditiva: 49183276136.
- [x] Implementar protección de callbacks de juego y sesiones duplicadas (49183907104), historial de diálogos (49183979636).
- [ ] Confirmar CI de guardado local inmediato, regresiones de historial, salida protegida y Android simulado; revisar resultados de prueba y corregir fallos.
- [ ] Probar Android instalado con botón/gesto Atrás, barra inferior nativa, pausa/reanudación, lectura/voz, cierre/reapertura y recuperación de datos. No exigir nube ni eliminar progreso. Preparar publicación tras validación y autorización de David.


## Anexo Y
- [x] CI completa de estabilidad 49184361244.
- [x] Revisar y mejorar respaldo manual integral de aprendizaje, ajustes, premios y perfiles.
- [ ] Confirmar CI de prueba de ida y vuelta completa y restauración en navegador. Revisar recuperación en otro Android real sin perder datos; conservar respaldo anterior antes de restaurar.
- [ ] Cierre de publicación: prueba física de navegación, voz y barra nativa, autorización de David y fusión del SHA exacto validado. Nube fuera de alcance.


## Anexo Z
- [x] Verificar integridad de 1260 originales y 6934 nuevos; cero faltantes en catálogo.
- [x] Implementar reproducción sin síntesis del sistema, composición de instrucciones y descarga de paquetes actualizados.
- [ ] Validar CI exacta de PR #10; confirmar que no queden instrucciones dinámicas esenciales sin clip y revisar diagnóstico de ejecución.
- [ ] Probar descarga, navegación, barra nativa y escucha en Android real; verificar naturalidad de voces y ajustes fonéticos señalados por Muse. Sin nube.


## Anexo AA · Tablet y panorama (13 dic 2026)
Por solicitud de David: conservar las 31 ilustraciones verticales vigentes y sus animaciones; en horizontal, composición SVG panorámica proporcional por cada uno de los 32 mundos, con extensiones laterales temáticas y sin estirar el dibujo central. Sustituir solo Reino de los Dragones Mágicos por Isla de los Amigos Estelares (recreación vectorial tropical de la referencia, conserva ID interno reinoDragones, diez motivos y diez IDs de tesoros). Trazos: papel proporcional, controles completos y rejilla adaptable a dimensiones reales. Mínimo tres respuestas distintas en conteo, operaciones, sílabas y comparación; construcción de palabras con distractor cuando procede; respetar decisiones narrativas y actividades que por naturaleza no son selección múltiple. Se preservan 165 niveles, progreso, 320 IDs de recompensas y 8194 MP3; anuncio de recompensa de la isla usa locución existente. Verificación de geometría y capturas en móvil y tablet añadida; resultados de CI y revisión física pendientes de esta revisión. No modificar main sin autorización de David.


## Anexo AB · Escenarios completos por orientación (13 dic 2026)
David rechazó el panorama anterior por las dos uniones verticales, el collage y la repetición de motivos. Su criterio: escenas continuas, naturales, con más detalle en horizontal y espacio libre en vertical; conservar identidad y elementos clave. Aprobó las primeras diez ilustraciones de referencia, solicitó nieve con muñeco sin sombrero y nariz de zanahoria en vez de pingüinos, y pidió aplicar los cambios en el proyecto. Se retiró la criatura de la isla de todo arte activo; el primer tesoro se convierte en ramo tropical, conservando su ID. La variante móvil tiene tres motivos principales y la horizontal siete, integrados a su paisaje. Hielo conserva el ID de su cuarto tesoro y sustituye el motivo por muñeco de nieve. Los otros 31 fondos verticales se conservan (salvo motivos de hielo). La nueva ruta de render horizontal no monta el escenario vertical, máscara ni extensiones: diez ilustraciones WebP locales optimizadas y 22 composiciones completas SVG temáticas, incluida la isla. Los SVG son una implementación nativa, no los 22 archivos raster adicionales que aún faltan producir con el estilo exacto de las diez referencias aprobadas. Sin estirar imágenes; los WebP se encuadran proporcionalmente, con recorte periférico según pantalla. Las figuras de las diez ilustraciones raster son estáticas; los otros mundos conservan movimiento decorativo. Pruebas de proporción, carga real, ausencia de paneles y variantes de isla añadidas. Conserva 32 mundos, 165 niveles, 320 IDs de tesoros, 8194 MP3 y almacenamiento. El anuncio de los premios renombrados usa locución genérica existente sin introducir TTS. Respaldo anterior a panoramas: respaldo/2026-12-13-antes-panoramas. Validación de CI y revisión física pendientes para esta revisión; no fusionar sin autorización y pruebas aprobadas.


## Firebase reanudado el 17-12-2026
- [x] Proyecto/Google Auth/Firestore/dominio configurados según confirmación del propietario; ramas de respaldo y trabajo creadas.
- [x] Código inicial de login, consentimiento, respaldo automático independiente por instalación y descarga JSON, reglas propuestas y pruebas unitarias escritas.
- [ ] Verificar CI exacta del PR, publicar y probar reglas (incluido otro UID y usuario anónimo), comprobar popup en Android/PWA y dominio de prueba autorizado.
- [ ] Diseñar particionado de copias grandes y conciliación de avances divergentes sin duplicar estrellas/compras ni borrar debilidades; no aplicar último escritor gana entre dispositivos.
- [ ] Probar pérdida de conexión, salida de cuenta, dos pestañas, recuperación, límites y reintentos; validar consentimiento, eliminación de copias y control de conflictos. Fusionar y desplegar sólo con pruebas y autorización.


## Firebase fase 2 (17-12-2026, PR #27)
La revisión anterior 8ff723c6 obtuvo CI exitosa 50227430635; no valida esta fase. Nuevo formato multipartes: hasta 12 fragmentos de 180000 unidades UTF-16 (sin cortar pares sustitutos), límite adicional 6000000 bytes UTF-8; capacidad efectiva depende del contenido, hasta 2.16 millones de unidades UTF-16. Escritura atómica de manifiesto/partes, eliminación de sobrantes, verificación SHA-256 al leer, compatibilidad de lectura con formato antiguo. Reglas UID Google actualizadas para manifiesto y partes. Copia compartida por cuenta y base de sincronización por instalación; comparación de contenido completo salvo updatedAt global, CAS por revisión, consulta de manifiesto cada 30 segundos con respaldo habilitado; si sólo un lado cambió, avance unidireccional automático según lado, recepción sólo en Inicio/Padres y guardia contra cambios locales durante la lectura. Consentimiento separado de sincronización. Si ambos cambiaron o la instalación no tiene base común, no sumar ni fusionar: adulto elige local/nube y archiva la otra copia antes del reemplazo, con nueva verificación de revisión. Se sincroniza el perfil completo incluidas preferencias; no se distingue aún preferencias locales por dispositivo. Conserva copias independientes y JSON. Pruebas escritas para particionado, Unicode, tamaño, integridad, comparación de base y economía de estrellas; faltan CI exacta, emulador/reglas reales, prueba Android/PWA, interrupciones y conflictos reales, conciliación de eventos divergentes sin pérdida de aprendizaje activo, política de borrado de archivos antiguos/cuotas y autorización de despliegue. No se publica a main ni Firebase ni Netlify en esta fase.

- [ ] CI del nuevo SHA, reglas publicadas y pruebas con dos cuentas/dispositivos, conciliación automática de eventos divergentes, administración de archivos, pruebas físicas y publicación.

## Prioridad vigente de relevo a Antigravity — 18-12-2026
- [x] P0 (código y Chromium local completados en `fix/responsive-ui-audit`, pendiente CI Node 24 y aceptación física): resolver responsividad real de toda LEA sin degradar tablet/PC.
  - [x] Bloque 1 (verificado en Chromium local, pendiente aceptación física): menú de colección y las seis salas (`vestidor`, `casita`, `logros`, `mascotas`, `tesoros`, `estampitas`) en `fix/responsive-ui-audit` (`f192065`).
  - [x] Bloque 2 (verificado en Chromium local, altavoz de `StudyHub` reconfirmado en `after-b3`): Inicio, selector de mundos, submenús, `MonoSelectorHub`, `StudyHub`, `AdventureMap` (`e0f9fb6`).
  - [x] Bloque 3 (verificado en Chromium local): actividades de juego (`.lea-ambient-pet`, estrellas flotantes, dock de trazos, celebración y modal de salida) (`5c4975d`).
  - [x] Bloque 4 (verificado en Chromium local): puerta de adultos, Panel de Padres, Onboarding y pantalla de giro (`ba00501`).
  - [x] Bloque 5 (verificado en Chromium local, Node `v22.23.5`): `scripts/verify-ui.mjs` alineado a horizontal (decisión A1) con nueva regresión, `min-height: 34px` restaurado en trazos, `90/90` comprobaciones (`990/990` casos) en lotes acotados por límite local de 600 s y auditoría `after-final` (`pageErrors=0`, 0 problemas reales).
- [ ] P0: ejecutar CI de GitHub Actions en Node 24 sobre el SHA final, obtener aprobación visual del propietario y validar en celular/tablet Android real sin recortes ni regresiones; no fusionar a `main` sin autorización explícita.
- [x] Propietario confirmó publicación de reglas Firestore, login Google y respaldo automático.
- [ ] P1: repetir prueba multidispositivo después de correcciones, comprobar trofeos y demás premios, conflictos offline, retención y seguridad real. No borrar datos; exportar JSON antes.
- [ ] Revisar despliegue posterior una vez que el propietario autorice fusionar `fix/responsive-ui-audit` a `main`.



## Iteración 2 — observaciones tras prueba física móvil (19-12-2026)
- [x] Observación 1 (verificada localmente en `iter2-after-a`, pendiente aceptación física): pantalla de finalización muestra SVG real del premio desbloqueado, nombre, insignia de categoría, estrellas acreditadas/saldo, selector multi-premio (`1/N`) y celebración de estrella cuando no hay artículo nuevo.
- [x] Observación 9 (verificada localmente en `iter2-after-a`, pendiente aceptación física): `Regresar`, `Inicio`, `Ayuda` y `Sonido` comparten exactamente la misma altura en las 8 resoluciones horizontales (`0 px` diff) y `Regresar` es `1.48×` más ancho.
- [ ] Observaciones 3, 4, 5, 6 (Bloque B): padding en Tesoros, tarjetas cuadradas `1:1` sin leyendas `"Ganado"`/`"Por ganar"` en Vestidor y Casita, selector superior `Prendas individuales` / `Conjuntos temáticos`, y mascota arrastrable libremente en Casita con persistencia.
- [ ] Observaciones 2, 7, 13 (Bloque C): redistribución horizontal de Mi aventura, Monosílabos y Ajustes.
- [ ] Observaciones 8, 10, 11, 12 (Bloque D): `Escribe/Traza la palabra`, cuadrícula dinámica de Memorama, estética de `Clasificar objetos` y cuadrícula equilibrada de `El diferente`.
- [ ] Bloque E: actualización de `scripts/verify-ui.mjs`, suite completa, docs finales, push a PR #28 y revisión física + autorización antes de fusionar a `main`.

- [x] Observaciones 3, 4, 5, 6 (Bloque B verificado localmente en `iter2-after-b` y arrastre real, pendiente aceptación física): padding en Tesoros, tarjetas cuadradas `1:1` sin leyendas `"Ganado"`/`"Por ganar"` en Vestidor/Conjuntos/Casita, selector superior `Prendas individuales` | `Conjuntos temáticos`, y mascota arrastrable libremente con persistencia `petPosition` (normal, ampliada, límites y recarga).

- [x] Observaciones 2, 7, 13 (Bloque C verificado localmente en `iter2-after-c`, pendiente aceptación física): distribución horizontal compacta en Mi aventura (camino visual de etapas en 2 columnas), Monosílabos (franja superior + cuadrículas multi-columna) y Ajustes (`2/3/4` columnas, 4 KPIs, ayudas emparejadas y controles compactos).

- [x] Observaciones 8, 10, 11, 12 (Bloque D verificado localmente en `iter2-after-d`, pendiente aceptación física): `Escribe/Traza la palabra` en 2 zonas con ilustración visible y celdas adaptativas, cuadrícula dinámica de Memorama (`computeMemoryGrid` para `4..24` cartas), `Clasificar objetos` estilo cuento con nidos pastel temáticos y `El diferente` en cuadrícula cuadrada equilibrada (`computeBalancedSquareGrid`).

- [x] Bloque E (completado localmente en Node `v22.23.5`, pendiente CI Node 24 + aceptación física): `scripts/verify-ui.mjs` actualizado (selector Vestidor, `740×360` en `Diseños aprobados` y check `'Iteración 2'`), etiqueta restaurada `'Crear mi propia oración · '+creative.length` en `src/App.tsx:1736`, suite `lint`/`test` (`171/171`)/`src/cloud/*.test.ts` (`12/12`)/`build`/3 exportaciones/`verify-ui.mjs` (`92/92` comprobaciones y `990/990` casos en 4 lotes, `0` errores, `0` 404) y documentación de continuidad actualizada.
- [ ] Pendiente para cierre de Iteración 2: confirmar CI `Validación LEA` (Node 24) y `Seguridad Firebase LEA` sobre el SHA final en PR #28, revisión física en celular sobre el Deploy Preview de Netlify de las 13 observaciones, revalidación real multidispositivo en Firebase (incluida `petPosition`) y autorización explícita del propietario antes de fusionar a `main`.



- [x] Iteración 3 · Bloque F (local OK, pendiente CI + prueba auditiva física): corregidos 2 fallos de CI `50518530634`, resueltas colisiones de `fonologia` y alias de audio en ambas voces (`4098`/`4098`), desbloqueo y caché offline en `audioEngine`, variedad en `oddOne` (5 rasgos, 30 sesiones en tests).
- [ ] Iteración 3 · Bloque G: rediseño equilibrado de recompensas (1/sesión `6+`, 1/2 en `4`, juegos excluidos, `pendingMeritIds`) y tarjeta única clicable en celebración con navegación directa y resaltado.
- [ ] Iteración 3 · Bloque H: gestos horizontales en Trofeos, auditoría/ajuste de padding móvil y evaluación estricta opcional de escritura en tablet.
- [ ] Iteración 3 · Bloque I: optimización estructural móvil de Ajustes (`ParentPanel`) con tabla antes/después.
- [ ] Iteración 3 · Bloque J: `scripts/verify-ui.mjs`, suite completa, docs finales, push a PR #28 y revisión CI + Deploy Preview.
- [x] Iteración 3 · Bloque G (local OK, pendiente CI + prueba física): dispensador equilibrado 1 premio/sesión, 16/16 pruebas obligatorias, tarjeta única clicable en celebración sin duplicado `.lea-next-gift`, navegación directa con resaltado temporal (nota: ajustar altura del panel de detalle en Vestidor `568×320` en Bloque H para que el elemento resaltado quede centrado).
- [x] Iteración 3 · Bloque H (local OK, pendiente CI + prueba táctil física): gestos horizontales en Trofeos (clamp, tap seguro, `reducedMotion`), padding móvil (`Estampitas` `0/16` recortes y fila 2 visible, `Tesoros` pestañas sin corte, `Vestidor` resaltado `inView: true` en `568×320`), y escritura ampliada en tablet/PC sin reducción en ninguna de las 8 resoluciones (`writingRegression: []`).
- [x] Iteración 3 · Bloque I (local OK, pendiente CI + prueba física): rediseño denso móvil de Ajustes (`ParentPanel`) con `-28%` a `-46%` menos altura en las 8 sub-pestañas a `568×320`, `perfiles`/`mundos`/`accesibilidad` caben completos en 1 pantalla (`320px`), `2/2` voces y `4/4` ritmos visibles, `0` desbordamiento horizontal en las 8 resoluciones.
- [x] Iteración 3 · Bloque J (completado localmente en Node `v22.23.5`, pendiente CI Node 24 + aceptación física): `Estampitas` `.96` (`568×320` y `640×360`), `audioNotice` debajo de las 2 voces en `ParentPanel`, check integral `'Iteración 3'` en `scripts/verify-ui.mjs`, suite `lint`/`test` (`190/190`)/`src/cloud/*.test.ts` (`13/13`)/`build`/3 exportaciones/`verify-ui.mjs` (`92/92` comprobaciones y `990/990` casos, `0` errores, `0` 404), **Anexo AE** en `LEA_ESPECIFICACION.md` y documentación de continuidad actualizada.
- [ ] Pendiente para cierre de Iteración 3: confirmar CI `Validación LEA` (Node 24) y `Seguridad Firebase LEA` sobre el SHA final en PR #28, revisar Deploy Preview de Netlify físicamente en celular (gestos en Trofeos, audio real sin silencios en las 11 áreas y ambas voces, dispensador 6+/4/juegos, tarjeta única de celebración con navegación directa, escritura tablet, `El diferente` y Ajustes compactos), prueba real multidispositivo en Firebase (incluyendo `dispenser` y `petPosition`) y autorización explícita del propietario antes de fusionar a `main`.

## Auditoría lingüística y pedagógica (`es-MX`) — rama `feat/auditoria-linguistica-pedagogica` (20-12-2026)
- [x] **Fase 0:** respaldo remoto `backup/pre-auditoria-linguistica-2026-12-19` (`20719d0`), inventario, línea base y [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`27e5fa4`).
- [x] **Fase 1:** estándar [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md) y [LEA_MODELO_PEDAGOGICO.md](LEA_MODELO_PEDAGOGICO.md) (`cac0bcb`).
- [x] **Fase 2 (`F2.0`–`F2.17`):** auditoría léxica `618/618` ([LEA_AUDITORIA_VOCABULARIO.csv](LEA_AUDITORIA_VOCABULARIO.csv)), política activa en [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts), bancos `ACTIVE_*` conectados (`532` únicas activas, `420` decodificables activas, `85` excluidas, `34` en cuarentena §40), `oddOne` `pickUnusedArt` corregido, pruebas `193/193` + `cloud 13/13` + `build` + exportadores OK.
- [x] **Fase 3 (`F3.0`–`F3.14`):** motor lingüístico centralizado [src/engine/linguisticsEsMx.ts](src/engine/linguisticsEsMx.ts), `0` conflictos en los `367` `practice_initial_*` (retirados `oral_zapato`/`oral_koala`, `980` fonológicos activos), `73/73` rimas consonantes sin distractores ambiguos, `617/617` silabeo verificado, `Ü ≠ U` en `writingPractice.ts` y `handwriting.ts`, `comparePhonological` en `exerciseGenerator.ts`, `npm test` `208/208`, `cloud` `13/13`, `build` y exportadores OK.
- [x] **Fase 4 (`F4.1`–`F4.5`):** `"Familias silábicas"` (preservando `id: 'mono'`, `inst_mono_choose.mp3`), `id: 'silabas'` → `"Palabras y frases"` / `"Formar palabras"`, `ALPHABET` de 27 letras con nombre vs sonido y sincronía §40 (`Ñ`, `W`, `Y` `'Yoyó'`/`preferredSpellingEsMx: 'Yoyo'`), `curriculumProgression.ts` (`18` habilidades, `20` familias, `12` grupos futuros), `311/311` frases sin familias faltantes, guarda `resolvePhraseReadingMode`, `STORY_READING_INFO` (`16/16` cuentos), [LEA_MATRIZ_CURRICULAR.md](LEA_MATRIZ_CURRICULAR.md), `npm test` `212/212`, `cloud` `13/13`, `build` y exportadores OK (`0` pendientes Muse).
- [x] **Fase 5 (`F5.1`–`F5.12`):** 12 familias auditadas y documentadas en [LEA_CATALOGO_DE_ACTIVIDADES.md](LEA_CATALOGO_DE_ACTIVIDADES.md); `buildWord` sin duplicados por tilde ni homófonos, `phrase_exp_dame_pomo` excluida (`310` frases / `283` guiadas / `1,024` escritura), Memorama sin colisiones fonéticas, `cuentos_lv_6`/`cohete_estrellas`/`mono_mapa` ajustados, concordancia singular en matemáticas, `UNIQUE_IMAGE_GALLERY` (`472`), `EXPANDED_CLASSIFY_GROUPS` depurado y `"una estrella"` §40; `npm test` `218/218`, `cloud` `13/13`, `build` `6.89s`, CSV idempotente `a19af2a3…`, `2` pendientes transparentes Muse (`extra_37117591.mp3`, `extra_8817d11a.mp3`).
- [x] **Fase 6 (`F6.1`–`F6.6`):** auditoría visual en Chromium de `vocabulario-01..09.html` y `motivos-01..08.html` (`32` mundos, `worldMissing: []`), [src/art/EsMxVisualArt.tsx](src/art/EsMxVisualArt.tsx) (**34** SVGs: `10` nuevos en cuarentena §40, `4` semánticos obligatorios, `3` refinados, `17` mejoras activas incl. `zapato`), `visualAudit.test.ts` (+2 pruebas §40), 7 SHA-1 intactos (`actorGaps: ["pez"]` documentado) y [LEA_AUDITORIA_ILUSTRACIONES.md](LEA_AUDITORIA_ILUSTRACIONES.md).
- [x] **Fase 7 (`F7.1`–`F7.5`):** 13 dimensiones independientes (`ALL_EVIDENCE_DIMENSIONS`, `inferEvidenceDimensions`), guardas §31 (ayudas ≠ dominio, ambigüedad descartada, antimemorización `isConsolidatedMastery`), variedad sin repeticiones consecutivas (`sessionPlanner.ts`, `isObjectiveScopedPlan`, `sessionDeduplicator.ts`), migración idempotente v0→v1 ([src/engine/pedagogicalMigration.ts](src/engine/pedagogicalMigration.ts), `DB_VERSION = 4` conservado), `canJoinSharedAutomatically` protegiendo `evidenceByDimension` (`firestore.rules` intacto); `npm test` `229/229`, `cloud` `14/14`, `build` `26.14 s` (`49` precache / `13,246.45 KiB`), CSV idempotente `a19af2a3…`.
- [x] **Fase 8 (`F8.1`–`F8.5`):** auditoría integral de `8,194` MP3 (`4,097`/voz), [src/audio/audioGovernance.ts](src/audio/audioGovernance.ts), guardas §40 (`8` clips bloqueados, `lugares_extra` en cuarentena vía `ACTIVE_CLASSIFY_GROUPS`), silencios corregidos (`dos`/`tres`/`ocho`/`trece`/`quince`, aislamiento `letter`, `ActivityCard`, `AdventureMap`, `StudyHub`, `WritingTraceGame`), `8` entregables oficiales + `4` lotes femenino/masculino (`114` `NUEVA` + `8` `REGENERAR` = `122`/voz, `244` totales) en `muse-entrega/` y [LEA_AUDITORIA_AUDIO.md](LEA_AUDITORIA_AUDIO.md). `npm test` `234/234`, `cloud` `14/14`, `build` `3.92s` (`49` precache / `13,269.91 KiB`), idempotencia SHA-256 OK, CSV léxico `a19af2a3…`, `0` cambios en `public/audio/*`/`firestore.rules`/7 SHA-1. Pendiente externo: grabación Muse (`122`/voz), escucha humana de `175` archivos (`word_masa.mp3` `2.61×` primero), bump `v3`→`v4` e integración con `sync-muse-manifest.mjs`.
- [x] **Fase 9 (`F9.1`–`F9.5`, certificada en CI sobre `e9f2a97`):** matriz independiente de 36 pruebas ([src/engine/linguisticMatrix36.test.ts](src/engine/linguisticMatrix36.test.ts)) y auditoría generativa exhaustiva + multi-semilla ([src/engine/generativePedagogicalAudit.test.ts](src/engine/generativePedagogicalAudit.test.ts)) (`38/38` nuevas), `data-reading-modality` en cuento activo ([src/games/LogicAndStoriesGames.tsx](src/games/LogicAndStoriesGames.tsx)), bloque `Fase 9` en [scripts/verify-ui.mjs](scripts/verify-ui.mjs) (8 resoluciones horizontales `568×320`–`1920×1080`), fix de ronda 1 en [src/engine/sessionPlanner.ts](src/engine/sessionPlanner.ts) (+ regresiones en `sessionDeduplicator.test.ts`) y matriz paralela 3× (`VERIFY_UI_GROUP`: `core` ⊔ `worlds` ⊔ `levels`). Certificada por **`Validación LEA` [`50914622746`](https://github.com/davidmelo95/LEA-APP/actions/runs/50914622746)** (4/4 jobs `success`, `0` `FAIL`, `"errors": []`, `"missing": []`, `worlds: 32`, `worldMissing: []`) y **`Seguridad Firebase LEA` [`50914626640`](https://github.com/davidmelo95/LEA-APP/actions/runs/50914626640)** (`emulator` `success`, `53 s`), además de suite local (`lint` `0`, `272/272`, `14/14`, `build` `6.15s`) y 6 capturas `ui-audit/fase9-*.png` inspeccionadas visualmente.
- [x] **Fase 10 · documentación de cierre (`F10.1`–`F10.2`):** creado [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md) y actualizados `AGENTS.md`, `README.md`, `LEA_ESPECIFICACION.md` (`Anexo AF`), `LEA_PLAN_MAESTRO_PEDAGOGICO.md` (`v3.0`), `LEA_CHECKPOINT_PEDAGOGICO.md`, `LEA_ESTADO_ACTUAL.md`, `LEA_DESARROLLO.md`, `LEA_PENDIENTES.md`, `LEA_CUMPLIMIENTO.md`, `LEA_AUDITORIA_CIERRE.md`, `LEA_FIREBASE_PRUEBAS.md` y `CHANGELOG.md` (sin cambios en código ni artefactos protegidos).
- [x] **Fase 10 · PR y vista previa (`F10.3`–`F10.4`):** [PR #29](https://github.com/davidmelo95/LEA-APP/pull/29) verificado en `4854fb7` (`Validación LEA` `50974703828` **4/4**, `Seguridad Firebase LEA` `50974702854` verde, Netlify `SUCCESS` `https://deploy-preview-29--leajdrm.netlify.app`), sin fusionar.
- [x] **Fase 11 · Integración de Lote 3 de Muse (`1a8c318`, `244` MP3 / `122` por voz):** `recordedFiles.ts` sincronizado (`4,219`/voz = `8,438` totales), `0` pendientes en `muse-entrega/` y `export-muse-pending.ts`, caché PWA **`v3 → v4`** (`lea-voice-*-v4`), `14` clips bloqueados §40 preservados en disco, cuarentena `lugares_extra` levantada (`extra_a173f550.mp3`), `mono_mapa` `m2` (`"melón"`), `cohete_estrellas` `e2`, `Yoyo`/`yoyo` `v2`, `letter_name_*.mp3` sin fuga (`"a"`/`"Ese"` preservados en `'palabras'`), `6` premios `hielo_r4`/`reinoDragones_r1..r5`, **`ActivityCard.tsx:21` (`writing:writeWord`) cerrada**, `34` reemplazos `es-MX` + `10` SVGs promovidos (`432`/`431`/`420`/`286`/`566`, `1,015` fonológicos, `1,034` escritura). Validado local: `lint` `0`, `npm test` `272/272`, `cloud` `14/14`, `build` `20.61 s` (`v4` OK).
- [ ] **Pendientes físicos y auditivos externos:** escucha humana real de los **`184`** MP3 en `MUSE_AUDIO_REVISION_PENDIENTE.csv` (`33` `P1_alta`: `7` clips cortos de Lote 3 señalados en `public/audio/informe-audios.md` + `word_masa.mp3` `2.61×` primero), confirmar Chromium/CI/Netlify de Fase 11 en PR #29, pruebas reales en Android (navegación Atrás, barra nativa, modo avión/offline con caché `v4`, trazos y aprobación estética humana de `34` SVGs y `32` mundos), etiquetas menores en archivos bloqueados por SHA-1 (`cometaJuguete`, `"zapato Cristal"`, `"pocion"`, `"Camion"`), y sincronización física multidispositivo Firebase.
- [ ] **Autorización de fusión a `main`:** NO autorizada. No fusionar `feat/auditoria-linguistica-pedagogica` sobre `main` (`20719d0`) sin aprobación explícita del propietario. PR #26 (`fix/lea-responsive-system`, `74b03b6`) permanece intacto.

## Cierre de PR #29 (`5f6c42d`) y PR #30 (`e94cb4d`, Firebase Fase 3 + Micro-lote 4, 22-12-2026)
- [x] **PR #29 fusionado en `main` (`5f6c42d`):** CI `51084504181` **4/4 `success`**, `4,219` + `4,219` = `8,438` MP3 intactos, `backup/pre-auditoria-linguistica-2026-12-19` (`20719d0`) preservada.
- [x] **PR #30 fusionado en `main` (`e94cb4d`, Firebase Fase 3 + fix Escritura + Micro-lote 4 registrado):** respaldado en `backup/pre-firebase-fase3-2026-12-22` (`5f6c42d`); `Validación LEA` [`51121264559`](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264559) **4/4 `pass`**, `Seguridad Firebase LEA` [`51121264577`](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264577) `emulator` **`pass`** (`59s`) y Netlify Deploy Preview ([`6b2ab12581be3ea337d8a9dc`](https://app.netlify.com/projects/leajdrm/deploys/6b2ab12581be3ea337d8a9dc)) **`pass`** sobre `9748cc4`. Local: `lint` `0`, `283/283`, `25/25` cloud, `build` `7.64 s` (`13,318.88 KiB`). `firestore.rules`, `public/audio/*`, `DB_VERSION = 4` y 7 SHA-1 intactos.
- [ ] **Pendientes tras PR #30 (`main` `e94cb4d`):** grabar e integrar **Micro-lote 4 de Muse (`6` `*_v2.mp3` = `7` grabaciones: `3` fem + `4` masc, `5` copias por paridad, `v4 → v5`)** en nueva rama; confirmar `sil_re.mp3` y escucha humana de los **`178`** MP3 restantes (`27` `P1_alta` + `151` `P2_media`); prueba física Firebase en 2 dispositivos (A→B, B→A, offline, conflicto/combinación, borrado de archivos, cuenta distinta); prueba física Android/offline (`v4`/`v5`); y decisión sobre PR #26 (`74b03b6`, intacto).
