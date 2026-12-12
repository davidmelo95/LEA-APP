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
  | 'premio';

export interface MotivationalPhrase {
  id: string;
  context: PhraseContext;
  text: string;
  clipFile?: string; // maps to real extracted MP3 when available
}

export const MOTIVATIONAL_PHRASES: MotivationalPhrase[] = [
  // Acierto (includes links to the 4 real extracted natural Spanish praise clips)
  { id: 'ac_1', context: 'acierto', text: '¡Muy bien! Lo lograste.', clipFile: 'praise1.mp3' },
  { id: 'ac_2', context: 'acierto', text: '¡Excelente trabajo!', clipFile: 'praise2.mp3' },
  { id: 'ac_3', context: 'acierto', text: '¡Fantástico! Así se hace.', clipFile: 'praise3.mp3' },
  { id: 'ac_4', context: 'acierto', text: '¡Súper bien! Sigue así.', clipFile: 'praise4.mp3' },
  { id: 'ac_5', context: 'acierto', text: '¡Tus ideas brillan como estrellas!' },
  { id: 'ac_6', context: 'acierto', text: '¡Acabas de despertar la magia de aprender!' },
  { id: 'ac_7', context: 'acierto', text: '¡Qué buena observación tuviste!' },
  { id: 'ac_8', context: 'acierto', text: '¡Escuchaste con mucha atención!' },
  { id: 'ac_9', context: 'acierto', text: '¡Lo descubriste tú solita!' },
  { id: 'ac_10', context: 'acierto', text: '¡Qué mente tan despierta tienes!' },
  { id: 'ac_11', context: 'acierto', text: '¡Bravo! Ese era justo el correcto.' },
  { id: 'ac_12', context: 'acierto', text: '¡Cada día lo haces con más seguridad!' },
  { id: 'ac_13', context: 'acierto', text: '¡Eso estuvo genial!' },
  { id: 'ac_14', context: 'acierto', text: '¡Qué gran paso diste hoy!' },
  { id: 'ac_15', context: 'acierto', text: '¡Tu curiosidad hace magia!' },
  { id: 'ac_16', context: 'acierto', text: '¡Lo encontraste rapidísimo!' },

  // Primer acierto
  { id: 'pa_1', context: 'primerAcierto', text: '¡Empezamos con el pie derecho!', clipFile: 'praise1.mp3' },
  { id: 'pa_2', context: 'primerAcierto', text: '¡Primer paso logrado con alegría!' },
  { id: 'pa_3', context: 'primerAcierto', text: '¡Qué bonito comienzo de aventura!' },
  { id: 'pa_4', context: 'primerAcierto', text: '¡Ya abrimos el camino de esta misión!' },
  { id: 'pa_5', context: 'primerAcierto', text: '¡Primera estrella en camino!' },
  { id: 'pa_6', context: 'primerAcierto', text: '¡Muy buen arranque, peque exploradora!' },

  // Racha positiva (non-punitive)
  { id: 'ra_1', context: 'racha', text: '¡Llevas varios aciertos seguidos!', clipFile: 'praise3.mp3' },
  { id: 'ra_2', context: 'racha', text: '¡Qué concentración tan increíble!' },
  { id: 'ra_3', context: 'racha', text: '¡Estás imparable hoy!' },
  { id: 'ra_4', context: 'racha', text: '¡Uno tras otro, qué bonito avanzas!' },
  { id: 'ra_5', context: 'racha', text: '¡Se nota todo lo que has practicado!' },
  { id: 'ra_6', context: 'racha', text: '¡Tu mente está brillando muchísimo!' },

  // Final de nivel
  { id: 'fn_1', context: 'finNivel', text: '¡Terminaste el juego! ¡Ganaste estrellas!', clipFile: 'win.mp3' },
  { id: 'fn_2', context: 'finNivel', text: '¡Misión cumplida, peque exploradora!' },
  { id: 'fn_3', context: 'finNivel', text: '¡Completaste toda la aventura con mucho cariño!' },
  { id: 'fn_4', context: 'finNivel', text: '¡Lo lograste de principio a fin!' },
  { id: 'fn_5', context: 'finNivel', text: '¡Qué gran aventura acabas de terminar!' },
  { id: 'fn_6', context: 'finNivel', text: '¡Celebramos tu esfuerzo con estrellas brillantes!' },

  // Dominio
  { id: 'do_1', context: 'dominio', text: '¡Ya dominas esto! Podemos probar un nuevo reto cuando quieras.' },
  { id: 'do_2', context: 'dominio', text: '¡Cada día lees y cuentas un poquito mejor!' },
  { id: 'do_3', context: 'dominio', text: '¡Qué gran avance! Esta habilidad ya es toda tuya.' },
  { id: 'do_4', context: 'dominio', text: '¡Subiste de nivel con tu propio esfuerzo!' },

  // Esfuerzo y paciencia
  { id: 'es_1', context: 'esfuerzo', text: 'Me encanta cómo lo intentas con calma.' },
  { id: 'es_2', context: 'esfuerzo', text: 'Tomarte tu tiempo te ayuda a pensar mejor.' },
  { id: 'es_3', context: 'esfuerzo', text: 'Practicar poquito a poquito te hace cada día más hábil.' },
  { id: 'es_4', context: 'esfuerzo', text: '¡Qué paciencia tan bonita tienes!' },
  { id: 'es_5', context: 'esfuerzo', text: 'No hay prisa, estamos aprendiendo juntos.' },
  { id: 'es_6', context: 'esfuerzo', text: 'Cada intento entrena tu cerebro.' },

  // Error amable (cero culpa ni regaño)
  { id: 'er_1', context: 'error', text: 'Casi, casi. Inténtalo otra vez.', clipFile: 'tryagain.mp3' },
  { id: 'er_2', context: 'error', text: 'Estamos descubriendo cómo hacerlo. Probemos otra vez.' },
  { id: 'er_3', context: 'error', text: 'No salió esta vez, pero ya sabemos un poquito más.' },
  { id: 'er_4', context: 'error', text: '¡Buen intento! Escuchemos de nuevo con calma.' },
  { id: 'er_5', context: 'error', text: 'Vamos a probar otra opción.' },
  { id: 'er_6', context: 'error', text: 'Equivocarse también ayuda a aprender. Tú puedes.' },
  { id: 'er_7', context: 'error', text: 'Casi le atinas. Miremos un poquito más de cerca.' },
  { id: 'er_8', context: 'error', text: 'Vamos a intentarlo juntos otra vez.' },

  // Reintento exitoso
  { id: 're_1', context: 'reintento', text: '¡Lo intentaste de nuevo y lo conseguiste!', clipFile: 'praise2.mp3' },
  { id: 're_2', context: 'reintento', text: '¡No te rendiste y lo lograste!' },
  { id: 're_3', context: 'reintento', text: '¡Ves qué bien salió al probar otra vez!' },
  { id: 're_4', context: 'reintento', text: '¡Qué orgullo que seguiste intentando!' },

  // Pista amable
  { id: 'pi_1', context: 'pista', text: '¿Qué tal si buscamos una pista juntos?' },
  { id: 'pi_2', context: 'pista', text: 'Te enseño un pequeño truco: mira el que brilla.' },
  { id: 'pi_3', context: 'pista', text: 'Escuchemos la pista con atención.' },
  { id: 'pi_4', context: 'pista', text: 'Aquí tienes una ayudita para encontrarlo.' },
  { id: 'pi_5', context: 'pista', text: 'Fíjate en la luz dorada, ahí está la respuesta.' },

  // Regreso
  { id: 'rg_1', context: 'regreso', text: '¡Hola! Elige un juego para aprender y divertirte.', clipFile: 'hello.mp3' },
  { id: 'rg_2', context: 'regreso', text: '¡Qué alegría verte de nuevo para jugar!' },
  { id: 'rg_3', context: 'regreso', text: '¿Qué aventura vamos a descubrir hoy?' },
  { id: 'rg_4', context: 'regreso', text: 'Tus mundos mágicos te estaban esperando.' },

  // Premio
  { id: 'pr_1', context: 'premio', text: '¡Ganaste un tesoro nuevo para tu colección!' },
  { id: 'pr_2', context: 'premio', text: '¡Mira qué premio tan especial desbloqueaste!' },
  { id: 'pr_3', context: 'premio', text: '¡Tu álbum de aventuras sigue creciendo!' },
  { id: 'pr_4', context: 'premio', text: '¡Nuevo accesorio listo para tu acompañante!' },
];

let lastPhraseByContext: Partial<Record<PhraseContext, string>> = {};

export function pickMotivationalPhrase(
  context: PhraseContext,
  preferRecordedClip = true,
): MotivationalPhrase {
  const pool = MOTIVATIONAL_PHRASES.filter((p) => p.context === context);
  const recorded = preferRecordedClip ? pool.filter((p) => Boolean(p.clipFile)) : [];
  const source = recorded.length > 0 && Math.random() < 0.72 ? recorded : pool;
  const lastId = lastPhraseByContext[context];
  const filtered = source.length > 1 ? source.filter((p) => p.id !== lastId) : source;
  const chosen = filtered[Math.floor(Math.random() * filtered.length)] ?? pool[0];
  lastPhraseByContext[context] = chosen.id;
  return chosen;
}
