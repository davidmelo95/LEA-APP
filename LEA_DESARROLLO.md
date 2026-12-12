# LEA 2.0 — Registro de Desarrollo y Continuidad Técnica

Este documento registra con precisión y honestidad el estado actual de **LEA 2.0** (*Aprender a leer, escribir y contar jugando*) para que cualquier desarrollador o sesión futura de IA pueda continuar sin perder contexto ni repetir trabajo ya completado.

---

## 1. Resumen Ejecutivo del Estado Actual

- **Versión base conservada**: `juego-de-aprendizaje-exportable.html` y `documento-juego-de-aprendizaje.md` permanecen intactos en la raíz del proyecto como referencia estable y respaldo accesible desde el Panel de Padres.
- **Migración de progreso previo**: `src/storage/storage.ts` detecta y migra automáticamente `localStorage["leah_progress_v2"]` al esquema LEA 2.0 (IndexedDB + `localStorage["lea_app_db_v2"]`) de manera idempotente.
- **Aplicación LEA 2.0 operativa**: Construida en React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + `vite-plugin-pwa`, optimizada para tablets Android de 11" (horizontal y vertical), móviles y escritorio, con instalación PWA y soporte offline real.

---

## 2. Funcionalidades Implementadas (Verificadas)

### 2.1 Áreas Educativas y Mecánicas (11 áreas completas)

Se conservó estrictamente el orden de las **5 áreas originales** seguido por las **6 nuevas áreas** de LEA 2.0:

1. **Números (`numeros`)**:
   - *Cuenta y toca* (`count`): toca cada objeto temático del mundo actual con conteo secuencial en voz alta (evitando doble conteo), luego selecciona el total.
   - *Busca el número* (`findNum`): audio natural + selección del número correcto (escala 1–10 en niveles iniciales y hasta 100 en niveles avanzados).
   - *Burbujas mágicas* (`bubblesNum`): burbujas animadas con números.
2. **Sumas (`sumas`)**:
   - *Suma con dibujos* (`sumVisual`): agrupa objetos del mundo actual + signo `+` + respuesta táctil.
   - *Estrellas de suma* (`sumStars`): operaciones progresivas con apoyo visual adaptativo.
3. **Monosílabos (`mono`)**:
   - Hub conservado (`src/components/MonoSelectorHub.tsx`): botón gigante **“¡De todo un poco!”** (mezcla aleatoria), las **7 familias principales** (`M, P, S, L, T, N, D`) con los 35 clips reales en español latinoamericano, **6 familias nuevas/avanzadas** (`F, B, R, C, PL, TR`), práctica por familia, práctica de sílaba individual y 3 mecánicas (*Escucha y elige*, *Atrapa la sílaba*, *Completa la palabra*).
4. **Sílabas (`silabas`)**:
   - *Armar palabras* (`buildWord`): 27 palabras decodificables progresivas (2, 3 y 4 sílabas, conservando las 10 palabras originales con MP3 real), con retroalimentación sílaba por sílaba.
5. **Abecedario (`abc`)**:
   - Ubicado al final del bloque original en tarjeta destacada de ancho completo.
   - 27 letras completas del español (incluyendo **Ñ** de *Ñandú*) con sus 27 clips `abc_*.mp3` y 27 clips `sel_*.mp3` (“Selecciona la D de Delfín”).
   - 5 actividades: *Busca la letra*, *Toca el dibujo*, *Burbujas de letras*, *Mayúscula y minúscula* y *Explorar las 27 letras*.
6. **Restas (`restas`)**:
   - *Quita y descubre* (`subVisual`): el niño toca objetos del mundo para tacharlos/quitarlos visualmente y contar cuántos quedan.
   - *Reto de restas* (`subStars`): restas progresivas sin frustración.
7. **Escritura (`escritura`)**:
   - Lienzo interactivo con Pointer Events (`src/games/WritingTraceGame.tsx`) para dedo en tablet o ratón.
   - 4 categorías: *Trazos suaves* (líneas, olas, zigzag, círculo), *Vocales A–U*, *Números 1–5* y *Letras M, P, S, L, D, T*.
   - Puntos de inicio y guía luminosa, paleta de 5 tintas, borrador, evaluación tolerante de cobertura (`evaluateTraceCoverage`) sin castigo.
