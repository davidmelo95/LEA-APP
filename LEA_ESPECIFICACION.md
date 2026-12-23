# LEA 2.0 · Especificación maestra del proyecto

**Aprender a leer, escribir y contar jugando**  
**Repositorio:** https://github.com/davidmelo95/LEA-APP  
**Versión del documento:** 2.0 (anexos A–I y protocolo de continuidad)  
**Ubicación recomendada:** raíz del repositorio (`LEA_ESPECIFICACION.md`)

Este documento define la visión, requisitos, prioridades, criterios de aceptación y estrategia de implementación de LEA. Es la referencia para cualquier desarrollador o asistente de IA que continúe el proyecto. Los requisitos son objetivos de desarrollo, no una afirmación de que ya estén implementados.

**Precedencia:** las secciones 28 y 29 precisan y sustituyen cualquier interpretación incompatible de las secciones anteriores sobre selección de temas y dirección artística. La rotación dinámica de mundos y la identidad visual unificada son requisitos centrales, no mejoras opcionales.

## 1. Rol y misión

Actúa como desarrollador senior de aplicaciones web y PWA, diseñador de videojuegos educativos, especialista en UX/UI infantil, lectoescritura, matemáticas tempranas, gamificación, animación, accesibilidad y audio en español latinoamericano.

Transforma LEA en una aventura educativa completa, moderna, rápida, atractiva y pedagógicamente coherente. No debe ser una colección de minijuegos inconexos: debe enseñar habilidades concretas, detectar dificultades, reforzarlas y aumentar progresivamente la complejidad según el avance individual.

El objetivo es ayudar al niño a aprender a leer, escribir, contar, sumar y restar de forma eficiente, sin prometer una velocidad de aprendizaje determinada, sin estrés y respetando su ritmo. También debe desarrollar memoria, lógica y concentración.

El resultado debe ser software funcional, no una maqueta, una presentación ni una lista de sugerencias.

## 2. Proyecto existente y reglas de conservación

Repositorio vigente: `davidmelo95/LEA-APP`, rama principal `main` (la denominación anterior era histórica).

Archivos identificados en la revisión inicial:

- `README.md`: presentación del repositorio.
- `documento-juego-de-aprendizaje.md`: documentación original, reglas y descripción funcional.
- `juego-de-aprendizaje-exportable.html`: aplicación exportable de aproximadamente 8.59 MB en la revisión inicial; su encabezado declara HTML, CSS, JavaScript, audios naturales Base64, funciones `playClip()` y `playSeq()`, respaldo con `speechSynthesis` y progreso en `localStorage` bajo `leah_progress_v2`.

La revisión inicial solo verificó el listado de archivos, documentación y encabezado del HTML; no se ha confirmado el funcionamiento de todos los juegos ni de los audios. Audita el estado real de la rama antes de modificarla.

- Conserva lo que funciona: no elimines juegos, contenidos, audios o datos sin justificación.
- Mantén accesible el menú de los módulos originales: Números, Sumas, Monosílabos, Sílabas y Abecedario (este último al final del grupo original). Integra los nuevos módulos de manera intuitiva.
- Conserva la práctica libre de familias y sílabas específicas, el modo mezclado, el abecedario completo, el conteo hablado de cada objeto, las rondas de seis actividades y las recompensas de una a tres estrellas como comportamiento inicial.
- Puedes modularizar el código y extraer audios y gráficos del HTML para facilitar su evolución y funcionamiento PWA.
- Conserva la versión original como referencia estable y evita sobrescribir `main` sin autorización. Si tienes permisos de escritura, trabaja en una rama de desarrollo y registra cambios verificables.
- Si cambias de origen web (por ejemplo, de `file://` a GitHub Pages), el progreso anterior no se traslada automáticamente. Implementa una ruta de exportación/importación cuando sea posible; no prometas una migración entre orígenes que el navegador no permite.

## 3. Público objetivo

Niños de aproximadamente 4 a 8 años, con especial atención a Leah, una niña de 6 años que todavía no sabe leer y utiliza una tablet Android de aproximadamente 11 pulgadas.

**Regla fundamental: ninguna acción del área infantil debe depender de saber leer.**

Usa instrucciones habladas, iconos reconocibles, dibujos, demostraciones, animaciones, botones grandes y señales visuales. Los textos deben estar disponibles como apoyo y para favorecer la lectura emergente, pero no como único medio de navegación. El área de adultos sí puede usar texto.

## 4. Principios educativos y de bienestar

- Prioriza el aprendizaje real sobre puntos, recompensas y tiempo de uso.
- Aumenta la dificultad gradualmente y ajusta la práctica a cada habilidad individual.
- Celebra el esfuerzo, las estrategias, la curiosidad y los avances; nunca avergüences por equivocarse.
- No utilices vidas limitadas, castigos, pérdida de premios, clasificaciones entre niños, temporizadores obligatorios ni presión por velocidad.
- Permite pausas, abandonar una actividad y retomarla sin penalización.
- Ofrece pistas y demostraciones amables cuando haya errores repetidos.
- Varía la práctica, recupera conocimientos previos y permite descansos.
- No incluyas anuncios, compras integradas, enlaces comerciales ni suscripciones obligatorias dentro del área infantil.
- No utilices mecanismos de retención compulsiva, rachas punitivas o recompensas manipulativas.
- Mantén las instrucciones, estímulos y cantidad de opciones adecuados a la edad y nivel.

## 5. Configuración inicial y perfiles

Crea un asistente visual y auditivo breve, con acceso para el adulto cuando corresponda.

Permite configurar nombre o apodo (opcional), edad, niño/niña (opcional), avatar, preferencias de mundos, acompañante, voz, dificultad y áreas prioritarias.

Los conjuntos de ambientaciones deben funcionar como indica la sección 28: niña, niño, todos o selección personalizada, con rotación automática por defecto. Todos los mundos pueden estar disponibles para cualquier perfil; las preferencias no deben limitar el contenido educativo.

Permite varios perfiles locales independientes, sin cuenta obligatoria. Cambiar voz, tema, acompañante o dificultad no debe eliminar el progreso. Mantén datos personales mínimos y evita enviar información infantil a terceros.

## 6. Motor de aprendizaje adaptativo (prioridad crítica)

Implementa un motor local y explicable, sin depender de una API de IA durante el juego.

Registra por perfil, habilidad e ítem:

- Respuestas correctas e incorrectas, aciertos al primer intento y número de intentos.
- Pistas y demostraciones utilizadas; diferencia entre aciertos autónomos y asistidos.
- Confusiones frecuentes (por ejemplo, M/N, B/D, me/mi, 6/9).
- Actividades completadas, historial, dominio estimado y fecha de última práctica.
- Tiempo de respuesta solo como señal secundaria; no como penalización ni criterio principal.

Identifica necesidades concretas: reconocer una letra pero no escribirla, contar hasta diez pero no sumar, reconocer una palabra pero no construirla, etc.

### Estrategia adaptativa inicial

- Usa un mapa de habilidades con prerrequisitos, dominio estimado, práctica acumulada y repasos pendientes.
- Introduce contenidos nuevos en dosis pequeñas y mezcla prácticas de refuerzo, conocimientos dominados y actividades nuevas.
- Usa recuperación activa, repetición espaciada y variación de ejemplos.
- Como parámetros iniciales ajustables: alrededor de 85% de aciertos autónomos en al menos dos sesiones con suficientes ejemplos variados permite proponer el siguiente nivel; 60–84% sugiere mantener y variar la práctica; menos de 60% sugiere reforzar con más apoyos.
- No declares dominio por una sesión de seis preguntas, por respuestas al azar ni por aciertos con pistas. Los porcentajes son heurísticas de diseño, no diagnósticos ni umbrales pedagógicos universalmente validados.
- Después de dos errores consecutivos, proporciona una pista visual y auditiva. Si persiste la dificultad, demuestra la solución y ofrece un ejercicio equivalente, sin castigo.
- Evita subir o bajar bruscamente todo el currículo por una dificultad aislada. Cada habilidad puede progresar a un ritmo distinto.
- Reintroduce periódicamente habilidades aprendidas, según su historial.
- Asegura distractores distintos, válidos y no ambiguos; no generes ejercicios imposibles.

### Modos de dificultad

Ofrece modo automático adaptativo y modos manuales: Principiante, Fácil, Intermedio, Avanzado, Experto y Personalizado. El adulto puede definir la dificultad global y por área. Explica claramente si un modo manual fija o limita el avance automático. Permite práctica libre y acceso a contenidos anteriores.

## 7. Sistema de niveles y aventuras

Objetivo de producto: más de 150 niveles o etapas significativas, ampliables mediante datos y generadores de ejercicios validados. No crees niveles de relleno que solo cambien el número o la decoración.

- Organiza el currículo en mundos educativos, rutas, habilidades, niveles y subniveles, con prerrequisitos claros.
- Incluye misiones, retos opcionales, repasos y comprobaciones de dominio.
- Presenta el avance como mapas, caminos, islas, castillos o aventuras, independientemente de la ambientación artística que rote.
- Conserva sesiones de seis actividades por defecto, ajustables por el adulto. Busca sesiones breves de aproximadamente 3–7 minutos, sin temporizador obligatorio.
- Permite repetir, pausar y practicar libremente.
- Implementa el catálogo y el motor de niveles primero; añade progresivamente contenidos reales y verificables. No presentes niveles vacíos como terminados.

Ejemplo de progresión: reconocer cantidades 1–3 → 1–5 → 1–10 → relacionar cifra con cantidad → ordenar → sumar visualmente → sumar sin apoyo. En lectura: vocales y sonidos → sílabas sencillas → palabras → frases → cuentos decodificables. Escritura y matemáticas tendrán rutas independientes.

## 8. Lectura y lectoescritura

### 8.1 Conciencia fonológica

Sonidos iguales y diferentes, vocales, sonidos iniciales y finales, rimas, segmentación oral de palabras y reconocimiento de sílabas. Comienza con actividades auditivas y visuales que no exijan lectura.

### 8.2 Vocales

A, E, I, O, U; mayúsculas y minúsculas, asociación sonido-letra-imagen, reconocimiento dentro de palabras y trazado.

### 8.3 Consonantes y abecedario

Introduce consonantes frecuentes y fáciles gradualmente. Distingue nombre de letra y sonido fonético. Conserva el abecedario español de 27 letras (incluida Ñ), tarjetas con mayúscula, minúscula, dibujo y palabra, exploración libre y juego hablado «Selecciona la D de Delfín». En los juegos guiados iniciales usa hasta tres opciones, salvo la búsqueda deliberada en todo el abecedario. Añade asociación de inicial y dibujo, sonido y letra, y parejas mayúscula/minúscula.

### 8.4 Familias silábicas

Mantén el módulo original denominado Monosílabos, aunque en términos lingüísticos sus unidades CV son sílabas y no necesariamente palabras monosílabas.

Familias iniciales: M (ma, me, mi, mo, mu), P (pa, pe, pi, po, pu), S, L, T, N, D. Amplía gradualmente a F, B, V, R, J, Ñ, CH, Y, LL y otras combinaciones válidas; C/QU (ca, co, cu, que, qui), G/GU (ga, go, gu, gue, gui) y, en etapas apropiadas, ce/ci, ge/gi, güe/güi, H, X, Z, K y W cuando corresponda.

- No inventes palabras ni ejemplos de pronunciación incorrectos.
- Respeta las particularidades del español latinoamericano: B/V, seseo, posibles variantes de LL/Y, R/RR, C, G, H muda y dígrafos. No enseñes distinciones sonoras inexistentes en el dialecto elegido.
- Prioriza palabras comunes, cortas, concretas y representables mediante dibujos. Ejemplos: ma de mamá, me de mesa, mi de miel, mo de mono, mu de mula.
- Conserva modos aleatorio mezclado, familia completa, sílaba individual y exploración con audio.
- Incluye escuchar y elegir, burbujas, identificar sílaba inicial/final y completar palabras.

### 8.5 Construcción de palabras

Palabras de dos, tres y cuatro sílabas; ordenar, completar, unir imagen-palabra, escuchar y construir, reconocer palabras iguales y detectar errores sencillos. Usa contenido previamente enseñado antes de introducir combinaciones nuevas. Respeta tildes, significado y división silábica.

### 8.6 Sílabas complejas

Introduce sílabas inversas (al, el, es, en), cerradas (pan, sol, mar), grupos consonánticos como bra/bre/bri/bro/bru, pla/ple/pli/plo/plu, tra, gra, cla, fra y otras combinaciones legítimas. Gradúa la dificultad y el apoyo.

### 8.7 Frases y comprensión

Frases de dos y tres palabras, oraciones breves, ordenar palabras, relacionar texto con imágenes, completar oraciones y responder preguntas de comprensión. Disminuye ayudas progresivamente y distingue escuchar una historia de leerla de manera autónoma.

### 8.8 Cuentos interactivos (prioridad alta)

Crea historias originales, cortas y graduadas, con ilustraciones propias, narración natural, resaltado sincronizado por palabra o sílaba cuando existan marcas temporales, reproducción lenta y normal, palabras tocables, decisiones sencillas, preguntas ilustradas y recompensas. Usa preferentemente vocabulario y patrones ya aprendidos. No reproduzcas historias, personajes o escenas distintivas de franquicias comerciales.

## 9. Escritura con el dedo (prioridad alta)

Soporta dedo, mouse y lápiz táctil con Pointer Events y Canvas o SVG.

Contenido: trazos horizontales y verticales, curvas, círculos, zigzag, caminos, figuras, vocales, consonantes, mayúsculas, minúsculas, números, sílabas y palabras.

Progresión: camino ancho → guía punteada con inicio y flechas animadas → menos ayudas → copiar un modelo → escribir a partir de una instrucción auditiva.

Evalúa de manera tolerante cobertura, dirección y secuencia de trazos cuando exista una referencia válida. No exijas precisión perfecta; evita declarar incorrecta una letra por una pequeña desviación. Permite borrar, deshacer, repetir y practicar libremente. No simules reconocimiento manuscrito avanzado si no está implementado; distingue escritura libre de trazado guiado.

## 10. Matemáticas

### 10.1 Números y conteo

Reconocer cantidades pequeñas, contar 1–5, 1–10, 1–20, hasta 50 y hasta 100; identificar cifras, ordenar, completar secuencias, contar hacia atrás, comparar cantidades, mayor/menor/igual, unidades y decenas.

Cada objeto tocado debe decir su número en español, en el orden del conteo, y quedar visualmente marcado. Evita contar dos veces un mismo objeto y que los audios se pierdan por toques rápidos. Ofrece total y pregunta final hablados.

### 10.2 Sumas

Sumas con dibujos hasta 5, 10 y 20; contar los objetos, combinar grupos, recta numérica, operaciones sin apoyo visual al adquirir dominio, decenas y dos cifras como contenido avanzado. Mantén respuestas correctas y distractores apropiados.

### 10.3 Restas

Quitar objetos de un grupo mediante interacciones visuales, restas hasta 5, 10 y 20, recta numérica, reducción gradual de apoyos y dos cifras como contenido avanzado. Evita resultados negativos en niveles iniciales salvo que se enseñen explícitamente.

### 10.4 Otras habilidades

Formas geométricas, clasificación, patrones, tamaños, agrupaciones, cantidades faltantes y problemas ilustrados con instrucciones habladas. Avanza de lo concreto a lo representacional y luego a lo simbólico.

## 11. Memorama, rompecabezas, memoria y lógica (obligatorio)

### 11.1 Memorama

Variantes: imagen-imagen, letra-letra, mayúscula-minúscula, letra-dibujo, sílaba-sílaba, sílaba-imagen, número-cantidad, palabra-imagen, suma-resultado, resta-resultado, sonido-imagen y sonido-letra.

Dificultad progresiva: 4, 6, 8, 12, 16, 20 y 24 tarjetas, adaptadas a pantalla y capacidad. Animación de volteo, audio cuando corresponda, sin límite de tiempo. Las parejas deben ser inequívocas; en un juego de operaciones evita múltiples parejas ambiguas con el mismo resultado, salvo que la mecánica admita explícitamente esas equivalencias.

### 11.2 Rompecabezas

Imágenes, personajes originales, letras, números, palabras, escenas de cuentos y elementos de los mundos temáticos. Niveles de 2, 4, 6, 9, 12, 16, 25 y 36 piezas. Comienza con piezas grandes, siluetas guía y encaje asistido; reduce ayudas gradualmente.

Permite arrastrar o tocar pieza y destino. Adapta el tablero a pantallas pequeñas y no exijas gestos finos en niveles iniciales. Las imágenes deben ser originales y mantener la dirección artística común. Celebra el ensamblaje con una animación suave.

### 11.3 Lógica y concentración

Encontrar diferencias, buscar objetos escondidos, patrones, colores y formas, ordenar, detectar el elemento diferente, secuencias visuales y musicales originales, laberintos y asociación de sombras. No uses estas actividades para diagnosticar capacidades ni como barrera obligatoria para avanzar en lectura.

