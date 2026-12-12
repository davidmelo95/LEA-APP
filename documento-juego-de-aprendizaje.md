# Juego de aprendizaje — Documento del proyecto

Documento para entregar a cualquier otra IA o persona que continúe el proyecto. Describe qué es la app, qué ya tiene, qué reglas no se deben romper y qué falta para convertirla en una app muy completa para aprender a leer y contar.

## Para quién es y qué debe lograr

La app es para Leah, una niña de 6 años que **aún no sabe leer**. Está pensada para usarse en su tablet, con sesiones cortas y sin ayuda constante de un adulto.

Objetivos de aprendizaje:

- Aprender a leer empezando por lo más sencillo: sonidos de letras, monosílabos y sílabas.
- Aprender a contar y a sumar con cantidades pequeñas y apoyo visual.
- Reconocer el abecedario completo relacionando cada letra con una palabra y un dibujo.

Regla que lo condiciona todo: **Leah no puede depender de ningún texto para usar la app.** Si una instrucción solo está escrita, para ella no existe. Todo debe entenderse por audio, dibujos, colores y botones grandes.

## Estado actual de la app

El menú principal se titula «¡A jugar y aprender!» y muestra, en este orden:

1. Números
2. Sumas
3. Monosílabos
4. Sílabas
5. Abecedario, hasta abajo

Cada mundo funciona en rondas cortas de 6 actividades. Al terminar, la app muestra un resultado con estrellas y guarda el progreso, que se ve desde el menú.

Ya están definidos o implementados:

- Monosílabos en dos modos: aleatorio mezclado y práctica por familia o por sílaba en particular.
- Abecedario completo en pantalla, cada letra con su dibujo y su palabra, y el juego de buscar la letra que se pide por audio.
- Conteo en voz alta número por número en el juego de contar objetos.
- Instrucciones habladas y sonido al tocar números, letras y sílabas.

La versión exportable es un archivo único pensado para abrirse en la tablet y para que otra IA lo siga modificando. El progreso guardado en la nube de la versión anterior de Muse no se traslada a esa versión exportable; en el archivo, el progreso debe guardarse en el propio dispositivo.

## Reglas de diseño que no se deben romper

### La voz es lo más importante

- La voz principal debe sonar **muy natural, en español, cálida y clara, como una maestra hablando con una niña**. La voz robotizada del dispositivo no sirve como voz principal: fue rechazada expresamente.
- La solución preferida es usar audios con voz natural pregrabada o generada con un servicio de voz natural, guardados como archivos de audio o integrados en el proyecto, con un texto alternativo solo como respaldo.
- Si se usa síntesis de voz del navegador como respaldo, hay que elegir la mejor voz en español disponible, bajar un poco la velocidad y probar en la tablet real, porque cada dispositivo suena distinto.
- Ninguna actividad puede depender solo de la síntesis del dispositivo si eso devuelve una voz robotizada e incomprensible para una niña de 6 años.

### Todo se escucha

- Toda instrucción se dice en voz alta al entrar a cada pantalla y se puede repetir con un botón grande de escuchar, visible y con icono de bocina.
- Al tocar un número, se escucha ese número: «uno», «dos», «tres»…
- Al tocar una letra, se escucha su nombre y su sonido, con su palabra: «de, D de Delfín».
- Al tocar una sílaba o monosílabo, se escucha tal cual: «ma», «pe», «mu»…
- Al acertar y al fallar también hay respuesta hablada, amable y breve. Fallar nunca debe sonar a regaño.

### Navegación sin lectura

- Botones enormes, con dibujo o icono grande además del texto. El texto es para el adulto, no para Leah.
- Una sola acción principal por pantalla. Nada de menús largos ni ajustes visibles para la niña.
- Botón de inicio y botón de repetir audio siempre en el mismo lugar.
- Nada de anuncios, compras, enlaces externos ni pantallas de registro dentro del área de juego.

### Muy dinámico e interactivo

Las burbujas son solo una de las interacciones. La app debe rotar formatos para que no se vuelva repetitiva:

