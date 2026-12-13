# LEA 2.0 — Registro de Desarrollo y Continuidad Técnica

Este documento registra con precisión y honestidad el estado actual de **LEA 2.0** (*Aprender a leer, escribir y contar jugando*) tras la transformación integral de experiencia de usuario, diseño responsive cero-desplazamiento, dirección artística viva, marca oficial LEA y calidad pedagógica/auditiva. Para el detalle requisito por requisito frente a `LEA_ESPECIFICACION.md`, consultar también **`LEA_CUMPLIMIENTO.md`**.

---

## 1. Resumen Ejecutivo del Estado Actual

- **Versión base y progreso conservados**: `juego-de-aprendizaje-exportable.html` y `documento-juego-de-aprendizaje.md` permanecen intactos. `src/storage/storage.ts` conserva la migración automática de `localStorage["leah_progress_v2"]`, normaliza perfiles v2→v3 e inicializa coleccionables para los **32 mundos** sin perder progreso.
- **Estado técnico**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + `vite-plugin-pwa`, 100% libre de servicios o APIs de pago recurrente, con **30/30 pruebas automatizadas aprobadas** (`npm test`), **0 errores de tipado** (`tsc --noEmit`) y **compilación de producción exitosa** (`vite build`).
- **Diseño responsive verificado en 12 resoluciones CSS**: auditoría automatizada con Playwright CLI en `320×568`, `360×640`, `390×844`, `412×915`, `640×360`, `844×390`, `768×1024`, `1024×768`, `800×1280`, `1280×800`, `1440×900` y `1920×1080` con **0px de desbordamiento vertical y horizontal (`docOverflowY: 0`, `docOverflowX: 0`)** en pantallas de juego activas y objetivos táctiles cómodos (`>= 48–64px`).

---

## 2. Transformación Integral Implementada (Revisión UX, Diseño e Interactividad)

### 2.1 Sistema Responsive Centralizado sin Desplazamiento en Juego (`src/hooks/useViewportFit.ts`, `src/index.css`, `src/components/GameHud.tsx`, `src/games/*`)

- **Bloqueo inteligente `100dvh` para juego activo (`.lea-gameplay-lock`)**: durante cualquier ejercicio (`screen === 'play'`), el escenario ajusta dinámicamente al alto y ancho exactos del viewport (respetando `env(safe-area-inset-*)`), manteniendo visibles simultáneamente: botón Regresar, botón Escuchar, botón Ayuda/Pista, instrucción completa, ilustración/escena, elementos interactivos, todas las opciones de respuesta y el indicador de progreso.
- **Reorganización por orientación (`useViewportFit`)**:
  - En modo horizontal compacto (`640×360`, `844×390`, tablets horizontales), los juegos pasan automáticamente a distribución en **2 columnas** (escena/ilustración a la izquierda, opciones o controles a la derecha).
  - En modo vertical (`320×568` a `412×915`), las tarjetas, tableros de Memorama, cuadrículas de Rompecabezas, lienzo de Escritura y abecedario paginado se dimensionan dinámicamente sin recortar botones ni exigir desplazamiento.
- Los menús largos (Inicio, Mapa de 165 niveles, Álbum de 32 mundos y 30 avatares, Panel de Padres) conservan desplazamiento natural cuando es necesario.

### 2.2 Correspondencia Exacta Palabra ↔ Ilustración (`src/art/illustrationCatalog.ts`, `src/art/EduIllustration.tsx`, `src/data/curriculum.ts`)

- **Catálogo central validado (`ILLUSTRATION_CATALOG`)**: registra de forma explícita todas las claves educativas con etiquetas y categorías semánticas.
- **Eliminación total del respaldo silencioso de estrella amarilla**: `EduIllustration.tsx` renderiza ilustraciones vectoriales 2.5D dedicadas para todas las claves registradas (`RENDERED_ILLUSTRATION_KEYS`) y ya no sustituye ninguna palabra faltante por una estrella genérica.
- **Corrección integral de desajustes semánticos**: palabras y ejemplos silábicos como *masa*, *muñeca*, *pelo*, *gusano*, *puma*, *pipa*, *pomo*, *loma*, *sala*, *peso*, *tuna*, *lana*, *nudo*, *moneda*, *lata*, *tela*, *moto*, *tapa*, *vela*, *elote*, *mesa*, *sapo*, *mapa*, *luna* y *sopa* cuentan ahora con ilustraciones exclusivas verificadas por prueba unitaria (`src/art/illustrationCatalog.test.ts`).

