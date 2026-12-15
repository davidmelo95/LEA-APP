# LEA: estándar gráfico de mundos

Referencia artística oficial: Bosque de las Hadas, aprobado por David, con los ajustes finales de escala al 50% de las dos hadas y cabello azul oscuro de la azul. El escenario no contiene castillo.

## Reglas obligatorias
- Mismo lenguaje de ilustración infantil orgánica, colores pastel, sombras delicadas, curvas refinadas y profundidad en tres planos.
- No usar iconos genéricos o ilustraciones ajenas superpuestas al escenario. Los objetos deben compartir perspectiva, iluminación, contornos, materiales y nivel de detalle. Usar sombras de contacto y oclusión cuando correspondan.
- El centro permanece disponible para las actividades. Distribución equilibrada en los bordes y planos, sin saturar ni dejar vacío el entorno.
- SVG local y escalable con animaciones CSS propias de cada objeto. No usar fondos raster reescalados como sustituto de ilustración vectorial.
- Las alas, luces, agua, vegetación, pétalos y personajes se animan de manera independiente, suave y coherente. Respetar movimiento reducido, quietAmbient y visibilidad del documento.
- Solo horizontal. Mantener altura de composición y escalar uniformemente los elementos detallados. Adaptar el terreno continuo y anclar los planos laterales al ancho. No formar paneles, líneas divisorias ni deformar personajes.
- No incorporar personajes protegidos ni logotipos ajenos. Conservar los IDs históricos, recursos de aprendizaje, audio y progreso.

## Implementación reutilizable
- src/art/organic/OrganicScene.tsx: registro de escenas locales, aislamiento de referencias SVG y marco de composición adaptable.
- src/art/organic/FairyForestArt.ts: ilustración de referencia. Las anclas terrain/left/right/left-soft/right-soft permiten adaptar el lienzo sin deformar los dibujos. Las clases lea-scenery-organic-* reutilizan el control de accesibilidad de WorldStage.
- src/art/ContinuousLandscape.tsx: usa el registro orgánico antes de los escenarios raster o vectoriales anteriores. No combina el bosque aprobado con el WebP antiguo.
- El archivo WebP anterior permanece como respaldo histórico, no como fondo activo.

## Siguiente bloque
Sirenas, Hielo, Océano y Torre Encantada. Crear composiciones originales siguiendo el bosque aprobado, no replicar su arquitectura literalmente. Tras validar los cinco mundos, extender el criterio a los 27 restantes.

Validación: TypeScript, pruebas automatizadas, producción, navegador y revisión real en celular/tablet. Las pruebas técnicas no sustituyen la evaluación artística.

## Interacciones ambientales reutilizables
- Cada objeto tocable se marca con `data-organic-touch`; se detecta su posición animada real, sin una capa que bloquee los botones.
- Los efectos son breves, locales, offline y sin audio en este primer bloque. El movimiento reducido conserva iluminación o resaltado estático.
- En ejercicios activos y modo tranquilo se desactivan las nuevas reacciones; la navegación y los controles siempre tienen prioridad.
- El Bosque de las Hadas incluye dos hadas con alas visibles unidas al cuerpo, casa iluminada, columpio, luciérnagas y flores. Conservar escala corporal al 50% y cabello azul oscuro.

## Piloto 2: Reino de las Sirenas
- SVG continuo de 1000×562, mismo marco adaptativo y motor del Bosque de las Hadas. Palacio construido con grandes conchas acanaladas, perlas y estrellas de mar, integrado a un arrecife, rayos de luz, arena y capas de profundidad.
- Sirena original de cabello rojo coral, top de conchas moradas y cola verde. Movimiento independiente de cabello y cola; 8 peces, una tortuga, 20 burbujas, algas y corales.
- 20 objetivos táctiles, 8 reacciones: sirena, peces, tortuga, coral, concha, estrella de mar, entrada al palacio y langosta. Sin audio nuevo ni imágenes externas. Mantener espacio central libre para LEA.