8. **Memorama (`memorama`)**:
   - 5 variantes pedagógicas (`worldObjects`, `letterPicture`, `upperLower`, `numberQuantity`, `syllablePicture`), tarjetas con volteo 3D CSS, progresión de 4 a 16 tarjetas según dificultad y narración por voz al voltear.
9. **Rompecabezas (`rompecabezas`)**:
   - 4 niveles reales: 4 piezas (2×2), 6 piezas (3×2), 9 piezas (3×3) y 12 piezas (4×3) usando las ilustraciones 2.5D de los mundos.
   - Soporte dual **tocar pieza + tocar casilla** (ideal para niños de 4–6 años) y guía fantasma activable/desactivable.
10. **Lógica (`logica`)**:
    - 3 dinámicas alternadas: *¿Dónde hay más?* (`compare`), *Completa el patrón* (`pattern`) y *Encuentra el diferente* (`oddOne`) usando los objetos del mundo activo.
11. **Cuentos Interactivos (`cuentos`)**:
    - 3 cuentos decodificables originales (`La luna y el sapo`, `El mono y el mapa`, `La sirena y la perla`), palabras tocables que se pronuncian una a una, lectura en velocidad normal y lenta (tortuga), decisiones interactivas y pregunta de comprensión ilustrada.

### 2.2 Motor de Aprendizaje Adaptativo (`src/engine/adaptive.ts`)

- 100% local, transparente y sin IA externa de pago.
- Distingue **acierto autónomo en 1.er intento** vs. **acierto asistido (con pista)** para no sobreestimar el dominio.
- Registra confusiones frecuentes por par (ej. `b↔d`, `p↔q`, `ma↔na`).
- Andamiaje progresivo sin frustración:
  - 2 errores seguidos → pista visual y hablada.
  - 3 errores seguidos → demostración amable resaltando la opción correcta.
  - Nunca hay vidas, castigos, temporizadores estresantes ni 0 estrellas (siempre 1 a 3 estrellas).
- Avance de nivel solo tras evidencia consistente (`>= 85%` autónomo, `>= 75` dominio, `>= 2` sesiones y `>= 8` intentos); refuerzo suave si baja de `60%`; etiqueta explícita **“Datos insuficientes”** cuando hay menos de 6 intentos.
- Repaso espaciado (`nextReviewAt`) y recomendaciones en el Panel de Padres (`getPracticeSuggestions`).

### 2.3 Sistema de Mundos Dinámicos Rotativos (§28)

- **8 mundos temáticos completos** (`src/data/worlds.ts` + `src/engine/worldRotation.ts`):
  - Grupo Niña: *Reino de las Sirenas*, *Palacio de Hielo*, *Bosque Encantado*, *Torre de las Luciérnagas*.
  - Grupo Niño: *Ciudad de Héroes*, *Aventura de Plataformas*, *Exploradores del Espacio*, *Mundo de Dinosaurios*.
- Rotación automática real entre actividades sin cambiar jamás a mitad de un ejercicio, rompecabezas, memorama o cuento.
- Ventana anti-repetición inmediata, balance de frecuencia, impulso ligero a favoritos, exclusiones, modo fijo y grupo personalizado.
- Cada mundo aporta su paleta, escenario multicapa, partículas ambientales, 5 objetos SVG originales (40 en total) que se usan dentro de conteo, sumas, restas, memorama y lógica, más su tesoro coleccionable propio.

### 2.4 Dirección Artística 2.5D Unificada (§29)

- 6 escenarios de fondo 2.5D ilustrados originales en estilo libro infantil cálido (`src/assets/images/world_*_bg_*.jpg`, importados en `src/art/worldBackdrops.ts`) + 2 paisajes vectoriales multicapa para *Torre de las Luciérnagas* y *Mundo de Dinosaurios* (`src/components/WorldStage.tsx`).
- 40 objetos vectoriales originales por mundo (`src/art/WorldObjectArt.tsx`), 6 acompañantes animados (*Coral, Chispa, Bit, Brisa, Astro, Dino*) con 6 accesorios desbloqueables (`src/art/CompanionArt.tsx`), e ilustraciones SVG para todas las áreas, letras y vocabulario (`src/art/EduIllustration.tsx`).
- Cero uso de emojis como sustituto principal de ilustraciones.

