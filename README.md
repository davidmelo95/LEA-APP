# LEA 2.0 — Aprender a leer, escribir y contar jugando

Aplicación web educativa progresiva (PWA) diseñada para niños de 4 a 8 años que aún no saben leer, optimizada para tablets Android de 11", móviles y escritorio, con dos paquetes de voz natural en español latinoamericano y respaldo TTS para textos pendientes, motor de aprendizaje adaptativo local y mundos temáticos que rotan automáticamente entre sesiones.

> La versión clásica original se conserva intacta en `juego-de-aprendizaje-exportable.html` y sigue accesible en `/juego-de-aprendizaje-exportable.html` (o `/legacy`).

## Características principales

- **11 áreas educativas**:
  - **5 áreas originales en su orden exacto**: Números, Sumas, Monosílabos, Sílabas y Abecedario (27 letras con **Ñ**).
  - **6 nuevas aventuras**: Restas, Escritura con dedo, Memorama (12 variantes), Rompecabezas (2 a 36 piezas), Lógica y Cuentos interactivos decodificables.
- **Navegación sin necesidad de leer**: instrucciones habladas al entrar, botón grande para repetir audio, pista visual amable y acompañante animado.
- **Motor adaptativo local sin frustración**: distingue aciertos autónomos de asistidos, detecta confusiones frecuentes, ofrece pista al 2.º error y demostración al 3.º, siempre recompensa con 1 a 3 estrellas.
- **Rotación dinámica de mundos**: 32 mundos (15 grupo Niña y 17 grupo Niño), con 25 ambientes renovados y 50 motivos compartidos; 320 asignaciones de objetos y 320 tesoros con identificadores preservados.
- **Voz en español latinoamericano**: 1,260 MP3 originales de Muse (630 `femenina-natural` y 630 `masculina`), descarga offline y dos voces oficiales; respaldo en español para textos no grabados.
- **Panel de Padres protegido**: puerta de adultos, múltiples perfiles, métricas de dominio, configuración de voces/mundos/accesibilidad y respaldo JSON; respaldo y sincronización opcionales con Google/Firebase (prueba multidispositivo pendiente).
- **PWA instalable y offline**: Service Worker, manifest y caché local en IndexedDB + `localStorage`.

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

**Empieza por [AGENTS.md](AGENTS.md) y [LEA_ESTADO_ACTUAL.md](LEA_ESTADO_ACTUAL.md)** si eres un desarrollador o una IA que retoma LEA. Consulta [LEA_PENDIENTES.md](LEA_PENDIENTES.md) para próximos pasos y [CHANGELOG.md](CHANGELOG.md) para el historial. Las pruebas de la versión funcional y las limitaciones están en [LEA_CUMPLIMIENTO.md](LEA_CUMPLIMIENTO.md) y [LEA_AUDITORIA_CIERRE.md](LEA_AUDITORIA_CIERRE.md). Los anexos recientes de la especificación prevalecen ante contradicciones históricas.

## Documentación técnica

- `LEA_ESPECIFICACION.md`: especificación maestra funcional, pedagógica y artística.
- `LEA_DESARROLLO.md`: registro detallado de lo implementado, arquitectura, pruebas, limitaciones honestas y siguientes pasos.
- `documento-juego-de-aprendizaje.md`: documentación histórica de la versión original.

## Relevo vigente a Antigravity (18-12-2026)
Empezar por [LEA_RELEVO_ANTIGRAVITY.md](LEA_RELEVO_ANTIGRAVITY.md), además de AGENTS.md. La prioridad es corregir la responsividad real sin degradar tablet/PC. Firebase es opcional y ya está integrado en código; login y respaldo confirmados por el propietario, sincronización real pendiente. No considerar main una versión visualmente aprobada por el hecho de integrarla para el relevo.