- Reventar burbujas flotantes con la respuesta.
- Tocar objetos uno por uno para contarlos.
- Atrapar estrellas que caen y evitar las rocas.
- Arrastrar o tocar sílabas en orden para armar palabras.
- Completar la palabra a la que le falta una sílaba.
- Buscar un elemento escondido entre varios dibujos.
- Confeti, sonidos alegres y una celebración al completar las 6 rondas.

## Contenidos y juegos por sección

### Números

Objetivo: contar del 1 al 10, reconocer el número escrito y relacionarlo con la cantidad.

Juegos:

- **¿Cuántas cosas hay?** Aparece un grupo de dibujos iguales. Leah los toca uno por uno y **cada toque dice el número en voz alta**: «uno, dos, tres…». Al final, la pregunta se repite en audio y elige el total entre 3 opciones grandes. Este punto es obligatorio: en una versión anterior el conteo no reproducía el número y eso hay que corregirlo siempre.
- **Revienta el número.** Burbujas flotantes con números; el audio pide uno y Leah revienta el correcto.
- **Toca el número que escuchas.** Se escucha un número y se elige entre 3 opciones.

Contenido: números del 1 al 10, con dibujos contables y variados (frutas, estrellas, peces, flores, burbujas).

### Sumas

Objetivo: sumar cantidades pequeñas viendo los objetos, sin símbolos abstractos al principio.

Juegos:

- **Suma con dibujos.** Dos grupos de dibujos, por ejemplo 2 + 3, con el audio: «dos más tres, ¿cuánto es?». Leah puede tocar todos los dibujos para contarlos, cada toque con su número en voz alta, y luego elige el resultado entre 3 opciones.
- **Atrapa la respuesta.** Caen estrellas con números y hay que atrapar la que trae el resultado, evitando las rocas.

Contenido: sumas con resultado hasta 10. Subir la dificultad solo cuando el nivel anterior se domine.

### Monosílabos

Es la sección principal para aprender a leer. Trabaja monosílabos sencillos, directos y sin combinaciones difíciles.

Familias actuales, cada una con sus cinco vocales:

| Familia | Monosílabos |
| --- | --- |
| M | ma, me, mi, mo, mu |
| P | pa, pe, pi, po, pu |
| S | sa, se, si, so, su |
| T | ta, te, ti, to, tu |
| L | la, le, li, lo, lu |
| N | na, ne, ni, no, nu |
| D | da, de, di, do, du |

Cada monosílabo lleva una palabra corta y conocida y un dibujo. Ejemplos de referencia: «ma» de mamá, «me» de mesa, «mi» de miel, «mo» de mono, «mu» de mula; «pa» de papá, «pe» de perro, «pi» de piña, «po» de pollo, «pu» de puerta. Al crear palabras nuevas hay que mantener el mismo criterio: palabras reales, cortas, que una niña de 6 años conozca y que se puedan dibujar.

Dos modos de juego, ambos obligatorios:

- **Aleatorio, «¡De todo un poco!»:** mezcla monosílabos de todas las familias, igual que las demás secciones mezclan su contenido.
- **Por elección:** una pantalla previa, guiada por audio e iconos, permite practicar una familia completa (por ejemplo, solo la M) o un monosílabo en particular (por ejemplo, solo «ma»).

Tipos de juego que rotan dentro de la sección:

- Escuchar un monosílabo y tocar el correcto entre 3 opciones.
- Reventar la burbuja que trae el monosílabo que se pidió en audio.
- Completar la palabra: se muestra el dibujo y la palabra con un hueco, y Leah elige la sílaba que falta.
- Tocar cada monosílabo de una familia en orden y escucharlo, como exploración libre antes de jugar.

### Sílabas

Objetivo: pasar del monosílabo suelto a armar y reconocer palabras cortas completas.

Juegos:

- **Arma la palabra.** Se escucha la palabra y se ve el dibujo; Leah toca las sílabas en el orden correcto, por ejemplo «ma» + «má».
- **¿Qué sílaba falta?** Palabra con un hueco al principio o al final y 3 opciones para completarla.
- **Encuentra la sílaba.** El audio pide una sílaba dentro de una palabra y Leah la toca.

