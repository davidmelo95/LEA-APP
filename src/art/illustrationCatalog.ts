import { ES_MX_NEW_ART_CATALOG } from './EsMxVisualArt';
import { PRACTICE_ILLUSTRATIONS } from './PracticeVocabularyArt';
import { EXPANSION_ILLUSTRATIONS } from './VocabularyExpansionArt';

export type IllustrationCategory =
  | 'area'
  | 'animal'
  | 'comida'
  | 'naturaleza'
  | 'objeto'
  | 'persona'
  | 'lugar'
  | 'transporte'
  | 'fantasia';

export interface IllustrationCatalogEntry {
  id: string;
  word: string;
  meaning: string;
  category: IllustrationCategory;
  available: true;
}

/**
 * Centralized, strictly validated educational illustration catalog (§4).
 * Every artKey referenced by ALPHABET, SYLLABLE_FAMILIES, WORDS,
 * PHONOLOGICAL_EXERCISES, DECODABLE_PHRASES, and INTERACTIVE_STORIES
 * MUST exist here and MUST have a dedicated visual renderer in EduIllustration.tsx.
 */
export const ILLUSTRATION_CATALOG: Record<string, IllustrationCatalogEntry> = {
  ...ES_MX_NEW_ART_CATALOG,
  ...EXPANSION_ILLUSTRATIONS,
  ...PRACTICE_ILLUSTRATIONS,
  // Fase 11 (Lote 3 Muse): etiquetas es-MX exactas para claves reutilizadas por los 34 reemplazos
  sesamo: { id: 'sesamo', word: 'ajonjolí', meaning: 'Semillas pequeñas de ajonjolí sobre plato', category: 'comida', available: true },
  soda: { id: 'soda', word: 'refresco', meaning: 'Vaso de refresco con burbujas', category: 'comida', available: true },
  nevera: { id: 'nevera', word: 'refrigerador', meaning: 'Refrigerador con congelador y dos puertas', category: 'objeto', available: true },
  chupete: { id: 'chupete', word: 'chupón', meaning: 'Chupón de bebé', category: 'objeto', available: true },
  enchufe: { id: 'enchufe', word: 'clavija', meaning: 'Clavija eléctrica de dos patas', category: 'objeto', available: true },
  coche: { id: 'coche', word: 'carro', meaning: 'Carro pequeño de cuatro ruedas', category: 'transporte', available: true },
  chaqueta: { id: 'chaqueta', word: 'chamarra', meaning: 'Chamarra con cierre', category: 'objeto', available: true },
  mopa: { id: 'mopa', word: 'trapeador', meaning: 'Trapeador de limpieza con mango', category: 'objeto', available: true },
  pote: { id: 'pote', word: 'frasco', meaning: 'Frasco de vidrio transparente con tapa y etiqueta', category: 'objeto', available: true },
  nata: { id: 'nata', word: 'crema', meaning: 'Tazón de crema con cuchara', category: 'comida', available: true },
  batido: { id: 'batido', word: 'licuado', meaning: 'Vaso de licuado de fruta', category: 'comida', available: true },
  babucha: { id: 'babucha', word: 'pantufla', meaning: 'Pantufla de casa', category: 'objeto', available: true },
  seta: { id: 'seta', word: 'hongo', meaning: 'Hongo de sombrero con lunares', category: 'naturaleza', available: true },
  tiza: { id: 'tiza', word: 'gis', meaning: 'Gises de colores', category: 'objeto', available: true },
  guisante: { id: 'guisante', word: 'chícharo', meaning: 'Vaina verde con chícharos', category: 'comida', available: true },
  polo: { id: 'polo', word: 'playera', meaning: 'Playera infantil de manga corta y cuello redondo', category: 'objeto', available: true },
  saco: { id: 'saco', word: 'costal', meaning: 'Costal de tela atado', category: 'objeto', available: true },
  quema: { id: 'quema', word: 'fogata', meaning: 'Fogata cálida con troncos cruzados, piedras y llamas suaves', category: 'naturaleza', available: true },
  'púa': { id: 'púa', word: 'plumilla', meaning: 'Plumilla triangular para tocar guitarra', category: 'objeto', available: true },
  pito: { id: 'pito', word: 'silbato', meaning: 'Silbato de plástico con orificio', category: 'objeto', available: true },
  enfado: { id: 'enfado', word: 'enojo', meaning: 'Cara de enojo', category: 'persona', available: true },
  botica: { id: 'botica', word: 'farmacia', meaning: 'Farmacia con cruz de atención', category: 'lugar', available: true },
  tobogan: { id: 'tobogan', word: 'resbaladilla', meaning: 'Resbaladilla con escalera', category: 'objeto', available: true },
  // Areas
  numeros: { id: 'numeros', word: 'números', meaning: 'Bloques de números 1, 2 y 3', category: 'area', available: true },
  sumas: { id: 'sumas', word: 'suma', meaning: 'Signo de suma', category: 'area', available: true },
  restas: { id: 'restas', word: 'resta', meaning: 'Signo de resta', category: 'area', available: true },
  mono_sil: { id: 'mono_sil', word: 'sílabas', meaning: 'Globo con sílaba ma', category: 'area', available: true },
  silabas: { id: 'silabas', word: 'palabras', meaning: 'Fichas silábicas lu-na', category: 'area', available: true },
  abc: { id: 'abc', word: 'abecedario', meaning: 'Tarjeta ABC', category: 'area', available: true },
  escritura: { id: 'escritura', word: 'escritura', meaning: 'Lápiz trazando línea', category: 'area', available: true },
  memorama: { id: 'memorama', word: 'memorama', meaning: 'Dos tarjetas de pareja', category: 'area', available: true },
  rompecabezas: { id: 'rompecabezas', word: 'rompecabezas', meaning: 'Pieza de rompecabezas', category: 'area', available: true },
  logica: { id: 'logica', word: 'lógica', meaning: 'Figuras geométricas', category: 'area', available: true },
  cuentos: { id: 'cuentos', word: 'cuentos', meaning: 'Libro abierto ilustrado', category: 'area', available: true },

  // Animals
  abeja: { id: 'abeja', word: 'abeja', meaning: 'Abeja amarilla con rayas y alitas', category: 'animal', available: true },
  ballena: { id: 'ballena', word: 'ballena', meaning: 'Ballena azul con chorrito de agua', category: 'animal', available: true },
  buho: { id: 'buho', word: 'búho', meaning: 'Búho nocturno de ojos grandes', category: 'animal', available: true },
  delfin: { id: 'delfin', word: 'delfín', meaning: 'Delfín saltando', category: 'animal', available: true },
  dino: { id: 'dino', word: 'dinosaurio', meaning: 'Dinosaurio verde amigable con cresta', category: 'animal', available: true },
  elefante: { id: 'elefante', word: 'elefante', meaning: 'Elefante gris con trompa', category: 'animal', available: true },
  foca: { id: 'foca', word: 'foca', meaning: 'Foca jugando con pelota', category: 'animal', available: true },
  gato: { id: 'gato', word: 'gato', meaning: 'Gato naranja con bigotes', category: 'animal', available: true },
  gusano: { id: 'gusano', word: 'gusano', meaning: 'Gusanito verde segmentado y sonriente', category: 'animal', available: true },
  iguana: { id: 'iguana', word: 'iguana', meaning: 'Iguana verde con crestas y cola larga', category: 'animal', available: true },
  jirafa: { id: 'jirafa', word: 'jirafa', meaning: 'Jirafa amarilla con manchas y cuello largo', category: 'animal', available: true },
  koala: { id: 'koala', word: 'koala', meaning: 'Koala gris con orejas peludas y hojita', category: 'animal', available: true },
  leon: { id: 'leon', word: 'león', meaning: 'León con gran melena naranja', category: 'animal', available: true },
  lobo: { id: 'lobo', word: 'lobo', meaning: 'Lobo gris con orejas puntiagudas', category: 'animal', available: true },
  mariposa: { id: 'mariposa', word: 'mariposa', meaning: 'Mariposa colorida con alas abiertas', category: 'animal', available: true },
  mono: { id: 'mono', word: 'mono', meaning: 'Monito café sonriente', category: 'animal', available: true },
  mula: { id: 'mula', word: 'mula', meaning: 'Mula café amigable con orejas largas', category: 'animal', available: true },
  nandu: { id: 'nandu', word: 'ñandú', meaning: 'Ñandú de cuello largo y plumas', category: 'animal', available: true },
  oso: { id: 'oso', word: 'oso', meaning: 'Oso café redondeado', category: 'animal', available: true },
  paloma: { id: 'paloma', word: 'paloma', meaning: 'Paloma blanca con alas extendidas', category: 'animal', available: true },
  pato: { id: 'pato', word: 'pato', meaning: 'Pato amarillo con pico naranja', category: 'animal', available: true },
  perro: { id: 'perro', word: 'perro', meaning: 'Perrito café con orejas caídas y collar', category: 'animal', available: true },
  pollo: { id: 'pollo', word: 'pollo', meaning: 'Pollito amarillo con cresta roja', category: 'animal', available: true },
  puma: { id: 'puma', word: 'puma', meaning: 'Puma dorado esbelto sin melena', category: 'animal', available: true },
  rana: { id: 'rana', word: 'rana', meaning: 'Rana verde sobre nenúfar', category: 'animal', available: true },
  raton: { id: 'raton', word: 'ratón', meaning: 'Ratón gris de orejas rosadas', category: 'animal', available: true },
  sapo: { id: 'sapo', word: 'sapo', meaning: 'Sapo verde regordete con ojos grandes', category: 'animal', available: true },
  serpiente: { id: 'serpiente', word: 'serpiente', meaning: 'Serpiente verde ondulada', category: 'animal', available: true },
  tigre: { id: 'tigre', word: 'tigre', meaning: 'Tigre naranja con rayas negras', category: 'animal', available: true },
  vaca: { id: 'vaca', word: 'vaca', meaning: 'Vaca blanca con manchas negras', category: 'animal', available: true },

  // Food & Fruits
  banana: { id: 'banana', word: 'banana', meaning: 'Plátano amarillo curvo', category: 'comida', available: true },
  chocolate: { id: 'chocolate', word: 'chocolate', meaning: 'Barra de chocolate con cuadros', category: 'comida', available: true },
  churro: { id: 'churro', word: 'churro', meaning: 'Churro dorado con azúcar', category: 'comida', available: true },
  cumple: { id: 'cumple', word: 'cumple', meaning: 'Pastel de cumpleaños con velita', category: 'comida', available: true },
  dona: { id: 'dona', word: 'dona', meaning: 'Dona glaseada con chispitas', category: 'comida', available: true },
  elote: { id: 'elote', word: 'elote', meaning: 'Elote amarillo con hojas verdes', category: 'comida', available: true },
  ensalada: { id: 'ensalada', word: 'ensalada', meaning: 'Tazón con lechuga y tomate', category: 'comida', available: true },
  helado: { id: 'helado', word: 'helado', meaning: 'Cono de helado de colores', category: 'comida', available: true },
  jengibre: { id: 'jengibre', word: 'jengibre', meaning: 'Raíz de jengibre con una rodaja de pulpa amarilla', category: 'comida', available: true },
  jugo: { id: 'jugo', word: 'jugo', meaning: 'Vaso de jugo de naranja con popote', category: 'comida', available: true },
  lima: { id: 'lima', word: 'lima', meaning: 'Lima dulce mexicana amarillo-verdosa con ápice y rodaja', category: 'comida', available: true },
  limon: { id: 'limon', word: 'limón', meaning: 'Limón verde mexicano redondo con mitad jugosa y hoja', category: 'comida', available: true },
  masa: { id: 'masa', word: 'masa', meaning: 'Tazón con masa de harina y rodillo', category: 'comida', available: true },
  melon: { id: 'melon', word: 'melón', meaning: 'Melón redondo con rayitas dulces', category: 'comida', available: true },
  miel: { id: 'miel', word: 'miel', meaning: 'Frasco de miel dorada con palito mielero y panal', category: 'comida', available: true },
  naranja: { id: 'naranja', word: 'naranja', meaning: 'Naranja cítrica con hoja verde', category: 'comida', available: true },
  pepino: { id: 'pepino', word: 'pepino', meaning: 'Pepino verde fresco', category: 'comida', available: true },
  pina: { id: 'pina', word: 'piña', meaning: 'Piña dorada con corona verde', category: 'comida', available: true },
  queso: { id: 'queso', word: 'queso', meaning: 'Triángulo de queso con agujeros', category: 'comida', available: true },
  sopa: { id: 'sopa', word: 'sopa', meaning: 'Plato hondo de sopa calientita', category: 'comida', available: true },
  taco: { id: 'taco', word: 'taco', meaning: 'Taco mexicano con lechuga y tomate', category: 'comida', available: true },
  tomate: { id: 'tomate', word: 'tomate', meaning: 'Tomate rojo brillante con hojitas', category: 'comida', available: true },
  tuna: { id: 'tuna', word: 'tuna', meaning: 'Tuna mexicana verde-rosada', category: 'comida', available: true },
  uva: { id: 'uva', word: 'uva', meaning: 'Racimo de uvas moradas', category: 'comida', available: true },
  waffle: { id: 'waffle', word: 'waffle', meaning: 'Waffle dorado con mantequilla', category: 'comida', available: true },

  // Nature & Sky
  brisa: { id: 'brisa', word: 'brisa', meaning: 'Brisa suave con espirales de viento y hojitas', category: 'naturaleza', available: true },
  estrella: { id: 'estrella', word: 'estrella', meaning: 'Estrella dorada brillante', category: 'naturaleza', available: true },
  flor: { id: 'flor', word: 'flor', meaning: 'Flor rosa con centro amarillo', category: 'naturaleza', available: true },
  fuego: { id: 'fuego', word: 'fuego', meaning: 'Llama brillante naranja y amarilla', category: 'naturaleza', available: true },
  gota: { id: 'gota', word: 'gota', meaning: 'Gota cristalina de agua azul', category: 'naturaleza', available: true },
  loma: { id: 'loma', word: 'loma', meaning: 'Loma verde ondulada con caminito', category: 'naturaleza', available: true },
  luna: { id: 'luna', word: 'luna', meaning: 'Luna creciente amarilla', category: 'naturaleza', available: true },
  nido: { id: 'nido', word: 'nido', meaning: 'Nido de ramitas con huevitos', category: 'naturaleza', available: true },
  nube: { id: 'nube', word: 'nube', meaning: 'Nube esponjosa celeste', category: 'naturaleza', available: true },
  ola: { id: 'ola', word: 'ola', meaning: 'Ola azul de mar o río', category: 'naturaleza', available: true },
  pluma: { id: 'pluma', word: 'pluma', meaning: 'Pluma suave morada', category: 'naturaleza', available: true },
  sol: { id: 'sol', word: 'sol', meaning: 'Sol dorado con rayos', category: 'naturaleza', available: true },
  trigo: { id: 'trigo', word: 'trigo', meaning: 'Espiga dorada de trigo', category: 'naturaleza', available: true },
  tulipan: { id: 'tulipan', word: 'tulipán', meaning: 'Tulipán rojo con tallo verde', category: 'naturaleza', available: true },
  volcan: { id: 'volcan', word: 'volcán', meaning: 'Volcán con humo y lava brillante', category: 'naturaleza', available: true },

  // People & Body
  brazo: { id: 'brazo', word: 'brazo', meaning: 'Brazo fuerte y amigable', category: 'persona', available: true },
  chef: { id: 'chef', word: 'chef', meaning: 'Gorro blanco de chef sonriente', category: 'persona', available: true },
  dama: { id: 'dama', word: 'dama', meaning: 'Dama sonriente con sombrero elegante', category: 'persona', available: true },
  dedo: { id: 'dedo', word: 'dedo', meaning: 'Dedo índice señalando', category: 'persona', available: true },
  mama: { id: 'mama', word: 'mamá', meaning: 'Mamá cariñosa sonriendo con corazón', category: 'persona', available: true },
  mano: { id: 'mano', word: 'mano', meaning: 'Mano abierta con cinco dedos', category: 'persona', available: true },
  mimo: { id: 'mimo', word: 'mimo', meaning: 'Mimo divertido con boina y camisa a rayas', category: 'persona', available: true },
  muneca: { id: 'muneca', word: 'muñeca', meaning: 'Muñeca con vestido rosa y coletas', category: 'persona', available: true },
  nene: { id: 'nene', word: 'nene', meaning: 'Bebé tierno sonriente', category: 'persona', available: true },
  papa: { id: 'papa', word: 'papá', meaning: 'Papá cariñoso sonriendo', category: 'persona', available: true },
  pelo: { id: 'pelo', word: 'pelo', meaning: 'Cabellera ondulada con peine', category: 'persona', available: true },
  saludo: { id: 'saludo', word: 'saludo', meaning: 'Mano saludando con ondas de movimiento', category: 'persona', available: true },
  sirena: { id: 'sirena', word: 'sirena', meaning: 'Sirena pelirroja con cola verde y top de conchas morado', category: 'fantasia', available: true },

  // Places
  casa: { id: 'casa', word: 'casa', meaning: 'Casa con techo rojo y puerta', category: 'lugar', available: true },
  faro: { id: 'faro', word: 'faro', meaning: 'Faro rojo y blanco iluminando', category: 'lugar', available: true },
  feria: { id: 'feria', word: 'feria', meaning: 'Rueda de la fortuna de feria', category: 'lugar', available: true },
  piso: { id: 'piso', word: 'piso', meaning: 'Piso de baldosas de colores', category: 'lugar', available: true },
  sala: { id: 'sala', word: 'sala', meaning: 'Sala acogedora con sillón, tapete y lámpara', category: 'lugar', available: true },

  // Transport
  bici: { id: 'bici', word: 'bici', meaning: 'Bicicleta roja de dos ruedas', category: 'transporte', available: true },
  moto: { id: 'moto', word: 'moto', meaning: 'Motocicleta roja deportiva', category: 'transporte', available: true },
  tren: { id: 'tren', word: 'tren', meaning: 'Locomotora de tren', category: 'transporte', available: true },
  vuelo: { id: 'vuelo', word: 'vuelo', meaning: 'Avión pequeño volando entre nubes', category: 'transporte', available: true },

  // Everyday Objects & Concepts
  almohada: { id: 'almohada', word: 'almohada', meaning: 'Almohada azul suave con costuras', category: 'objeto', available: true },
  bota: { id: 'bota', word: 'bota', meaning: 'Bota alta amarilla de lluvia', category: 'objeto', available: true },
  brillo: { id: 'brillo', word: 'brillo', meaning: 'Destellos luminosos dorados y celestes', category: 'objeto', available: true },
  brocha: { id: 'brocha', word: 'brocha', meaning: 'Brocha de pintura con color azul', category: 'objeto', available: true },
  brujula: { id: 'brujula', word: 'brújula', meaning: 'Brújula con aguja roja hacia el norte', category: 'objeto', available: true },
  chaleco: { id: 'chaleco', word: 'chaleco', meaning: 'Chaleco sin mangas con botones', category: 'objeto', available: true },
  copa: { id: 'copa', word: 'copa', meaning: 'Copa de cristal transparente con pie', category: 'objeto', available: true },
  corazon: { id: 'corazon', word: 'amor', meaning: 'Corazón rojo brillante', category: 'objeto', available: true },
  corona: { id: 'corona', word: 'corona', meaning: 'Corona dorada con joyas', category: 'objeto', available: true },
  cuna: { id: 'cuna', word: 'cuna', meaning: 'Cuna de madera para bebé', category: 'objeto', available: true },
  dado: { id: 'dado', word: 'dado', meaning: 'Dado blanco con puntos', category: 'objeto', available: true },
  diploma: { id: 'diploma', word: 'diploma', meaning: 'Diploma enrollado con listón rojo', category: 'objeto', available: true },
  ducha: { id: 'ducha', word: 'ducha', meaning: 'Regadera con gotitas de agua', category: 'objeto', available: true },
  fiesta: { id: 'fiesta', word: 'fiesta', meaning: 'Gorro de fiesta con confeti', category: 'objeto', available: true },
  globo: { id: 'globo', word: 'globo', meaning: 'Globo rojo flotante', category: 'objeto', available: true },
  guitarra: { id: 'guitarra', word: 'guitarra', meaning: 'Guitarra acústica de madera', category: 'objeto', available: true },
  jarra: { id: 'jarra', word: 'jarra', meaning: 'Jarra de cristal con agua', category: 'objeto', available: true },
  joya: { id: 'joya', word: 'joya', meaning: 'Joya brillante tipo diamante rosa', category: 'objeto', available: true },
  juguete: { id: 'juguete', word: 'juguete', meaning: 'Bloques de colores apilados de juguete', category: 'objeto', available: true },
  lana: { id: 'lana', word: 'lana', meaning: 'Madeja esponjosa de lana morada', category: 'objeto', available: true },
  lapiz: { id: 'lapiz', word: 'lápiz', meaning: 'Lápiz amarillo con borrador rosa', category: 'objeto', available: true },
  lata: { id: 'lata', word: 'lata', meaning: 'Lata metálica de refresco o conserva', category: 'objeto', available: true },
  libro: { id: 'libro', word: 'libro', meaning: 'Libro abierto azul', category: 'objeto', available: true },
  lupa: { id: 'lupa', word: 'lupa', meaning: 'Lupa de aumento con lente brillante', category: 'objeto', available: true },
  maleta: { id: 'maleta', word: 'maleta', meaning: 'Maleta de viaje azul con cintas', category: 'objeto', available: true },
  mapa: { id: 'mapa', word: 'mapa', meaning: 'Mapa del tesoro con ruta roja', category: 'objeto', available: true },
  mesa: { id: 'mesa', word: 'mesa', meaning: 'Mesa de madera con cuatro patas', category: 'objeto', available: true },
  moneda: { id: 'moneda', word: 'moneda', meaning: 'Moneda dorada brillante', category: 'objeto', available: true },
  mono_lazo: { id: 'mono_lazo', word: 'moño', meaning: 'Moño rosa de listón', category: 'objeto', available: true },
  nota: { id: 'nota', word: 'nota', meaning: 'Nota musical morada', category: 'objeto', available: true },
  nudo: { id: 'nudo', word: 'nudo', meaning: 'Cuerda atada en un nudo claro', category: 'objeto', available: true },
  pala: { id: 'pala', word: 'pala', meaning: 'Pala con mango de madera', category: 'objeto', available: true },
  pelota: { id: 'pelota', word: 'pelota', meaning: 'Pelota deportiva de colores', category: 'objeto', available: true },
  peso: { id: 'peso', word: 'peso', meaning: 'Moneda de un peso con signo $1', category: 'objeto', available: true },
  pipa: { id: 'pipa', word: 'pipa', meaning: 'Pipa de juguete pastel con burbujas de jabón', category: 'objeto', available: true },
  plato: { id: 'plato', word: 'plato', meaning: 'Plato redondo blanco', category: 'objeto', available: true },
  pliego: { id: 'pliego', word: 'pliego', meaning: 'Pliego de papel doblado', category: 'objeto', available: true },
  pomo: { id: 'pomo', word: 'perilla', meaning: 'Perilla dorada redonda de puerta', category: 'objeto', available: true },
  puerta: { id: 'puerta', word: 'puerta', meaning: 'Puerta de madera con perilla', category: 'objeto', available: true },
  quince: { id: 'quince', word: 'quince', meaning: 'Tarjeta luminosa del número 15', category: 'objeto', available: true },
  reloj: { id: 'reloj', word: 'reloj', meaning: 'Reloj redondo con manecillas', category: 'objeto', available: true },
  rueda: { id: 'rueda', word: 'rueda', meaning: 'Rueda negra con rin plateado', category: 'objeto', available: true },
  silla: { id: 'silla', word: 'silla', meaning: 'Silla de madera con respaldo', category: 'objeto', available: true },
  sueter: { id: 'sueter', word: 'suéter', meaning: 'Suéter azul calientito de manga larga', category: 'objeto', available: true },
  tapa: { id: 'tapa', word: 'tapa', meaning: 'Tapa metálica de olla con asa', category: 'objeto', available: true },
  taza: { id: 'taza', word: 'taza', meaning: 'Taza azul humeante con asa', category: 'objeto', available: true },
  tela: { id: 'tela', word: 'tela', meaning: 'Rollo de tela estampada', category: 'objeto', available: true },
  traje: { id: 'traje', word: 'traje', meaning: 'Traje azul elegante con moño', category: 'objeto', available: true },
  trompo: { id: 'trompo', word: 'trompo', meaning: 'Trompo colorido girando', category: 'objeto', available: true },
  truco: { id: 'truco', word: 'truco', meaning: 'Sombrero de mago con varita y estrellas', category: 'fantasia', available: true },
  uno: { id: 'uno', word: 'uno', meaning: 'Número 1 grande y brillante', category: 'objeto', available: true },
  vela: { id: 'vela', word: 'vela', meaning: 'Vela encendida con flama cálida', category: 'objeto', available: true },
  violin: { id: 'violin', word: 'violín', meaning: 'Violín clásico con arco', category: 'objeto', available: true },
  xilofono: { id: 'xilofono', word: 'xilófono', meaning: 'Xilófono de barras de arcoíris', category: 'objeto', available: true },
  yoyo: { id: 'yoyo', word: 'yoyo', meaning: 'Yoyo rosa con cuerda', category: 'objeto', available: true },
  zapato: { id: 'zapato', word: 'zapato', meaning: 'Zapato infantil azul con puntera crema y agujetas', category: 'objeto', available: true },
};

export function hasValidatedIllustration(artKey: string): boolean {
  return Boolean(ILLUSTRATION_CATALOG[artKey]?.available);
}

export function getIllustrationMeta(artKey: string): IllustrationCatalogEntry | null {
  return ILLUSTRATION_CATALOG[artKey] ?? null;
}