### 2.5 Sistema de Voz en Español Latinoamericano (`src/audio/`)

- **138 archivos MP3 reales** extraídos del archivo original `juego-de-aprendizaje-exportable.html` hacia `public/audio/femenina-natural/` (6.10 MB): 27 letras `abc_*`, 27 prompts `sel_*`, números 1–10, 35 sílabas CV (`M, P, S, L, T, N, D`), 12 sumas, 10 palabras, instrucciones, elogios y victoria.
- 4 perfiles seleccionables en Panel de Padres con prueba en vivo:
  - `femenina-natural`: **disponible con 138 MP3 reales** + respaldo TTS español para frases nuevas.
  - `masculina`, `infantil-femenina`, `infantil-masculina`: **estado reportado honestamente como respaldo español del dispositivo** (sin simular archivos MP3 inexistentes).
- Regla estricta: nunca cae en voz en inglés si `speechSynthesis` no ofrece una voz española.
- Descarga offline explícita a Cache API (`lea-voice-clips-v2`) desde el Panel de Padres con contador real `X / 138`.
- Efectos de sonido suaves generados localmente con Web Audio API (100% offline).

### 2.6 Panel de Padres, Perfiles, PWA y Persistencia

- **Puerta de Adultos (`AdultGateModal`)**: mantener presionado 1.2s o resolver suma rápida para adultos.
- **Multi-perfil**: crear, cambiar y eliminar perfiles locales con progreso y mundos independientes.
- **Respaldo JSON**: exportación descargable e importación validada (`parseBackupJson`).
- **PWA Instalable**: `vite-plugin-pwa`, Web App Manifest, 4 iconos PNG reales (`192x192`, `512x512`, `maskable 512x512`, `180x180`), `PWAInstallButton` (con guía iOS/Safari) y `OfflineIndicator`.

---

## 3. Arquitectura Actual del Proyecto

```text
/
├── LEA_ESPECIFICACION.md               # Especificación maestra descargada del repositorio
├── LEA_DESARROLLO.md                   # Este documento de continuidad
├── juego-de-aprendizaje-exportable.html# Versión original conservada intacta
├── documento-juego-de-aprendizaje.md   # Documentación original conservada
├── public/
│   ├── audio/femenina-natural/         # 138 clips MP3 reales + manifest.json
│   ├── icon.svg
│   ├── pwa-192x192.png
│   ├── pwa-512x512.png
│   ├── pwa-maskable-512x512.png
│   └── apple-touch-icon.png
├── server.js                           # Servidor Express para dist/ + /legacy
├── vite.config.ts                      # Vite + Tailwind v4 + VitePWA (base: './')
└── src/
    ├── types/lea.ts                    # Contratos TypeScript de todo el dominio
    ├── data/
    │   ├── curriculum.ts               # 27 letras, 13 familias de sílabas, 27 palabras, números 0–100
    │   ├── levels.ts                   # 11 áreas (5 originales + 6 nuevas) y 165 etapas progresivas
    │   ├── phrases.ts                  # +60 frases motivacionales en español sin repetición inmediata
    │   ├── stories.ts                  # 3 cuentos decodificables interactivos
    │   ├── strokes.ts                  # Guías de trazos + evaluador tolerante de cobertura
    │   └── worlds.ts                   # 8 mundos temáticos (paletas, objetos, recompensas, partículas)
    ├── engine/
    │   ├── adaptive.ts (+ .test.ts)    # Motor adaptativo explicable y repaso espaciado
    │   ├── worldRotation.ts (+ .test.ts)# Rotación anti-repetición y pools de mundos (§28)
    │   └── exerciseGenerator.ts (+ .test.ts)# Generadores puros para todas las mecánicas
    ├── audio/
    │   ├── voiceCatalog.ts             # Catálogo honesto de las 4 voces y set de 138 MP3
    │   └── audioEngine.ts              # Reproducción secuencial cancelable, TTS solo español, Cache API, SFX
    ├── storage/
    │   └── storage.ts (+ .test.ts)     # IndexedDB + localStorage + migración legacy + JSON backup
    ├── art/
    │   ├── worldBackdrops.ts           # Importación de fondos 2.5D generados
    │   ├── WorldObjectArt.tsx          # 40 ilustraciones SVG temáticas de mundos
    │   ├── CompanionArt.tsx            # 6 acompañantes animados + 6 accesorios
    │   └── EduIllustration.tsx         # Ilustraciones SVG de áreas, abecedario y vocabulario
    ├── components/
    │   ├── WorldStage.tsx              # Escenario multicapa + partículas suaves
    │   ├── GameHud.tsx                 # Barra fija (Inicio/Audio/Pista), banner acompañante, resultado
    │   ├── MonoSelectorHub.tsx         # Hub de Monosílabos (dado mixto + familias + chips)
    │   ├── RewardsAlbum.tsx            # Álbum de tesoros por mundo y vestuario del acompañante
    │   └── ParentPanel.tsx             # Puerta de adultos + panel completo de padres
    ├── games/
    │   ├── NumbersAndMathGames.tsx     # Conteo, buscar número, burbujas, sumas y restas
    │   ├── LiteracyGames.tsx           # Monosílabos, sílabas/palabras y 5 modos de abecedario
    │   ├── WritingTraceGame.tsx        # Trazado táctil con canvas Pointer Events
    │   ├── MemoryAndPuzzleGames.tsx    # Memorama (5 variantes) y Rompecabezas (4–12 piezas)
    │   └── LogicAndStoriesGames.tsx    # Lógica (comparar/patrón/intruso) y Cuentos interactivos
    └── pwa/
        ├── usePWAInstall.ts            # Hooks beforeinstallprompt + estado online/offline
        ├── PWAInstallButton.tsx        # Botón de instalación + guía Safari iOS
        └── OfflineIndicator.tsx        # Banner discreto cuando no hay internet
```

