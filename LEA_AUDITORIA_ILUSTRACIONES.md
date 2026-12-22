# LEA — Auditoría Semántica Visual e Iconográfica (Fase 6: `F6.1`–`F6.6`)

> **Fecha:** 2026-12-20
> **Rama:** `feat/auditoria-linguistica-pedagogica`
> **Alcance:** inspección estructural de **628** ilustraciones educativas + inspección visual real en Chromium (`/usr/bin/google-chrome`) de las **9** hojas de vocabulario (`vocabulario-01..09.html`), las **8** hojas de motivos/mundos (`motivos-01..08.html`, **32** mundos / **320** actividades / **320** tesoros), **`fase6-after-34.png`** y **`fase6-pairs-compare.png`**.
> **Módulo creado:** [src/art/EsMxVisualArt.tsx](src/art/EsMxVisualArt.tsx) (**34** SVGs artesanales en estilo pastel orgánico, `viewBox="0 0 64 64"`).
> **Estándar rector:** [LEA_ESTANDAR_LINGUISTICO_ES_MX.md](LEA_ESTANDAR_LINGUISTICO_ES_MX.md), [LEA_PLAN_MAESTRO_PEDAGOGICO.md](LEA_PLAN_MAESTRO_PEDAGOGICO.md) (`v2.1`) y Anexo R (preservación estricta de los 7 archivos bloqueados por SHA-1 en [src/engine/mobileUX.test.ts](src/engine/mobileUX.test.ts#L10-L25)).

---

## 1. Resumen cuantitativo y metodología

| Indicador | Valor real verificado |
|---|---|
| Vocabulario único auditado (`vocabulary`) | **617** |
| Palabras decodificables (`decodable`) | **500** |
| Claves educativas renderizadas (`educationalKeys`) | **628** (`missing: []`, `0` fallbacks) |
| Clones exactos / recoloreados entre las 628 SVGs | **0** / **0** |
| Mundos auditados (`worlds`) | **32** (`worldMissing: []`, `320` ranuras de actividad, `320` tesoros) |
| Brechas diagnósticas en escenarios aprobados | `actorGaps: ["pez"]` (`Reino de las Sirenas`, preservado por Anexo R / SHA-1) |
| SVGs nuevos o rediseñados en [EsMxVisualArt.tsx](src/art/EsMxVisualArt.tsx) | **34** (`10` nuevos §40 + `4` correcciones semánticas + `3` refinamientos + `17` mejoras activas) |
| Reúsos verificados de `PENDING_ES_MX_REPLACEMENTS` | **21** (total `34/34` reemplazos/refuerzos con arte válido registrado) |
| Letras del abecedario verificadas (`ALPHABET`) | **27/27** (actualizado `zapato` para `Z`) |
| Cuarentena §40 de claves nuevas sin MP3 de Muse | **10/10** excluidas de `isArtKeyActiveForChild`, `UNIQUE_IMAGE_GALLERY` (`472`) y `EXPANDED_CLASSIFY_GROUPS` |

**Metodología:**
1. Auditoría estructural automatizada sobre los 628 SVGs (duplicados exactos, clones recoloreados, pares cercanos por Jaccard, presencia de `<path>`, conteo de primitivas y límites `viewBox`).
2. Renderizado real en Chromium (`/usr/bin/google-chrome` vía Playwright) e inspección visual humana-asistida de `vocabulario-01..09.html` (antes), `motivos-01..08.html` (32 mundos completos), `fase6-after-34.png`, `fase6-pairs-compare.png` y `after-vocabulario-02/04/06/08.png` (después).
3. Segunda pasada de pulido sobre **`nudo`** (cuerda trenzada asimétrica con cruce arriba/abajo claro) y **`trapo`** (paño de cocina doblado a cuadros menta con dobladillo cosido y trabilla), re-renderizada e inspeccionada.

---

## 2. Resultados por lote (`F6.1`–`F6.5`)

- **`F6.1` (`vocabulario-01..03.html`):** detectados y corregidos `brazo` (mancha amorfa → brazo flexionado con manga), `brocha` (aspecto de perfume → brocha con cerdas azul cielo), `codo` (búmeran → brazo doblado con halo y flecha lavanda), `cometa` (papalote → cometa celeste), `copa` (trofeo dorado → copa de cristal con pie), `dulce` (gemelo de `caramelo` → paleta en espiral), `elfo` (casi idéntico a `duende` → elfo rubio con diadema de hojas y túnica lila) y `bano_vocab` (contraste muy bajo → baño limpio con espejo, lavabo e inodoro).
- **`F6.2` (`vocabulario-04..06.html`):** detectados y corregidos `lima` (slice verde oscuro → lima dulce mexicana amarillo-verdosa con ápice y rodaja pálida), `limon` (limón amarillo europeo → limón verde mexicano redondo con mitad jugosa y hoja), `miel` (frasco simple ambiguo → frasco con tapita de tela, panal, gota y palito mielero), `mesita` (gemela de `mesa` → mesita auxiliar con cajón y lámpara), `ninita_vocab` (gemela de `nina_vocab` → niñita pequeña con moñitos y mameluco), `nudo` (aspecto de moño/caramelo → cuerda trenzada con nudo simple), `pipa` (evocaba pipa de tabaco → pipa de juguete pastel con burbujas), `polo` (`refineInFase6` para `playera` → playera infantil cuello redondo sin botones), `pote` (`refineInFase6` para `frasco` → frasco de vidrio transparente con tapa), `puno_vocab` (parecía palma abierta → puño cerrado frontal) y `quema` (`refineInFase6` para `fogata` → fogata cálida con troncos cruzados y piedras). Verificado explícitamente **`papalote`** (`vocabulario-06`): representa claramente el juguete volador y ya no colisiona con `cometa`. Verificado **`enchufe`/`clavija`** (`vocabulario-03`, reusado por `clavija`): clavija eléctrica de dos patas clara.
- **`F6.3` (`vocabulario-07..09.html`):** detectados y corregidos `sueter` (dibujaba manga corta → suéter tejido de manga larga con puños y pretina), `tela` (cuadro rosa tipo dado → rollo cilíndrico de tela estampada desplegándose), `traje` (trapecio azul → saco infantil con solapas, camisa crema y moño coral), `trapo` (diamante verde → trapo doblado a cuadros menta con dobladillo) y `zapato` (silueta rígida azul → tenis infantil orgánico con puntera crema y agujetas). En `vocabulario-09.html`, los 10 iconos de área (`numeros`, `mono_sil`, `silabas`, `abc`, `escritura`, `memorama`, `logica`, etc.) están diseñados para tarjetas de color del Hub (sus marcos blancos desaparecen sobre fondo blanco de hoja de contacto, lo cual es esperado).
- **`F6.4` (`ALPHABET` 27/27 + `PENDING_ES_MX_REPLACEMENTS` 34/34):**
  - Las **27 letras** de `ALPHABET` tienen ilustración clara e inequívoca; únicamente **`Z: zapato`** requería mejora visual (aplicada en `EsMxVisualArt.tsx`).
  - Las **34 entradas** de `PENDING_ES_MX_REPLACEMENTS` (`10` nuevas + `3` refinadas + `21` reutilizadas) tienen `ILLUSTRATION_CATALOG[artKey].available === true`, `RENDERED_ILLUSTRATION_KEYS.has(artKey) === true` y `data-art-valid="true"`.
  - Las **10 claves nuevas** permanecen estrictamente en cuarentena (§40) mediante `PENDING_ES_MX_NEW_ART_KEYS` en [src/data/vocabularyPolicy.ts](src/data/vocabularyPolicy.ts) hasta que Fase 8 integre sus grabaciones Muse.
- **`F6.5` (`motivos-01..08.html`, 32 mundos):**
  - Inspeccionadas visualmente las **8 hojas completas** (`32` terrenos orgánicos, `320` ranuras de actividades y `320` tesoros): **`worldMissing: []`**, sin fallbacks ni corrupción gráfica.
  - **Diagnóstico honesto de `actorGaps: ["pez"]`:** en `Reino de las Sirenas` (`motivos-01`), `ACTORS.sirenas` incluye `pez` como actor ambiental flotante (con SVG válido `hasWorldObjectArt('pez') === true`), mientras `WORLDS.sirenas.objects` usa `pezRayado` y `pezGlobo` (10 motivos aprobados `a3a5891`). Se preserva sin alterar escenarios conforme a Anexo R y los 7 hashes SHA-1 de [src/engine/mobileUX.test.ts](src/engine/mobileUX.test.ts#L10-L25).
  - **Hallazgos textuales informativos dentro de archivos bloqueados por SHA-1 (NO modificados):**
    - `Mundo de Juguetes` (`motivos-07`, `cometaJuguete` / `juguetes_r3`): muestra la etiqueta `"Cometa"` sobre un dibujo de papalote; en futura iteración autorizada conviene cambiar el texto visible a `"Papalote"` (`es-MX`) sin alterar el ID `juguetes_r3`.
    - Etiquetas menores con mayúscula/tilde por pulir cuando se autorice tocar `worldMotifs.ts`/`rewardsCatalog.ts`: `"zapato Cristal"` (`baile`), `"pocion"`/`"Pocion"` (`monstruos_r6`), `"Camion"` (`construccion_r4`), `"Banderin"`, `"Brujula"` (`estrellasGuardianes_r7`).

---

## 3. Tabla de los 34 SVGs creados, corregidos y mejorados (`EsMxVisualArt.tsx`)

| # | `artKey` | Palabra | Tipo | Problema anterior / brief | Intervención aplicada | Estado §40 |
|---|---|---|---|---|---|---|
| 1 | `ruleta` | ruleta | Nueva (`rulo`) | Sin arte previo | Ruleta giratoria pastel con flecha y base | Cuarentena hasta Fase 8 |
| 2 | `ocho_vocab` | ocho | Nueva (`chopo`) | Sin arte previo | Numeral `8` pastel con 8 puntitos contables | Cuarentena hasta Fase 8 |
| 3 | `pavo` | pavo | Nueva (`voluta`) | Sin arte previo | Pavo (guajolote) amigable con abanico pastel | Cuarentena hasta Fase 8 |
| 4 | `guerrero` | guerrero | Nueva (`guedeja`) | Sin arte previo | Guerrero infantil con casco y escudo de estrella | Cuarentena hasta Fase 8 |
| 5 | `menique` | meñique | Nueva (`canita_popote`) | Sin arte previo | Mano abierta resaltando el dedo meñique con flecha | Cuarentena hasta Fase 8 |
| 6 | `lechuga` | lechuga | Nueva (refuerzo) | Sin arte previo | Lechuga verde claro de hojas rizadas en capas | Cuarentena hasta Fase 8 |
| 7 | `ninera` | niñera | Nueva (refuerzo) | Sin arte previo | Persona joven leyendo un cuento a una niña/bebé | Cuarentena hasta Fase 8 |
| 8 | `noche` | noche | Nueva (refuerzo) | Sin arte previo | Cielo nocturno pastel con luna, estrellas y nubes | Cuarentena hasta Fase 8 |
| 9 | `bicho` | bicho | Nueva (refuerzo) | Sin arte previo | Catarina simpática pastel sobre una hoja | Cuarentena hasta Fase 8 |
| 10 | `feliz` | feliz | Nueva (refuerzo) | Sin arte previo | Carita infantil sonriente con mejillas rosadas | Cuarentena hasta Fase 8 |
| 11 | `cometa` | cometa | Semántica obligatoria | Dibujaba papalote (colisión con `papalote`) | Cometa celeste luminoso con cola de estrellas (`category: 'naturaleza'`) | Activo |
| 12 | `copa` | copa | Semántica obligatoria | Dibujaba trofeo (duplicaba `trofeo_vocab` y contradecía `"lava/seca la copa"`) | Copa de cristal transparente con pie y brillo | Activo |
| 13 | `lima` | lima | Semántica obligatoria | Rodaja verde oscura (= limón en México) | Lima dulce mexicana amarillo-verdosa con ápice y rodaja pálida | Activo |
| 14 | `limon` | limón | Semántica obligatoria | Limón amarillo europeo | Limón verde mexicano redondo con mitad jugosa y hoja | Activo |
| 15 | `pote` | pote / *frasco* | Refinada (`refineInFase6`) | Cubeta morada con dos asas | Frasco de vidrio transparente con tapa dorada y etiqueta | Activo (y listo para `frasco` en F8) |
| 16 | `polo` | polo / *playera* | Refinada (`refineInFase6`) | Polo con cuello camisero y botón | Playera infantil de cuello redondo con franja y estrella | Activo (y listo para `playera` en F8) |
| 17 | `quema` | quema / *fogata* | Refinada (`refineInFase6`) | Flama plana y pálida | Fogata cálida con troncos cruzados, piedras y llamas en capas | Activo (y listo para `fogata` en F8) |
| 18 | `brazo` | brazo | Mejora activa | Forma naranja poco reconocible | Brazo infantil flexionado con manga y mano cerrada | Activo |
| 19 | `brocha` | brocha | Mejora activa | Parecía frasco de perfume | Brocha de madera con casquillo plateado y pintura azul | Activo |
| 20 | `codo` | codo | Mejora activa | V beige tipo búmeran | Brazo doblado en L con halo y flecha lavanda en el codo | Activo |
| 21 | `dulce` | dulce | Mejora activa | Idéntico a `caramelo` | Paleta de caramelo en espiral sobre palito | Activo |
| 22 | `elfo` | elfo | Mejora activa | Casi igual a `duende` | Elfo con cabello claro, diadema de hojas y túnica lila | Activo |
| 23 | `ninita_vocab` | niñita | Mejora activa | Gemela de `nina_vocab` | Niñita pequeña con moñitos rosas y mameluco con estrella | Activo |
| 24 | `mesita` | mesita | Mejora activa | Gemela de `mesa` | Mesita auxiliar con cajón y lamparita pastel | Activo |
| 25 | `nudo` | nudo | Mejora activa | Parecía moño/caramelo | Cuerda trenzada con nudo simple asimétrico (2 pasadas) | Activo |
| 26 | `puno_vocab` | puño | Mejora activa | Parecía mano abierta/garra | Puño cerrado frontal con 4 dedos doblados y pulgar cruzado | Activo |
| 27 | `pipa` | pipa | Mejora activa | Recordaba a pipa de fumar | Pipa de juguete pastel con burbujas iridiscentes | Activo |
| 28 | `sueter` | suéter | Mejora activa | Dibujaba manga corta | Suéter tejido azul cielo de manga larga con puños y pretina | Activo |
| 29 | `tela` | tela | Mejora activa | Cuadrado rosa tipo dado | Rollo cilíndrico de tela estampada desplegándose | Activo |
| 30 | `traje` | traje | Mejora activa | Trapecio azul ambiguo | Saco infantil con solapas, camisa crema y moño coral | Activo |
| 31 | `trapo` | trapo | Mejora activa | Diamante verde / bulto | Trapo de cocina doblado a cuadros menta con dobladillo (2 pasadas) | Activo |
| 32 | `zapato` | zapato (`ALPHABET Z`) | Mejora activa | Silueta rígida plana | Tenis/zapato infantil orgánico azul con puntera crema y agujetas | Activo |
| 33 | `bano_vocab` | baño | Mejora activa | Contraste excesivamente pálido | Baño infantil legible con azulejos, espejo, lavabo e inodoro | Activo |
| 34 | `miel` | miel | Mejora activa | Frasco naranja ambiguo | Frasco de miel con tapa de tela, panal, gota y palito mielero | Activo |

---

## 4. Las 21 entradas de `PENDING_ES_MX_REPLACEMENTS` con arte existente verificado

| Nuevo ID | Palabra `es-MX` | Sustituye a | `artKey` reutilizada | Categoría |
|---|---|---|---|---|
| `ajonjoli` | ajonjolí | `sesamo` | `sesamo` | Alimentos cotidianos |
| `refresco` | refresco | `soda` | `soda` | Alimentos cotidianos |
| `refrigerador` | refrigerador | `nevera` | `nevera` | Casa y habitaciones |
| `chupon` | chupón | `chupete` | `chupete` | Objetos de uso diario |
| `clavija` | clavija | `enchufe` | `enchufe` | Casa y habitaciones |
| `carro` | carro | `coche` | `coche` | Transporte |
| `chamarra` | chamarra | `chaqueta` | `chaqueta` | Ropa |
| `trapeador` | trapeador | `mopa` | `mopa` | Casa y habitaciones |
| `crema` | crema | `nata` | `nata` | Alimentos cotidianos |
| `licuado` | licuado | `batido` | `batido` | Alimentos cotidianos |
| `pantufla` | pantufla | `babucha` | `babucha` | Ropa |
| `hongo` | hongo | `seta` | `seta` | Naturaleza |
| `gis` | gis | `tiza` | `tiza` | Útiles escolares |
| `chicharo` | chícharo | `guisante` | `guisante` | Frutas y verduras |
| `perilla` | perilla | `pomo` | `pomo` | Casa y habitaciones |
| `costal` | costal | `saco` | `saco` | Objetos de uso diario |
| `plumilla` | plumilla | `púa` | `púa` | Objetos de uso diario |
| `silbato` | silbato | `pito` | `pito` | Deportes |
| `enojo` | enojo | `enfado` | `enfado` | Emociones |
| `farmacia` | farmacia | `botica` | `botica` | Objetos de uso diario |
| `resbaladilla` | resbaladilla | `tobogan` | `tobogan` | Juguetes |

---

## 5. Limitaciones honestas y pendientes

1. **Aprobación estética física:** las capturas generadas e inspeccionadas en Chromium en esta VM (`fase6-after-34.png`, `fase6-pairs-compare.png`, `after-vocabulario-02/04/06/08.png`, `motivos-01..08.png`) verifican geometría, estilo y diferenciación semántica, pero **no sustituyen la revisión estética humana del propietario en celular y tablet Android reales**.
2. **Cuarentena §40:** las 10 ilustraciones nuevas (`ruleta`, `ocho_vocab`, `pavo`, `guerrero`, `menique`, `lechuga`, `ninera`, `noche`, `bicho`, `feliz`) no se activan en juegos hasta **Fase 8** (entrega e integración de grabaciones Muse).
3. **Etiquetas en archivos bloqueados por SHA-1:** `cometaJuguete` (`"Cometa"` → `"Papalote"`) y tildes/mayúsculas menores en `worldMotifs.ts`/`rewardsCatalog.ts` quedan registradas sin modificar por respeto a Anexo R y `mobileUX.test.ts`.
4. **Siguiente puerta:** **Fase 7 (`F7.1`–`F7.5`)** — separación de evidencias adaptativas, migraciones idempotentes y compatibilidad offline/respaldos/Firebase.
