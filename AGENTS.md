# LEA: instrucciones de continuidad para cualquier asistente o desarrollador

Aprobadas por el propietario el 13 de diciembre de 2026. Aplican a todo el repositorio. LEA es una PWA educativa en español latinoamericano para aprender a leer, escribir y contar jugando; el código y estos documentos son su memoria portable, no un chat particular.

## Antes de editar
1. Identificar repositorio davidmelo95/LEA-APP, rama y SHA reales; revisar cambios locales y no descartarlos. No confundir con repositorios antiguos.
2. Leer [estado actual](LEA_ESTADO_ACTUAL.md), [pendientes](LEA_PENDIENTES.md), [especificación completa](LEA_ESPECIFICACION.md), [historial técnico](LEA_DESARROLLO.md), [cumplimiento](LEA_CUMPLIMIENTO.md), [auditoría](LEA_AUDITORIA_CIERRE.md) y [changelog](CHANGELOG.md). Consultar LEA_diseno_aprobado.html como referencia visual.
3. Resolver conflictos de producto por la decisión explícita más reciente del propietario; los anexos D–Q prevalecen sobre criterios anteriores incompatibles, especialmente G sobre F e I sobre H sólo en lo que modifica. El estado actual es un índice, no una sustitución de la especificación. El código y CI del SHA exacto son evidencia de implementación, no autorización para cambiar requisitos. Ante contradicciones no resueltas, registrarlas y pedir decisión antes de cambios destructivos.
4. Trabajar incrementalmente en rama de trabajo; no fusionar main sin autorización del propietario ni sin comprobar la validación pertinente. No reescribir historial, eliminar recursos ni revertir trabajo ajeno. No inventar decisiones o resultados.

## Reglas de producto no negociables
- Conservar versión clásica, progreso, perfiles, migraciones, respaldos, 165 niveles, 32 mundos, 320 IDs de tesoros y recursos existentes salvo cambio explícitamente aprobado. PWA local-first, sin servicios de pago obligatorios. Priorizar móvil/tablet Android, accesibilidad infantil, instrucciones habladas y bienestar sin castigos.
- Preservar exactamente los 1260 MP3 originales de Muse (630 femeninos y 630 masculinos); únicamente dos voces oficiales. No regenerarlos, reemplazarlos ni presentar TTS como voz grabada. Nuevas locuciones por separado, manifest sincronizado y validación auditiva.
- Ocho mascotas de la familia visual Luna; no recuperar los 30 avatares ni restringir a Luna única. Atuendo personalizado excluye capas temáticas automáticas; conjunto fijo conserva su tema. Mundo fijo durante las seis rondas; rotación entre sesiones; vista previa no cambia preferencias.
- Mantener identidad visual aprobada, inicio, navegación, gráficos originales reconocibles, motivos coherentes entre mundos, actividades y premios; no usar diseños oficiales de franquicias. No reemplazar ilustraciones semánticas por adornos.
- Estrellas históricas totalStarsEarned independientes del saldo (resta spentStars). Tienda opcional limitada a 2–4 estrellas, sin dinero real, sin doble cobro, sin gasto obligatorio ni penalización. Conservar desbloqueos gratuitos.
- Área inferior negra por Anexo K. No prometer que una PWA controla universalmente la barra nativa Android; probar físicamente.
- Continuación de sesión conserva el contenido/familia/sílaba seleccionados; no saltar de área por recomendación global. Práctica guiada con evidencia de dominio y frases que usan sílabas aprendidas; práctica libre sigue disponible. Variedad y dificultad deben medirse, no inferirse de cantidad de juegos.
- Nube opcional con Google/Firebase autorizada como objetivo por Anexo L, con seguridad por cuenta y consentimiento adulto; no exigir conexión ni pago ni configurar facturación. La implementación/configuración sigue pendiente.
- Anexo M: medir variedad dentro de cada tema y sílaba, no sólo total; distinguir banco oral del decodificable, usar límites silábicos reales y no mostrar escritura futura, preservar historia y repetir debilidades sin monotonía. Consultar ui-audit/cobertura-pedagogica.json de CI.
- Anexo N: variedad dentro del objetivo en lógica, memorama, escritura, rompecabezas y cuentos; resultados únicos en memoria matemática, sílaba inicial real, conservar 165 niveles y premios históricos. 8 cuentos adicionales opcionales.
- Anexo O: apoyos visual y auditivo independientes por perfil y materia, no por sesión. Sin ayuda extra no quitar estímulo/instrucción esencial; conteo sin voz ni total acumulativo por omisión, apoyo explícito registrado como asistido. Respetar ajustes del adulto y migración.
- Anexo P: 500 palabras estrictas en DECODABLE_WORDS (WORDS conserva 501 IDs, ELEFANTE oral por FAN); 617 contextos únicos. Respetar segmentación real, escasez de sílabas, acceso por dominio, no eliminar ID histórico. Consultar reporte de CI antes de afirmar validación integral.
- Anexo Q: 32 mundos y motivos compartidos entre escenarios, actividades, premios y rompecabezas. Validar SVG real (no sólo existencia de clave), conservar 320 IDs y progreso, revisar geometría y semántica en hojas de contacto. Diferenciar CI y aprobación visual física.
- Metas aprobadas: 500 palabras ilustradas, 300 oraciones, miles de operaciones, variedad, composición libre guiada, auditoría de 32 mundos y validación integral. No inflar métricas ni dar metas por terminadas sin evidencia.

## Flujo de cada tarea
- Registrar petición relevante, preferencias, aceptación y decisiones rechazadas; distinguir propuestas de requisitos aprobados. Si no hay historial disponible, anotarlo sin inventar.
- Inspeccionar código, planear cambios mínimos coherentes, implementar y agregar pruebas de regresión. No sacrificar funcionalidades existentes por estética.
- Usar Node 24 según CI; npm ci si hay lockfile, en otro caso npm install; npm run lint, npm test, npm run build. Consultar .github/workflows/lea-ci.yml para Chromium (scripts/verify-ui.mjs), exportación de locuciones y artefactos ui-audit. Verificar migraciones, progreso, offline, audio y tamaños cuando corresponda. No confundir capturas generadas con aprobación artística.
- En la misma rama/PR actualizar LEA_ESPECIFICACION.md si cambia un requisito, LEA_DESARROLLO.md con implementación, LEA_CUMPLIMIENTO.md/auditoría con evidencia, y siempre revisar LEA_ESTADO_ACTUAL.md, CHANGELOG.md y LEA_PENDIENTES.md (actualizar lo afectado). Documentar decisiones rechazadas y razones conocidas, sin inventar motivos. Mantener README coherente.
- Antes de entregar, consignar archivos, rama, commit o PR, pruebas realmente ejecutadas, resultados, pendientes, bloqueos y siguiente paso. Asociar evidencia a SHA/run; no atribuir pruebas antiguas a código nuevo. Si CI aún corre, dejar pendiente y actualizar cuando se compruebe. No almacenar credenciales ni datos privados.
- El trabajo no termina con el código: los documentos de continuidad deben viajar en el mismo PR. Las verificaciones físicas y aceptación del propietario no se sustituyen por CI.

## Si se cambia de IA
Abrir este repositorio (con acceso autorizado), leer este archivo y el estado actual, contrastar main y PR activos. Continuar el pendiente acordado sin reconstruir LEA desde cero. Si no hay acceso a GitHub, solicitar copia de los archivos o el repositorio. No depender de memoria de conversaciones.
