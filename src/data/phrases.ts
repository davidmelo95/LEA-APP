export type PhraseContext =
  | 'acierto'
  | 'primerAcierto'
  | 'racha'
  | 'finNivel'
  | 'dominio'
  | 'esfuerzo'
  | 'error'
  | 'reintento'
  | 'pista'
  | 'regreso'
  | 'premio'
  | 'calma'
  | 'curiosidad';

export interface MotivationalPhrase {
  id: string;
  audioId: string;
  context: PhraseContext;
  text: string;
  /**
   * Only set when an existing recorded MP3 matches THIS exact phrase text (1-to-1).
   * Prevents the legacy bug where unrelated phrases played the same MP3.
   */
  clipFile?: string;
}

function makePhrases(
  context: PhraseContext,
  prefix: string,
  entries: (string | { text: string; clipFile?: string })[],
): MotivationalPhrase[] {
  return entries.map((entry, idx) => {
    const id = `${prefix}_${idx + 1}`;
    if (typeof entry === 'string') {
      return { id, audioId: `phrase_${id}.mp3`, context, text: entry };
    }
    return {
      id,
      audioId: `phrase_${id}.mp3`,
      context,
      text: entry.text,
      clipFile: entry.clipFile,
    };
  });
}

/**
 * 255 genuinely original, warm, non-punitive Spanish phrases across all 13 pedagogical contexts (§16).
 * Strictly avoids duplicate clipFile mappings.
 */
