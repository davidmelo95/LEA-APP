# LEA 2.0 — Aprender a leer, escribir y contar jugando

Aplicación web educativa progresiva (PWA) diseñada para niños de 4 a 8 años que aún no saben leer, optimizada para tablets Android de 11", móviles y escritorio, con voz natural en español latinoamericano, motor de aprendizaje adaptativo local y mundos temáticos que rotan automáticamente entre actividades.

> La versión clásica original se conserva intacta en `juego-de-aprendizaje-exportable.html` y sigue accesible en `/juego-de-aprendizaje-exportable.html` (o `/legacy`).

## Características principales

- **11 áreas educativas**:
  - **5 áreas originales en su orden exacto**: Números, Sumas, Monosílabos, Sílabas y Abecedario (27 letras con **Ñ**).
  - **6 nuevas aventuras**: Restas, Escritura con dedo, Memorama (5 variantes), Rompecabezas (4 a 12 piezas), Lógica y Cuentos interactivos decodificables.
- **Navegación sin necesidad de leer**: instrucciones habladas al entrar, botón grande para repetir audio, pista visual amable y acompañante animado.
- **Motor adaptativo local sin frustración**: distingue aciertos autónomos de asistidos, detecta confusiones frecuentes, ofrece pista al 2.º error y demostración al 3.º, siempre recompensa con 1 a 3 estrellas.
- **Rotación dinámica de mundos**: 8 ambientaciones completas (4 grupo Niña y 4 grupo Niño) con arte 2.5D unificado, 40 objetos temáticos originales y colección de tesoros.
- **Voz en español latinoamericano**: 138 clips MP3 naturales reales (`femenina-natural`) + descarga offline en Cache API + selector de 4 perfiles de voz y respaldo estricto solo en español.
- **Panel de Padres protegido**: puerta de adultos, múltiples perfiles, métricas de dominio, configuración de voces/mundos/accesibilidad y respaldo JSON.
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

## Documentación técnica

- `LEA_ESPECIFICACION.md`: especificación maestra funcional, pedagógica y artística.
- `LEA_DESARROLLO.md`: registro detallado de lo implementado, arquitectura, pruebas, limitaciones honestas y siguientes pasos.
- `documento-juego-de-aprendizaje.md`: documentación histórica de la versión original.