- Revisión del piloto: contorno continuo de cadera a aleta de dos lóbulos, margen lateral adicional para tablet y móvil; langosta coral pastel caminando sobre la arena con pinzas animadas.

- Referencia visual aportada por David: cuatro torres crema con techos lavanda escalonados y estrellas doradas, concha rosa monumental, fachada de conchas con puerta morada y puente arqueado lavanda. Reconstrucción manual en SVG, no reproducción raster.

## Piloto 3: Palacio de Hielo
- Composición continua 1000×562 con montañas nevadas, bosque de pinos, lago helado, palacio de cristal, sol invernal y nieve animada (20 copos). Tonos azul glaciar, lavanda y crema.
- Muñeco de nieve con nariz de zanahoria y sin sombrero, princesa de invierno original, alce, cristales y pinos integrados en el suelo.
- 14 objetivos táctiles, seis reacciones: puerta iluminada, pinos que se sacuden, muñeco, princesa, cristales y alce. Reutiliza el motor y sus protecciones para actividad y movimiento reducido.

- Revisión Hielo: palacio aumentado 28% lineal; 20 copos de seis brazos descienden desde fuera del borde superior hasta el inferior, distribuidos en todo el ancho sin deformación. Princesa a la izquierda, muñeco y alce a la derecha con separación horizontal. Regla general: adaptar el paisaje a los menús existentes, nunca cambiar su posición, tamaño o distribución para acomodar una ilustración. Mantener protagonistas separados y priorizar los laterales; en pantallas estrechas puede existir oclusión parcial por controles, que mantienen prioridad.

## Piloto 4: Aventura del Océano
- Paisaje SVG continuo 1000×562 con playa cálida, mar turquesa pastel, islas lejanas, palmeras en dunas, nubes, sol y oleaje. Protagonistas laterales: cerdito blanco de manchas oscuras a la izquierda y velero de madera café con vela crema a la derecha. Conchas, estrellas de mar, vegetación y aves.
- 16 flores rosas pequeñas caen desde arriba hasta abajo, repartidas en todo el ancho mediante anclajes proporcionales que no deforman sus formas. Movimiento de vela, olas, palmeras, cola y orejas del cerdito.
- 14 objetivos táctiles, siete tipos de reacción: velero, cerdito, palmeras, conchas, estrellas, flores de la arena y gallo. No hay cambios de menús, tamaños, actividades, catálogo ni progreso. La interfaz conserva prioridad.

- Revisión Océano: lluvia floral reducida de 32 a 12, caída de 30–42 segundos y oscilación discreta; cerdito redibujado con contorno continuo y manchas integradas al pelaje, gallo amarillo, azul y rojo pastel animado, dos frentes de oleaje con espuma degradada y seis grupos pequeños de hojas tropicales. Mantener centro y menú intactos.

- Segunda revisión Océano: referencia de animales proporcionada por David (96×87): reconstrucción manual con cabeza grande, orejas rosas, cuerpo pequeño, manchas orgánicas y gallo esbelto de cuento; 16 flores con descenso lento de 30–42 s. Hielo: 20 copos, descenso de 20–28 s.

## Piloto 5: Bosque de la Torre Encantada
- ID histórico luciernagas y nombre de catálogo conservados. Paisaje de atardecer pastel con torre alta de piedra crema y tejado lavanda a la derecha, enredadera, ventana cálida, bosque, sendero, flores y arbustos. Camaleón verde sobre rama a la izquierda; 8 faroles amarillos flotantes y 40 luciérnagas luminosas por todo el escenario. 58 objetivos táctiles, seis reacciones: ventana, camaleón, faroles, luciérnagas, mariposas y flores. Menús, actividades y progreso intactos.

- Revisión Torre: 40 luciérnagas con halos dorados cálidos y brillo gradual asincrónico, repartidas de borde a borde y en varias alturas; faroles de escala máxima .59 y vaivén exclusivamente vertical de 18 s. Interfaz intacta.