---

## 4. Decisiones Técnicas Relevantes

1. **Aislamiento de activos de imagen fuera de `src/data/worlds.ts`**: Las importaciones `.jpg` se aislaron en `src/art/worldBackdrops.ts` para que toda la lógica pura (`engine/`, `data/`, `storage/`) se ejecute directamente bajo `node:test` con `tsx` sin requerir cargadores de Vite.
2. **Rutas relativas (`base: './'`) en Vite y audio**: Permite desplegar sin cambios tanto en raíz (`/`) como en GitHub Pages (`/lea_app/`).
3. **Respaldo dual IndexedDB + `localStorage`**: Si el navegador restringe IndexedDB (ej. modo privado), `localStorage` conserva los datos; si está disponible, ambos se mantienen sincronizados.
4. **Honestidad de voces**: En lugar de simular 4 paquetes MP3 falsos, se extrajeron los 138 MP3 reales existentes para `femenina-natural` y se preparó la arquitectura (`basePath`, `voiceCatalog.ts`) para añadir paquetes MP3 reales de `masculina`, `infantil-femenina` e `infantil-masculina` cuando se graben o generen con voces neurales locales (p. ej. Piper / Edge-TTS offline).

---

## 5. Pruebas Realizadas y Errores Corregidos

### Errores detectados y corregidos durante el desarrollo
- **Entorno inicial sin servidor ni proyecto Vite**: Se configuró el entorno React + Vite + Tailwind v4 en el puerto 3000 y `server.js` sirviendo tanto `dist/` como el archivo legado en `/legacy` y `/juego-de-aprendizaje-exportable.html`.
- **Importación de imágenes en pruebas unitarias de Node**: Prevenido separando `worldBackdrops.ts` de `worlds.ts`.
- **Acceso al archivo legado en producción**: Se añadió la ruta `/juego-de-aprendizaje-exportable.html` en `server.js` además de `/legacy` para que el enlace del Panel de Padres funcione tanto en `vite` dev como en `node server.js`.
- **Variantes de Memorama detectadas en inspección visual**: Se corrigió el mapeo del submenú de Memorama en `src/App.tsx` para usar directamente las claves tipadas (`objetos`, `letras`, `mayus_minus`, `numero_cantidad`, `sumas`) con `satisfies MemoryVariant`, evitando que *Tesoros del mundo* cayera en la rama de sumas.
- **Insignias de inicio de trazo superpuestas en Escritura**: En `src/games/WritingTraceGame.tsx` se detectan inicios de trazo coincidentes (como los trazos 1 y 2 de la letra A) y se desplaza ligeramente la segunda insignia a lo largo de la dirección del trazo para que los números 1, 2 y 3 sean siempre legibles.