## 12. Mecánicas de minijuegos

Objetivo ampliable: al menos 25 mecánicas genuinamente diferentes y reutilizables, no 25 variantes cosméticas de preguntas de opción múltiple.

1. Reventar burbujas.
2. Atrapar estrellas.
3. Pescar letras.
4. Alimentar animales con respuestas correctas.
5. Abrir cofres.
6. Explorar habitaciones.
7. Construir castillos.
8. Completar puentes.
9. Saltar entre plataformas.
10. Buscar tesoros.
11. Encontrar objetos escondidos.
12. Arrastrar y soltar.
13. Construir palabras.
14. Ordenar trenes.
15. Unir elementos.
16. Colorear por números.
17. Decorar objetos.
18. Clasificar frutas.
19. Resolver laberintos.
20. Encontrar parejas (memorama).
21. Armar rompecabezas.
22. Trazar caminos, letras y números.
23. Lanzar objetos a objetivos.
24. Explorar mapas.
25. Completar historias interactivas.

Incluye las mecánicas existentes y crea un registro de juegos con contenidos compatibles, controles, ayudas, dificultad y criterios de éxito. Las actividades con movimiento deben tener alternativas sin exigencia de reflejos rápidos ni presión temporal. Rota mecánicas evitando monotonía. No fuerces combinaciones de tema y juego que afecten la legibilidad o la pedagogía.

## 13. Catálogo de mundos temáticos y personalización

Implementa mundos originales inspirados en motivos de fantasía, cuentos tradicionales, princesas, aventuras, superhéroes y videojuegos familiares. No uses personajes oficiales, logotipos, imágenes extraídas de películas, música protegida, nombres comerciales como identidad de mundos, vestuario distintivo ni diseños que reproduzcan personajes o emblemas reconocibles. Los motivos genéricos deben combinarse con identidad propia, no recrear una franquicia mediante un conjunto de rasgos distintivos. Verifica licencias de recursos externos si llegaran a utilizarse.

Los siguientes conjuntos sirven para configurar preferencias, no para restringir lo que puede disfrutar cada niño. La rotación automática es el modo predeterminado (sección 28).

### 13.1 Mundos de princesas, fantasía y cuentos

| Mundo original | Motivos y objetos para actividades |
|---|---|
| Reino de las sirenas | Sirenas originales, estrellas de mar, perlas, conchas, corales, peces, tridentes genéricos, coronas, tesoros, burbujas |
| Palacio de hielo | Copos, cristales, castillos de hielo, muñecos de nieve originales, montañas, coronas, auroras |
| Guerrera del dragón | Dragones orientales, faroles chinos, bambú, abanicos, flores de ciruelo, saltamontes, montañas |
| Bosque encantado | Manzanas, animales, espejos genéricos, cabañas, gorritos de habitantes diminutos originales, flores |
| Baile de medianoche | Zapatos de cristal originales, carruajes, calabazas, relojes, ratones, pájaros, palacios |
| Biblioteca encantada | Libros, rosas, tazas animadas originales, velas, bibliotecas y castillos |
| Torre de las luciérnagas | Torres, flores, faroles flotantes, pinceles, motivos solares originales, luciérnagas |
| Reino de los sueños | Rosas, mariposas, coronas, estrellas, bosques, hadas originales |
| Palacio de las mil estrellas | Alfombras voladoras, lámparas genéricas, palacios, lunas, oasis |
| Aventura del océano | Islas tropicales, canoas, tortugas, olas, cocos, flores, navegación estelar |
| Arquera del bosque | Arcos y flechas de fantasía, osos, árboles, montañas, motivos celtas genéricos |
| Jardín de los deseos | Ranas, nenúfares, luciérnagas, flores, instrumentos, pantanos mágicos |
| Reino de los dragones | Dragones originales, gemas, cascadas, bambú, templos fantásticos |

En las ambientaciones orientales, usa referencias culturales coherentes: por ejemplo, motivos chinos para una aventura de guerrera del dragón; no mezcles escrituras o símbolos japoneses como si fueran chinos. Los motivos decorativos no deben confundir el aprendizaje del alfabeto español.

### 13.2 Mundos de aventuras, superhéroes y videojuegos

| Mundo original | Motivos y objetos para actividades |
|---|---|
| Héroes arácnidos | Arañas originales, telarañas, edificios, redes y emblemas propios |
| Guardianes del trueno | Martillos mitológicos genéricos, relámpagos, nubes, montañas, runas originales |
| Guardianes de las estrellas | Escudos de fantasía, estrellas, geometrías propias, armaduras, medallas |
| Detectives nocturnos | Murciélagos, lunas, siluetas urbanas, herramientas fantásticas, cuevas |
| Guerreros legendarios | Lazos genéricos, brazaletes, tiaras, templos, armaduras originales |
| Héroes de la velocidad | Rayos, caminos luminosos, estelas, circuitos, ciudades futuristas |
| Armaduras tecnológicas | Robots, piezas mecánicas, circuitos, reactores fantásticos, laboratorios |
| Aventura de plataformas | Hongos, monedas, tuberías, bloques, plataformas y flores de diseño propio |
| Circuito de campeones | Autos animados originales, pistas, banderas, trofeos, herramientas |
| Exploradores del espacio | Cohetes, planetas, astronautas, robots, galaxias |
| Mundo de juguetes | Bloques, vaqueros originales, juguetes espaciales, pelotas, trenes |
| Mundo de dinosaurios | Dinosaurios, fósiles, huevos, volcanes, selvas |
| Ciudad de monstruos amistosos | Monstruos originales, puertas mágicas, ojos divertidos, laboratorios |
| Exploradores submarinos | Peces, tiburones amistosos, submarinos, corales, tesoros |
| Mundo de construcción | Excavadoras, grúas, camiones, herramientas, edificios |
| Academia ninja | Personajes originales, bambú, pergaminos, templos y entrenamiento no violento |
| Dragones y caballeros | Escudos, castillos, dragones, caballeros originales, piedras mágicas |
| Criaturas coleccionables | Criaturas originales, huevos mágicos, evolución visual y exploración |

### 13.3 Motor de temas

Configura cada mundo mediante identificador, grupo de preferencias, paleta, objetos contables, objetos decorativos, fondos por capas, personajes secundarios, partículas, sonidos ambientales, recompensas y compatibilidad con mecánicas. Modifica fondos, colores, botones decorativos, marcos, iconos, mapas, efectos y objetos del juego sin duplicar la aplicación.

Los controles de navegación, las letras y números educativos y la estructura de interacción deben conservar su claridad. Usa recursos originales optimizados y la dirección artística de la sección 29. Permite ampliar el catálogo con cambios mínimos. Las combinaciones híbridas pueden ser una opción posterior siempre que respeten la coherencia visual.

## 14. Personaje guía (prioridad alta)

Crea acompañantes originales: sirena exploradora, dragón pequeño, robot amistoso, hada, astronauta, dinosaurio bebé, gato mágico, conejo, zorro, cachorro y héroe de fantasía.

El guía saluda, explica, ofrece pistas, celebra, motiva, reacciona a toques, expresa emociones y acompaña niveles. Puede desbloquear atuendos y accesorios. El perfil puede elegir un acompañante independientemente de los mundos rotativos; los personajes secundarios pueden variar con la ambientación. Permite desactivar el guía o reducir sus animaciones.

No hagas que el acompañante interrumpa constantemente ni que el niño dependa emocionalmente de él; su función es pedagógica y lúdica.

## 15. Voz natural en español latino (prioridad crítica)

### 15.1 Experiencia de voz

Español latinoamericano natural, preferentemente mexicano neutro. Voz cálida, humana, expresiva, clara y comprensible, como un buen docente infantil. Corrige los problemas actuales de pronunciación en inglés o con entonación incorrecta.

Cuatro categorías seleccionables con demostración previa: mujer, hombre, niño o voz juvenil masculina, niña o voz juvenil femenina. Utiliza voces sintéticas autorizadas o grabaciones con permisos; no clones menores reales, actores o personajes sin autorización.

Permite velocidad, volumen de voz, efectos y música por separado, y repetir instrucciones. La voz educativa tiene prioridad sobre música y efectos.

### 15.2 Precisión fonética

Audita vocales, letras, nombres de letras, fonemas, sílabas aisladas, palabras con tildes, diminutivos, números y operaciones. Distingue texto visible, texto hablado y, cuando proceda, indicación fonética específica. Normaliza números y signos («dos más tres» en lugar de confiar en que el sintetizador interprete `2 + 3`).

No utilices voz inglesa como respaldo. No confundas el nombre de una letra con su sonido. Las sílabas o fonemas aislados deben validarse escuchando el clip real: declarar un idioma en la API no garantiza una pronunciación adecuada.

### 15.3 Arquitectura y generación de audio

- Audita y reutiliza los clips naturales integrados existentes si su calidad es suficiente. Extrae recursos de forma segura, sin eliminar el original antes de comprobar equivalencia.
- Centraliza reproducción, cola, prioridades, cancelación, volumen y selección de voz.
- Crea catálogo con identificador de clip, texto visible, texto de locución, idioma, voz, versión, ruta y estado de validación. Añade marcas temporales cuando sean necesarias para cuentos.
- Prioriza audios naturales generados una sola vez, almacenados localmente: letras, sonidos, sílabas, palabras, números, instrucciones, mensajes motivacionales y cuentos.
- Implementa paquetes de voz descargables y caché local. No cargues las cuatro colecciones completas al arrancar. Cada paquete debe funcionar offline una vez descargado.
- Usa síntesis del navegador solo como respaldo, con voz española explícita y calidad aceptable; no la presentes como voz natural equivalente si no lo es.
- Si usas un proveedor externo para generar archivos, comprueba disponibilidad, precio, límites y licencia de reutilización. Prioriza gratuito o pago único. No contrates servicios ni generes gastos sin autorización.
- Nunca incluyas claves API en el frontend o repositorio. Genera audios por lotes mediante herramientas de desarrollo seguras y publica solo los archivos permitidos.
- Si el entorno de desarrollo no puede generar o verificar los audios reales, entrega catálogo, herramientas y reproducción funcional de los clips disponibles; identifica las voces y clips pendientes y no simules que existen.

### 15.4 Comportamiento obligatorio

Toda pantalla infantil debe explicar oralmente qué hacer, con botón grande de repetir en ubicación estable. Al tocar número, letra, sílaba o elemento educativo, debe sonar el audio correspondiente. En conteo, cada objeto marcado debe pronunciar el número en secuencia; al navegar, cancela audio obsoleto. No superpongas instrucciones, efectos y respuestas caóticamente. Gestiona desbloqueo de audio tras el primer gesto en navegadores móviles. Evita silencios largos y da feedback breve inmediato.

## 16. Frases motivacionales originales

Objetivo ampliable: catálogo de al menos 250 frases originales, clasificadas por contexto y compatibles con el catálogo de voces. Empieza con un conjunto pequeño realmente grabado y probado; amplía por lotes sin declarar audios inexistentes.

Contextos: acierto, primer acierto, varios aciertos, final de nivel, dominio, avance personal, esfuerzo, paciencia, error, reintento, pista, regreso y descubrimiento de premio. Algunas frases pueden adaptarse al mundo y habilidad; evita depender de síntesis en línea para personalizar nombres.

Ejemplos de aciertos: «¡Tus ideas brillan como estrellas!», «¡Acabas de despertar la magia de las letras!», «¡Misión cumplida, peque explorador!», «¡Cada día lees un poquito mejor!».

Ejemplos de error: «Estamos descubriendo cómo hacerlo. Probemos otra vez», «¿Qué tal si buscamos una pista juntos?», «No salió esta vez, pero ya sabemos un poquito más», «Vamos a probar de otra manera», «Te enseño un pequeño truco».

Celebra estrategias y esfuerzo sin elogios desproporcionados ni comparaciones. Evita repetir siempre la misma frase y no interrumpas el ritmo con mensajes largos después de cada respuesta. Alterna sonidos breves, frases cortas y celebraciones especiales.

## 17. Recompensas y coleccionables

Mantén estrellas de 1 a 3 al completar una sesión, nunca cero por completar el esfuerzo. No retires recompensas por errores o ausencias.

Premios vinculados al mundo activo: perlas, conchas, estrellas de mar, coronas submarinas; cristales y copos de hielo; manzanas, faroles y flores; escudos originales, capas, herramientas fantásticas, medallas; monedas originales, gemas, hongos y cofres de fantasía; fósiles, planetas, vehículos y otras colecciones propias.

Incluye álbum, vitrina de trofeos, accesorios del guía, decoración de un espacio propio, insignias por habilidades dominadas, recompensas por esfuerzo y desbloqueos visuales. La rotación de mundos no debe eliminar premios de colecciones anteriores.

Condiciones claras, sin apuestas, cajas de botín aleatorias, compras, presión por rachas ni pérdidas por dejar de jugar. El premio debe complementar el aprendizaje y no reemplazarlo.

## 18. Interfaz y experiencia infantil

La interfaz debe sentirse como un videojuego educativo infantil premium, no una web administrativa ni una presentación escolar.

Usa ilustraciones originales, botones amplios y redondeados, composición clara, contraste suficiente, profundidad, sombras suaves, tipografía legible, tarjetas interactivas, personajes expresivos y transiciones fluidas. Mantén una acción principal por pantalla, pocas opciones en niveles iniciales, apoyo visual y auditivo.

Los iconos de inicio, repetir audio, ayuda, pausa y volver mantienen lugar, aspecto básico y comportamiento entre mundos. La decoración no debe tapar contenido educativo ni dificultar contar, leer o escribir. No uses color como única señal de respuesta. Evita saturación, controles pequeños y menús textuales largos.

Aplica obligatoriamente el sistema artístico de la sección 29.

## 19. Efectos especiales y microinteracciones

Partículas, destellos suaves, ondas, estrellas, burbujas, rebotes, escala, brillo, confeti, corazones, cristales, hojas y copos. Vibración opcional cuando exista soporte, sin depender de ella. Sonidos originales breves y control de volumen.

Ejemplos: concha que se abre y libera burbujas, estrella que brilla, cristal que destella, flor que se abre, animal que saluda, cofre que se abre, cartas del memorama que giran, piezas que encajan satisfactoriamente, imagen del rompecabezas que cobra vida, letras y números que reaccionan al toque.

Distingue interacción pedagógica de decoración. Evita destellos intensos y rápidos, movimiento excesivo, efectos que sugieran respuestas involuntariamente y animaciones que bloqueen controles. Ofrece reducir movimiento (`prefers-reduced-motion` y ajuste propio), desactivar vibración y disminuir estímulos. Usa animaciones eficientes y limita partículas según capacidad del dispositivo.

## 20. Diseño responsive y PWA (prioridad crítica)

Soporta móviles pequeños y grandes, tablets, PC, pantallas táctiles y orientaciones vertical/horizontal. La tablet Android de 11 pulgadas es objetivo principal, pero no exclusivo.

- Usa CSS Grid/Flexbox, medidas fluidas, puntos de adaptación por ancho y alto, áreas seguras, Pointer Events, controles táctiles grandes y layouts que realmente se reorganizan.
- No reduzcas toda la interfaz como una imagen ni generes scroll horizontal accidental. Adapta memorama, trazado y rompecabezas al área útil. Mantén alternativas de toque para arrastrar.
- PWA real: manifest, iconos propios, `start_url` y `scope` correctos, service worker, pantalla de inicio, caché versionada, instalación y actualizaciones controladas.
- Prepara alojamiento estático HTTPS, como GitHub Pages. Usa rutas compatibles con el subdirectorio `/lea_app/` y evita rutas absolutas que fallen al desplegar. No asumas que abrir `file://` proporciona instalación PWA o service worker.
- Cachea la aplicación base y recursos necesarios; descarga paquetes grandes bajo demanda. Empaqueta tipografías autorizadas o usa alternativas locales. No dependas de CDN, fuentes externas ni API online durante las actividades offline.
- Tras la primera carga/descarga completa, verifica arranque offline, navegación, juegos y voces descargadas. Si faltan recursos, muestra instrucciones claras al adulto en vez de dejar al niño bloqueado.
- Las actualizaciones deben preservar datos y no interrumpir una ronda en curso. Separa la versión de caché de la versión de datos del usuario.
- Solicita almacenamiento persistente cuando sea compatible, sin prometer que nunca será eliminado. Gestiona falta de espacio y errores de caché de forma segura.

## 21. Guardado y recuperación del progreso

La sincronización entre dispositivos no es prioridad inmediata, pero el guardado local fiable sí debe existir desde la base.

Usa preferentemente IndexedDB para perfiles, historial, habilidades, niveles, sesiones, recompensas y datos estructurados; localStorage para preferencias simples cuando sea apropiado. Audita y migra la clave existente `leah_progress_v2` dentro del mismo origen web, con datos versionados, migraciones idempotentes y copia previa cuando sea viable.