- Torre, revisión de confort: 40 luciérnagas con halo reducido de radio 21 a 13 y núcleo de 4.2 a 2.5; opacidad del halo limitada a .42, brillo y reacción táctil atenuados.

## Bloque 1 (mundos 6–10)
- Guerrera y Dragón, Bosque Encantado, Salón de Baile Real, Biblioteca Mágica y Reino de los Sueños. Composiciones SVG propias, con personajes originales, escenarios exteriores e interiores, objetos integrados y reacciones. Baile Real conserva zapatilla de cristal abajo al centro y reloj a las doce. No modifica interfaz ni catálogo. Pendiente validación y revisión visual.

## Revisión del mundo oriental (guerreraDragon)
- Referencia aprobada: paisaje primaveral rosa, crema y beige con luna/sol crema, nubes curvas, cerezos floridos, faroles de papel con flores, pabellón y puente oriental, dragón serpentino pequeño y saltamontes azul de cuento. NO incluir guerrera ni otros personajes humanos en el escenario.
- Adaptación manual vectorial horizontal 1000 × 562, sin recortar ni estirar la referencia vertical. Colinas continuas, ramas, flores, pétalos, piedras, sombras de contacto y vegetación en varios planos. Los dos personajes se conservan en el lateral derecho, lejos del área central de aprendizaje.
- 12 pétalos de caída suave (30–42 s); faroles colgantes con balanceo mínimo; cerezos, nubes, dragón y antenas animadas con CSS y movimiento reducido. 10 objetos táctiles, con salto del saltamontes y saludo del dragón. El nombre e ID histórico del mundo, menús y progreso no cambian.
- La imagen aprobada es referencia artística; no se ha incorporado como fondo raster ni se afirma que el SVG sea una reproducción idéntica. Requiere aprobación visual del resultado.

## Revisión de fidelidad del bloque 1
Comparados directamente con las cuatro ilustraciones históricas de main en public/world-landscape. Se conservan sus identidades en SVG sin volver a usar WebP como fondo: bosque de manzanas (cielo celeste, árboles frutales, conejo, cervatillo, diana y flecha horizontal); salón de baile real (rosas y malvas, tres arcos, cortinas, columnas, candelabros, reloj a medianoche y zapatilla sobre cojín al centro inferior); biblioteca mágica (estantes arqueados, escalera, sillón lavanda, rosas, té, libros y alfombra); reino de los sueños (cielo lavanda, luna dormida, estrella fugaz, conejo dormido con manta, arroyo, puente, refugio en árbol y nenúfar). Los elementos arquitectónicos son estáticos; péndulo, vapor, animales y vegetación tienen animaciones discretas. La escena oriental conserva la referencia del usuario, sin guerrera, y su validación anterior exitosa. Los cuatro rediseños necesitan una revisión visual nueva.

## Revisión: integración espacial y mundos 11–12
- Primavera oriental: gong dorado ampliado a la izquierda, dragón detrás del cerezo izquierdo, templo derecho despejado. Se conserva el resto.
- Bosque Encantado: cabaña integrada a la ladera, senderito, arbustos y flores a sus pies.
- Biblioteca: reloj en panel arquitectónico, mesa de té con vela y tetera lisa de porcelana, mesita propia para rosa roja, retirada la cápsula de cristal; vapor, inclinación de la tetera y llama interactiva. No se altera Baile Real ni Sueños.
- Palacio de las Mil Estrellas: referencia WebP original inspeccionada directamente. Cielo lavanda, rosa y arena en planos continuos; luna creciente, 42 puntos estelares suaves, seis estrellas decorativas, cinco cúpulas, palmeras, faroles, tienda con cojines, alfombra, lámpara dorada sobre roca con tela. 13 objetivos táctiles, animaciones suaves y arquitectura fija.
- Bosque de la Arquera: basado en la composición vectorial anterior (no existe WebP histórico de ese mundo en main). Pinos, manzanos, sendero, cabaña, cervatillo, liebre, diana, arco y dos flechas horizontales. 16 objetivos táctiles.
- Registro orgánico: 12/32. Pendiente nueva validación automática y revisión visual. Los mundos históricos que se convierten permanecen en SVG; se conservan IDs, catálogo, menús y progreso.