export const MOTIVATIONAL_PHRASES: MotivationalPhrase[] = [
  // 1. Acierto (30 phrases)
  ...makePhrases('acierto', 'ac', [
    { text: '¡Muy bien! Lo lograste.', clipFile: 'praise1.mp3' },
    { text: '¡Excelente trabajo!', clipFile: 'praise2.mp3' },
    { text: '¡Fantástico! Así se hace.', clipFile: 'praise3.mp3' },
    { text: '¡Súper bien! Sigue así.', clipFile: 'praise4.mp3' },
    '¡Tus ideas brillan como estrellas!',
    '¡Acabas de despertar la magia de aprender!',
    '¡Qué buena observación tuviste!',
    '¡Escuchaste con mucha atención!',
    '¡Lo descubriste con tu propio esfuerzo!',
    '¡Qué mente tan despierta tienes!',
    '¡Bravo! Ese era justo el correcto.',
    '¡Cada día lo haces con más seguridad!',
    '¡Eso estuvo genial!',
    '¡Qué gran paso diste hoy!',
    '¡Tu curiosidad hace magia!',
    '¡Lo encontraste rapidísimo!',
    '¡Qué bien te fijaste en los detalles!',
    '¡Exacto! Le atinaste a la primera.',
    '¡Qué alegría ver cómo aprendes!',
    '¡Muy bien pensado!',
    '¡Acertaste con muchísima claridad!',
    '¡Qué buen oído tienes!',
    '¡Maravilloso! Ese sí era.',
    '¡Te salió padrísimo!',
    '¡Qué respuesta tan bonita!',
    '¡Lo resolviste con mucha calma!',
    '¡Choca esos cinco imaginarios!',
    '¡Qué bien leíste esa pista!',
    '¡Así es! Lo entendiste perfecto.',
    '¡Brillante! Sigamos explorando.',
  ]),

  // 2. Primer acierto (20 phrases)
  ...makePhrases('primerAcierto', 'pa', [
    '¡Empezamos con el pie derecho!',
    '¡Primer paso logrado con alegría!',
    '¡Qué bonito comienzo de aventura!',
    '¡Ya abrimos el camino de esta misión!',
    '¡Primera estrella en camino!',
    '¡Muy buen arranque, peque explorador!',
    '¡Qué inicio tan luminoso!',
    '¡El primer reto ya es tuyo!',
    '¡Así se comienza una gran aventura!',
    '¡Primer acierto de la sesión, bravo!',
    '¡Despegamos con muchísima energía!',
    '¡Qué bien empezaste hoy!',
    '¡Ya calentaste motores para aprender!',
    '¡Tu primer paso salió de maravilla!',
    '¡Qué forma tan linda de empezar!',
    '¡Abriste la puerta mágica al primer intento!',
    '¡Excelente comienzo, vamos por más!',
    '¡Tu aventura ya tomó vuelo!',
    '¡Primer descubrimiento completado!',
    '¡Qué arranque tan seguro!',
  ]),

  // 3. Racha positiva (20 phrases)
  ...makePhrases('racha', 'ra', [
    '¡Llevas varios aciertos seguidos!',
    '¡Qué concentración tan increíble!',
    '¡Estás imparable hoy!',
    '¡Uno tras otro, qué bonito avanzas!',
    '¡Se nota todo lo que has practicado!',
    '¡Tu mente está brillando muchísimo!',
    '¡Qué ritmo tan maravilloso llevas!',
    '¡Vas volando como un cometa feliz!',
    '¡Otro acierto seguido, qué gran enfoque!',
    '¡No hay reto que se te resista hoy!',
    '¡Qué cadena de logros tan bonita!',
    '¡Sigues sumando aciertos con alegría!',
    '¡Tu atención está súper afinada!',
    '¡Qué bien conectas cada respuesta!',
    '¡Llevas una racha llena de magia!',
    '¡Cada vez lo haces con más fluidez!',
    '¡Vas avanzando a pasos firmes!',
    '¡Qué seguridad muestras en cada turno!',
    '¡Se ve que disfrutas aprender!',
    '¡Increíble constancia, sigue así!',
  ]),

  // 4. Final de nivel (22 phrases)
  ...makePhrases('finNivel', 'fn', [
    { text: '¡Terminaste el juego! ¡Ganaste estrellas!', clipFile: 'win.mp3' },
    '¡Misión cumplida! Qué orgullo tu esfuerzo.',
    '¡Completaste toda la aventura con mucho cariño!',
    '¡Lo lograste de principio a fin!',
    '¡Qué gran aventura acabas de terminar!',
    '¡Celebramos tu esfuerzo con estrellas brillantes!',
    '¡Nivel superado! Tu colección crece.',
    '¡Llegaste a la meta con una sonrisa!',
    '¡Qué trabajo tan completo hiciste hoy!',
    '¡Terminaste todas las rondas como un campeón!',
    '¡Bravo! Ya desbloqueaste el siguiente camino.',
    '¡Tu acompañante está saltando de alegría!',
    '¡Acabas de conquistar una nueva etapa!',
    '¡Qué bonito cerraste esta misión!',
    '¡Tus estrellas nuevas ya brillan en el álbum!',
    '¡Cada nivel terminado te hace más hábil!',
    '¡Excelente cierre de aventura!',
    '¡Lo hiciste increíble de principio a fin!',
    '¡Misión completada con calma y atención!',
    '¡Qué gran viaje educativo acabas de vivir!',
    '¡Mereces un aplauso gigante por terminar!',
    '¡Listo! Ya puedes celebrar este tesoro.',
  ]),

  // 5. Dominio de habilidad (20 phrases)
  ...makePhrases('dominio', 'do', [
    '¡Ya dominas esto! Podemos probar un nuevo reto cuando quieras.',
    '¡Cada día lees y cuentas un poquito mejor!',
    '¡Qué gran avance! Esta habilidad ya es toda tuya.',
    '¡Subiste de nivel con tu propio esfuerzo!',
    '¡Ahora ya reconoces esto con muchísima facilidad!',
    '¡Tu cerebro guardó este aprendizaje para siempre!',
    '¡Qué orgullo ver cuánto has crecido!',
    '¡Ya estás listo para descubrir retos nuevos!',
    '¡Lo que antes parecía difícil ahora te sale muy fácil!',
    '¡Dominaste esta familia con mucha seguridad!',
    '¡Se nota que ya te sabes este tema de memoria!',
    '¡Has practicado súper bien y ya lo dominas!',
    '¡Qué salto tan grande diste hoy!',
    '¡Tu progreso está floreciendo como el bosque!',
    '¡Ya manejas estos sonidos con total soltura!',
    '¡Qué facilidad tienes ahora para resolverlo!',
    '¡Conquistaste este objetivo educativo!',
    '¡Tu aprendizaje avanza paso a paso sin detenerse!',
    '¡Qué maravilla ver tu independencia al responder!',
    '¡Ya eres un experto en esta etapa!',
  ]),

  // 6. Esfuerzo y paciencia (20 phrases)
  ...makePhrases('esfuerzo', 'es', [
    'Me encanta cómo lo intentas con calma.',
    'Tomarte tu tiempo te ayuda a pensar mejor.',
    'Practicar poquito a poquito te hace cada día más hábil.',
    '¡Qué paciencia tan bonita tienes!',
    'No hay prisa, estamos aprendiendo juntos.',
    'Cada intento entrena tu cerebro.',
    'Pensar antes de tocar es una gran idea.',
    'Lo más importante es seguir intentando con alegría.',
    'Aprender toma tiempo y tú vas súper bien.',
    'Me gusta mucho cómo escuchas antes de elegir.',
    'Tu dedicación vale más que la rapidez.',
    'Respira tranquilo, aquí nadie lleva prisa.',
    'Cada minuto que practicas te ayuda a crecer.',
    'Qué bonito esfuerzo estás poniendo hoy.',
    'Observar con calma siempre trae buenas ideas.',
    'Estás construyendo aprendizajes muy fuertes.',
    'Sigue a tu propio ritmo, vas de maravilla.',
    'Equivocarse y volver a mirar es parte de aprender.',
    'Qué valiente eres al probar retos nuevos.',
    'Tu constancia hace que todo sea posible.',
  ]),

  // 7. Error amable — cero culpa ni regaño (22 phrases)
  ...makePhrases('error', 'er', [
    { text: 'Casi, casi. Inténtalo otra vez.', clipFile: 'tryagain.mp3' },
    'Estamos descubriendo cómo hacerlo. Probemos otra vez.',
    'No salió esta vez, pero ya sabemos un poquito más.',
    '¡Buen intento! Escuchemos de nuevo con calma.',
    'Vamos a probar otra opción.',
    'Equivocarse también ayuda a aprender. Tú puedes.',
    'Casi le atinas. Miremos un poquito más de cerca.',
    'Vamos a intentarlo juntos otra vez.',
    'Ese era parecido, pero busquemos otro.',
    'No pasa nada, intentemos con otra tarjeta.',
    '¡Estuviste muy cerca! Escuchemos de nuevo.',
    'Así se aprende: probando sin miedo.',
    'Miremos bien los dibujos y probemos otra vez.',
    'Esa opción nos dio una pista. Intentemos otra.',
    'Tranquilo, tienes todos los intentos que necesites.',
    'Escucha el sonido otra vez y elige con calma.',
    '¡Buen esfuerzo! El correcto está muy cerquita.',
    'Vamos a darle otra oportunidad, sé que puedes.',
    'Ese se parece mucho, fijémonos en el detalle.',
    'Probemos uno diferente y veamos qué pasa.',
    'Tu intento cuenta muchísimo. Intentemos de nuevo.',
    'Ya casi lo encuentras, sigue explorando.',
  ]),

  // 8. Reintento exitoso (20 phrases)
  ...makePhrases('reintento', 're', [
    '¡Lo intentaste de nuevo y lo conseguiste!',
    '¡No te rendiste y lo lograste!',
    '¡Ves qué bien salió al probar otra vez!',
    '¡Qué orgullo que seguiste intentando!',
    '¡Escuchaste con calma y ahora sí le atinaste!',
    '¡Qué bien corregiste, así se aprende de verdad!',
    '¡Volver a intentarlo funcionó de maravilla!',
    '¡Lo descubriste tú solito al segundo intento!',
    '¡Qué gran perseverancia demostraste!',
    '¡Ahora sí! Ese era el correcto.',
    '¡Tu paciencia te llevó directo a la respuesta!',
    '¡Qué alegría que no te rendiste!',
    '¡Viste que sí podías lograrlo!',
    '¡Ese segundo intento fue brillante!',
    '¡Aprender de un intento anterior te hace muy sabio!',
    '¡Lo conseguiste con calma y valentía!',
    '¡Qué gran ejemplo de seguir adelante!',
    '¡Ya lo tienes! Qué bien lo resolviste.',
    '¡Tu esfuerzo acaba de dar frutos!',
    '¡Bravo por volver a intentarlo con una sonrisa!',
  ]),

  // 9. Pista amable (18 phrases)
  ...makePhrases('pista', 'pi', [
    '¿Qué tal si buscamos una pista juntos?',
    'Te enseño un pequeño truco: mira el que brilla.',
    'Escuchemos la pista con atención.',
    'Aquí tienes una ayudita para encontrarlo.',
    'Fíjate en la luz dorada, ahí está la respuesta.',
    'Te iluminé una pista suave para ayudarte.',
    'Mira el borde brillante, te está saludando.',
    'Vamos a resolverlo juntos con esta ayuda.',
    'Pon atención al sonido y mira el que brilla.',
    'Esta pequeña luz te guía hacia el correcto.',
    'Pedir una pista es una forma inteligente de aprender.',
    'Observa cuál tarjeta resplandece ahora.',
    'Aquí va un empujoncito amable para ti.',
    'Escucha despacito y sigue la pista dorada.',
    'Juntos lo encontramos más fácil.',
    'Mira cómo brilla la respuesta correcta.',
    'Usa esta pista y después inténtalo tú solito.',
    'Te doy una señal luminosa para avanzar.',
  ]),

  // 10. Regreso / Saludo (18 phrases)
  ...makePhrases('regreso', 'rg', [
    { text: '¡Hola! Elige un juego para aprender y divertirte.', clipFile: 'hello.mp3' },
    '¡Qué alegría verte de nuevo para jugar!',
    '¿Qué aventura vamos a descubrir hoy?',
    'Tus mundos mágicos te estaban esperando.',
    '¡Bienvenido de vuelta a LEA!',
    'Hoy es un gran día para aprender jugando.',
    'Tu acompañante estaba muy feliz de volver a verte.',
    '¿Listo para explorar un mundo nuevo hoy?',
    'Qué gusto tenerte aquí otra vez.',
    'El mapa de aventuras tiene sorpresas para ti.',
    'Vamos a descubrir nuevas letras y números juntos.',
    '¡Hola de nuevo! Elige el juego que más te guste.',
    'Tus estrellas y tesoros te saludan hoy.',
    '¿A qué mundo mágico viajaremos primero?',
    'Qué emoción volver a jugar contigo.',
    'Toca cualquier aventura para comenzar.',
    'Hoy vamos a aprender algo padrísimo.',
    '¡Qué bonito regresar a nuestra aventura!',
  ]),

  // 11. Premio / Coleccionable (18 phrases)
  ...makePhrases('premio', 'pr', [
    '¡Ganaste un tesoro nuevo para tu colección!',
    '¡Mira qué premio tan especial desbloqueaste!',
    '¡Tu álbum de aventuras sigue creciendo!',
    '¡Nuevo accesorio listo para tu acompañante!',
    '¡Este tesoro mágico ahora es tuyo!',
    '¡Qué brillante se ve tu nueva recompensa!',
    '¡Guardamos este premio en tu cofre especial!',
    '¡Tu álbum está quedando precioso!',
    '¡Un recuerdo más de este mundo mágico!',
    '¡Conseguiste una pieza única para tu colección!',
    '¡Qué alegría sumar un nuevo tesoro hoy!',
    '¡Tu esfuerzo desbloqueó esta sorpresa!',
    '¡Mira qué bonito brilla tu nuevo premio!',
    '¡Otro tesoro para celebrar lo que aprendiste!',
    '¡Tu acompañante se verá genial con este premio!',
    '¡Colección ampliada con éxito!',
    '¡Qué gran hallazgo en este mundo!',
    '¡Este premio celebra toda tu dedicación!',
  ]),

  // 12. Calma y regulación (14 phrases)
  ...makePhrases('calma', 'ca', [
    'Respira despacito, tenemos todo el tiempo del mundo.',
    'Cuando vamos con calma, todo se escucha más claro.',
    'Tómate un segundito para mirar los dibujos.',
    'No hay reloj ni prisas, disfruta cada juego.',
    'Si quieres escuchar otra vez, toca el botón de bocina.',
    'Aprender tranquilo es mucho más divertido.',
    'Mira con calma y confía en lo que escuchas.',
    'Puedes repetir la instrucción todas las veces que quieras.',
    'Paso a paso llegamos muy lejos.',
    'Aquí siempre jugamos con tranquilidad y alegría.',
    'Toma aire suave y elige cuando estés listo.',
    'Tu ritmo tranquilo es perfecto para aprender.',
    'Escucha con paz y deja que tu mente brille.',
    'Vamos sin apuro, disfrutando cada descubrimiento.',
  ]),

  // 13. Curiosidad y descubrimiento (13 phrases)
  ...makePhrases('curiosidad', 'cu', [
    '¿Qué crees que pasará si tocamos esta opción?',
    '¡Mira qué interesante cómo suenan juntas estas sílabas!',
    'Cada palabra nueva abre una puerta mágica.',
    '¡Qué divertido es descubrir patrones escondidos!',
    'Las letras y los números están por todas partes.',
    '¿Escuchaste qué bonito suena esa palabra?',
    '¡Tu curiosidad te lleva a descubrir cosas increíbles!',
    'Cada cuento guarda una sorpresa diferente.',
    '¡Qué padre es ver cómo se forman las palabras!',
    'Contar objetos hace que los números cobren vida.',
    'Explorar cada mundo siempre trae algo nuevo.',
    '¿Qué secreto esconderá el siguiente nivel?',
    '¡Aprender es la aventura más divertida del mundo!',
  ]),
];

let lastPhraseByContext: Partial<Record<PhraseContext, string>> = {};

export function pickMotivationalPhrase(
  context: PhraseContext,
  preferRecordedClip = true,
): MotivationalPhrase {
  const pool = MOTIVATIONAL_PHRASES.filter((p) => p.context === context);
  const recorded = preferRecordedClip ? pool.filter((p) => Boolean(p.clipFile)) : [];
  const source = recorded.length > 0 && Math.random() < 0.65 ? recorded : pool;
  const lastId = lastPhraseByContext[context];
  const filtered = source.length > 1 ? source.filter((p) => p.id !== lastId) : source;
  const chosen = filtered[Math.floor(Math.random() * filtered.length)] ?? pool[0];
  lastPhraseByContext[context] = chosen.id;
  return chosen;
}