Contenido: palabras cortas de dos sílabas formadas con las familias de Monosílabos, para reutilizar lo ya aprendido en lugar de introducir sonidos nuevos de golpe.

### Abecedario

Va **abajo de todas las demás secciones** en el menú. Es la sección más fácil y más explorable, no la más exigente.

Pantalla principal: **todo el abecedario en pantalla**, cada letra en su tarjeta grande con:

- La letra en mayúscula y minúscula.
- Un dibujo de algo que empieza con esa letra.
- La palabra escrita, como apoyo visual para el adulto y para ir reconociéndola.

Al tocar cualquier letra se escucha: el nombre de la letra y la palabra, por ejemplo «de, D de Delfín».

Juego principal, pedido expresamente:

- **Busca la letra.** Con todo el abecedario visible, el audio pregunta: **«Selecciona la D de Delfín»**. Leah busca y toca esa letra entre todas. Si falla, el audio lo dice con amabilidad y puede repetir la pista; si acierta, hay celebración breve y sigue otra letra.

Otros juegos fáciles para esta sección:

- **Escucha y toca:** se escucha solo el sonido o el nombre de una letra y se elige entre 3 opciones grandes.
- **¿Con qué empieza?** Se muestra un dibujo, se dice la palabra en audio y Leah toca su letra inicial entre 3 opciones.
- **Explora el abecedario:** modo libre sin preguntas ni errores, solo tocar letras y escucharlas, para familiarizarse.
- **Mayúscula y minúscula:** tocar la pareja de la letra que se pide en audio, solo como nivel posterior y con 3 opciones.

En el Abecedario las opciones de respuesta son 3 como máximo en los juegos guiados. El juego de buscar en todo el abecedario es la única excepción, porque ahí la pantalla completa es parte del juego.

## Progreso, estrellas y motivación

- Cada mundo se juega en sesiones de 6 rondas.
- Al terminar una sesión, Leah recibe de 1 a 3 estrellas según sus aciertos. Nunca cero estrellas: completar la sesión siempre se celebra.
- El progreso se guarda en el dispositivo y se ve en el menú, junto a cada mundo, para que un adulto sepa qué ha practicado y qué le cuesta más.
- Acertar produce sonido alegre, confeti o una animación corta. Fallar produce un audio amable que invita a intentarlo otra vez y, tras dos fallos, la app ayuda mostrando o diciendo de nuevo la pista.
- Sin temporizadores que presionen, sin vidas que se acaben y sin puntuaciones que comparen con otros niños.

## Qué falta para que sea una app muy completa

Ruta sugerida por etapas. No hay que hacerlo todo a la vez: cada etapa debe quedar probada en la tablet antes de pasar a la siguiente.

### Etapa 1 — Voz natural y base sólida

- Sustituir la voz robotizada por voz natural en español en todas las instrucciones, preguntas y respuestas.
- Confirmar que el conteo dice cada número en voz alta y que todo toque reproduce su sonido.
- Probar la app completa en la tablet de Leah, sin conexión si es posible.

### Etapa 2 — Más lectura

- Añadir más familias de monosílabos y, después, sílabas con combinaciones sencillas como «bra», «pla» o «tra», solo cuando las familias básicas estén dominadas.
- Palabras de tres sílabas armadas por partes y frases muy cortas leídas en audio, palabra por palabra.
- Juegos de identificar la sílaba inicial y la sílaba final de una palabra.

### Etapa 3 — Más conteo y matemáticas

- Números hasta el 20 y luego hasta el 100, por decenas.
- Restas sencillas con dibujos, con el mismo apoyo de conteo en voz alta.
- Comparar cantidades: «¿dónde hay más?» y ordenar números de menor a mayor.

### Etapa 4 — Escritura y trazo

- Trazar letras y números con el dedo siguiendo una guía punteada, con audio que dice qué se está trazando.
- Copiar un monosílabo tocando sus letras en orden.

### Etapa 5 — Modo para el adulto