## Bloque de aventura: mundos 13–17
Se inspeccionaron las composiciones vectoriales vigentes y las paletas del catálogo. Cinco SVG locales originales, sin fondos raster ni personajes licenciados: Ciudad de Héroes Arácnidos (ciudad, planeador, araña, escudo, auto y farol); Guerreros del Trueno (montañas, pinos, río, puente, salón nórdico, martillo, casco y escudo); Guardianes de las Estrellas (planetas, observatorio, cohete, satélite, cristales); Ciudad Nocturna de Detectives (torre con reloj, luna, faroles, murciélagos, auto y pistas); Armaduras Tecnológicas (laboratorio, robots originales, mesas, batería, engranaje, consola y satélite). 33 objetivos táctiles. Respuestas locales, animaciones tranquilas, terreno continuo y objetos apoyados en sus superficies. Mantener centro libre y respetar movimiento reducido. 17/32 mundos orgánicos. Validación y revisión visual nuevas pendientes.

## Segundo bloque de aventura: mundos 18–22
Se conservaron los motivos y las paletas del diseño vectorial anterior. Aventura de Velocidad: circuito, tribunas, semáforos, dos autos, bandera y medalla. Reino de Plataformas: colinas, plataformas de césped y tierra, monedas, estrella, hongos originales y túneles verdes. Isla de Campeones: costa tropical, palmeras, campo, podio, trofeo, medalla, banderines, auto y conchas. Exploradores del Espacio: planeta anillado, luna, cráteres, plataforma, cohete, satélite y telescopio. Valle de Dinosaurios: volcán con vapor tenue, árboles, helechos, triceratops, estegosaurio, cría, pterosaurio y huevo; personajes de contorno orgánico, ojos pequeños y colores suaves. 33 objetivos táctiles en este bloque. No hay raster ni personajes licenciados. El registro suma 22/32; se mantienen IDs y progreso. El bloque anterior superó CI 49404787704. La nueva revisión visual y CI están pendientes.

## Tercer bloque de aventura: mundos 23–27
Se conservaron las paletas y motivos de las composiciones vectoriales previas. Mundo de Juguetes: habitación con estanterías, ventana, alfombra, oso de peluche, tren de madera, coche, bloques, pelota y cometa. Fábrica de Monstruos Amigables: puertas arqueadas, tubería superior, dos personajes originales pastel, consolas, batería y poción. Exploradores Submarinos: fondo continuo, rayos suaves, burbujas, algas, corales, submarino amarillo, peces, cangrejo y conchas. Ciudad de Construcción: edificios en obra, grúa, excavadora, camión, ladrillos, casco y cono. Estadio de Fútbol (ID histórico ninja): tribunas, campo, dos porterías, balón, trofeo, medalla y banderas. 33 objetivos táctiles; animación localizada, sin raster ni personajes licenciados. Registro 27/32. No se alteran los otros escenarios, IDs, interfaz, contenido o progreso. Pendientes validación del bloque y revisión visual.

## Bloque final: mundos 28–32
Lago de los Deseos: agua, puente, rana verde, nenúfares, mariposa y luciérnagas pequeñas. Isla de los Amigos Estelares: volcán lejano, arco iris, cabañas, palmeras, mar, velero, tabla, ukelele, coco, concha, estrella y ramo tropical; sin criatura azul ni personajes licenciados. Héroes Legendarios: ciudad, sede, héroes voladores originales, automóvil, escudo y bandera. Castillo de Caballeros: castillo de piedra, sendero, caballero, caballo, dragón y blasón. Aventura de Criaturas Mágicas: pradera, arco iris, castillo, unicornio, dragón, hada, mariposa y huevo. 33 objetivos táctiles. Registro 32/32 en horizontal. Se conserva el mecanismo anterior de retrato para compatibilidad y la aplicación mantiene su orientación horizontal. No se modifican IDs, datos pedagógicos, menús ni progreso. Pendiente la validación completa y la aprobación visual.