- Guarda automáticamente avances, niveles, dominio, historial, preferencias, voz, acompañante, temas favoritos y coleccionables.
- No borres datos al cambiar de tema, dificultad, actualizar la PWA o recargar.
- Gestiona errores de escritura y almacenamiento; no muestres «guardado» si falló.
- Implementa exportación/importación JSON, validación de versión y esquema, confirmación de restauración y respaldo previo a operaciones destructivas. Puede completarse después de la base, pero conviene adelantar una exportación sencilla para proteger progreso real.
- En una fase posterior, transferencia entre dispositivos, copias manuales y sincronización opcional económica o gratuita, sin cuenta obligatoria.
- Considera que el navegador puede borrar almacenamiento, que los perfiles de navegador y orígenes son independientes y que desinstalar puede perder datos. No prometas persistencia absoluta; ofrece respaldo real.
- No almacenes datos infantiles innecesarios ni envíes progreso a terceros por defecto.

## 22. Panel para padres (prioridad alta)

Área separada, con acceso mediante gesto de adulto (por ejemplo, pulsación prolongada y confirmación), evitando aperturas accidentales. No afirmes que esto es autenticación fuerte.

Muestra niveles, dominio estimado por habilidad, letras, sílabas, palabras, escritura, números, sumas, restas, memoria, rompecabezas, errores frecuentes, historial, tiempo aproximado y sugerencias de práctica. Distingue resultados asistidos de autónomos y muestra «datos insuficientes» cuando corresponda. No emitas diagnósticos de aprendizaje.

Permite gestionar perfiles, dificultad por área, duración de sesiones, voz, audio, temas permitidos/favoritos, rotación, guía, efectos, accesibilidad, descargas offline y respaldos. Incluye explicaciones simples para el adulto y confirmación de acciones destructivas.

## 23. Arquitectura modular, optimización y alcance

El proyecto debe ser robusto y fácil de continuar sin convertirse en un desarrollo interminable. Reutiliza componentes y evita servicios recurrentes, dependencias y complejidad innecesarios.

Separa al menos:

- Contenido educativo validado y catálogo de habilidades/prerrequisitos.
- Motor adaptativo y generador de ejercicios.
- Motor de niveles/sesiones y registro de minijuegos.
- Motor de audio y manifiestos de voces.
- Motor de temas, rotación y biblioteca gráfica original.
- Motor de recompensas.
- Perfiles, almacenamiento, migraciones y respaldo.
- Interfaz, accesibilidad, PWA y pruebas.

**Modelo de composición:** contenido educativo (qué aprende) × mecánica (cómo aprende) × mundo temático (dónde juega) × recompensa (qué consigue). Estos sistemas deben ser independientes y declarar compatibilidad. No programes cientos de juegos individuales: genera combinaciones válidas a partir de datos y componentes.

Puedes conservar JavaScript modular sin framework o elegir un stack ligero si lo justificas por la estructura actual. No migres por moda. La aplicación debe poder desplegarse como sitio estático; documenta los comandos de desarrollo, pruebas y build si existen.

Optimiza carga, memoria, imágenes, audios, animaciones, batería y caché. Usa carga diferida, recursos gráficos reutilizables, SVG optimizados, WebP cuando corresponda y animaciones CSS/Canvas eficientes. No incrustes todos los nuevos paquetes de voz en un único HTML enorme si hay una solución modular más mantenible.

No instales servicios de pago, contrates APIs ni expongas claves sin autorización. Mantén un inventario de licencias de recursos y dependencias. Elige soluciones gratuitas o de pago único.

## 24. Orden de implementación y prioridades

Implementa de forma autónoma dentro de tus capacidades y permisos reales. Cada fase debe terminar con una versión funcional y comprobable. No preguntes por cada decisión menor; registra supuestos, riesgos y bloqueos. No hagas un rediseño gigante sin pruebas intermedias.

### Fase 1. Base educativa sólida

Auditar y proteger el código original, modularizar de forma incremental, implementar catálogo de habilidades, motor adaptativo, niveles, dificultad configurable, audio central, guardado local, responsive y PWA base. Preservar y probar juegos existentes. Definir desde el principio tokens visuales y contratos de temas para no rehacer la interfaz. Validar voz en español latino con clips reales disponibles.

### Fase 2. Contenido educativo funcional

Lectura, escritura, números, sumas, restas, memorama y rompecabezas. Introducir contenidos y minijuegos gradualmente con dificultad real, ayudas y pruebas. No sacrificar los módulos solicitados por dedicar tiempo a decoración.

### Fase 3. Experiencia visual

Motor de temas, rotación automática, mundos representativos, biblioteca original consistente, acompañante, mapas, microinteracciones, animaciones, recompensas y colecciones. Ampliar catálogo aprovechando componentes. Aplicar secciones 28–29.

### Fase 4. Experiencia avanzada

Cuentos interactivos, panel para padres, estadísticas, cuatro paquetes de voz de calidad comprobable, catálogo ampliado de mensajes, respaldo/restauración, mejoras de accesibilidad y expansión de niveles y temas. La calidad del audio disponible debe trabajarse desde fase 1, no posponerse hasta aquí.

### Fase 5. Pruebas y optimización

Pruebas de regresión, accesibilidad, dispositivos, audio, motor adaptativo, datos, instalación, offline y rendimiento. Corregir errores, eliminar funciones ficticias y documentar pendientes reales.

### Prioridades de producto

| Prioridad | Requisitos |
|---|---|
| Crítica | Audio natural latino, navegación sin lectura, aprendizaje adaptativo, dificultad y niveles progresivos, lectura/escritura, responsive y PWA |
| Muy alta | Números, sumas/restas, memorama, rompecabezas, rotación temática, arte unificado, variedad de juegos |
| Alta | Guía, cuentos, efectos, recompensas, panel de padres y ampliación curricular |
| Media | Respaldo avanzado y transferencia entre dispositivos (guardado local básico desde fase 1) |
| Posterior | Sincronización opcional entre dispositivos |

Metas de expansión (150+ niveles, 25+ mecánicas, 250+ frases y catálogo de mundos) no deben impedir entregar una primera versión útil. Construye una base extensible y completa los objetivos mediante iteraciones. No marques una meta como lograda si solo hay datos de ejemplo o botones sin implementación.

## 25. Criterios de aceptación y pruebas

Una funcionalidad no está terminada hasta que se compruebe que:

- Un niño que no lee puede entender y utilizar la actividad con audio, iconos y demostraciones.
- Las instrucciones se escuchan, pueden repetirse y no interfieren con otros audios. Las voces disponibles están en español latino; la pronunciación de letras, sonidos y sílabas se ha validado cuando sea posible.
- Los botones, gestos, ayudas, pausas y navegación funcionan. No hay pantallas ficticias ni botones decorativos presentados como funcionales.
- El conteo dice cada número y no cuenta objetos dos veces. Las sumas, restas, distractores y parejas son correctos.
- El motor adaptativo modifica ejercicios según el desempeño, respeta prerrequisitos, no confunde ayuda con dominio y conserva progreso por habilidad.
- Los niveles son significativos y el error no genera castigo. La dificultad manual y automática funcionan según lo documentado.
- Memorama y rompecabezas son jugables a distintas dificultades, con controles adaptados y alternativas accesibles.
- La rotación cambia ambientaciones entre actividades, respeta filtros y favoritos, no se repite excesivamente ni modifica dificultad o progreso. Los escenarios comparten estilo original consistente.
- Los efectos son agradables, desactivables, no tapan respuestas y no degradan el rendimiento de forma importante.
- Funciona en pantallas pequeñas, tablet y escritorio, vertical y horizontal, sin controles fuera de pantalla ni desbordamientos accidentales.
- Se puede instalar como PWA en entornos compatibles; tras la descarga, funciona offline. Actualizar y recargar conserva progreso y recompensas.
- El almacenamiento maneja errores y, cuando esté implementado, exportar/importar restaura los datos correctos.
- Las funcionalidades anteriores no se rompen. Los recursos gráficos y sonoros tienen procedencia y licencia permitidas.

Pruebas sugeridas: unitarias de generadores de ejercicios, adaptación, rotación, migraciones y recompensas; integración de audio y almacenamiento; recorridos de interfaz con navegador automatizado cuando esté disponible. Prueba anchos representativos (p. ej. 360, 390, 768, 800, 1024 y 1366 CSS px), ambos sentidos de orientación, offline y actualización. No confundas emulación con prueba física: documenta lo que falte validar en la tablet de Leah, especialmente pronunciación, ergonomía y fluidez.

## 26. Entrega y documentación continua

Al terminar cada fase, entrega código funcional, resumen de cambios, archivos modificados, instrucciones de ejecución e instalación, pruebas realizadas y resultados, errores corregidos, pendientes, limitaciones, decisiones y costos externos si existieran.

Actualiza README y mantén un archivo de seguimiento, por ejemplo `LEA_DESARROLLO.md`, con estado real de cada requisito, decisiones de arquitectura, pasos de la siguiente fase y referencias a pruebas. Conserva `LEA_ESPECIFICACION.md` como fuente de requisitos; no reduzcas objetivos ni reescribas la visión del propietario sin justificar y pedir autorización cuando cambie el alcance.

Si tienes acceso de escritura, usa una rama de desarrollo y commits pequeños por cambios coherentes. No publiques, despliegues, fusiones a `main` ni realices gastos sin autorización correspondiente. Si no dispones de acceso a los archivos, informa exactamente qué necesitas; no simules cambios, commits, pruebas o generación de recursos.

## 27. Instrucción de ejecución

No te limites a producir otro plan. Lee los archivos del repositorio y este documento completo, audita el estado real y comienza a implementar la primera fase funcional. Elabora solo el plan mínimo necesario para trabajar, realiza cambios verificables, ejecuta pruebas disponibles y continúa según capacidad y permisos.

La meta final es una aventura educativa atractiva, eficiente, amable y adaptable a cada niño. La calidad del aprendizaje, voz natural y ausencia de frustración prevalecen sobre el número de funciones, el brillo visual o una fecha artificial de entrega. No prometas resultados educativos garantizados.

## 28. Ambientación temática dinámica (requisito obligatorio y prevalente)

### 28.1 Preferencias y rotación

No quiero que la aplicación permanezca siempre en un mundo elegido. Debe sorprender al niño con cambios de ambientación a lo largo de sus actividades.

Configuración: Temáticas de niña, Temáticas de niño, Todas las temáticas o Selección personalizada. El conjunto predeterminado se puede sugerir a partir del perfil y el adulto puede cambiarlo. Todos los mundos estarán disponibles para cualquier perfil. La categoría elegida filtra la selección artística, no el contenido pedagógico.

Por defecto, rota automáticamente entre mundos compatibles al cambiar de juego, actividad, sesión, nivel o aventura. Favorece cambios perceptibles entre actividades; mantén el escenario estable durante una ronda y evita modificarlo mientras hay una instrucción o interacción en curso. Si varias rondas forman una actividad coherente (por ejemplo, un rompecabezas), conserva el mundo hasta que termine. Usa transiciones suaves.

Motor de selección: distribuye temas equilibradamente, evita repetir los últimos mundos cuando haya alternativas, permite favoritos, exclusiones, pequeñas variaciones de escenario y selección fija opcional. Si solo queda un tema, úsalo sin fallar. Conserva la elección durante la actividad y registra el historial de rotación por perfil. El conjunto de temas no modifica niveles, dominio, ejercicios ni premios previamente obtenidos.

### 28.2 Integración real con las mecánicas

No quiero un fondo distinto con exactamente los mismos objetos. Los mundos cambian los objetos contables, piezas, cartas, decoración, personajes secundarios, botones ornamentales, partículas, ambiente sonoro y recompensas, según la mecánica.

Ejemplos para el conjunto de niña:

- Contar perlas y conchas en el reino submarino.
- Sumar cristales en el palacio de hielo.
- Construir palabras en el bosque encantado.
- Restar manzanas en una aldea mágica.
- Trazar letras sobre un pergamino oriental.
- Jugar memorama con objetos de cuentos y princesas originales.
- Armar el rompecabezas de un castillo mágico.
- Atrapar sílabas entre faroles flotantes.

Ejemplos para el conjunto de niño:

- Contar monedas en una aventura de plataformas.
- Sumar herramientas de héroes.
- Restar meteoritos en el espacio.
- Formar palabras en una ciudad arácnida.
- Trazar números en una academia de héroes.
- Jugar memorama con vehículos y objetos fantásticos.
- Armar rompecabezas de dinosaurios.
- Atrapar letras en una tormenta de relámpagos.

Los ejemplos no son combinaciones exclusivas. Un mismo juego debe admitir muchos mundos compatibles sin reprogramarse. El motor debe comprobar que los objetos se distingan y que no alteren la respuesta correcta. Los controles fundamentales y los símbolos educativos mantienen posición y legibilidad.

### 28.3 Recompensas y continuidad

Las recompensas se corresponden con el mundo que se juega y se almacenan en colecciones independientes. El mapa de avance representa habilidades y puede cambiar de decoración, pero nunca cambia la ruta educativa al cambiar de ambientación. El guía elegido puede mantenerse como figura familiar entre mundos.

## 29. Dirección artística unificada, moderna y animada (requisito obligatorio)

### 29.1 Identidad visual

Todos los mundos, personajes, objetos, cartas, rompecabezas, recompensas, iconos y fondos deben parecer creados por un mismo estudio de arte. LEA debe sentirse como un videojuego infantil premium con identidad original, no una colección de páginas web con fondos encontrados en internet.

Estilo: cartoon 2D contemporáneo con volumen suave (apariencia 2.5D cuando convenga), formas orgánicas redondeadas, personajes adorables y expresivos, colores pastel y suaves, acentos vivos equilibrados, sombras delicadas, iluminación difusa, degradados moderados, profundidad por capas, texturas sutiles y acabados limpios. Usa tipografía clara para lectoescritura, contraste suficiente y jerarquía visual consistente.

Evita diseños anticuados, clipart mezclado, fotografías, imágenes genéricas de internet, fondos estáticos desconectados de la mecánica, contornos negros gruesos, neón excesivo, sombras agresivas, estética escolar o administrativa, plantillas genéricas, botones cuadrados aburridos, recursos de baja resolución, pantallas saturadas y copias de personajes comerciales. Los emojis son apoyo ocasional o respaldo, no la identidad artística principal.

### 29.2 Sistema de diseño reutilizable

Define antes de ampliar el catálogo:

- Paleta general y paletas secundarias de cada mundo.
- Proporciones de personajes, ojos, expresiones, siluetas y contornos.
- Iluminación, sombras, volumen, texturas y acabados.
- Iconos, botones, marcos, tipografías, tamaños y espaciados.
- Animaciones, partículas, transiciones y celebración.
- Apariencia y escalas de objetos, tarjetas, premios y piezas.
- Reglas de contraste, estados interactivos y reducción de movimiento.

Centraliza tokens de diseño, componentes y biblioteca original. Cada mundo cambia motivos y paleta sin cambiar el lenguaje artístico. Mantén la lectura de letras y números como prioridad. Usa ilustraciones de autoría propia, vectores y recursos permitidos; no simules una biblioteca artística terminada con enlaces a imágenes aleatorias.

### 29.3 Escenarios vivos por capas

Construye escenarios a partir de fondo base, planos intermedios, decoración ambiental, objetos animados e interactivos, zona pedagógica y partículas, según convenga. Evita usar una única imagen estática como toda la ambientación.

- Reino submarino: peces nadando lentamente, burbujas ascendentes, corales suaves, rayos de luz, conchas que se abren, perlas brillantes.
- Palacio de hielo: copos suaves, cristales que brillan, muñecos de nieve originales que reaccionan, auroras y destellos.
- Bosque encantado: mariposas, hojas móviles, animales que se asoman, luciérnagas y flores interactivas.
- Ciudad de héroes: nubes, luces ambientales, herramientas animadas, energía suave, redes decorativas.
- Aventura de plataformas: hongos originales, monedas giratorias, plataformas, nubes, flores mágicas y estrellas.

Usa SVG, CSS, Canvas, WebP y componentes reutilizables donde sean apropiados. No generes cientos de fondos gigantes. Durante instrucciones o tareas de concentración, disminuye las animaciones ambientales. La ambientación debe funcionar también con movimiento reducido.

### 29.4 Microinteracciones integradas

Los personajes saludan, los objetos reaccionan al toque, los botones tienen pequeñas respuestas elásticas, las tarjetas giran, las piezas encajan y los elementos educativos cobran vida. Aplica las reglas de audio, accesibilidad y rendimiento de las secciones 15, 18, 19 y 20.

### 29.5 Verificación artística