### 2.3 Escenarios Vivos de 6 Capas, Jardín de las Hadas y 32 Mundos (`src/data/worlds.ts`, `src/art/worldBackdrops.ts`, `src/components/WorldStage.tsx`, `src/components/WorldInteractiveProps.tsx`)

- **32 mundos originales completos** (14 de Fantasía/Niña + 18 de Aventura/Niño), incluyendo explícitamente el mundo obligatorio **Jardín de las Hadas (`hadas`)** con fondos 2.5D originales en formato horizontal (`16:9`) y vertical (`9:16`), hadas voladoras, flores mágicas, varitas y polvo luminoso.
- **Fondos 2.5D orientados a pantalla en los 32 mundos**: `worldBackdrops.ts` asigna ilustraciones panorámicas (16:9) y verticales (9:16) a todo el catálogo según `sceneFamily`, evitando fondos planos sin ilustración.
- **Elementos escénicos interactivos visibles en celulares, tablets y escritorio**: se eliminó `hidden xl:block` en `WorldInteractiveProps.tsx`; los objetos temáticos tocables aparecen en los laterales de forma no intrusiva y disparan efectos visuales temáticos y sonidos suaves.
- **Motor centralizado de efectos GPU (`src/engine/effectsBus.ts`, `src/components/EffectsLayer.tsx`)**: emite destellos, burbujas, pétalos, nieve, polvo de hadas y chispas desde las coordenadas exactas `(x, y)` de cada toque, respetando `reducedMotion` y limitando partículas activas para mantener fluidez.

### 2.4 Rediseño Táctil e Interactivo de Juegos y Cero Repeticiones por Sesión (`src/engine/sessionDeduplicator.ts`, `src/games/*`)

- **Deduplicación de sesión completa (`SessionHistory`) + bloqueo de ronda**: las rondas se fijan por sesión para impedir que una actualización del motor adaptativo regenere o repita preguntas dentro de la misma partida (verificado en 50 sesiones simuladas en `sessionDeduplicator.test.ts`).
- **Mecánicas táctiles renovadas**:
  - **Conteo interactivo**: cada objeto del mundo reacciona al toque con salto, número flotante, partículas temáticas y voz.
  - **Sumas con reunión visual** y **Restas con salida animada** (los objetos restados se desvanecen/vuelan suavemente).
  - **Sílabas y palabras**: fichas con encaje animado (`lea-snap`) y retroalimentación inmediata.
  - **Escritura táctil**: lienzo fluido adaptado al contenedor, flechas direccionales de trazo, chispa al avanzar sobre puntos guía y paleta lateral en modo horizontal.
  - **Memorama y Rompecabezas**: cuadrículas dinámicas sin desplazamiento, giro 3D limpio y encaje animado de piezas.

### 2.5 Logotipo Oficial LEA, Iconos PWA y 30 Avatares Animados (`src/art/LeaLogo.tsx`, `src/art/CompanionArt.tsx`, `public/icon.svg`, `public/pwa-*.png`)

- **Marca oficial LEA (`LeaLogo.tsx`)**: emblema original de libro abierto mágico, estrella sonriente, arco de luz y tipografía infantil multicolor en variantes `main`, `compact` e `icon`, integrado en la cabecera principal y regenerado como icono SVG y PNG oficial de la PWA (`pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`, `apple-touch-icon.png`).
- **30 avatares originales animados (`CompanionArt.tsx`)**: 30 personajes distintos organizados en 4 categorías (*Fantasía*, *Animales*, *Héroes*, *Exploradores*), con **8 expresiones emocionales** (`idle`, `happy`, `surprised`, `curious`, `thinking`, `celebrate`, `encourage`, `rest`) y **10 accesorios desbloqueables con estrellas** (`flor`, `medalla`, `lentes`, `sombrero`, `capa`, `corona`, `alas`, `varita`, `mochila`, `casco`).