## Rediseño de la colección infantil
- Menú de seis puertas ilustradas originales: Tesoros, Vestidor, Mascotas, Casita, Trofeos y Estampitas. Cada sala es una ruta real con historial; Regresar vuelve al menú, no a Inicio.
- Vestidor con dormitorio, espejo, mascota central, seis botones de categorías con dibujos y editor lateral. Todos los artículos de la categoría y los 32 conjuntos se muestran sin paginación; se conserva la lógica de compra, desbloqueo, selección y color.
- Casita ampliada, ocho categorías ilustradas, vista previa persistente y todas las decoraciones de la categoría. Trofeos en vitrina continua; estampitas en libro de dos páginas con índice de 16 colecciones.
- Diseño fluido en horizontal con objetivos táctiles amplios, cuadrículas adaptables y desplazamiento vertical. Se mantiene la orientación horizontal y el estándar pastel. Pruebas de navegación, persistencia y geometría en 640×360, 844×390, 1024×768, 1280×800 y 1920×1080. No cambia el almacenamiento, premios, actividades o escenarios.
- El rediseño corresponde a Colección; una revisión integral de todos los juegos y otros menús requerirá una auditoría de interfaz adicional.

## Revisión de colección y proporciones, PR 16
Después de revisar la primera propuesta, se restablece el diseño aprobado del PR 15 en Inicio, menús, HUD, Aventura, juegos y resultados. No se amplían globalmente los componentes. Las salas de colección tienen un ancho máximo dependiente de la altura disponible; las tarjetas del vestidor y la casita usan columnas de ancho estable, aumentando el número de columnas en vez de estirar cada elemento. Menú de seis accesos ilustrados proporcionados, álbum de 16 estampitas por apertura, dibujos corporales, tarjeta Quitar y arrastre de muebles con posiciones persistentes (un objeto por categoría). Se conserva la auditoría de 165 niveles y tres tamaños para identificar defectos reales antes de modificar de forma localizada las actividades. La conformidad integral queda pendiente de resultados y revisión visual, no se da por garantizada.

## Acceso prelector y actividades ilustradas
Menús de actividades: tarjetas grandes con ejemplo concreto y altavoz independiente, sin iniciar el ejercicio al escuchar su explicación. Las modalidades de matemáticas se distinguen por agrupación de dibujos, burbujas, números o estrellas; lectura, escritura, memoria, lógica y cuentos usan ejemplos propios. Inicio en HUD con confirmación desde el primer instante del juego; se conserva Atrás y la protección del historial. Abecedario de 27 tarjetas cuadradas con colores asociados al dibujo, ajustado por ambas dimensiones. Objetos de conteo y operaciones con borde de sticker y grupos compactos, respuestas de ancho moderado. Las seis salas de colección recuperan el ancho disponible a petición del usuario, sin modificar Inicio. PWA manifest fullscreen; la apertura inmersiva depende del navegador y del sistema, con intento tras gesto si se abre como standalone. Pendientes pruebas y revisión visual.

### Corrección de alcance de Colección
Solo Vestidor, Casita, Estampitas y Tesoros disponen de un espacio de trabajo amplio. La portada de Mis Tesoros, Mascotas y Trofeos mantienen composición centrada y contenida. En las salas amplias, la vista previa conserva la proporción del dibujo, las piezas tienen un ancho acotado por la altura de pantalla y los huecos adicionales se utilizan para aumentar columnas, no para estirar tarjetas. Tesoros dispone de controles laterales y cuadrícula; el álbum mantiene dos hojas y estampas proporcionadas. Las pruebas comparan 1280×800 con 1920×800 y un tamaño compacto. No se modifica el diseño de actividades en esta corrección.