Compara pantallas reales de varios mundos, no solo la portada. Verifica que paletas, proporciones, sombras, iconos, objetos, recompensas, animaciones y personajes mantengan coherencia, que el cambio de mundo sea claramente visible y que la actividad sea fácil de entender. Empieza con un conjunto representativo bien realizado (por ejemplo, sirenas, hielo, bosque, héroes, plataformas y espacio) y amplía de manera consistente. No declares el resto de mundos terminados hasta que tengan sus recursos e integración real.

**Resultado esperado:** un universo de aventuras dinámicas, tierno, moderno, con magia, alegría y descubrimiento, que mantenga una navegación familiar y haga del aprendizaje la prioridad.

---

## Anexo A. Contratos de datos sugeridos

Estos campos son una guía técnica ampliable, no una obligación de adoptar un framework o formato particular.

| Entidad | Campos mínimos sugeridos |
|---|---|
| Habilidad | id, área, nivel, prerrequisitos, objetivos, ejemplos, reglas de dominio |
| Contenido | id, habilidad, texto visible, texto hablado, referencia de audio, ilustración, dificultad, respuestas válidas |
| Mecánica | id, tipos de contenido compatibles, controles, ayudas, dificultad, criterios de éxito |
| Mundo | id, grupo de preferencias, tokens de estilo, objetos, capas, efectos, recompensas, compatibilidad |
| Voz/clip | voiceId, clipId, idioma, texto hablado, ruta, versión, estado de validación |
| Perfil | id, preferencias, nivel inicial, voz, mundos permitidos/favoritos, acompañante |
| Intento | profileId, skillId, itemId, resultado, intentos, ayudas, fecha |
| Progreso | profileId, skillId, dominio estimado, evidencia, próximo repaso, niveles completados |
| Recompensa | id, worldId, condición, recurso gráfico, estado de desbloqueo |

## Anexo B. Definición de primera entrega útil

Como criterio operativo inicial, no como reducción del alcance: conserva juegos actuales, protege el progreso, permite dificultad automática y manual, incorpora al menos una ruta educativa real con niveles crecientes, audio central en español con los clips existentes que se verifiquen, navegación infantil, PWA base y pruebas. Integra de forma incremental el memorama, rompecabezas, escritura, restas y los mundos representativos en las siguientes entregas funcionales. Registra explícitamente los pendientes del catálogo completo y de las cuatro voces.

No se requiere comprar servicios, generar todo el arte ni todas las voces para comenzar a desarrollar; sí se requiere ser transparente sobre qué funciona y qué falta. El propietario desea minimizar el tiempo de desarrollo sin sacrificar calidad educativa y experiencia infantil.

---

## Anexo C. Decisión Definitiva del Propietario sobre Paquetes de Voz (Revisión Integral LEA 2.0)

Tras la integración de los paquetes de audio naturales generados e incorporados por Muse (commit de referencia `20b6a34c07d454c159398c613faab292b2df36b`), el propietario estableció como regla definitiva de producto para la entrega final de LEA 2.0:

1. **Únicamente 2 voces oficiales en toda la aplicación**:
   - **Voz femenina** (`femenina-natural`, `public/audio/femenina-natural/`, **630 archivos MP3**).
   - **Voz masculina** (`masculina`, `public/audio/masculina/`, **630 archivos MP3**).
   - Total conservado intacto: **1,260 archivos MP3 (~68.4 MB)**.
2. **Retiro definitivo de las voces infantiles simuladas**: se eliminan `infantil-femenina` e `infantil-masculina` de la interfaz, del onboarding y del Panel de Padres. Cualquier perfil o respaldo anterior que tuviera guardada una voz infantil se migra automáticamente y sin pérdida de datos (`infantil-femenina` → `femenina-natural`, `infantil-masculina` → `masculina`).
3. **Conservación estricta**: los 1,260 archivos MP3 oficiales deben preservarse intactos y nunca regenerarse ni sustituirse por voces robóticas.

---

## Anexo D. Decisiones visuales aprobadas y refinamiento (13 de diciembre de 2026)

Este anexo prevalece ante cualquier criterio anterior incompatible. La referencia visual obligatoria es `LEA_diseno_aprobado.html` (inicio y actividades), no la lógica de demostración. Repositorio vigente: `davidmelo95/LEA-APP`.

- Fantasía contemporánea: interfaz limpia, superficies claras y contrastadas, ilustración vectorial pastel, profundidad por capas, animaciones reconocibles; no minimalismo extremo ni apariencia publicitaria. Mantener el saludo legible y el botón Continuar jugando blanco.
- Logotipo pequeño: libro abierto sonriente, coral y crema, separador verde, texto lea. en minúsculas verde/lavanda. Icono PWA: libro sin letras, versiones normal, maskable y monocromática; Material You sujeto al navegador y launcher.
- Inicio: logo, estrellas, audio, acompañante, saludo, continuación, Lectura/Escritura/Matemáticas/Juegos. Ajustar alturas y márgenes para caber en teléfono estándar; permitir scroll natural cuando haga falta. Barra Inicio/Aventura/Tesoros/Padres fija, flotante, cuatro columnas, área segura y espacio reservado, sin ocultar contenido. Ocultarla en juego.
- Submenús: iconos reconocibles de 56–76 px como referencia, texto sin recortes, tarjetas equilibradas y sin SVG gigantes. Actividades: pregunta clara de 18–21 px, operación de 40–52 px y respuestas grandes (64–80 px orientativos en móvil estándar); controles principales de 48 px o más. Escalar objetos según cantidad y espacio real; no reducirlos indiscriminadamente ni recortar por overflow.
- Los 32 mundos deben tener composiciones propias, no sólo un monumento sobre colinas recoloreadas. Castillo de hielo integrado en terreno, montañas, camino y nieve descendente; salón de baile interior con columnas, lámparas y suelo. Escenarios adaptables a vertical y horizontal, elementos ambientales reconocibles con movimientos propios. Selector discreto de revisión de los 32 mundos, temporal, sin cambiar preferencias persistentes, accesible desde inicio y con retorno a rotación automática.
- **El mundo permanece fijo durante toda la sesión (rondas 1–6), incluso al alternar mecánicas.** La rotación se realiza al iniciar otra sesión, excepto mundo fijo o historia con continuidad. No cambiar fondo, avatar ni música a mitad de sesión.
- Conservar avatar permanente elegido y acompañante; aplicar vestuario/accesorios temporales temáticos sin reemplazar identidad. Objetivo 10–15 objetos por mundo, reconocibles y pedagógicamente correctos; 8–12 recompensas por mundo con ilustración y condiciones reales, sin azar compulsivo ni compras.
- Voz: mantener nombre visible Leah; enviar «Lea» a locución española (Le-a), verificar al oído; narrar número real de estrellas y premio obtenido. Preservar 1,260 MP3 de Muse, dos voces oficiales. Música instrumental local, variada, de volumen independiente, atenuada al hablar, constante durante sesión, sin servicios de pago.
- Pruebas: comprobar compilación, tipado, unidad, navegación, progreso, offline, 12 resoluciones y galería de 32 mundos; revisar capturas y límites reales de elementos. Contraste 4.5:1 normal, 3:1 grande. Documentar evidencia asociada a cada commit; no trasladar resultados antiguos a versiones nuevas sin repetir pruebas.

Las observaciones recientes sobre inicio fueron aclaradas: logo y acompañante sí aparecen; la captura mostraba scroll inferior. El problema es distribución vertical y navegación, no desaparición de la cabecera. No rediseñar de nuevo los elementos ya aprobados.

## Anexo E. Observaciones de uso del propietario (13 de diciembre de 2026)

Requisitos adicionales de aceptación: bienvenida grabada al iniciar o primer gesto permitido por Android; música diferente por mundo y voz natural sin sustituir los MP3 Muse; abecedario colorido con las 27 letras visibles simultáneamente sin paginación ni scroll; imágenes y palabras de sílabas proporcionadas; escenarios integrados con flora, fauna, arquitectura y actores temáticos reconocibles (dinosaurios, naves y planetas, cerezos y grillo azul originales, edificios en ciudades); guía de inicio del trazo visible y recorrido completo antes de éxito; color de barras del sistema cuando el navegador y Android lo permitan; consigna visual y audible de misma letra inicial en los ejercicios afectados; variedad pedagógica y avance real de dificultad; estrellas sin recorte ni contenedor cuadrado. Mantener reglas previas, sin copias de personajes de terceros ni cambios destructivos de progreso.

## Anexo F. Ajustes tras prueba en Android (13 de diciembre de 2026)

Luna, la conejita del diseño aprobado, será la única mascota seleccionable. Mantener su vestuario temático, accesorios y animaciones; migrar la identidad anterior sin tocar estrellas, colecciones ni avances. Los 30 diseños anteriores pueden permanecer como código histórico, no como opciones infantiles. Abecedario de 27 tarjetas blancas con contornos pastel discretos. El aviso offline no debe superponerse a los controles. Selector simple desde Inicio y Padres: niña/fantasía, niño/aventuras, todos, personalizado, modo fijo opcional, guardar preferencias sin que una vista previa las anule. Preservar las variaciones musicales ya aprobadas; mejorar cobertura de grabaciones Muse, exportar locuciones pendientes y registrar fallos de reproducción por separado. No sustituir las dos voces ni afirmar que se eliminó TTS mientras falten grabaciones. Los cambios artísticos adicionales de escenarios quedan sujetos a observaciones puntuales del propietario.

## Anexo G. Familia de mascotas, vestidor y navegación ilustrada

Sustituye la mascota única del Anexo F por exactamente ocho animales de la misma línea visual de Luna: niña, conejita, gatita, osita y perrita; niño, dinosaurio, león, perrito y osito. Luna conserva su geometría original y es predeterminada para niña; elección libre entre grupos. Todas las mascotas comparten expresión, animación, proporciones y prendas. Outfit automático según mundo o conjunto ganado fijo; cada conjunto de mundo se desbloquea al ganar el primer tesoro de vestuario (o accesorio/primer tesoro si no hay vestuario). Los accesorios se ganan por estrellas acumuladas, sin gasto. Aventura: cuatro caminos ilustrados, recomendación, progreso real, áreas y etapas de tres niveles, repaso y práctica libre. Tesoros: álbum de diez tesoros por mundo, vestidor visual y mascotas, colores pastel, ilustraciones y estados claros. Mantener niveles, premios, progreso y recursos existentes. En esta etapa no modificar audio, música ni arte de escenarios.

## Anexo H. Motivación educativa y personalización ampliada

Sin compras, gasto de estrellas, publicidad, azar, rachas obligatorias, caducidad ni pérdida por errores. 96 accesorios totales: seis categorías de 16, 12 iniciales (dos por categoría), 64 vinculados a mundos (2 y 4 aventuras completas por mundo), 20 de progreso (10 accesorios anteriores con sus requisitos de estrellas, dos primeros niveles dominados y ocho misiones de práctica combinada). Se pueden combinar seis prendas y escoger entre tres colores por prenda. Conservar prendas previas y los 32 conjuntos automáticos/ganados. Mostrar el siguiente regalo con requisito exacto, progreso y meta opcional elegida; permitir escoger el mundo de la siguiente aventura sin alterar las preferencias. Los 64 muebles se consiguen a razón de dos por mundo (1 y 5 aventuras) y pueden colocarse o retirarse en ocho espacios fijos de una habitación ilustrada. Álbum de 16 colecciones de cuatro estampitas, asociadas a dos mundos cada una, ganadas tras una y cuatro aventuras. 40 trofeos: 33 por niveles dominados (1, 5 y 10 en cada una de las once áreas), siete por otros hitos explícitos. Ocho misiones opcionales de práctica de dos áreas, con progreso acumulado. Biblioteca de los ocho cuentos existentes, desbloqueo progresivo por lectura o cuento anterior; acceso libre original no se elimina. El progreso se conserva más allá de los últimos 80 registros de sesión. En esta etapa no alterar audio, música ni escenarios. El equilibrio es provisional y debe ajustarse con uso real, cuidando el bienestar.

## Anexo I. Renovación de uso y ambientación tras las pruebas Android

El atuendo manual es un modo exclusivo: desactiva las capas automáticas del mundo, conserva las seis prendas elegidas y usa ropa neutra del animal. El modo de conjunto fijo conserva el conjunto elegido, no el mundo actual. Vestidor y casita con vista previa persistente durante selección móvil; casita con ocho zonas seleccionables directamente. Dino redibujado. Padres: menú de siete tareas (progreso, perfiles, aprendizaje, voz, escenarios, accesibilidad, instalación/respaldo); no mostrar identificadores internos de ejercicios y sustituir imágenes de memorama por ilustración y nombre. Android: actualizar theme-color y fondo del documento e inset inferior disponible; la barra de navegación nativa queda bajo control del sistema/navegador, no se promete cambio dinámico universal.

Economía: totalStarsEarned sigue siendo acumulado histórico y el saldo resta spentStars. Mantener las 96 prendas y 64 decoraciones de aprendizaje gratuitas; añadir seis prendas y ocho decoraciones de tienda opcionales, de 2 a 4 estrellas, sin dinero real, sin doble cobro ni saldo negativo. Ahora 102 prendas y 72 decoraciones, además de los 32 conjuntos. Conservar compras, prendas, niveles y tesoros mediante migración y respaldo.

### Escenarios e identidad de objetos

Renovación de 25 mundos con la misma familia vectorial, motivos visibles alrededor y encima de la mascota, sin sobreponer controles. Cada mundo mantiene diez objetos de actividad y diez tesoros con los IDs originales. Los motivos nuevos se reutilizan en matemáticas, memorama, lógica y rompecabezas, tesoros, estampitas y emblemas de prendas/muebles cuando corresponda; nunca sustituir la ilustración semántica de una palabra/letra por un adorno. Se revisan hadas (azul y verde/amarilla), sirenas (cangrejo rojo, peces, conchas), bosque (manzanas, conejitos, cervatillos), biblioteca (estantes, vela y tetera animadas, rosa), torre (torre, camaleón, luciérnagas y faroles amarillos), lago (ranita y nenúfares), sueños (rosas cayendo), mil estrellas (palacio integrado, tapetes, lámpara), océano (vela crema, barquito café, cerdito blanco con manchas, flores rosa suave, conchas, olas y estrellas), arquera (flechas en ambos sentidos, casa y diana), dragones (paisaje de fantasía asiática), héroes arácnidos (atardecer, arañas, telarañas y planeador), trueno (montañas, templo, guerrero nórdico, casco, martillo y rayos), guardianes (planetas y naves distribuidos), detectives (noche, murciélagos y cartas), legendarios (ciudad y héroe volador original), armaduras (laboratorio), plataformas (hongos café/crema, tuberías verdes, estrellas saltando), juguetes (juguetería), dinosaurios (volcán, voladores y dinosaurios terrestres variados), monstruos (fábrica con puertas y criaturas), construcción (grúas, excavadoras y edificios en proceso), ninja (bambú, azul/verde, templo), caballeros (piedra, caballos, caballeros y dragones), criaturas mágicas (grupo niña, unicornios y fantasía). Las referencias son conceptuales; diseño original, sin logos, nombres ni diseños oficiales dentro del juego. 15 mundos niña y 17 niño. Los siete mundos no solicitados conservan sus composiciones previas. 50 motivos vectoriales originales incorporados. Se conservan los audios MP3 y música; los nombres renovados pueden necesitar grabaciones nuevas, no producidas en esta etapa.


## Anexo J. Continuidad independiente de la IA (13 de diciembre de 2026)

Por aprobación del propietario, mantener la memoria del proyecto en GitHub. [AGENTS.md](AGENTS.md) define el protocolo de trabajo; [LEA_ESTADO_ACTUAL.md](LEA_ESTADO_ACTUAL.md) resume decisiones vigentes y punto de relevo; [LEA_PENDIENTES.md](LEA_PENDIENTES.md) registra aceptación y prioridades; [CHANGELOG.md](CHANGELOG.md) conserva el historial. Cada cambio debe actualizar los documentos afectados en el mismo bloque, distinguir decisiones aprobadas de propuestas y pruebas de aceptación física, y conservar requisitos sustituidos como historia. Los anexos D–I tienen precedencia cronológica para conflictos de producto; G sustituye F en mascotas e I modifica H sólo respecto de la tienda opcional. No se introducen cambios funcionales en este anexo.


## Anexo K. Correcciones de prueba física y continuidad pedagógica (13 de diciembre de 2026)

Decisiones del propietario: evitar que animales terrestres, palmeras y barcos floten en cielo o árboles (especialmente bosque, océano, arquera y deseos); redibujar hadas; enriquecer sirenas con corales y muchas burbujas; palacio de mil estrellas de fantasía ecléctica mogol/islámica; mantener área inferior Android negra en vez de color dinámico (sistema/navegador conserva autoridad nativa). Demarcación gráfica clara entre ganado/utilizable, equipado y no ganado, sin depender sólo del color. Esto prevalece sobre Anexo I donde haya conflicto.