### 2.6 Audio Estricto en Español Latinoamericano (`src/audio/audioEngine.ts`, `src/audio/audioCatalog.ts`, `src/components/ParentPanel.tsx`)

- **Espera real de voces (`voiceschanged`) y bloqueo estricto de inglés**: `selectStrictSpanishVoice` únicamente elige voces `es-*` (priorizando `es-MX` y español latinoamericano) y **nunca** cae a una voz en inglés si el dispositivo carece de TTS en español.
- **Normalización fonética natural**: convierte sílabas y letras aisladas (`MA`→`ma`, `Ñ`→`eñe`, `M`→`eme`) y operadores matemáticos (`+`, `−`, `×`, `=`) antes de hablar.
- **Aviso honesto en Panel de Padres**: cuando el navegador/dispositivo no dispone de voz española instalada, `ParentPanel.tsx` muestra una alerta clara explicando que el inglés permanece bloqueado y los 138 clips MP3 en español siguen activos.
- **Catálogo enriquecido (`audioCatalog.ts`)**: cada entrada incluye `voiceId`, `contentType`, `expectedPronunciation`, `visibleText`, `spokenText` y `status`.

---

## 3. Pruebas Ejecutadas y Verificación Real

- **Pruebas unitarias (`npm test`)**: **30/30 pruebas aprobadas** en 6 archivos (`adaptive.test.ts`, `exerciseGenerator.test.ts`, `worldRotation.test.ts`, `storage.test.ts`, `illustrationCatalog.test.ts`, `sessionDeduplicator.test.ts`).
- **Compilación y tipado**: `tsc --noEmit` (0 errores) y `vite build` exitoso.
- **Auditoría real en navegador (Playwright CLI sobre Chromium headless)**:
  - **12/12 resoluciones CSS objetivo** verificadas en juego activo (`320×568` hasta `1920×1080`) con `docOverflowY: 0`, `docOverflowX: 0`, `hudOk: true`, `answersClipped: 0`, `visibleProps: 2`, `avatars: 30`, `worlds: 32` y `0 errores de consola`.
  - **6 familias de juego** (`count`, `buildWord`, `memorama`, `puzzle`, `writing`, `logic`) verificadas tanto en vertical (`360×640`) como en horizontal (`640×360`) con `0px` de desbordamiento y capturas inspeccionadas visualmente.
  - *Nota honesta*: estas comprobaciones se realizaron mediante emulación de viewports en Chromium headless; la validación táctil en tablet Android física de 11" y celulares físicos queda pendiente de prueba presencial.

---

## 4. Limitaciones Honestas y Siguientes Pasos

1. **Paquetes de audio MP3 pendientes (`public/audio/pending-audio-report.json`)**:
   - Catálogo actual para **Mujer (`femenina-natural`)**: **631 clips totales**, **144 entradas cubiertas** por los 138 MP3 físicos reutilizados (marcados `grabado_por_auditar`) y **487 clips pendientes (77%)**, además de los lotes completos de **Hombre**, **Niña** y **Niño**.
   - Ejecutar `node scripts/generate-audio-pack.mjs --engine=edge-tts --voice=femenina-natural` (o `--engine=piper`) en un equipo local para completar los MP3 sin costo recurrente y auditarlos al oído.
2. **Fondos 2.5D dedicados por mundo**:
   - Los 32 mundos ya muestran fondos 2.5D ilustrados adaptados a orientación vertical y horizontal, combinando 12 pinturas originales (incluyendo *Jardín de las Hadas*, *Sirenas*, *Hielo*, *Bosque*, *Espacio*, *Héroes* y *Plataformas*) con paletas y paisajes animados únicos por mundo; en futuras fases pueden añadirse pinturas individuales exclusivas para los mundos restantes que comparten familia escénica.
3. **Pruebas presenciales y control de versiones**:
   - Probar en celulares físicos y tablet Android física de 11" (trazado táctil con dedo, instalación PWA, modo avión y audición con Leah).
   - Integrar los archivos en una rama dentro de `https://github.com/davidmelo95/LEA-APP` (este entorno no tiene directorio `.git`).