- Pantalla protegida con una acción sencilla de adulto (por ejemplo, mantener presionado un botón) para ver el progreso por sección, elegir el nivel y activar o desactivar sonidos.
- Registro simple de qué familias o números se fallan más, para saber qué practicar.

## Cómo modificar la versión exportable sin romperla

La versión exportable está pensada como **un solo archivo** que se puede abrir en la tablet y entregar a otra IA para seguirlo editando. Al modificarlo:

### Estructura que hay que respetar

- Mantén separados, dentro del archivo, los **datos** (letras, palabras, monosílabos, números y textos que se leen en audio) del **motor de juegos** (pantallas, rondas, estrellas y navegación). Añadir contenido nuevo debe ser añadir datos, no reescribir los juegos.
- Cada elemento de contenido necesita, como mínimo: su texto visible, el texto exacto que se escucha en audio, y su dibujo o emoji. Si falta el texto de audio, ese elemento queda mudo y rompe la regla principal.
- Guarda el progreso en el almacenamiento local del dispositivo, con una clave propia y versionada. Nunca dependas de una cuenta ni de un servidor para que Leah pueda jugar.

### Audio: los errores más fáciles de cometer

- No borres la función central que reproduce el audio. Todos los botones, tarjetas y respuestas deben pasar por ella, nunca reproducir sonido por su cuenta.
- Al añadir una pantalla nueva, incluye siempre: audio automático de la instrucción al entrar y botón grande para repetirla.
- Al añadir un elemento tocable nuevo, incluye siempre su audio al tocarlo.
- Prueba el audio en la tablet real y no solo en la computadora: las voces disponibles y los permisos de sonido cambian según el dispositivo. El primer toque de la niña puede ser necesario para desbloquear el sonido en algunos navegadores.
- Si los audios naturales son archivos aparte, mantén sus nombres y rutas sin cambiar al reorganizar el proyecto, y comprueba que ninguno quede roto.

### Navegación sin lectura: lista de comprobación

Antes de dar por buena cualquier cambio, verifica:

- Una niña que no lee puede llegar a cualquier juego solo con iconos, dibujos y audio.
- Toda instrucción se escucha y se puede repetir.
- Todo número, letra y sílaba suena al tocarlo.
- En el juego de contar, cada objeto tocado dice su número en orden.
- En el Abecedario, el juego de buscar pide la letra con su palabra: «Selecciona la D de Delfín».
- Los botones se pueden tocar con dedos pequeños sin acertar al de al lado.
- Fallar nunca bloquea, castiga ni saca del juego.
- La sesión sigue siendo de 6 rondas y el progreso se sigue guardando.
- El menú mantiene el orden: Números, Sumas, Monosílabos, Sílabas y Abecedario al final.

## Prompt listo para pegar a otra IA

> Continúa una app web educativa en un solo archivo, para una niña de 6 años que aún no sabe leer, pensada para tablet. Objetivo: aprender a leer (letras, monosílabos y sílabas) y a contar (números y sumas). El menú es: Números, Sumas, Monosílabos, Sílabas y Abecedario al final. Reglas que no puedes romper: toda instrucción se escucha en audio con voz natural en español, nunca robotizada como voz principal; existe un botón grande para repetir cada instrucción; al tocar un número, una letra o una sílaba se reproduce su sonido; en el juego de contar, cada objeto tocado dice su número en voz alta; los botones son enormes, con dibujos, y ninguna navegación depende de leer texto. Los Monosílabos trabajan familias sencillas (ma me mi mo mu, pa pe pi po pu y las de S, T, L, N y D) en dos modos: aleatorio mezclado y práctica de una familia o un monosílabo en particular. El Abecedario muestra todas las letras con su dibujo y su palabra, y su juego principal pide en audio «Selecciona la D de Delfín» buscando la letra en la pantalla completa. Cada mundo se juega en 6 rondas, da de 1 a 3 estrellas y guarda el progreso en el dispositivo. Antes de añadir funciones nuevas, confirma que el audio y la navegación sin lectura siguen funcionando.