Pedagogía: continuar exactamente el contenido que se está aprendiendo, incluyendo familia/sílaba seleccionada en práctica libre; no sugerir otra área, mecánica incompatible ni niveles no aprendidos. El modo de aventura avanza por prerrequisitos y evidencia de dominio; la práctica libre explícita sigue disponible, separada de la recomendación guiada. Construir oraciones con sílabas demostradas, empezando por frases cortas y ampliando vocabulario, ilustraciones fieles, operaciones y dificultad real sin repetir innecesariamente. Mantener ayuda, voz, esfuerzo y autonomía separados. Ampliación de variedad es un objetivo continuo, no una cantidad de ejercicios ya certificada.

Sincronización nube: el propietario pregunta por una opción fácil y gratuita; no se ha aprobado proveedor ni activado cuenta o servicio. Propuesta a evaluar: Firebase Spark con Google Auth y Firestore, o Drive appDataFolder para respaldo personal. Opcional desde Padres, consentimiento adulto, local-first y sin tarjeta/servicio pago obligatorio, mínimo de datos, reglas por UID, sincronización de progreso sin duplicar estrellas/premios/compras, resolución de conflictos y exportación JSON. No subir audios ni exigir conexión. No almacenar credenciales ni datos privados en el repositorio.


## Anexo L. Plan integral autorizado y ampliación curricular (13 de diciembre de 2026)

El propietario autoriza trabajar las seis etapas sin pedir autorización por cada modificación menor: 1) validar PR #6; 2) fortalecer motor pedagógico acumulativo; 3) ampliar a 500 palabras ilustradas, 300 oraciones graduadas, miles de operaciones, modalidades nuevas, menor repetición entre sesiones y composición propia; 4) auditar los 32 mundos; 5) implementar sincronización opcional gratuita con Google/Firebase, manteniendo local-first; 6) validar e integrar únicamente cambios probados. No se autoriza gasto ni pérdida de datos, audios o recursos.

En esta iteración: Inicio reanuda última sílaba/familia elegida (metadatos opcionales en sesión) o nivel/área reciente. Recomendación guiada de lectura comprueba dos aciertos autónomos y dominio reciente >=70 por sílaba de la familia; si faltan, muestra refuerzo relacionado y conserva el objetivo de retorno. Se mantiene acceso explícito a práctica libre, y no se revocan niveles. Priorizar objetivos aún no dominados y enfriar hasta ocho ítems recientes dominados no vencidos, con fallback si no hay alternativas; no eliminar repasos debidos. Los ejercicios con alcance curricular explícito no deben caer en bancos de familias desconocidas.

