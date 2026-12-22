# LEA: validación de Firebase antes de publicar

## Alcance y seguridad
- Proyecto real preparado por David: leah-87d26; producción: https://leajdrm.netlify.app.
- PR #27 permanece en borrador. Las pruebas de emulador usan exclusivamente demo-lea-rules, sin credenciales ni datos infantiles reales. No ejecutar firebase deploy sin autorización; no habilitar Blaze, Storage, funciones ni facturación.
- Las dos verificaciones requeridas del SHA exacto son Validación LEA y Seguridad Firebase LEA. El emulador no verifica login real de Google, restricciones del dominio, funcionamiento del popup en PWA ni cuotas de producción.
- En producción, ningún perfil se envía sin login y consentimiento adulto. Respaldo y sincronización tienen controles separados. No compartir un navegador con otras familias sin proteger los perfiles locales; cerrar sesión no borra el almacenamiento local.
- La sincronización evita sumar estados divergentes; si ambos dispositivos avanzan sin red, se conserva cada copia, se requiere una elección adulta y la otra copia se archiva antes de reemplazar. La conciliación automática de eventos divergentes no está completada.

## Antes de una prueba con el proyecto real
1. Confirmar que ambas CI de la misma revisión final pasaron, incluida la prueba real de reglas en emulador.
2. Descargar/exportar el JSON completo de cada instalación real (Zona de Padres > Instalación y respaldo). No borrar datos del sitio ni reinstalar la PWA para probar.
3. Preparar un despliegue de vista previa separado de main y verificar su URL exacta. No asumir que Netlify lo creó. Autorizar temporalmente ese host exacto en Firebase Authentication > Settings > Authorized domains. No añadir comodines.
4. David abre Firebase Console > proyecto leah-87d26 > Firestore Database > Rules. Revisar que no existan otras aplicaciones que dependan de las reglas actuales. Conservar una copia de las reglas anteriores, sustituirlas por firestore.rules del SHA validado y pulsar Publicar. Nunca usar reglas abiertas de prueba.
5. Opcional: aplicar las exclusiones de índices de firestore.indexes.json para evitar indexar payload/digest que no se consultan. El archivo firebase.json no configura por sí mismo el proyecto real. No desplegar índices sobre otros usos existentes sin revisarlos.
6. Usar una cuenta Google adulta dedicada a pruebas y un navegador/perfil de navegador limpio con datos ficticios. No conectar datos reales de la niña mientras se valida. Para la segunda cuenta usar otro perfil de navegador.

## Matriz de aceptación real
- A sin cuenta: abrir LEA, jugar y comprobar persistencia tras cerrar/reabrir; no debe exigirse internet.
- A con cuenta de prueba: iniciar sesión desde Padres; verificar que no hay copias antes de dar consentimiento; habilitar respaldo, jugar y comprobar confirmación de copia y descarga JSON completa.
- A: habilitar sincronización compartida. B: iniciar sesión con la misma cuenta, habilitar respaldo y sincronización, elegir recuperar copia compartida tras revisar el conflicto inicial. Comprobar que ambos tienen mismo ID de perfil y progreso.
- Jugar sólo en A, esperar confirmación de sincronización, volver a Inicio en B conectado. Comprobar niveles, estrellas históricas, saldo, compras, dominio, sesiones, mascota, vestidor, casita, tema y ayudas; repetir B hacia A. No debe cambiar un juego activo.
- B offline: jugar con modo avión, cerrar y reabrir, recuperar internet y verificar que A recibe los avances. Probar también A y B con cambios offline simultáneos: debe aparecer conflicto, no sumar estrellas ni aplicar silenciosamente un reemplazo. Elegir una copia sólo con datos ficticios y verificar que la otra se descarga intacta.
- Probar cuenta Google distinta y usuario anónimo: no deben ver copias de A; no usar perfiles infantiles reales.
- Probar recarga en mitad de sincronización, dos pestañas, rechazo de popup, pérdida de internet, cambio de cuenta, fallo de almacenamiento local, corrupción de copia y documentos cercanos al límite. Los errores deben ser visibles y preservar la última copia válida.
- Verificar interfaz y PWA instalada en móvil y tablet Android y escritorio, sin alterar los diseños ni la navegación de las actividades.
- Registrar dispositivo, navegador, URL, SHA, cuenta de prueba sin publicar correo, pasos y resultados. No considerar terminada la conciliación automática de dos ramas divergentes.

## Criterio de publicación
No fusionar main ni desplegar a producción hasta verificar las pruebas, revisar los conflictos y obtener aprobación del propietario. Si la vista previa no está disponible, usar un entorno local autorizado para pruebas de Google, sin modificar la aplicación instalada. No prometer continuidad en segundo plano desde el chat.

## Actualización 18-12-2026
El propietario confirmó que publicó las reglas Firestore y que Google login y respaldo automático funcionan. El segundo dispositivo no mostraba avances/premios; 54f4e13c implementa correcciones con CI aprobada, pero falta prueba real. El dispositivo sin avances puede incorporarse automáticamente previa copia; conflictos divergentes conservan elección adulta. El propietario solicitó integración excepcional a main para continuar en Antigravity; no equivale a prueba de aceptación ni autoriza cambiar reglas o facturación. Prioridad actual UX; después repetir matriz de aceptación. Ver LEA_RELEVO_ANTIGRAVITY.md. No borrar datos locales.

## Actualización 21-12-2026 (Auditoría lingüística y pedagógica `es-MX`)
- **`firestore.rules` y configuración de producción sin cambios.** `DB_VERSION = 4` conservado.
- Se agregaron campos opcionales compatibles hacia atrás en `Profile` (`evidenceByDimension`, `pedagogicalMigrationVersion`) y telemetría opcional en `ItemMastery` (`distinctContextKeys`, `distinctSessionIds`, `sameContextStreak`, `evidenceQuality`).
- `canJoinSharedAutomatically` en `src/cloud/syncPolicy.ts` protege explícitamente `evidenceByDimension` (solo lo trata como vacío cuando está ausente o sin entradas).
- **Verificación automatizada en `e9f2a97`:** `src/cloud/*.test.ts` **`14/14` pass** local y `Seguridad Firebase LEA` ([50914626640](https://github.com/davidmelo95/LEA-APP/actions/runs/50914626640), emulador aislado `demo-lea-rules`) **`success`** (`53 s`).
- **Pendiente físico:** la matriz de aceptación real multidispositivo de esta guía (incluyendo `evidenceByDimension`, `dispenser` y `petPosition`) **no** se ha ejecutado todavía en hardware real.