### Pruebas automatizadas ejecutadas
- **Pruebas unitarias (`npm test`)**: 4 suites (`adaptive.test.ts`, `worldRotation.test.ts`, `exerciseGenerator.test.ts`, `storage.test.ts`) — **15/15 pruebas aprobadas**.
- **Verificación de compilación y tipos**: `npm run lint` (`tsc --noEmit`) y `npm run build` (`vite build` + generación de `sw.js` y `manifest.webmanifest`).
- **Verificación visual y funcional en navegador real (Playwright)**: Recorrido en escritorio (`1440×900`) y móvil (`390×844`) validando menú principal, orden de las 5 áreas originales, conteo, rotación de mundos entre actividades, escritura, memorama, rompecabezas, abecedario, cuentos, Panel de Padres y ausencia de errores de consola o imágenes rotas.

---

## 6. Funcionalidades Pendientes y Limitaciones Honestas

1. **Grabación de paquetes MP3 para las otras 3 categorías de voz**:
   - Actualmente solo `femenina-natural` cuenta con 138 clips MP3 reales.
   - `masculina`, `infantil-femenina` e `infantil-masculina` usan voz española del dispositivo (`SpeechSynthesis`) como respaldo y requieren generar/grabar sus archivos MP3 en `public/audio/<voiceId>/` + actualizar `voiceCatalog.ts`.
   - También conviene grabar clips MP3 adicionales para: números 11–100, restas, nuevas familias de sílabas (`F, B, R, C, PL, TR`), frases motivacionales adicionales y narración de cuentos.
2. **Catálogo ampliado de mundos (8 de 30+ del §13)**:
   - Se implementaron 8 mundos completos (4 Niña + 4 Niño) con escenarios, paletas, objetos propios, recompensas y rotación completa.
   - Los 22 mundos adicionales listados como catálogo futuro en el §13 (p. ej. *Castillo de la Amistad*, *Isla Tropical*, *Selva de Animales*, *Fábrica de Robots*, *Estación de Trenes*, etc.) pueden añadirse de forma incremental registrándolos en `src/data/worlds.ts`, `src/art/worldBackdrops.ts` y `src/art/WorldObjectArt.tsx`.
3. **Fondos 2.5D rasterizados para 2 mundos**:
   - 6 mundos cuentan con fondos ilustrados 2.5D generados (`sirenas`, `hielo`, `bosque`, `heroes`, `plataformas`, `espacio`). *Torre de las Luciérnagas* y *Mundo de Dinosaurios* usan paisajes SVG multicapa originales; pueden enriquecerse con fondos rasterizados 2.5D en una siguiente iteración.
4. **Control de versiones Git**:
   - El entorno de ejecución local no incluye carpeta `.git` (no es un repositorio Git clonado), por lo que no se crearon ramas ni commits desde esta sesión. Al llevar los archivos al repositorio `davidmelo95/lea_app`, se recomienda hacerlo en una rama nueva (p. ej. `feat/lea-2.0`) antes de fusionar a `main`.
5. **Validación física en tablet Android de 11"**:
   - La app fue verificada en navegador Chromium (escritorio y móvil responsive), pero no en hardware físico Android de 11" ni con instalación PWA real desde Chrome Android.

---

## 7. Siguientes Pasos Recomendados

1. Integrar estos archivos en una rama `feat/lea-2.0` del repositorio `https://github.com/davidmelo95/lea_app` y habilitar GitHub Actions para desplegar `dist/` en GitHub Pages.
2. Generar offline (con voces neurales en español latinoamericano como Piper / Azure / Edge TTS en un script local sin costo recurrente) los paquetes MP3 para `masculina`, `infantil-femenina`, `infantil-masculina` y las palabras/números nuevos.
3. Probar la instalación PWA y el trazado con dedo en la tablet Android de 11" de Leah (en orientación horizontal y vertical, y activando modo avión tras descargar los 138 clips offline).
4. Añadir vista dedicada de **Mapa de 165 Etapas** (ya modeladas en `ADVENTURE_LEVELS` en `src/data/levels.ts`) para navegar etapa por etapa además del acceso directo por áreas.
5. Expandir progresivamente más cuentos decodificables y más mundos temáticos según los gustos de Leah.