Contenido: 150 palabras en total (69 nuevas respecto a PR #6 validado, 59 con SVG original adicional y 10 con ilustración semántica existente). 311 oraciones en total (267 nuevas, generadas como matriz curada y almacenadas con IDs estables, evidencia explícita de sílabas, imagen correcta y dos distractores). La cantidad no equivale a 311 estructuras sintácticas distintas. Se corrigen objetivos de frases incompatibles en los niveles de lectura. Composición libre guiada: elegir sujeto, acción y objeto de combinaciones válidas con sílabas dominadas; no entrada abierta de texto arbitrario ni evaluación de dominio; premia participación creativa sin penalizar dificultad adaptativa.

Retos adicionales de cálculo simbólico: hasta 30, 50, 100 (rangos de total/minuendo 21–30, 31–50, 51–100). Requieren completar ruta base de la operación y niveles de números correspondientes; siguientes rangos exigen dos sesiones anteriores >=85% autónomo; contador persistente evita perder desbloqueo al truncar historial. Modo libre del adulto puede acceder sin prerrequisitos. Universo matemático teórico de sumas ordenadas positivas y restas positivas hasta 100: 4,950 de cada operación, 9,900 en total, no 9,900 archivos ni ejercicios almacenados. No usar grupos de cien objetos en retos simbólicos. Mantener los 165 niveles originales y progreso acumulado.

Los 350 vocablos restantes, revisión de variedad real y calidad gráfica, auditoría individual de 32 mundos, integración nube segura y validación física/sonora siguen pendientes. Google/Firebase requiere proyecto, configuración y reglas verificadas por el adulto; no se habilitó ni cobró servicio en este bloque. CI de 49153383511 acreditó el head previo dbf6712685261ee973475aa944aa9438e283e7b9. Las nuevas versiones deben tener evidencia propia.


## Anexo M. Variedad sostenida por objetivo (13 de diciembre de 2026)

Petición explícita: disponer de suficientes palabras y ejercicios **en cada tema** para repetir hasta dominarlo sin aburrimiento, empezando por familias como ma/me/mi/mo/mu. No basta el tamaño agregado del banco: medir cobertura por sílaba, nivel, tipo de actividad y rango matemático; distinguir repetición pedagógica de repetición superficial. Mantener la familia o sílaba elegida y no introducir escritura de sílabas no dominadas en ejercicios guiados. El adulto conserva la práctica libre y la elección de mecanismo fijo.

Implementación inicial: 220 entradas de vocabulario contextual añadidas (163 dibujos SVG dedicados, 57 ilustraciones ya existentes); 106 cumplen los grupos silábicos del currículo para lectura y se añaden a WORDS. Total 256 palabras decodificables y 370 vocablos ilustrados únicos para reconocimiento oral/lectura, sin contar doble los que pertenecen a ambos bancos. Mantener objetivo original de 500 palabras decodificables ilustradas. El banco exige límites silábicos explícitos; “miel” no es mi-el, “elote” no contiene el, “taza” no contiene te, “brisa” no contiene bre, “ñandú” no contiene ñu. No usar coincidencias de subcadenas o vocabulario inventado como evidencia de sílaba. Los 100 objetivos siguen disponibles; los 99 con ejemplos reales usan contextos ilustrados cuando corresponde. “vu” tiene sólo escucha/selección si no hay ejemplo literal; no confundir vue/vul con vu. Las sílabas escasas requieren atención, no rellenado con términos dudosos.

En familia M, asociaciones distintas por sílaba: ma 26, me 11, mi 8, mo 15, mu 7 (una palabra puede aparecer en más de una sílaba). Alternar escucha de sílaba, burbujas, palabra oral y ubicación, selección de dibujo inicial (con botón para oír cada palabra), hueco escrito sólo si las demás sílabas tienen evidencia autónoma (dos primeros aciertos, dominio reciente >=70; vocales de base). Si no hay contexto seguro, mostrar ejercicio oral o aislado, nunca texto futuro ni inventar ejemplo. Registrar identificadores de imágenes/palabras de rondas terminadas en SessionRecord.practiceExampleIds; preferir no repetidos en la sesión y las últimas ocho sesiones de monosílabos; volver a mostrar cuando se agoten alternativas o se necesite reforzar. Conservar itemId de sílaba para dominio. Mostrar dominio por familia y número de palabras para escuchar en selector, sin retirar acceso explícito. Reiniciar caché al iniciar sesión nueva. No usar B/V homófonas como respuestas competidoras.

Conciencia fonológica: nuevas preguntas de conteo de sílabas, rimas curadas e inicio silábico de palabras reales. Las variantes orales tienen imágenes y reproducción de cada opción, no requieren leer palabras desconocidas. Preservar IDs y audios originales, exportar locuciones nuevas de Muse como pendientes. Matemáticas: separar evidencia count_N de num_N, conservar rango de la sesión, evitar distractores por encima del máximo enseñado y no mezclar conteo visual con reconocimiento de números >10. No revocar logros anteriores ni fabricar evidencia de dominio. Los retos y operaciones del Anexo L siguen intactos.

Criterios de aceptación: scripts/export-practice-coverage.ts debe reportar cantidad real de vocablos orales y decodificables, asociaciones por sílaba, brechas con menos de tres ejemplos, banco fonológico, niveles/mecánicas de las 11 áreas, cobertura de lectura y universo de operaciones. CI debe incluir reporte en ui-audit/cobertura-pedagogica.json, pruebas de alcance, variedad, exactitud de arte y límites numéricos, y flujo de monosílabo en Chromium. La cobertura de las otras áreas (escritura, lógica, memorama, rompecabezas, cuentos) necesita auditoría específica de variedad y dificultad; este incremento no equivale a completar todas las áreas ni a una aprobación pedagógica/artística humana.


## Anexo N. Variedad cognitiva y biblioteca ampliada (13 de diciembre de 2026)

Continuación autorizada del Anexo M. Ampliar actividades dentro del objetivo elegido, sin introducir cambios arbitrarios de materia. Conservar los 165 niveles, IDs de actividades, 32 mundos, 320 tesoros, audios originales y progreso. El banco de palabras del Anexo M no se modifica en esta iteración.

- Memorama: conservar 12 modalidades. Seleccionar parte de las parejas de dibujos del mundo y parte del catálogo semántico, sin duplicar claves visuales. En sílaba-imagen usar sólo primera sílaba real, dibujo único y sin B/V homófonas en un mismo tablero. Sonido-imagen admite banco oral; palabra-imagen respeta tier. Sumas y restas generan operaciones distintas con resultado único en rangos máximos 5/8/10/15/20 según dificultad; si el rango no admite todas las parejas solicitadas, limitar el tablero en vez de repetir resultados o enseñar números superiores. La asociación número-cantidad varía objetos temáticos sin alterar conteo.
- Lógica: una sesión de un mecanismo explícitamente elegido conserva ese mecanismo, salvo el reto mixto logica_lv_15 y modo fijo del adulto. Patrones AB, AAB, ABB, ABC, ABAC, AABB, ABCB y AABC según dificultad; variar longitud y objetos. Ordenamiento usa cantidades distintas no necesariamente consecutivas, en orden ascendente. Clasificación incorpora categorías de catálogo; sombras, diferencias y objeto oculto amplían ilustraciones. Laberintos varían camino ganador y curvas, sin líneas discontinuas que delaten respuesta. Secuencia sonora hasta cuatro elementos. Son incrementos sobre los mecanismos existentes, no una implementación de laberinto de navegación libre ni secuencias temporales narrativas completas.
- Escritura: construir 100 guías de sílabas y palabras cortas (2–5 caracteres) con los trazos de letras mayúsculas originales, incluido acento escrito y Ñ; mantener los 65 trazos originales. Respeto a categoría y objetivos exactos de nivel, variar selección entre ítems pendientes. Práctica libre conserva todos los trazos. No afirmar caligrafía manuscrita minúscula completa ni adquisición de escritura sin modelo. Revisar tamaño real de trazos multiletra en pantalla.
- Rompecabezas: 4 composiciones de motivos temáticos por mundo, elegidas una sola vez por sesión y compartidas entre tablero, vista previa y piezas. Mantener las cuadrículas originales 2–36. Son variantes de composición sobre escenarios existentes, no 128 fondos originales distintos. Auditar escala y posiciones visuales en cada mundo antes de aceptación artística.
- Cuentos: conservar ocho historias originales y sumar ocho historias cortas con dos preguntas cada una (16 preguntas nuevas); biblioteca opcional, sin alterar los 165 niveles ni redefinir premios históricos. Alternar posición de respuestas de comprensión y mantenerlas estables durante una página. Escucha guiada, no exigir decodificar texto completo antes de conocer todas sus sílabas. Nuevos audios se registran como pendientes, sin reemplazar archivos Muse.

Pruebas: cognitiveVariety.test.ts, cobertura pedagógica ampliada en CI con escritura, galería, clasificación y cuentos. Pendientes: confirmar CI exacta, revisión móvil humana, pronunciación/locuciones, 244 palabras decodificables adicionales, brechas silábicas, auditoría individual de 32 mundos, sincronización Google/Firebase segura y fusión validada. No se habilita facturación ni servicio externo en esta iteración.


## Anexo O. Apoyos pedagógicos persistentes por materia (13 de diciembre de 2026)

Petición explícita de David: configurar el grado de apoyo auditivo y visual de cada materia por perfil, separado de la dificultad curricular y sin tener que volver a configurar por sesión. Ejemplo: en conteo, la voz que dice cada número al tocar un objeto puede impedir que el niño cuente por esfuerzo propio. Otros niños o materias sí requieren apoyo. Implementación en Zona de Padres → Aprendizaje → Ayudas por materia (11 áreas). Cada perfil conserva learningAids[area] con audio independent/adaptive/guided y visual minimal/onDemand/adaptive/guided. Ajustes se guardan con updatedAt y se normalizan en hidratación/importación sin modificar niveles, progreso o premios. Predeterminado elegido: audio sin ayuda extra, visual adaptativo (pistas tras dos errores; marcas neutrales de objetos contados en conteo). Restablecer ayudas recomendadas desde el panel. El adulto puede activar ayuda auditiva continua independientemente de las ayudas visuales, o viceversa.

Reglas: audio sin ayuda extra no elimina instrucciones, sonido que es el estímulo de un ejercicio (sílabas, audio de memorama, narración de cuentos) ni retroalimentación tras responder. Audio adaptativo activa orientación adicional al atascarse, y guiado permite acompañamiento continuo donde aplica; no silenciar música o voz global. En números/conteo y sumas, no pronunciar conteo acumulado salvo apoyo habilitado; ocultar también contador y números de partículas si visual no los permite. Con visual mínima no señalar objetos ya contados ni respuesta correcta. Permitir repetir conteo tras error. Visual a petición sólo muestra pista al pulsar botón; adaptativo tras dos errores, reforzado usa guía contextual y pista tras un error. No revelar por texto el número objetivo en reconocimiento auditivo salvo guía reforzada. Substracción mantiene objetos de la mecánica visual, pero contador de quitados depende de ayuda.

Aplicación en LiteracyGames, NumbersAndMathGames, LogicAndStoriesGames, WritingTraceGame, MemoryAndPuzzleGames: pistas condicionadas por configuración, instrucciones esenciales conservadas; escritura mantiene modelo tenue aun en ayudas mínimas porque es un ejercicio de trazado (no escritura a mano libre). En guía reforzada se refuerza trazo, flechas y modelo; si se solicita demostración se registra apoyo. Memorama conserva sonidos que son parte de la pareja y puede locutar cartas adicionales en modo guiado, registra parejas asistidas. Rompecabezas deja ver guía o modelo de acuerdo a modo, registra piezas asistidas. Cuentos mantienen narración y lectura de palabras bajo toque; control de resaltado durante narración y pistas de comprensión, y reproducción de pregunta al atascarse cuando se permite. No confundir ayudas mínimas con privación de estímulos necesarios; no imponer ayudas en todos los ejercicios de modo artificial cuando no existe una ayuda útil. Botón de pista oculto si ambos canales no permiten apoyo. Reiniciar señal al pasar de ronda, conservar preferencias. Distinguir acierto autónomo de éxito asistido en evidencia y exactitud de sesión, sin quitar recompensas históricas. Ayudas visuales neutrales (feedback, selección, modelo esencial) no equivalen a revelar respuesta.

Validación: learningAids.test.ts cubre defaults, migración sin pérdida, persistencia e independencia de canales; verify-ui.mjs comprueba panel de 11 áreas, configuración guardada tras recarga, conteo con voz y total desactivados frente a guiado, captura de pantalla. Prueba Chromium no equivale a escuchar físicamente Muse en Android. No hay configuración por sesión ni nuevos recursos pagos. Pendientes de los anexos M/N (244 vocablos decodificables, revisión de mundos, locuciones, nube, prueba física) continúan; este cambio prioriza nueva observación antes de esos bloques.


## Anexo P. Meta de 500 palabras y alcance curricular (13 de diciembre de 2026)

Continuación de la petición de variedad por tema (Anexo M), tras validación de Anexo O. Banco ampliado con 247 vocablos nuevos ilustrados: 245 estrictamente decodificables y dos orales (refugio y válvula). Se conservan los 150 registros de base, los 220 contextos previos, sus IDs y los archivos Muse existentes. PRACTICE_WORDS pasa a 467 entradas, PRACTICE_ILLUSTRATIONS a 410 dibujos registrados (247 SVG nuevos en esta iteración). WORDS conserva 501 entradas históricas; DECODABLE_WORDS contiene exactamente 500 palabras únicas, con todas sus sílabas en el currículo de 100 sílabas más las vocales. ELEFANTE conserva ID, arte y uso oral, pero no entra en lectura guiada, ya que FAN no es una sílaba enseñada. El total combinado de vocablos únicos para escucha y lectura es 617, no 500+617. No se cuentan variantes de ejercicio como palabras adicionales. La segmentación explícita preserva acentos y Ñ.

El banco ofrece contextos reales para los 100 objetivos silábicos; familia M: ma 37, me 16, mi 14, mo 25, mu 9. Brechas reales con menos de tres contextos: vu (1: válvula), ñi (2), ñu (1), el (2), un (1). Los ejemplos son asociaciones de sílabas exactas, incluso internas, no coincidencias de letras. No se inventarán palabras ni se usarán diptongos u otras sílabas cerradas como si fueran el objetivo. En estos casos combinar escucha aislada, posiciones silábicas, burbujas y práctica oral; las modalidades de dibujo inicial se omiten si no hay contexto inicial válido. Las palabras con sílabas futuras siguen siendo sólo orales hasta que exista evidencia adecuada. La variedad escrita de una familia aislada es naturalmente menor que la oral.

Se corrigieron 27 ejemplos representativos de SYLLABLE_FAMILIES (miel → mimo para mi; taza → tela para te; vuelo → válvula para vu; ñandú → ñu para ñu; brisa → brecha para bre, etc.) con sus claves de arte. No se alteraron archivos de audio originales: las locuciones de sílaba aislada mantienen clipFile. La última actividad de construcción avanzada conserva ID y número de nivel; acepta las 20 familias, incluidas J, CH, INV, TR y BR anteriormente ausentes, después de sus prerrequisitos. El objetivo de elefante se sustituye por trineo; conserva resultados y premios previos. En el desvío de lectura, focalizar targetItemIds en sílabas aún no dominadas de la etapa de monosílabos elegida, sin alterar IDs de niveles ni saltar prerequisitos. generateWordRound y memorama palabra-imagen usan DECODABLE_WORDS. El reporte de cobertura distingue lectura y reconocimiento oral por sílaba, e indica palabras históricas sólo orales. No implica que todas las imágenes sean artísticamente aprobadas ni que todos los vocablos sean apropiados para cada edad o fase; se requiere revisar semántica, naturalidad, tamaño y grabaciones en teléfono. Conservados 165 niveles, 32 mundos, 320 tesoros, 1260 MP3, progreso histórico y ayudas por materia.


## Anexo Q. Auditoría gráfica de 32 mundos y cobertura efectiva de ilustraciones (13 de diciembre de 2026)

Petición de David: auditar individualmente todos los mundos; comprobar que cada vocablo y nuevo ejercicio tenga una ilustración efectiva; ampliar los elementos visuales de actividades y recompensas según cada ambiente. Conservar los 165 niveles, 320 IDs de tesoros y el progreso histórico, 1260 MP3 originales y ajustes de ayuda. No sustituir la inspección física ni el criterio estético humano por una mera prueba de existencia de archivos.

Se integran los siete mundos antes atendidos por la arquitectura gráfica anterior (hielo, guerreraDragon, baile, velocidad, campeones, espacio, submarinos) al catálogo compartido REVISED_MOTIFS y ACTORS, completando los 32. Se añaden 15 motivos originales SVG: palacioHielo, munecoNieve, pagodaFlor, florCerezo, candelabroReal, relojMedianoche, autoCarrera, banderaMeta, copaCampeon, balonCampeon, astronautaAmigo, roverLunar, buzoAmigo, pulpoAmigo y palacioEstrellas. El último representa cúpulas, arcos y minaretes de fantasía mogol. Se da un dibujo explícito propio a gemaAmbar, antes compartido con la rama default. El renderer informa data-missing-world-art y data-world-art. Se retienen motivos anteriores como variantes adicionales de actividades (337 posiciones en catálogo por mundo, no 337 dibujos distintos); cada mundo conserva diez tesoros. Los siete mundos genéricos adaptan visual/nombre de algunas ranuras de tesoro conservando ID, orden, categoría y propiedad histórica; Hielo conserva sus diez tesoros específicos y sus nuevos motivos aparecen en vestidor/casita y juegos. Las nuevas decoraciones no requieren compras, ni IDs nuevos, ni reinicio de avance.

Escenarios y rompecabezas comparten terreno y posiciones relativas de ACTORS; no colocar todos los motivos del puzzle en una sola línea de suelo. Se corrigen árboles con manzanas adheridas (sin manzanas flotantes duplicadas), camaleón sobre tierra, flores y cerdito en playa, barcos en zona de agua, personajes, trenes, excavadoras, grúas, ninjas y caballeros sobre suelo; se preserva movilidad apropiada de peces, aves y criaturas voladoras. Los actores usan límites de posición y tamaño sensible a ancho y altura. Se conservan 4 composiciones del rompecabezas con pequeños desplazamientos horizontales; todas las piezas comparten composición. Los 32 terrenos utilizan el sistema revisado; conservar identidad individual y revisar estética en Android. La representación en SVG estirado a pantalla y solapamiento con UI requieren inspección humana, no se afirma perfección estética.

Auditoría efectiva: src/art/visualAudit.ts renderiza los SVG reales por React (no sólo registros) y verifica arte en 617 vocablos, 500 decodificables, claves de alfabeto, sílabas, frases/distractores, fonología, cuentos y opciones, áreas. visualAudit.test.ts verifica SVG no vacío y sin diagnóstico de respaldo, 32 escenarios, motivos de actores incluidos en actividades, todas las ilustraciones de premios, exactamente diez IDs estables por mundo y migración de los 320. scripts/export-visual-audit.ts genera auditoria-grafica.json y 17 hojas HTML: ocho de vocabulario, una de otros dibujos educativos y ocho de mundos/actividades/tesoros. scripts/verify-ui.mjs añade medición de 32 mundos en 320×568, 390×844 y 844×390, actividad de conteo y álbum de cada mundo, capturas y comprobación getBBox de cada dibujo en hojas de contacto. Registrar desbordamientos respecto de viewBox para revisión; no confundir caja geométrica con semántica/estética. CI almacena ui-audit en artefacto lea-auditoria-visual. La verificación en el dispositivo real sigue pendiente, y los ZIP de capturas deben abrirse para inspección visual humana; no afirmar que han sido vistos si sólo se conoce el resultado automatizado.


## Anexo R. Restauración exacta del arte aprobado y correcciones móviles (13 de diciembre de 2026)

Tras la prueba física, David rechazó el cambio de escenarios del Anexo Q. Se revierte exclusivamente el bloque gráfico Q al commit a3a5891fe5dc707195849ac044b8f924984648cd, sin reconstruir escenarios. Siete archivos (RevisedWorldScenes, WorldScenes32, WorldMotifArt, WorldObjectArt, worldMotifs, worlds, rewardsCatalog) tienen sus SHA de blob idénticos a ese commit; test mobileUX.test.ts los protege. Se restauran los 32 escenarios (25 revisados + 7 anteriores), los diez motivos/tesoros de cada mundo y las composiciones de puzzle anteriores. Quedan 320 ranuras de actividades y 320 tesoros, sin eliminar estados de propiedad ni reiniciar perfiles. Se preservan 617 vocablos, 500 decodificables, 311 oraciones, 16 cuentos, ayudas por materia, 165 niveles y los 1260 MP3. No reintroducir automáticamente el estilo del Anexo Q ni cambiar escenarios aprobados para satisfacer un test. La auditoría gráfica conserva el renderizado efectivo de 628 claves y reporta discrepancias de motivos del escenario sin alterar el arte (pez decorativo en sirenas, no en el catálogo anterior).

Tarjetas: David requiere mostrar la palabra debajo de las ilustraciones educativas, incluyendo las de escucha, asociación, palabras para construir, memoria y cuentos, no sólo cuando ya se sabe leer. Mantener texto también en pantallas compactas; no mostrar la identidad de una tarjeta de memoria boca abajo, ni resolver una cantidad o sombra mediante un texto que no sea una tarjeta de vocabulario. El nombre visible puede ser una ayuda de lectura; no considerar que una actividad es una prueba puramente auditiva. Botón de escucha discreto, blanco cálido, redondeado y con texto Escuchar; no elegir respuesta al tocar el control de audio separado. Pregunta silábica: «¿Cuántas sílabas tiene la palabra sapo?»; al tocar imagen repetir la palabra entera y no pronunciar sus sílabas. Mantener archivos Muse y actualizar catálogo de locuciones pendientes.

Ilustraciones: criterio visual minimalista ilustrado, colores suaves y formas orgánicas, sin figuras geométricas duras como criterio dominante. OrganicCardArt incorpora una primera selección de 29 redibujos propios con contornos curvos, detalles suaves y claves existentes. No afirmar que todo el catálogo fue redibujado o aprobado estéticamente. Revisión individual por David pendiente; no reemplazar escenarios, motivos de tesoros ni dibujos aceptados de forma indiscriminada.

Navegación: un historial interno con guardia de la History API, armado al abrir ventanas de selector de mundos y acceso a Padres mediante toque, cierra primero las ventanas y conserva el origen de pantallas anidadas y sesiones. Atrás al finalizar una sesión cierra resultado y retorna origen. La zona Padres vuelve a la pantalla de procedencia; repetir una sesión no añade otra sesión a la pila. En navegador/iframe los controles nativos y el sistema pueden impedir retener la página a voluntad; no afirmar que se controla la salida del sistema. Pruebas Chromium verifican popstate en selector, acceso Padres y pantallas anidadas.

Barra Android: la capa CSS anterior era negra pero manifest.theme_color seguía morado. Se cambia manifest.theme_color, background_color y meta inicial a #000000, fondo raíz e inset negros, conservando meta dinámica superior donde el navegador la admite. Android/Chrome/WebAPK controlan la barra nativa; es necesario instalar/actualizar manifiesto y probar en dispositivo real. No borrar datos del sitio para probar sin un respaldo de progreso. No habilitar Firebase ni sincronización de Google; pausa pedida por el usuario. Fusionar sólo la revisión validada de PR #7.


## Anexo S. Ajustes de prueba física del 13 de diciembre de 2026
Por solicitud de David: sustituir únicamente Aventura Ninja Infantil por Estadio de Fútbol, conservar su ID interno y los de tesoros; añadir zapatilla central baja y reloj de medianoche al salón, reforzar océano tropical con cerdito visible y flores rosas cayendo, sirena pelirroja de cola verde y conchas moradas y más vida arriba, flechas horizontales en el bosque de la arquera. No rediseñar otros mundos. Tipografía suave según captura aprobada, audio sólo icono accesible, separación de tarjetas de fonología, objetos de conteo con fondo individual discreto. Atrás debe regresar por jerarquía interna; trazos aproximados y borrado automático de intentos erróneos; práctica libre de números basada en dominio individual progresivo. Barra inferior Android negra sin perder color superior por mundo cuando sea posible. La barra nativa depende del navegador/SO y requiere prueba física. Google/Firebase continúa en pausa.


## Anexo T. Cierre de publicación local
David confirma que no habrá progreso en nube por ahora. Priorizar errores funcionales, gráficos, audibles y aprendizaje preescolar antes de publicar. Corregir unión cintura-cola de la sirena, subir zapatilla; no rediseñar otros mundos. Evitar entradas artificiales de historial después de Atrás. En Android priorizar tema del sistema negro, incluso si el navegador aplica ese color a ambas barras; los escenarios conservan sus colores. No garantizar comportamiento nativo. Para práctica inicial: dos alternativas en ejercicios de sílabas/números/operaciones; aritmética libre hasta cinco y ampliación por evidencia de dominio; no cambiar construir palabras a frases dentro de la sesión; preservar práctica explícita, currículo, IDs, datos y locuciones. Fuentes orientadoras: https://ies.ed.gov/ncee/wwc/PracticeGuide/30 y https://ies.ed.gov/ncee/wwc/PracticeGuide/18; criterios concretos de umbral son decisiones de implementación, no afirmaciones normativas de esas guías.


## Anexo U. Fase 2: auditoría pedagógica de cierre
Mantener progreso local, los 165 niveles, IDs y recompensas. En los 90 niveles de abecedario, sílabas, palabras/frases, números, sumas y restas, completar un nivel nuevo exige evidencia de cada objetivo listado: al menos dos aciertos autónomos de primer intento y dominio reciente >=70%, además de >=70% de precisión autónoma en la sesión. Son umbrales de diseño de LEA, no normas universales. No retirar niveles obtenidos anteriormente. No confundir trazar una cifra con reconocerla ni escuchar/ordenar una frase con leerla autónomamente. Lectura autónoma habla la pregunta, no la oración; el botón de lectura completa permanece como apoyo. La práctica libre conserva acceso, y la ruta guiada de palabras debe revisar prerrequisitos aun si se abre desde el mapa. Conteo libre inicia 1–3, reconocimiento 1–5, operaciones hasta cinco; avanzar por dominio, no por edad o dificultad global solamente. Priorizar el objetivo exacto en la sesión guiada. Fuentes orientadoras: https://ies.ed.gov/ncee/wwc/PracticeGuide/18 y https://ies.ed.gov/ncee/WWC/PracticeGuide/21 (adaptación al español de principios de alfabetización y matemáticas tempranas).


### Anexo U. Cierre de regresiones y juegos auxiliares
Los objetivos explícitos de conciencia fonológica prevalecen sobre el límite de dificultad sin mezclar subtipos. Completar un memorama o rompecabezas habilita la siguiente etapa: descubrir cartas ocultas no es evidencia autónoma de alfabetización. Mostrar «Completado» en el mapa, conservar métricas y estrellas de desempeño separadas. Cuentos narrados evalúan comprensión oral, no fluidez autónoma; una ruta sin pregunta no obtiene aprobación automática. Las frases de cuentos tienen prerrequisitos de lectura igual que palabras/frases. No mezclar registros de actividades con IDs coincidentes.


## Anexo V. Fase 3 de cierre: auditoría gráfica
Conservar escenarios, IDs, progreso y catálogo. Corregir primero imágenes con significado equivocado o poco reconocible, después coherencia visual de vocabulario temprano; usar contornos suaves, formas orgánicas y contraste suficiente. No confundir SVG presente con ilustración pedagógicamente válida. No regenerar todo ni alterar escenarios aprobados sin necesidad.


### Anexo V. Segunda pasada gráfica
Las acciones deben representar un gesto y su objeto/contexto, no sólo una flecha ni una mano poligonal. Auditar todas las claves de ilustración usadas, aunque dos palabras compartan texto, incluidas opciones de decisiones narrativas. Mantener el vocabulario, las rutas, los escenarios y los identificadores aprobados.


### Anexo W. Respaldo de voz
La selección de grabaciones respeta el tipo de contenido para letras, palabras, sílabas y números. Si el dispositivo tarda en cargar sus voces españolas, reintentar sin elegir una voz inglesa. No cortar narraciones largas con el mismo límite de tiempo de clips cortos; comunicar fallos de respaldo al adulto.


## Anexo X. Estabilidad para publicación
El historial de pantallas no debe acumular entradas de selectores cerrados. Volver a Inicio recupera la entrada raíz de la navegación actual. Salir de un juego no debe permitir que una devolución tardía registre otra ronda, sesión o recompensa. Cada partida y cada ronda se completan como máximo una vez. Guardado local inmediato con la misma marca temporal en IndexedDB y localStorage, sin nube. Los fallos de guardado deben comunicarse al adulto. Área web y color de tema solicitados negros desde el arranque en Android; la barra nativa depende del sistema.


## Anexo Y. Respaldo manual integral (decisión del propietario)
El respaldo manual contiene la base completa de todos los perfiles y perfil activo, aprendizaje y evidencias por elemento, sesiones e intentos conservados, niveles, estrellas históricas y saldo gastado, logros, tesoros, vestidor, casita, mascotas, compras, objetivos, retos avanzados, preferencias de mundos y rotación, ajustes de voz, accesibilidad y ayudas/dificultad por materia. No es un resumen. Restauración requiere confirmación explícita de reemplazo de todos los datos y éxito de almacenamiento antes de anunciarlo. Los archivos MP3 descargados, caché de aplicación y estado de partida en curso no son parte del JSON; se descargan o generan de nuevo. No incorpora sincronización en nube.


## Anexo Z. Integración de Muse sin voz del sistema
Dos paquetes de 4097 MP3 cada uno (8194 total), incluidos 1260 originales intactos y 6934 nuevos. Reproducción exclusivamente de archivos Muse; operaciones y órdenes dinámicas usan secuencias de clips disponibles. Si falta una grabación, registrar el texto y mostrar aviso al adulto, nunca sintetizar voz del sistema. Mantener instrucciones visuales y estímulos; conservar caché válida anterior y permitir descarga completa reanudable. La calidad fonética requiere escucha física.


## Anexo AA · Tablet y panorama (13 dic 2026)
Por solicitud de David: conservar las 31 ilustraciones verticales vigentes y sus animaciones; en horizontal, composición SVG panorámica proporcional por cada uno de los 32 mundos, con extensiones laterales temáticas y sin estirar el dibujo central. Sustituir solo Reino de los Dragones Mágicos por Isla de los Amigos Estelares (recreación vectorial tropical de la referencia, conserva ID interno reinoDragones, diez motivos y diez IDs de tesoros). Trazos: papel proporcional, controles completos y rejilla adaptable a dimensiones reales. Mínimo tres respuestas distintas en conteo, operaciones, sílabas y comparación; construcción de palabras con distractor cuando procede; respetar decisiones narrativas y actividades que por naturaleza no son selección múltiple. Se preservan 165 niveles, progreso, 320 IDs de recompensas y 8194 MP3; anuncio de recompensa de la isla usa locución existente. Verificación de geometría y capturas en móvil y tablet añadida; resultados de CI y revisión física pendientes de esta revisión. No modificar main sin autorización de David.


## Anexo AB · Escenarios completos por orientación (13 dic 2026)
David rechazó el panorama anterior por las dos uniones verticales, el collage y la repetición de motivos. Su criterio: escenas continuas, naturales, con más detalle en horizontal y espacio libre en vertical; conservar identidad y elementos clave. Aprobó las primeras diez ilustraciones de referencia, solicitó nieve con muñeco sin sombrero y nariz de zanahoria en vez de pingüinos, y pidió aplicar los cambios en el proyecto. Se retiró la criatura de la isla de todo arte activo; el primer tesoro se convierte en ramo tropical, conservando su ID. La variante móvil tiene tres motivos principales y la horizontal siete, integrados a su paisaje. Hielo conserva el ID de su cuarto tesoro y sustituye el motivo por muñeco de nieve. Los otros 31 fondos verticales se conservan (salvo motivos de hielo). La nueva ruta de render horizontal no monta el escenario vertical, máscara ni extensiones: diez ilustraciones WebP locales optimizadas y 22 composiciones completas SVG temáticas, incluida la isla. Los SVG son una implementación nativa, no los 22 archivos raster adicionales que aún faltan producir con el estilo exacto de las diez referencias aprobadas. Sin estirar imágenes; los WebP se encuadran proporcionalmente, con recorte periférico según pantalla. Las figuras de las diez ilustraciones raster son estáticas; los otros mundos conservan movimiento decorativo. Pruebas de proporción, carga real, ausencia de paneles y variantes de isla añadidas. Conserva 32 mundos, 165 niveles, 320 IDs de tesoros, 8194 MP3 y almacenamiento. El anuncio de los premios renombrados usa locución genérica existente sin introducir TTS. Respaldo anterior a panoramas: respaldo/2026-12-13-antes-panoramas. Validación de CI y revisión física pendientes para esta revisión; no fusionar sin autorización y pruebas aprobadas.


## Reanudación de Firebase (17 de diciembre de 2026)
David confirma proyecto Firebase Web leah-87d26, Google Auth, Firestore y dominio leajdrm.netlify.app configurados; entrega configuración pública del SDK y autoriza iniciar integración. Prevalece sobre las pausas históricas de nube. Sin facturación nueva ni cuenta obligatoria; consentimiento explícito del adulto. Fase inicial: copias independientes por instalación y UID, restauración controlada con el importador JSON, sin modificar el motor educativo. La meta sigue siendo sincronización multidispositivo de progreso sin pérdida, incluso ante cambios simultáneos; no equiparar copia descargable con fusión automática.


## Firebase fase 2 (17-12-2026, PR #27)
La revisión anterior 8ff723c6 obtuvo CI exitosa 50227430635; no valida esta fase. Nuevo formato multipartes: hasta 12 fragmentos de 180000 unidades UTF-16 (sin cortar pares sustitutos), límite adicional 6000000 bytes UTF-8; capacidad efectiva depende del contenido, hasta 2.16 millones de unidades UTF-16. Escritura atómica de manifiesto/partes, eliminación de sobrantes, verificación SHA-256 al leer, compatibilidad de lectura con formato antiguo. Reglas UID Google actualizadas para manifiesto y partes. Copia compartida por cuenta y base de sincronización por instalación; comparación de contenido completo salvo updatedAt global, CAS por revisión, consulta de manifiesto cada 30 segundos con respaldo habilitado; si sólo un lado cambió, avance unidireccional automático según lado, recepción sólo en Inicio/Padres y guardia contra cambios locales durante la lectura. Consentimiento separado de sincronización. Si ambos cambiaron o la instalación no tiene base común, no sumar ni fusionar: adulto elige local/nube y archiva la otra copia antes del reemplazo, con nueva verificación de revisión. Se sincroniza el perfil completo incluidas preferencias; no se distingue aún preferencias locales por dispositivo. Conserva copias independientes y JSON. Pruebas escritas para particionado, Unicode, tamaño, integridad, comparación de base y economía de estrellas; faltan CI exacta, emulador/reglas reales, prueba Android/PWA, interrupciones y conflictos reales, conciliación de eventos divergentes sin pérdida de aprendizaje activo, política de borrado de archivos antiguos/cuotas y autorización de despliegue. No se publica a main ni Firebase ni Netlify en esta fase.

## Requisitos vigentes del 18-12-2026: UX responsiva y relevo
Se incorpora [LEA_RELEVO_ANTIGRAVITY.md](LEA_RELEVO_ANTIGRAVITY.md) como anexo de requisitos vigentes: seis salas ajustadas al ancho y alto reales, Vestidor con filtros compactos y catálogo interno, Casita con paneles iguales en horizontal y más superficie útil para objetos, categorías ilustradas compactas, Trofeos en vitrina horizontal paginada. Conceptos aprobados por propietario, implementación no aceptada visualmente. Preservar tablet y PC, ilustraciones, navegación, avance, economía y accesibilidad infantil. El rediseño global 30138c7b fue rechazado y revertido. Nube opcional implementada, login y respaldo confirmados; sincronización entre dispositivos no verificada. La autorización de integración a main es para continuidad técnica, no certificación de requisitos.

## Anexo AC · Orientación horizontal obligatoria y responsividad verificada (19-12-2026)
- **Decisión explícita del propietario (A1):** LEA permanece en modo **solo horizontal** (`manifest.orientation: 'landscape'` y `LandscapeGate`). En vertical (`320×568`, `360×640`, `390×844`, `768×1024`) se muestra únicamente la pantalla de giro limpia y sin desbordamiento (`scrollHeight === innerHeight`, `scrollWidth === innerWidth`).
- **Alcance responsivo:** optimización fluida en horizontal desde teléfonos compactos (`568×320`, `640×360`, `844×390`, `915×412`) hasta tablets (`1024×768`, `1280×800`) y escritorio (`1440×900`, `1920×1080`), preservando coordenadas `360×300` de Casita, 165 niveles, 32 mundos, 320 IDs de tesoros, 8 mascotas, 8194 MP3, economía y Firebase.
- **Decisión A2:** ejecutar la auditoría y correcciones desde inspección real en navegador y los criterios escritos de `LEA_RELEVO_ANTIGRAVITY.md`, sin depender de imágenes conceptuales externas. La suite `scripts/verify-ui.mjs` evalúa `Diseños aprobados` en resoluciones horizontales (`568×320` a `1920×1080`) y verifica explícitamente `LandscapeGate` y la rotación en vivo `390×844 → 844×390`.

## Anexo AD · Iteración 2: 13 observaciones tras prueba física móvil (19-12-2026)
- **Pantalla de finalización (Obs. 1):** mostrar ilustración SVG real de cada recompensa efectivamente desbloqueada (trofeo, prenda, mueble, estampita o tesoro), nombre, insignia de categoría, estrellas realmente acreditadas (`+N ★`) y saldo; selector multi-premio (`1/N`) cuando se ganan varios artículos en la misma sesión; celebración de estrella y próximo regalo cuando no hay desbloqueo nuevo, sin simular premios ni alterar umbrales.
- **Mi aventura (Obs. 2):** distribución horizontal de 2 columnas con banda superior compacta, selector de caminos + `Repaso mágico`, camino visual de etapas con línea punteada e indicadores `1..5`, y `Misiones mágicas` + `Biblioteca de aventuras` en paralelo sin convertirse en lista vertical excesiva.
- **Tesoros (Obs. 3):** padding interno equilibrado (`8–12 px`, estable entre `1280` y `1920` mediante `dvh`) e ilustraciones/textos escalados sin recortes ni bordes pegados.
- **Tarjetas cuadradas `1:1` sin texto de estado (Obs. 4):** en Vestidor, Conjuntos y Casita usar proporción `1:1` eliminando leyendas visibles `"Ganado"`, `"Por ganar"`, `"Puesto"` y `"Colocado"`; diferenciar estados mediante color, opacidad, borde, icono de candado/confirmación y precio `★`, conservando etiquetas accesibles `aria-label` completas.
- **Selector superior del Vestidor (Obs. 5):** sustituir la lista de conjuntos al final de prendas por un selector compacto de dos opciones (`Prendas individuales` | `Conjuntos temáticos`), manteniendo visible la mascota y la exclusión entre atuendo personalizado y ropa automática del mundo.
- **Mascota libre en Casita (Obs. 6):** persistencia opcional `rewardProgress.petPosition?: { x: number; y: number }` en coordenadas `360×300` acotadas a `0..306 × 0..240` (omitida cuando no existe para preservar `progressHash` heredado y protegida en `canJoinSharedAutomatically`). Arrastre por dedo, lápiz táctil, ratón y flechas de teclado tanto en vista normal como ampliada, sin interferir con muebles.
- **Monosílabos (Obs. 7):** franja superior compacta `Forma tus oraciones` (conservando `"Crear mi propia oración"`), barra horizontal con los 3 modos + `¡De todo un poco!`, y cuadrículas multi-columna de familias y sílabas.
- **Escritura (Obs. 8):** distribución horizontal `.lea-writing-split` de 2 zonas en `Escribe la palabra` con ilustración visible a la izquierda y celdas adaptativas mediante `ResizeObserver` a la derecha; insignia ilustrada compacta junto a la palabra modelo en `Traza la palabra`.
- **Controles HUD unificados (Obs. 9):** `Regresar`, `Inicio`, `Ayuda` y `Sonido` comparten exactamente la misma altura (`--lea-hud-btn-h`: `38–48 px`) dentro de la misma pantalla; `Regresar` es `1.48×` más ancho para facilitar su uso y mantener confirmaciones de salida.
- **Memorama dinámico (Obs. 10):** `computeMemoryGrid(totalCards, availW, availH)` + `ResizeObserver` con pistas centradas y proporción cercana al cuadrado (`0.72..1.38`) en `4..24` cartas y las 8 resoluciones horizontales (`568×320`–`1920×1080`).
- **Clasificar objetos (Obs. 11):** nido pastel temático del mundo activo con amuleto, tarjetas Polaroid inclinadas, ranura `?`/emparejada y bandeja táctil, sin alterar lógica pedagógica ni dificultad.
- **El diferente (Obs. 12):** `computeBalancedSquareGrid` + `ResizeObserver` para fichas cuadradas proporcionadas sin recortes ni deformaciones.
- **Ajustes (Obs. 13):** densidad horizontal optimizada en `ParentPanel` y `CloudBackupPanel` (`2/3/4` columnas, 4 KPIs en línea, ayudas auditiva/visual emparejadas, tarjetas de voz lado a lado y deslizadores `2×2`), conservando todas las opciones y el botón `'Todos los ajustes'`.




## Anexo AE — Iteración 3: recompensas equilibradas, audio sin silencios, gestos en Trofeos, variedad en «El diferente», escritura en tablet y densidad móvil de Ajustes (19 de diciembre de 2026)

Prevalece sobre criterios anteriores incompatibles respecto a la entrega de recompensas coleccionables y la pantalla de celebración. Conserva íntegramente los 1260 MP3 originales de Muse (4098/4098 MP3 totales en ambas voces oficiales), 165 niveles, 32 mundos, 320 IDs de tesoros, 8 mascotas, coordenadas `360×300` + `petPosition` en Casita, economía de estrellas, tienda opcional, funcionamiento offline PWA y seguridad Firebase.

### AE.1 Dispensador equilibrado de recompensas coleccionables
- **Regla de cantidad por sesión:** cada sesión educativa elegible entrega **exactamente un (1) artículo coleccionable nuevo** cuando corresponde recompensa. Nunca se otorgan múltiples coleccionables en una misma sesión. Las estrellas educativas (`totalStarsEarned` y saldo) siguen siendo independientes y se acreditan normalmente.
- **Frecuencia por tipo y duración de sesión:**
  - Sesiones educativas de **6 actividades o más** (`sessionLength >= 6`): 1 recompensa coleccionable nueva al completar cada sesión.
  - Sesiones educativas de **4 actividades** (y otras sesiones educativas cortas de **1 a 5 actividades** / cuentos cortos): 1 recompensa coleccionable nueva por cada **2 sesiones completadas** de esta modalidad (`shortSessionProgress` persistente en `0 | 1`, conservado al cerrar la app, cambiar materia/mundo o sincronizar entre dispositivos).
  - Sesiones de **juegos** (`memorama`, `rompecabezas`, `logica`): excluidas de la asignación garantizada de coleccionables.
  - Las sesiones **abandonadas** o incompletas no otorgan premios ni incrementan contadores.
- **Variedad equilibrada entre 5 categorías:** el dispensador alterna dinámicamente entre `wearable` (prenda/accesorio), `furniture` (decoración de la casita), `sticker` (estampita), `treasure` (tesoro de mundo) y `trophy` (trofeo). Considera artículos ya obtenidos, historial reciente (`recentCategories`), conteos por categoría (`categoryCounts`), disponibilidad real, mundo temático activo y requisitos pedagógicos reales de cada premio. No otorga artículos repetidos ni azar compulsivo.
- **Cola persistente de méritos (`pendingMeritIds`):** si una sesión cumple simultáneamente requisitos de varios premios o trofeos, los méritos alcanzados se conservan en cola persistente y se entregan de uno en uno en sesiones elegibles posteriores, sin perder logros ni otorgar trofeos no ganados.
- **Agotamiento e integridad:** si una categoría no tiene artículos elegibles, el dispensador elige otra que sí los tenga. Si se agotan todos los coleccionables elegibles, no inventa premios ni marca duplicados como nuevos.
- **Persistencia, idempotencia y sincronización:** estado opcional `rewardProgress.dispenser` (omitido en perfiles heredados hasta su primera sesión bajo el nuevo esquema para preservar compatibilidad y `progressHash`), idempotencia por `sessionId` (`grantedBySessionId` acotado), protección contra recarga de celebración o cierres de app, respaldo/restauración JSON completo, operación offline, y protección en `syncPolicy.ts` (`canJoinSharedAutomatically`) contra sobrescritura automática si existen contadores, méritos pendientes o premios recién otorgados. Los artículos históricos ya obtenidos permanecen intactos. Cuando `dispenser` está activo, `earnedIds` es la autoridad única de propiedad para coleccionables no gratuitos.

### AE.2 Pantalla de celebración: tarjeta única con navegación directa y resaltado
- Se elimina la tarjeta duplicada derecha (`.lea-next-gift`).
- Se conserva únicamente la tarjeta izquierda (`.lea-result-prize-card`), convertida en un único botón interactivo con: ilustración real del premio, insignia `+N ★`, etiqueta de recompensa nueva, nombre y señal discreta `"Toca para ver en <Destino> ›"`.
- Al tocarla navega directamente a la colección exacta: prenda/accesorio → `Vestidor` (ranura correspondiente), conjunto temático → `Vestidor > Conjuntos temáticos`, decoración → `Casita` (categoría correspondiente), estampita → `Estampitas` (página exacta), trofeo → `Trofeos` (página exacta), tesoro → `Tesoros` (mundo y artículo exactos). Aplica resaltado dorado temporal (`[data-reward-highlight="true"]`, `3.5s`, respetando `reducedMotion`) y desplazamiento automático visible (`scrollIntoView` tras cambio de ranura/página).
- Si la sesión no entrega coleccionable nuevo, se muestra únicamente la celebración limpia y las estrellas reales obtenidas, indicando `"1 de 2 sesiones cortas · ¡En la siguiente ganas premio!"` cuando `shortSessionProgress === 1`.

### AE.3 Auditoría de audio sin silencios
- **Paridad y cobertura:** `4098/4098` MP3 en `femenina-natural` y `masculina` verificados por prueba automatizada (`src/audio/audioAudit.test.ts`); las 1,147 prácticas fonológicas y las 45 páginas de cuentos resuelven `clipFile` válidos en ambas voces.
- **Correcciones estructurales:** `audioCatalog.ts` solo anula colisiones entre categorías distintas (restaurando 9 pares de `fonologia`); `audioEngine.ts` mapea `'phonological'` → `'fonologia'`, reutiliza un elemento `playerAudio` único desbloqueado en `pointerdown`/`pointerup`/`keydown`, silencia limpiamente cuando `voiceVolume <= 0.01`, ignora `AbortError`, aplica respaldo offline `CacheStorage` con revocación de Blob URL y preserva separación estricta entre instrucciones esenciales y ayudas opcionales (`learningAids.audio === 'independent'`). Cero TTS, cero superposición y cero regeneración de MP3.

### AE.4 Trofeos con gestos horizontales y padding móvil
- En `Mis tesoros > Trofeos`, deslizamiento horizontal táctil y ratón (`pointerDown`/`Up`/`Cancel`/`LostPointerCapture`, umbral `40px`, predominio horizontal `1.4×`), transición suave respetando `reducedMotion` (`data-reduced-motion="true"`, `animationName: none`), botones `Anterior`/`Siguiente` conservados, toque seguro sobre tarjetas y límites estrictos en primera y última página.
- Padding y visibilidad móvil (`568×320`, `844×390`): `Estampitas` con `0/16` tarjetas recortadas internamente y fila 2 visible dentro del marco del libro; `Tesoros` con pestañas `Todos`/`Fantasía`/`Aventuras` sin corte y padding equilibrado; `Vestidor` con filtros en una fila, barra de detalle compacta (sin texto redundante de color en `<=430px`, conservando precio/progreso) y azulejo resaltado visible en pantalla.

### AE.5 Variedad en «El diferente» (`oddOne`)
- Alternancia explícita de 5 rasgos (`object`, `category`, `size`, `color`, `orientation`) con historial por sesión (`LogicSessionHistory`), sin repetición consecutiva de rasgo, objetivo, grupo principal ni posición; 6 objetivos distintos por sesión cuando el banco lo permite; una única respuesta inequívocamente correcta en cada ejercicio. Verificado en prueba automatizada de 30 sesiones (`src/engine/cognitiveVariety.test.ts`).

### AE.6 Evaluación estricta de escritura en tablet/PC
- Regla no negociable: ninguna caja de escritura (`WritingTraceGame` `<canvas>` ni `WritingWordsGame` `.lea-writing-ink`) puede reducirse en ninguna de las 8 resoluciones horizontales (`568×320`–`1920×1080`).
- Resultado verificado sin regresiones (`writingRegression: []`):
  - `WritingTraceGame` `<canvas>`: sin cambio en `568–1024`; `720×600 → 754×628` en `1280×800`; `720×600 → 860×717` en `1920×1080`.
  - `WritingWordsGame` `.lea-writing-ink`: sin cambio en `568–915`; `96×114 → 126×156` en `1024×768`, `1280×800` y `1920×1080`.

### AE.7 Optimización densa móvil de Ajustes (`ParentPanel`)
- Fusión del botón `'Todos los ajustes'` en `<header>` (`hdrH`: `44px → 38px`) eliminando la fila redundante superior; cuadrículas semánticas desde `520px` (sustituyendo quiebres `sm:` de `640px`); `voz` prioriza las 2 voces oficiales lado a lado seguidas de 4 deslizadores y la barra compacta de Muse; `respaldo` empareja nube e instalación/JSON en 2 columnas.
- Reducción de `scrollH` en `568×320`: `progreso` `2008→1142` (`-43%`), `perfiles` `525→320` (`-39%`), `aprendizaje` `1170→839` (`-28%`), `voz` `866→489` (`-44%`, `2/2` voces), `mundos` `475→320` (`-33%`, `4/4` grupos y rotación), `accesibilidad` `475→320` (`-33%`, `4/4` interruptores), `premios` `1261→680` (`-46%`, `4/4` ritmos), `respaldo` `617→446` (`-28%`). Desbordamiento horizontal `0` en las 8 resoluciones y amplitud preservada en tablet/PC.

---

## Anexo AF — Auditoría, reestructuración y perfeccionamiento lingüístico y pedagógico integral `es-MX` (21 de diciembre de 2026)

Prevalece sobre criterios lingüísticos o curriculares anteriores incompatibles, sin revocar requisitos de preservación histórica, bienestar infantil, economía de estrellas ni arquitectura offline/Firebase. Detalle completo en [LEA_AUDITORIA_LINGUISTICA.md](LEA_AUDITORIA_LINGUISTICA.md).

### AF.1 Estándar `es-MX` y política léxica
- Español mexicano natural, cotidiano e infantil (4–8 años; foco principal niña mexicana de 6 años) como estándar oficial de contenido, consignas y voz (`LEA_ESTANDAR_LINGUISTICO_ES_MX.md`).
- Auditoría individual de `618/618` entradas (`LEA_AUDITORIA_VOCABULARIO.csv`, SHA-256 `a19af2a3…`): `CONSERVAR: 527`, `CORREGIR: 6`, `SUSTITUIR: 29`, `RELEGAR_ORAL: 41`, `RETIRAR_ACTIVO: 15`. Bancos jugables `ACTIVE_*` (`421`/`420`/`532` únicas activas, `85` excluidas) manteniendo intactos los IDs históricos (`WORDS: 501`, `DECODABLE_WORDS: 500`, `PRACTICE_WORDS: 467`). `34` reemplazos/refuerzos en cuarentena §40 hasta recibir sus audios Muse (`PENDING_ES_MX_REPLACEMENTS`).

### AF.2 Motor lingüístico centralizado (`src/engine/linguisticsEsMx.ts`)
- Distinción explícita entre letra, nombre, grafema, fonema, dígrafo, sílaba oral/escrita, acento, tilde, rima tónica y decodificabilidad real sin subcadenas (`617/617` silabeos verificados, `0` discrepancias).
- Tratamiento riguroso de `B/V`, seseo `S/C/Z`, `C/Q/K`, `G/J`, `GU/GÜ`, yeísmo `LL/Y` + `Y` vocálica, `R/RR`, `H` muda, `Ñ ≠ N`, `X/W/K`, diptongos, triptongos e hiatos.
- Eliminados los `28` conflictos de grafía mixta en `practice_initial_*` (`oral_zapato`/`oral_koala` retirados; `980` fonológicos activos, `0` conflictos). Escritura `initial_tolerant` (tolera omisión de tilde mostrando siempre el modelo acentuado) vs `strict_orthography`, manteniendo **`Ñ ≠ N`** y **`Ü ≠ U`** estrictos.

### AF.3 Progresión curricular y nomenclatura
- `"Monosílabos"` se presenta como **`"Familias silábicas"`** (conservando `id: 'mono'`); `id: 'silabas'` como **`"Palabras y frases"`** / **`"Formar palabras"`**.
- `ALPHABET` conserva exactamente **27 letras oficiales RAE/ASALE** (sin `CH`/`LL` como letras), distinguiendo nombre y sonido; sincronía §40 en `Y` (`word: 'Yoyó'`, `preferredSpellingEsMx: 'Yoyo'`).
- `curriculumProgression.ts`: `18` habilidades flexibles acíclicas, `20` familias / `100` sílabas en `6` estructuras + `12` grupos futuros (`forceFiveSyllables: false`), `verifyPhraseDecoding` (`0` familias faltantes en `311/311` frases), `resolvePhraseReadingMode` (`18` frases degradadas a `listen_comprehend`) y `STORY_READING_INFO` (`16/16` cuentos `comprension_oral`, `data-reading-modality` en menú y escenario activo).

### AF.4 Actividades y planificación de sesiones
- `12` familias de actividades auditadas y documentadas (`LEA_CATALOGO_DE_ACTIVIDADES.md`): `buildWord` con clave escrita (`0` duplicados/homófonos), Memorama sin colisiones fonéticas (`letra_dibujo`, `silaba_silaba`), `phrase_exp_dame_pomo` excluida (`310` frases activas / `283` guiadas / `1,024` escritura), `UNIQUE_IMAGE_GALLERY` (`472`), concordancia singular en matemáticas, `shapes` `"una estrella"` (§40), `cuentos_lv_6` y `cohete_estrellas` `e2`.
- **`sessionPlanner.ts`:** la ronda `0` conserva siempre la mecánica explícitamente elegida (`primaryMechanic`) incluso cuando `sessionIndex > 0`; solo rotan las rondas posteriores sin repeticiones consecutivas (bug real detectado y corregido tras CI `50904772733`).

### AF.5 Ilustraciones `es-MX` (`src/art/EsMxVisualArt.tsx`)
- `34` SVGs en estilo pastel orgánico (`10` nuevas en cuarentena §40, `4` correcciones semánticas obligatorias: `cometa`, `copa`, `lima`, `limon`; `3` refinamientos: `pote`, `polo`, `quema`; `17` mejoras activas incl. `zapato`). Preservados `32` mundos (`worldMissing: []`) y los `7` archivos bloqueados por SHA-1.

### AF.6 Evidencias adaptativas (13 dimensiones) y migración idempotente
- `ALL_EVIDENCE_DIMENSIONS` (`13` dimensiones §30), `inferEvidenceDimensions` (oralidad nunca contamina `autonomous_reading`), guardas §31 (ayudas ≠ dominio autónomo, ambigüedad descartada, antimemorización `isConsolidatedMastery`).
- `pedagogicalMigration.ts` (`PEDAGOGICAL_MIGRATION_VERSION = 1`, `DB_VERSION = 4` conservado): marca `historical_retired`/`inconclusive_legacy` y corrige `letter`→`'phoneme'` de forma idempotente sin borrar historial, estrellas, premios ni compras; `canJoinSharedAutomatically` protege `evidenceByDimension` (`firestore.rules` intacto).

### AF.7 Gobernanza de audio §40 y paquete oficial para Muse
- `8,194` MP3 verificados (`4,097`/voz: `630` `orig_630` + `3,467` `lote2_3467`, `0` cabeceras rotas, `0` `<2,500 B`, `1` anomalía `word_masa.mp3` `2.61×`, **`0`** MP3 regenerados ni eliminados).
- Partición exacta por voz: `CONSERVAR: 3,573`, `REUTILIZAR: 10`, `REGENERAR` (origen en disco preservado): `8`, `RETIRAR_ACTIVO: 331`, `REVISION_AUDITIVA_PENDIENTE: 175`. Paquete oficial `muse-entrega/`: **`114` `NUEVA` + `8` `REGENERAR` = `122`/voz (`244` totales)**; `8` `BLOCKED_CONTRADICTORY_CLIP_FILES`, cuarentena `lugares_extra` (`ACTIVE_CLASSIFY_GROUPS`) y silencios UI corregidos (`ActivityCard`, `AdventureMap`, `StudyHub`, `WritingTraceGame`, `word`→`numeros`).

### AF.8 Matriz de 36 pruebas, auditoría generativa y CI paralela 3×
- `linguisticMatrix36.test.ts` (`M01`–`M36`) + `generativePedagogicalAudit.test.ts` (`Bloque A` exhaustivo + `Bloque B` multi-semilla `1..15`), total `272/272` unitarias y `14/14` de nube.
- `scripts/verify-ui.mjs` añade bloque `Fase 9` (8 resoluciones horizontales `568×320`–`1920×1080`) y partición `VERIFY_UI_GROUP` (`core` ⊔ `worlds` ⊔ `levels`, `reporte-<group>.json` y guarda no-vacía), ejecutada en paralelo en `.github/workflows/lea-ci.yml` (`50914622746` `4/4` `success`, `50914626640` `success` sobre `e9f2a97`).

### AF.9 Integración de Lote 3 de Muse (`1a8c318`, Fase 11, 22 de diciembre de 2026)
- **Inventario actualizado:** **`4,219` MP3 por voz (`8,438` totales)**: `630` `orig_630` + `3,467` `lote2_3467` + `122` `lote3_122` (`194 MB` dec. fem / `186 MB` dec. masc; `0` cabeceras rotas, `0` `<2,500 B`, `1` anomalía `word_masa.mp3` `2.61×`). Partición idempotente en `muse-entrega/`: `CONSERVAR: 3,687`, `REUTILIZAR: 10`, `REGENERAR: 0`, `RETIRAR_ACTIVO: 338`, `REVISION_AUDITIVA_PENDIENTE: 184` (`33` `P1_alta` incl. los `7` clips cortos de Lote 3 señalados en `public/audio/informe-audios.md` + `151` `P2_media`). **`0` pendientes de catálogo** (`pendingCatalogFiles: []`).
- **Caché PWA `v3 → v4`:** `src/audio/voiceCatalog.ts`, `vite.config.ts` y `dist/sw.js` sirven `lea-voice-femenina-v4` / `lea-voice-masculina-v4` (`maxEntries: 4319`) y purgan `v1/v2/v3` (`nextCachesOnMuseDelivery` → `v5`).
- **Cierre de cuarentena §40 y activaciones `es-MX`:** `BLOCKED_CONTRADICTORY_CLIP_FILES` suma los `6` clips sustituidos por Lote 3 (`14` totales preservados en disco). `PENDING_AUDIO_QUARANTINED_CLASSIFY_GROUP_IDS` queda vacío (`lugares_extra` activo con `extra_a173f550.mp3`). `mono_mapa` `m2` usa `"melón"` (`story_mono_mapa_p2_v2.mp3`), `cohete_estrellas` `e2` usa `extra_37117591.mp3`, `ALPHABET` `Y`/`oral_yoyo`/`letra_Y` usan `"Yoyo"`/`"yoyo"` con clips `v2`, `ActivityCard.tsx:21` (`writing:writeWord`) y los `6` premios `hielo_r4`/`reinoDragones_r1..r5` usan sus clips dedicados.
- **Nombres de letra aislados sin fuga:** `resolveRecordedClip` resuelve `contentType === 'letter'` sin `clipFile` vía `SPANISH_LETTER_NAMES` (`letter_name_*.mp3`), y `audioCatalog.ts` excluye `letter_name_*` de `known` para preservar `extra_e40c292c.mp3` (`"a"`) y `extra_6799a9e4.mp3` (`"Ese"`) en `'palabras'`.
- **Promoción de los `34` reemplazos `es-MX`:** `ACTIVE_WORDS: 432`, `ACTIVE_DECODABLE_WORDS: 431`, `ACTIVE_PRACTICE_WORDS: 420`, `ACTIVE_PRACTICE_DECODABLE_WORDS: 286`, `566` vocablos únicos activos, `PHONOLOGICAL_EXERCISES: 1,015` (`73` rimas, `372` inicio, `570` conteo), `WRITING_EXERCISES: 1,034`. Los `34` se omiten de `TRACE_GUIDES` (`addedWords`) y como *prompt* de `initialSound` al no incluir Lote 3 clips `"Traza la palabra ..."` ni `phono_practice_initial_*`.
- **Verificación local:** `lint` (`0`), `npm test` (`272/272`), `src/cloud/*.test.ts` (`14/14`), `npm run build` (`20.61 s`, `49` precache / `13,280.67 KiB`, `v4` OK, `public/` restaurado con `4,219`+`4,219` MP3). Chromium y CI de PR #29 se confirman al subir; **sin fusión a `main`**.


## Anexo AG: Firebase Fase 3 — Conciliación, retención y preferencias locales (22 de diciembre de 2026)
- **Base y estado:** `main` `5f6c42d` (PR #29 fusionado; `Validación LEA` `51084504181` `4/4` `success`; `4,219` MP3/voz = `8,438` totales) → **PR #30 fusionado en `main` (`e94cb4d` / `e94cb4dea66cf49d3cfd7272af6914856254d783`)** desde `feat/firebase-fase3-reconcile-retention` (respaldo remoto `backup/pre-firebase-fase3-2026-12-22`). Checks certificados sobre `9748cc4`: `Validación LEA` [`51121264559`](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264559) `4/4 pass`, `Seguridad Firebase LEA` [`51121264577`](https://github.com/davidmelo95/LEA-APP/actions/runs/51121264577) `emulator pass` (`59s`) y Netlify Deploy Preview `pass`. **Sin cambios en `firestore.rules`, `firestore.indexes.json`, `firebase.json` ni `DB_VERSION = 4`.**
- **AG.1 Conciliación de avances divergentes (`src/cloud/reconcileProgress.ts`, `src/cloud/baseSnapshotStore.ts`):** vista previa comparativa (`Este` / `Nube` / `Combinado`) y acción explícita adulta `"Archivar ambas copias y combinar avances"` que archiva **ambas** instantáneas antes de escribir `shared-progress-v1` (CAS). Conciliación 3 vías (deltas de estrellas/compras restando sesiones solapadas y compras idénticas de tienda) o 2 vías conservadora (`Math.max`), unión de sesiones/niveles/premios/perfiles, preservación de debilidades (`itemMastery`, `skills`, `confusions`, `nextReviewAt` más urgente), `13` dimensiones adaptativas, `dispenser`, `topicStudy` y fusión por campo de cosméticos/`petPosition`.
- **AG.2 Retención de copias y control Spark (`src/cloud/retentionPolicy.ts`, `firebaseClient.ts`):** prefijo `archive-...` válido bajo `firestore.rules`, `MAX_ARCHIVE_COPIES = 6`, `MIN_ARCHIVE_KEEP = 2`, expiración `30 d` (archivos) y `60 d` (otros dispositivos más allá de `4`), tope `MAX_TOTAL_COPIES = 14`; prohibido eliminar `shared-progress-v1`, la instalación actual o la única copia. Limpieza automática mejor-esfuerzo tras archivados + botón manual `"Eliminar"` con confirmación en 2 pasos (`writeBatch` atómico).
- **AG.3 Preferencias locales por dispositivo (`src/cloud/devicePreferences.ts`, `syncPolicy.ts`):** `audio` y `accessibility` se conservan localmente por omisión al sincronizar (opción reversible `cloud-keep-local-prefs` en `CloudBackupPanel.tsx`) y se excluyen del hash de conflicto cuando está activo, manteniendo compatibilidad total con `progressHash(db)` sin opciones.
