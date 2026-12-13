import type { DecodablePhraseEntry } from './curriculum';

/** Real, controlled sentences assembled from a curated subject/action/object matrix.
 * Each entry carries exact syllable evidence, a semantically matched illustration and two plausible distractors.
 * IDs and wording are stable to preserve mastery and audio filenames. */
export const EXPANDED_SENTENCES: DecodablePhraseEntry[] = [
  {
    "id": "phrase_exp_mira_mama_luna",
    "phrase": "Mamá mira la luna.",
    "words": [
      "Mamá",
      "mira",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "M",
      "R",
      "L",
      "N"
    ],
    "questionPrompt": "¿Qué mira Mamá?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la rosa",
        "artKey": "rosa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_mama_rosa",
    "phrase": "Mamá mira la rosa.",
    "words": [
      "Mamá",
      "mira",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "M",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mira Mamá?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_mama_mapa",
    "phrase": "Mamá mira su mapa.",
    "words": [
      "Mamá",
      "mira",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "M",
      "R",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué mira Mamá?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_mama_nube",
    "phrase": "Mamá mira la nube.",
    "words": [
      "Mamá",
      "mira",
      "la",
      "nube."
    ],
    "requiredFamilies": [
      "M",
      "R",
      "L",
      "N",
      "B"
    ],
    "questionPrompt": "¿Qué mira Mamá?",
    "correctArt": "nube",
    "correctLabel": "la nube",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_papa_luna",
    "phrase": "Papá mira la luna.",
    "words": [
      "Papá",
      "mira",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "R",
      "L",
      "N"
    ],
    "questionPrompt": "¿Qué mira Papá?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la rosa",
        "artKey": "rosa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_papa_rosa",
    "phrase": "Papá mira la rosa.",
    "words": [
      "Papá",
      "mira",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mira Papá?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_papa_mapa",
    "phrase": "Papá mira su mapa.",
    "words": [
      "Papá",
      "mira",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué mira Papá?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_papa_nube",
    "phrase": "Papá mira la nube.",
    "words": [
      "Papá",
      "mira",
      "la",
      "nube."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "R",
      "L",
      "N",
      "B"
    ],
    "questionPrompt": "¿Qué mira Papá?",
    "correctArt": "nube",
    "correctLabel": "la nube",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_lola_luna",
    "phrase": "Lola mira la luna.",
    "words": [
      "Lola",
      "mira",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "R",
      "N"
    ],
    "questionPrompt": "¿Qué mira Lola?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la rosa",
        "artKey": "rosa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_lola_rosa",
    "phrase": "Lola mira la rosa.",
    "words": [
      "Lola",
      "mira",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué mira Lola?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_lola_mapa",
    "phrase": "Lola mira su mapa.",
    "words": [
      "Lola",
      "mira",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "R",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué mira Lola?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_lola_nube",
    "phrase": "Lola mira la nube.",
    "words": [
      "Lola",
      "mira",
      "la",
      "nube."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "R",
      "N",
      "B"
    ],
    "questionPrompt": "¿Qué mira Lola?",
    "correctArt": "nube",
    "correctLabel": "la nube",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_tito_luna",
    "phrase": "Tito mira la luna.",
    "words": [
      "Tito",
      "mira",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "R",
      "L",
      "N"
    ],
    "questionPrompt": "¿Qué mira Tito?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la rosa",
        "artKey": "rosa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_tito_rosa",
    "phrase": "Tito mira la rosa.",
    "words": [
      "Tito",
      "mira",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mira Tito?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_tito_mapa",
    "phrase": "Tito mira su mapa.",
    "words": [
      "Tito",
      "mira",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "R",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué mira Tito?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_tito_nube",
    "phrase": "Tito mira la nube.",
    "words": [
      "Tito",
      "mira",
      "la",
      "nube."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "R",
      "L",
      "N",
      "B"
    ],
    "questionPrompt": "¿Qué mira Tito?",
    "correctArt": "nube",
    "correctLabel": "la nube",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_nena_luna",
    "phrase": "Nena mira la luna.",
    "words": [
      "Nena",
      "mira",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "N",
      "M",
      "R",
      "L"
    ],
    "questionPrompt": "¿Qué mira Nena?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la rosa",
        "artKey": "rosa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_nena_rosa",
    "phrase": "Nena mira la rosa.",
    "words": [
      "Nena",
      "mira",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "N",
      "M",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mira Nena?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_nena_mapa",
    "phrase": "Nena mira su mapa.",
    "words": [
      "Nena",
      "mira",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "N",
      "M",
      "R",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué mira Nena?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mira_nena_nube",
    "phrase": "Nena mira la nube.",
    "words": [
      "Nena",
      "mira",
      "la",
      "nube."
    ],
    "requiredFamilies": [
      "N",
      "M",
      "R",
      "L",
      "B"
    ],
    "questionPrompt": "¿Qué mira Nena?",
    "correctArt": "nube",
    "correctLabel": "la nube",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_usa_pepe_lupa",
    "phrase": "Pepe usa la lupa.",
    "words": [
      "Pepe",
      "usa",
      "la",
      "lupa."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "L"
    ],
    "questionPrompt": "¿Qué usa Pepe?",
    "correctArt": "lupa",
    "correctLabel": "la lupa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_pepe_mapa",
    "phrase": "Pepe usa su mapa.",
    "words": [
      "Pepe",
      "usa",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "M"
    ],
    "questionPrompt": "¿Qué usa Pepe?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 1
  },
  {
    "id": "phrase_exp_usa_pepe_tela",
    "phrase": "Pepe usa la tela.",
    "words": [
      "Pepe",
      "usa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué usa Pepe?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_memo_pala",
    "phrase": "Memo usa la pala.",
    "words": [
      "Memo",
      "usa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué usa Memo?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la lupa",
        "artKey": "lupa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_memo_lupa",
    "phrase": "Memo usa la lupa.",
    "words": [
      "Memo",
      "usa",
      "la",
      "lupa."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué usa Memo?",
    "correctArt": "lupa",
    "correctLabel": "la lupa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_memo_mapa",
    "phrase": "Memo usa su mapa.",
    "words": [
      "Memo",
      "usa",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué usa Memo?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 1
  },
  {
    "id": "phrase_exp_usa_memo_tela",
    "phrase": "Memo usa la tela.",
    "words": [
      "Memo",
      "usa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué usa Memo?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_lola_pala",
    "phrase": "Lola usa la pala.",
    "words": [
      "Lola",
      "usa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué usa Lola?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la lupa",
        "artKey": "lupa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_lola_lupa",
    "phrase": "Lola usa la lupa.",
    "words": [
      "Lola",
      "usa",
      "la",
      "lupa."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué usa Lola?",
    "correctArt": "lupa",
    "correctLabel": "la lupa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_lola_mapa",
    "phrase": "Lola usa su mapa.",
    "words": [
      "Lola",
      "usa",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué usa Lola?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_lola_tela",
    "phrase": "Lola usa la tela.",
    "words": [
      "Lola",
      "usa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "T"
    ],
    "questionPrompt": "¿Qué usa Lola?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_dani_pala",
    "phrase": "Dani usa la pala.",
    "words": [
      "Dani",
      "usa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué usa Dani?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la lupa",
        "artKey": "lupa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_usa_dani_lupa",
    "phrase": "Dani usa la lupa.",
    "words": [
      "Dani",
      "usa",
      "la",
      "lupa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué usa Dani?",
    "correctArt": "lupa",
    "correctLabel": "la lupa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_usa_dani_mapa",
    "phrase": "Dani usa su mapa.",
    "words": [
      "Dani",
      "usa",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué usa Dani?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_usa_dani_tela",
    "phrase": "Dani usa la tela.",
    "words": [
      "Dani",
      "usa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué usa Dani?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_usa_nena_pala",
    "phrase": "Nena usa la pala.",
    "words": [
      "Nena",
      "usa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué usa Nena?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la lupa",
        "artKey": "lupa"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_nena_lupa",
    "phrase": "Nena usa la lupa.",
    "words": [
      "Nena",
      "usa",
      "la",
      "lupa."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué usa Nena?",
    "correctArt": "lupa",
    "correctLabel": "la lupa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "su mapa",
        "artKey": "mapa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_nena_mapa",
    "phrase": "Nena usa su mapa.",
    "words": [
      "Nena",
      "usa",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué usa Nena?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_usa_nena_tela",
    "phrase": "Nena usa la tela.",
    "words": [
      "Nena",
      "usa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué usa Nena?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_toma_mama_sopa",
    "phrase": "Mamá toma sopa.",
    "words": [
      "Mamá",
      "toma",
      "sopa."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué toma Mamá?",
    "correctArt": "sopa",
    "correctLabel": "sopa",
    "distractors": [
      {
        "label": "limonada",
        "artKey": "limonada"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_toma_mama_limonada",
    "phrase": "Mamá toma limonada.",
    "words": [
      "Mamá",
      "toma",
      "limonada."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "L",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué toma Mamá?",
    "correctArt": "limonada",
    "correctLabel": "limonada",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_mama_jugo",
    "phrase": "Mamá toma jugo.",
    "words": [
      "Mamá",
      "toma",
      "jugo."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "J",
      "G"
    ],
    "questionPrompt": "¿Qué toma Mamá?",
    "correctArt": "jugo",
    "correctLabel": "jugo",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_toma_mama_avena",
    "phrase": "Mamá toma avena.",
    "words": [
      "Mamá",
      "toma",
      "avena."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "V",
      "N"
    ],
    "questionPrompt": "¿Qué toma Mamá?",
    "correctArt": "avena",
    "correctLabel": "avena",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_papa_sopa",
    "phrase": "Papá toma sopa.",
    "words": [
      "Papá",
      "toma",
      "sopa."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "M",
      "S"
    ],
    "questionPrompt": "¿Qué toma Papá?",
    "correctArt": "sopa",
    "correctLabel": "sopa",
    "distractors": [
      {
        "label": "limonada",
        "artKey": "limonada"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_toma_papa_limonada",
    "phrase": "Papá toma limonada.",
    "words": [
      "Papá",
      "toma",
      "limonada."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "M",
      "L",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué toma Papá?",
    "correctArt": "limonada",
    "correctLabel": "limonada",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_papa_jugo",
    "phrase": "Papá toma jugo.",
    "words": [
      "Papá",
      "toma",
      "jugo."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "M",
      "J",
      "G"
    ],
    "questionPrompt": "¿Qué toma Papá?",
    "correctArt": "jugo",
    "correctLabel": "jugo",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_toma_papa_avena",
    "phrase": "Papá toma avena.",
    "words": [
      "Papá",
      "toma",
      "avena."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "M",
      "V",
      "N"
    ],
    "questionPrompt": "¿Qué toma Papá?",
    "correctArt": "avena",
    "correctLabel": "avena",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_lola_limonada",
    "phrase": "Lola toma limonada.",
    "words": [
      "Lola",
      "toma",
      "limonada."
    ],
    "requiredFamilies": [
      "L",
      "T",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué toma Lola?",
    "correctArt": "limonada",
    "correctLabel": "limonada",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_lola_jugo",
    "phrase": "Lola toma jugo.",
    "words": [
      "Lola",
      "toma",
      "jugo."
    ],
    "requiredFamilies": [
      "L",
      "T",
      "M",
      "J",
      "G"
    ],
    "questionPrompt": "¿Qué toma Lola?",
    "correctArt": "jugo",
    "correctLabel": "jugo",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_toma_lola_avena",
    "phrase": "Lola toma avena.",
    "words": [
      "Lola",
      "toma",
      "avena."
    ],
    "requiredFamilies": [
      "L",
      "T",
      "M",
      "V",
      "N"
    ],
    "questionPrompt": "¿Qué toma Lola?",
    "correctArt": "avena",
    "correctLabel": "avena",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_tito_sopa",
    "phrase": "Tito toma sopa.",
    "words": [
      "Tito",
      "toma",
      "sopa."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué toma Tito?",
    "correctArt": "sopa",
    "correctLabel": "sopa",
    "distractors": [
      {
        "label": "limonada",
        "artKey": "limonada"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_toma_tito_limonada",
    "phrase": "Tito toma limonada.",
    "words": [
      "Tito",
      "toma",
      "limonada."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "L",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué toma Tito?",
    "correctArt": "limonada",
    "correctLabel": "limonada",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_tito_jugo",
    "phrase": "Tito toma jugo.",
    "words": [
      "Tito",
      "toma",
      "jugo."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "J",
      "G"
    ],
    "questionPrompt": "¿Qué toma Tito?",
    "correctArt": "jugo",
    "correctLabel": "jugo",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_toma_tito_avena",
    "phrase": "Tito toma avena.",
    "words": [
      "Tito",
      "toma",
      "avena."
    ],
    "requiredFamilies": [
      "T",
      "M",
      "V",
      "N"
    ],
    "questionPrompt": "¿Qué toma Tito?",
    "correctArt": "avena",
    "correctLabel": "avena",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_nena_sopa",
    "phrase": "Nena toma sopa.",
    "words": [
      "Nena",
      "toma",
      "sopa."
    ],
    "requiredFamilies": [
      "N",
      "T",
      "M",
      "S",
      "P"
    ],
    "questionPrompt": "¿Qué toma Nena?",
    "correctArt": "sopa",
    "correctLabel": "sopa",
    "distractors": [
      {
        "label": "limonada",
        "artKey": "limonada"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_toma_nena_limonada",
    "phrase": "Nena toma limonada.",
    "words": [
      "Nena",
      "toma",
      "limonada."
    ],
    "requiredFamilies": [
      "N",
      "T",
      "M",
      "L",
      "D"
    ],
    "questionPrompt": "¿Qué toma Nena?",
    "correctArt": "limonada",
    "correctLabel": "limonada",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "jugo",
        "artKey": "jugo"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_toma_nena_jugo",
    "phrase": "Nena toma jugo.",
    "words": [
      "Nena",
      "toma",
      "jugo."
    ],
    "requiredFamilies": [
      "N",
      "T",
      "M",
      "J",
      "G"
    ],
    "questionPrompt": "¿Qué toma Nena?",
    "correctArt": "jugo",
    "correctLabel": "jugo",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_toma_nena_avena",
    "phrase": "Nena toma avena.",
    "words": [
      "Nena",
      "toma",
      "avena."
    ],
    "requiredFamilies": [
      "N",
      "T",
      "M",
      "V"
    ],
    "questionPrompt": "¿Qué toma Nena?",
    "correctArt": "avena",
    "correctLabel": "avena",
    "distractors": [
      {
        "label": "sopa",
        "artKey": "sopa"
      },
      {
        "label": "limonada",
        "artKey": "limonada"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_come_memo_papa_tuberculo",
    "phrase": "Memo come una papa.",
    "words": [
      "Memo",
      "come",
      "una",
      "papa."
    ],
    "requiredFamilies": [
      "M",
      "C",
      "N",
      "P"
    ],
    "questionPrompt": "¿Qué come Memo?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "una papa",
    "distractors": [
      {
        "label": "una dona",
        "artKey": "dona"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_memo_dona",
    "phrase": "Memo come una dona.",
    "words": [
      "Memo",
      "come",
      "una",
      "dona."
    ],
    "requiredFamilies": [
      "M",
      "C",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué come Memo?",
    "correctArt": "dona",
    "correctLabel": "una dona",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_memo_tuna",
    "phrase": "Memo come una tuna.",
    "words": [
      "Memo",
      "come",
      "una",
      "tuna."
    ],
    "requiredFamilies": [
      "M",
      "C",
      "N",
      "T"
    ],
    "questionPrompt": "¿Qué come Memo?",
    "correctArt": "tuna",
    "correctLabel": "una tuna",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_memo_pera",
    "phrase": "Memo come una pera.",
    "words": [
      "Memo",
      "come",
      "una",
      "pera."
    ],
    "requiredFamilies": [
      "M",
      "C",
      "N",
      "P",
      "R"
    ],
    "questionPrompt": "¿Qué come Memo?",
    "correctArt": "pera",
    "correctLabel": "una pera",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_pepe_papa_tuberculo",
    "phrase": "Pepe come una papa.",
    "words": [
      "Pepe",
      "come",
      "una",
      "papa."
    ],
    "requiredFamilies": [
      "P",
      "C",
      "M",
      "N"
    ],
    "questionPrompt": "¿Qué come Pepe?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "una papa",
    "distractors": [
      {
        "label": "una dona",
        "artKey": "dona"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_pepe_dona",
    "phrase": "Pepe come una dona.",
    "words": [
      "Pepe",
      "come",
      "una",
      "dona."
    ],
    "requiredFamilies": [
      "P",
      "C",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué come Pepe?",
    "correctArt": "dona",
    "correctLabel": "una dona",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_pepe_tuna",
    "phrase": "Pepe come una tuna.",
    "words": [
      "Pepe",
      "come",
      "una",
      "tuna."
    ],
    "requiredFamilies": [
      "P",
      "C",
      "M",
      "N",
      "T"
    ],
    "questionPrompt": "¿Qué come Pepe?",
    "correctArt": "tuna",
    "correctLabel": "una tuna",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_pepe_pera",
    "phrase": "Pepe come una pera.",
    "words": [
      "Pepe",
      "come",
      "una",
      "pera."
    ],
    "requiredFamilies": [
      "P",
      "C",
      "M",
      "N",
      "R"
    ],
    "questionPrompt": "¿Qué come Pepe?",
    "correctArt": "pera",
    "correctLabel": "una pera",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_lola_papa_tuberculo",
    "phrase": "Lola come una papa.",
    "words": [
      "Lola",
      "come",
      "una",
      "papa."
    ],
    "requiredFamilies": [
      "L",
      "C",
      "M",
      "N",
      "P"
    ],
    "questionPrompt": "¿Qué come Lola?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "una papa",
    "distractors": [
      {
        "label": "una dona",
        "artKey": "dona"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_lola_dona",
    "phrase": "Lola come una dona.",
    "words": [
      "Lola",
      "come",
      "una",
      "dona."
    ],
    "requiredFamilies": [
      "L",
      "C",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué come Lola?",
    "correctArt": "dona",
    "correctLabel": "una dona",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_lola_tuna",
    "phrase": "Lola come una tuna.",
    "words": [
      "Lola",
      "come",
      "una",
      "tuna."
    ],
    "requiredFamilies": [
      "L",
      "C",
      "M",
      "N",
      "T"
    ],
    "questionPrompt": "¿Qué come Lola?",
    "correctArt": "tuna",
    "correctLabel": "una tuna",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_lola_pera",
    "phrase": "Lola come una pera.",
    "words": [
      "Lola",
      "come",
      "una",
      "pera."
    ],
    "requiredFamilies": [
      "L",
      "C",
      "M",
      "N",
      "P",
      "R"
    ],
    "questionPrompt": "¿Qué come Lola?",
    "correctArt": "pera",
    "correctLabel": "una pera",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_dani_papa_tuberculo",
    "phrase": "Dani come una papa.",
    "words": [
      "Dani",
      "come",
      "una",
      "papa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "C",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué come Dani?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "una papa",
    "distractors": [
      {
        "label": "una dona",
        "artKey": "dona"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_dani_dona",
    "phrase": "Dani come una dona.",
    "words": [
      "Dani",
      "come",
      "una",
      "dona."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "C",
      "M"
    ],
    "questionPrompt": "¿Qué come Dani?",
    "correctArt": "dona",
    "correctLabel": "una dona",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_dani_tuna",
    "phrase": "Dani come una tuna.",
    "words": [
      "Dani",
      "come",
      "una",
      "tuna."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "C",
      "M",
      "T"
    ],
    "questionPrompt": "¿Qué come Dani?",
    "correctArt": "tuna",
    "correctLabel": "una tuna",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_dani_pera",
    "phrase": "Dani come una pera.",
    "words": [
      "Dani",
      "come",
      "una",
      "pera."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "C",
      "M",
      "P",
      "R"
    ],
    "questionPrompt": "¿Qué come Dani?",
    "correctArt": "pera",
    "correctLabel": "una pera",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_nena_papa_tuberculo",
    "phrase": "Nena come una papa.",
    "words": [
      "Nena",
      "come",
      "una",
      "papa."
    ],
    "requiredFamilies": [
      "N",
      "C",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué come Nena?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "una papa",
    "distractors": [
      {
        "label": "una dona",
        "artKey": "dona"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_nena_dona",
    "phrase": "Nena come una dona.",
    "words": [
      "Nena",
      "come",
      "una",
      "dona."
    ],
    "requiredFamilies": [
      "N",
      "C",
      "M",
      "D"
    ],
    "questionPrompt": "¿Qué come Nena?",
    "correctArt": "dona",
    "correctLabel": "una dona",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una tuna",
        "artKey": "tuna"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_nena_tuna",
    "phrase": "Nena come una tuna.",
    "words": [
      "Nena",
      "come",
      "una",
      "tuna."
    ],
    "requiredFamilies": [
      "N",
      "C",
      "M",
      "T"
    ],
    "questionPrompt": "¿Qué come Nena?",
    "correctArt": "tuna",
    "correctLabel": "una tuna",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_come_nena_pera",
    "phrase": "Nena come una pera.",
    "words": [
      "Nena",
      "come",
      "una",
      "pera."
    ],
    "requiredFamilies": [
      "N",
      "C",
      "M",
      "P",
      "R"
    ],
    "questionPrompt": "¿Qué come Nena?",
    "correctArt": "pera",
    "correctLabel": "una pera",
    "distractors": [
      {
        "label": "una papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "una dona",
        "artKey": "dona"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_pide_mama_paleta",
    "phrase": "Mamá pide una paleta.",
    "words": [
      "Mamá",
      "pide",
      "una",
      "paleta."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "D",
      "N",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide Mamá?",
    "correctArt": "paleta",
    "correctLabel": "una paleta",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_mama_sopa",
    "phrase": "Mamá pide la sopa.",
    "words": [
      "Mamá",
      "pide",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "D",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué pide Mamá?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_mama_pelota",
    "phrase": "Mamá pide la pelota.",
    "words": [
      "Mamá",
      "pide",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "D",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide Mamá?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_mama_dado",
    "phrase": "Mamá pide su dado.",
    "words": [
      "Mamá",
      "pide",
      "su",
      "dado."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "D",
      "S"
    ],
    "questionPrompt": "¿Qué pide Mamá?",
    "correctArt": "dado",
    "correctLabel": "su dado",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_papa_paleta",
    "phrase": "Papá pide una paleta.",
    "words": [
      "Papá",
      "pide",
      "una",
      "paleta."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "N",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide Papá?",
    "correctArt": "paleta",
    "correctLabel": "una paleta",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_papa_sopa",
    "phrase": "Papá pide la sopa.",
    "words": [
      "Papá",
      "pide",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué pide Papá?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_papa_pelota",
    "phrase": "Papá pide la pelota.",
    "words": [
      "Papá",
      "pide",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide Papá?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_papa_dado",
    "phrase": "Papá pide su dado.",
    "words": [
      "Papá",
      "pide",
      "su",
      "dado."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "S"
    ],
    "questionPrompt": "¿Qué pide Papá?",
    "correctArt": "dado",
    "correctLabel": "su dado",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_lola_paleta",
    "phrase": "Lola pide una paleta.",
    "words": [
      "Lola",
      "pide",
      "una",
      "paleta."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "D",
      "N",
      "T"
    ],
    "questionPrompt": "¿Qué pide Lola?",
    "correctArt": "paleta",
    "correctLabel": "una paleta",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_lola_sopa",
    "phrase": "Lola pide la sopa.",
    "words": [
      "Lola",
      "pide",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "D",
      "S"
    ],
    "questionPrompt": "¿Qué pide Lola?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_lola_pelota",
    "phrase": "Lola pide la pelota.",
    "words": [
      "Lola",
      "pide",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "D",
      "T"
    ],
    "questionPrompt": "¿Qué pide Lola?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_lola_dado",
    "phrase": "Lola pide su dado.",
    "words": [
      "Lola",
      "pide",
      "su",
      "dado."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "D",
      "S"
    ],
    "questionPrompt": "¿Qué pide Lola?",
    "correctArt": "dado",
    "correctLabel": "su dado",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_tito_paleta",
    "phrase": "Tito pide una paleta.",
    "words": [
      "Tito",
      "pide",
      "una",
      "paleta."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "D",
      "N",
      "L"
    ],
    "questionPrompt": "¿Qué pide Tito?",
    "correctArt": "paleta",
    "correctLabel": "una paleta",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_tito_sopa",
    "phrase": "Tito pide la sopa.",
    "words": [
      "Tito",
      "pide",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "D",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué pide Tito?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_tito_pelota",
    "phrase": "Tito pide la pelota.",
    "words": [
      "Tito",
      "pide",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "D",
      "L"
    ],
    "questionPrompt": "¿Qué pide Tito?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_tito_dado",
    "phrase": "Tito pide su dado.",
    "words": [
      "Tito",
      "pide",
      "su",
      "dado."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "D",
      "S"
    ],
    "questionPrompt": "¿Qué pide Tito?",
    "correctArt": "dado",
    "correctLabel": "su dado",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_dani_paleta",
    "phrase": "Dani pide una paleta.",
    "words": [
      "Dani",
      "pide",
      "una",
      "paleta."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "P",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide Dani?",
    "correctArt": "paleta",
    "correctLabel": "una paleta",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_dani_sopa",
    "phrase": "Dani pide la sopa.",
    "words": [
      "Dani",
      "pide",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "P",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué pide Dani?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_dani_pelota",
    "phrase": "Dani pide la pelota.",
    "words": [
      "Dani",
      "pide",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "P",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide Dani?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pide_dani_dado",
    "phrase": "Dani pide su dado.",
    "words": [
      "Dani",
      "pide",
      "su",
      "dado."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "P",
      "S"
    ],
    "questionPrompt": "¿Qué pide Dani?",
    "correctArt": "dado",
    "correctLabel": "su dado",
    "distractors": [
      {
        "label": "una paleta",
        "artKey": "paleta"
      },
      {
        "label": "la sopa",
        "artKey": "sopa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pasa_pepe_pelota",
    "phrase": "Pepe pasa la pelota.",
    "words": [
      "Pepe",
      "pasa",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Pepe?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_pepe_moneda",
    "phrase": "Pepe pasa la moneda.",
    "words": [
      "Pepe",
      "pasa",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "L",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué pasa Pepe?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pasa_pepe_pala",
    "phrase": "Pepe pasa la pala.",
    "words": [
      "Pepe",
      "pasa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "L"
    ],
    "questionPrompt": "¿Qué pasa Pepe?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_pepe_tela",
    "phrase": "Pepe pasa la tela.",
    "words": [
      "Pepe",
      "pasa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Pepe?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_memo_pelota",
    "phrase": "Memo pasa la pelota.",
    "words": [
      "Memo",
      "pasa",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Memo?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_memo_moneda",
    "phrase": "Memo pasa la moneda.",
    "words": [
      "Memo",
      "pasa",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "S",
      "L",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué pasa Memo?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pasa_memo_pala",
    "phrase": "Memo pasa la pala.",
    "words": [
      "Memo",
      "pasa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "S",
      "L"
    ],
    "questionPrompt": "¿Qué pasa Memo?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_memo_tela",
    "phrase": "Memo pasa la tela.",
    "words": [
      "Memo",
      "pasa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "M",
      "P",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Memo?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_lola_pelota",
    "phrase": "Lola pasa la pelota.",
    "words": [
      "Lola",
      "pasa",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "S",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Lola?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_lola_moneda",
    "phrase": "Lola pasa la moneda.",
    "words": [
      "Lola",
      "pasa",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "S",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué pasa Lola?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pasa_lola_pala",
    "phrase": "Lola pasa la pala.",
    "words": [
      "Lola",
      "pasa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "S"
    ],
    "questionPrompt": "¿Qué pasa Lola?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_lola_tela",
    "phrase": "Lola pasa la tela.",
    "words": [
      "Lola",
      "pasa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "L",
      "P",
      "S",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Lola?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_tito_pelota",
    "phrase": "Tito pasa la pelota.",
    "words": [
      "Tito",
      "pasa",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "S",
      "L"
    ],
    "questionPrompt": "¿Qué pasa Tito?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_tito_moneda",
    "phrase": "Tito pasa la moneda.",
    "words": [
      "Tito",
      "pasa",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "S",
      "L",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué pasa Tito?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pasa_tito_pala",
    "phrase": "Tito pasa la pala.",
    "words": [
      "Tito",
      "pasa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "S",
      "L"
    ],
    "questionPrompt": "¿Qué pasa Tito?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_tito_tela",
    "phrase": "Tito pasa la tela.",
    "words": [
      "Tito",
      "pasa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "S",
      "L"
    ],
    "questionPrompt": "¿Qué pasa Tito?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_nena_pelota",
    "phrase": "Nena pasa la pelota.",
    "words": [
      "Nena",
      "pasa",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "N",
      "P",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Nena?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_nena_moneda",
    "phrase": "Nena pasa la moneda.",
    "words": [
      "Nena",
      "pasa",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "N",
      "P",
      "S",
      "L",
      "M",
      "D"
    ],
    "questionPrompt": "¿Qué pasa Nena?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_pasa_nena_pala",
    "phrase": "Nena pasa la pala.",
    "words": [
      "Nena",
      "pasa",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "N",
      "P",
      "S",
      "L"
    ],
    "questionPrompt": "¿Qué pasa Nena?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_pasa_nena_tela",
    "phrase": "Nena pasa la tela.",
    "words": [
      "Nena",
      "pasa",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "N",
      "P",
      "S",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pasa Nena?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la pelota",
        "artKey": "pelota"
      },
      {
        "label": "la moneda",
        "artKey": "moneda"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_mama_sopa",
    "phrase": "Mamá tapa la sopa.",
    "words": [
      "Mamá",
      "tapa",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué tapa Mamá?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "la lata",
        "artKey": "lata"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_mama_lata",
    "phrase": "Mamá tapa la lata.",
    "words": [
      "Mamá",
      "tapa",
      "la",
      "lata."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "L"
    ],
    "questionPrompt": "¿Qué tapa Mamá?",
    "correctArt": "lata",
    "correctLabel": "la lata",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_mama_vaso",
    "phrase": "Mamá tapa su vaso.",
    "words": [
      "Mamá",
      "tapa",
      "su",
      "vaso."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "S",
      "V"
    ],
    "questionPrompt": "¿Qué tapa Mamá?",
    "correctArt": "vaso",
    "correctLabel": "su vaso",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_mama_bote",
    "phrase": "Mamá tapa su bote.",
    "words": [
      "Mamá",
      "tapa",
      "su",
      "bote."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "S",
      "B"
    ],
    "questionPrompt": "¿Qué tapa Mamá?",
    "correctArt": "bote",
    "correctLabel": "su bote",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_papa_sopa",
    "phrase": "Papá tapa la sopa.",
    "words": [
      "Papá",
      "tapa",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué tapa Papá?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "la lata",
        "artKey": "lata"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_papa_lata",
    "phrase": "Papá tapa la lata.",
    "words": [
      "Papá",
      "tapa",
      "la",
      "lata."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "L"
    ],
    "questionPrompt": "¿Qué tapa Papá?",
    "correctArt": "lata",
    "correctLabel": "la lata",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_papa_vaso",
    "phrase": "Papá tapa su vaso.",
    "words": [
      "Papá",
      "tapa",
      "su",
      "vaso."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "S",
      "V"
    ],
    "questionPrompt": "¿Qué tapa Papá?",
    "correctArt": "vaso",
    "correctLabel": "su vaso",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_papa_bote",
    "phrase": "Papá tapa su bote.",
    "words": [
      "Papá",
      "tapa",
      "su",
      "bote."
    ],
    "requiredFamilies": [
      "P",
      "T",
      "S",
      "B"
    ],
    "questionPrompt": "¿Qué tapa Papá?",
    "correctArt": "bote",
    "correctLabel": "su bote",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_memo_sopa",
    "phrase": "Memo tapa la sopa.",
    "words": [
      "Memo",
      "tapa",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué tapa Memo?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "la lata",
        "artKey": "lata"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_memo_lata",
    "phrase": "Memo tapa la lata.",
    "words": [
      "Memo",
      "tapa",
      "la",
      "lata."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "L"
    ],
    "questionPrompt": "¿Qué tapa Memo?",
    "correctArt": "lata",
    "correctLabel": "la lata",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_memo_vaso",
    "phrase": "Memo tapa su vaso.",
    "words": [
      "Memo",
      "tapa",
      "su",
      "vaso."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "S",
      "V"
    ],
    "questionPrompt": "¿Qué tapa Memo?",
    "correctArt": "vaso",
    "correctLabel": "su vaso",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_memo_bote",
    "phrase": "Memo tapa su bote.",
    "words": [
      "Memo",
      "tapa",
      "su",
      "bote."
    ],
    "requiredFamilies": [
      "M",
      "T",
      "P",
      "S",
      "B"
    ],
    "questionPrompt": "¿Qué tapa Memo?",
    "correctArt": "bote",
    "correctLabel": "su bote",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_lola_sopa",
    "phrase": "Lola tapa la sopa.",
    "words": [
      "Lola",
      "tapa",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "L",
      "T",
      "P",
      "S"
    ],
    "questionPrompt": "¿Qué tapa Lola?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "la lata",
        "artKey": "lata"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_lola_lata",
    "phrase": "Lola tapa la lata.",
    "words": [
      "Lola",
      "tapa",
      "la",
      "lata."
    ],
    "requiredFamilies": [
      "L",
      "T",
      "P"
    ],
    "questionPrompt": "¿Qué tapa Lola?",
    "correctArt": "lata",
    "correctLabel": "la lata",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_lola_vaso",
    "phrase": "Lola tapa su vaso.",
    "words": [
      "Lola",
      "tapa",
      "su",
      "vaso."
    ],
    "requiredFamilies": [
      "L",
      "T",
      "P",
      "S",
      "V"
    ],
    "questionPrompt": "¿Qué tapa Lola?",
    "correctArt": "vaso",
    "correctLabel": "su vaso",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_lola_bote",
    "phrase": "Lola tapa su bote.",
    "words": [
      "Lola",
      "tapa",
      "su",
      "bote."
    ],
    "requiredFamilies": [
      "L",
      "T",
      "P",
      "S",
      "B"
    ],
    "questionPrompt": "¿Qué tapa Lola?",
    "correctArt": "bote",
    "correctLabel": "su bote",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_tito_sopa",
    "phrase": "Tito tapa la sopa.",
    "words": [
      "Tito",
      "tapa",
      "la",
      "sopa."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué tapa Tito?",
    "correctArt": "sopa",
    "correctLabel": "la sopa",
    "distractors": [
      {
        "label": "la lata",
        "artKey": "lata"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_tito_lata",
    "phrase": "Tito tapa la lata.",
    "words": [
      "Tito",
      "tapa",
      "la",
      "lata."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "L"
    ],
    "questionPrompt": "¿Qué tapa Tito?",
    "correctArt": "lata",
    "correctLabel": "la lata",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "su vaso",
        "artKey": "vaso"
      }
    ],
    "tier": 2
  },
  {
    "id": "phrase_exp_tapa_tito_vaso",
    "phrase": "Tito tapa su vaso.",
    "words": [
      "Tito",
      "tapa",
      "su",
      "vaso."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "S",
      "V"
    ],
    "questionPrompt": "¿Qué tapa Tito?",
    "correctArt": "vaso",
    "correctLabel": "su vaso",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_tapa_tito_bote",
    "phrase": "Tito tapa su bote.",
    "words": [
      "Tito",
      "tapa",
      "su",
      "bote."
    ],
    "requiredFamilies": [
      "T",
      "P",
      "S",
      "B"
    ],
    "questionPrompt": "¿Qué tapa Tito?",
    "correctArt": "bote",
    "correctLabel": "su bote",
    "distractors": [
      {
        "label": "la sopa",
        "artKey": "sopa"
      },
      {
        "label": "la lata",
        "artKey": "lata"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_saca_pepe_moneda",
    "phrase": "Pepe saca la moneda.",
    "words": [
      "Pepe",
      "saca",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "L",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué saca Pepe?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la maleta",
        "artKey": "maleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_pepe_maleta",
    "phrase": "Pepe saca la maleta.",
    "words": [
      "Pepe",
      "saca",
      "la",
      "maleta."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "L",
      "M",
      "T"
    ],
    "questionPrompt": "¿Qué saca Pepe?",
    "correctArt": "maleta",
    "correctLabel": "la maleta",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_pepe_pelota",
    "phrase": "Pepe saca la pelota.",
    "words": [
      "Pepe",
      "saca",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué saca Pepe?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_pepe_mapa",
    "phrase": "Pepe saca su mapa.",
    "words": [
      "Pepe",
      "saca",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "M"
    ],
    "questionPrompt": "¿Qué saca Pepe?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_memo_moneda",
    "phrase": "Memo saca la moneda.",
    "words": [
      "Memo",
      "saca",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "L",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué saca Memo?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la maleta",
        "artKey": "maleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_memo_maleta",
    "phrase": "Memo saca la maleta.",
    "words": [
      "Memo",
      "saca",
      "la",
      "maleta."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué saca Memo?",
    "correctArt": "maleta",
    "correctLabel": "la maleta",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_memo_pelota",
    "phrase": "Memo saca la pelota.",
    "words": [
      "Memo",
      "saca",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "L",
      "P",
      "T"
    ],
    "questionPrompt": "¿Qué saca Memo?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_memo_mapa",
    "phrase": "Memo saca su mapa.",
    "words": [
      "Memo",
      "saca",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "P"
    ],
    "questionPrompt": "¿Qué saca Memo?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_lola_moneda",
    "phrase": "Lola saca la moneda.",
    "words": [
      "Lola",
      "saca",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué saca Lola?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la maleta",
        "artKey": "maleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_lola_maleta",
    "phrase": "Lola saca la maleta.",
    "words": [
      "Lola",
      "saca",
      "la",
      "maleta."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "M",
      "T"
    ],
    "questionPrompt": "¿Qué saca Lola?",
    "correctArt": "maleta",
    "correctLabel": "la maleta",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_lola_pelota",
    "phrase": "Lola saca la pelota.",
    "words": [
      "Lola",
      "saca",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "P",
      "T"
    ],
    "questionPrompt": "¿Qué saca Lola?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_lola_mapa",
    "phrase": "Lola saca su mapa.",
    "words": [
      "Lola",
      "saca",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué saca Lola?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_tito_moneda",
    "phrase": "Tito saca la moneda.",
    "words": [
      "Tito",
      "saca",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "L",
      "M",
      "N",
      "D"
    ],
    "questionPrompt": "¿Qué saca Tito?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la maleta",
        "artKey": "maleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_tito_maleta",
    "phrase": "Tito saca la maleta.",
    "words": [
      "Tito",
      "saca",
      "la",
      "maleta."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "L",
      "M"
    ],
    "questionPrompt": "¿Qué saca Tito?",
    "correctArt": "maleta",
    "correctLabel": "la maleta",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_tito_pelota",
    "phrase": "Tito saca la pelota.",
    "words": [
      "Tito",
      "saca",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué saca Tito?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_tito_mapa",
    "phrase": "Tito saca su mapa.",
    "words": [
      "Tito",
      "saca",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué saca Tito?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_dani_moneda",
    "phrase": "Dani saca la moneda.",
    "words": [
      "Dani",
      "saca",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "C",
      "L",
      "M"
    ],
    "questionPrompt": "¿Qué saca Dani?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "la maleta",
        "artKey": "maleta"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_dani_maleta",
    "phrase": "Dani saca la maleta.",
    "words": [
      "Dani",
      "saca",
      "la",
      "maleta."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "C",
      "L",
      "M",
      "T"
    ],
    "questionPrompt": "¿Qué saca Dani?",
    "correctArt": "maleta",
    "correctLabel": "la maleta",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la pelota",
        "artKey": "pelota"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_dani_pelota",
    "phrase": "Dani saca la pelota.",
    "words": [
      "Dani",
      "saca",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "C",
      "L",
      "P",
      "T"
    ],
    "questionPrompt": "¿Qué saca Dani?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_saca_dani_mapa",
    "phrase": "Dani saca su mapa.",
    "words": [
      "Dani",
      "saca",
      "su",
      "mapa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "S",
      "C",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué saca Dani?",
    "correctArt": "mapa",
    "correctLabel": "su mapa",
    "distractors": [
      {
        "label": "la moneda",
        "artKey": "moneda"
      },
      {
        "label": "la maleta",
        "artKey": "maleta"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_mama_papa_tuberculo",
    "phrase": "Mamá lava la papa.",
    "words": [
      "Mamá",
      "lava",
      "la",
      "papa."
    ],
    "requiredFamilies": [
      "M",
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Mamá?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "la papa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_mama_pala",
    "phrase": "Mamá lava la pala.",
    "words": [
      "Mamá",
      "lava",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "M",
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Mamá?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_mama_copa",
    "phrase": "Mamá lava la copa.",
    "words": [
      "Mamá",
      "lava",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "M",
      "L",
      "V",
      "C",
      "P"
    ],
    "questionPrompt": "¿Qué lava Mamá?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_mama_ropa",
    "phrase": "Mamá lava la ropa.",
    "words": [
      "Mamá",
      "lava",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "M",
      "L",
      "V",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué lava Mamá?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_papa_papa_tuberculo",
    "phrase": "Papá lava la papa.",
    "words": [
      "Papá",
      "lava",
      "la",
      "papa."
    ],
    "requiredFamilies": [
      "P",
      "L",
      "V"
    ],
    "questionPrompt": "¿Qué lava Papá?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "la papa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_papa_pala",
    "phrase": "Papá lava la pala.",
    "words": [
      "Papá",
      "lava",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "P",
      "L",
      "V"
    ],
    "questionPrompt": "¿Qué lava Papá?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_papa_copa",
    "phrase": "Papá lava la copa.",
    "words": [
      "Papá",
      "lava",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "P",
      "L",
      "V",
      "C"
    ],
    "questionPrompt": "¿Qué lava Papá?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_papa_ropa",
    "phrase": "Papá lava la ropa.",
    "words": [
      "Papá",
      "lava",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "P",
      "L",
      "V",
      "R"
    ],
    "questionPrompt": "¿Qué lava Papá?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_lola_papa_tuberculo",
    "phrase": "Lola lava la papa.",
    "words": [
      "Lola",
      "lava",
      "la",
      "papa."
    ],
    "requiredFamilies": [
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Lola?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "la papa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_lola_pala",
    "phrase": "Lola lava la pala.",
    "words": [
      "Lola",
      "lava",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Lola?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_lola_copa",
    "phrase": "Lola lava la copa.",
    "words": [
      "Lola",
      "lava",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "L",
      "V",
      "C",
      "P"
    ],
    "questionPrompt": "¿Qué lava Lola?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_lola_ropa",
    "phrase": "Lola lava la ropa.",
    "words": [
      "Lola",
      "lava",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "L",
      "V",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué lava Lola?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_dani_papa_tuberculo",
    "phrase": "Dani lava la papa.",
    "words": [
      "Dani",
      "lava",
      "la",
      "papa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Dani?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "la papa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_dani_pala",
    "phrase": "Dani lava la pala.",
    "words": [
      "Dani",
      "lava",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Dani?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_dani_copa",
    "phrase": "Dani lava la copa.",
    "words": [
      "Dani",
      "lava",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "L",
      "V",
      "C",
      "P"
    ],
    "questionPrompt": "¿Qué lava Dani?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_dani_ropa",
    "phrase": "Dani lava la ropa.",
    "words": [
      "Dani",
      "lava",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "L",
      "V",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué lava Dani?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_nena_papa_tuberculo",
    "phrase": "Nena lava la papa.",
    "words": [
      "Nena",
      "lava",
      "la",
      "papa."
    ],
    "requiredFamilies": [
      "N",
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Nena?",
    "correctArt": "papa_tuberculo",
    "correctLabel": "la papa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_nena_pala",
    "phrase": "Nena lava la pala.",
    "words": [
      "Nena",
      "lava",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "N",
      "L",
      "V",
      "P"
    ],
    "questionPrompt": "¿Qué lava Nena?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_lava_nena_copa",
    "phrase": "Nena lava la copa.",
    "words": [
      "Nena",
      "lava",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "N",
      "L",
      "V",
      "C",
      "P"
    ],
    "questionPrompt": "¿Qué lava Nena?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_lava_nena_ropa",
    "phrase": "Nena lava la ropa.",
    "words": [
      "Nena",
      "lava",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "N",
      "L",
      "V",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué lava Nena?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la papa",
        "artKey": "papa_tuberculo"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_pepe_mano",
    "phrase": "Pepe seca la mano.",
    "words": [
      "Pepe",
      "seca",
      "la",
      "mano."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "L",
      "M",
      "N"
    ],
    "questionPrompt": "¿Qué seca Pepe?",
    "correctArt": "mano",
    "correctLabel": "la mano",
    "distractors": [
      {
        "label": "la ropa",
        "artKey": "ropa"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_pepe_ropa",
    "phrase": "Pepe seca la ropa.",
    "words": [
      "Pepe",
      "seca",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "L",
      "R"
    ],
    "questionPrompt": "¿Qué seca Pepe?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_pepe_copa",
    "phrase": "Pepe seca la copa.",
    "words": [
      "Pepe",
      "seca",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "L"
    ],
    "questionPrompt": "¿Qué seca Pepe?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_pepe_pala",
    "phrase": "Pepe seca la pala.",
    "words": [
      "Pepe",
      "seca",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "P",
      "S",
      "C",
      "L"
    ],
    "questionPrompt": "¿Qué seca Pepe?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_memo_mano",
    "phrase": "Memo seca la mano.",
    "words": [
      "Memo",
      "seca",
      "la",
      "mano."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "L",
      "N"
    ],
    "questionPrompt": "¿Qué seca Memo?",
    "correctArt": "mano",
    "correctLabel": "la mano",
    "distractors": [
      {
        "label": "la ropa",
        "artKey": "ropa"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_memo_ropa",
    "phrase": "Memo seca la ropa.",
    "words": [
      "Memo",
      "seca",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "L",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué seca Memo?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_memo_copa",
    "phrase": "Memo seca la copa.",
    "words": [
      "Memo",
      "seca",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué seca Memo?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_memo_pala",
    "phrase": "Memo seca la pala.",
    "words": [
      "Memo",
      "seca",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "M",
      "S",
      "C",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué seca Memo?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_lola_mano",
    "phrase": "Lola seca la mano.",
    "words": [
      "Lola",
      "seca",
      "la",
      "mano."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "M",
      "N"
    ],
    "questionPrompt": "¿Qué seca Lola?",
    "correctArt": "mano",
    "correctLabel": "la mano",
    "distractors": [
      {
        "label": "la ropa",
        "artKey": "ropa"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_lola_ropa",
    "phrase": "Lola seca la ropa.",
    "words": [
      "Lola",
      "seca",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué seca Lola?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_lola_copa",
    "phrase": "Lola seca la copa.",
    "words": [
      "Lola",
      "seca",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "P"
    ],
    "questionPrompt": "¿Qué seca Lola?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_lola_pala",
    "phrase": "Lola seca la pala.",
    "words": [
      "Lola",
      "seca",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "L",
      "S",
      "C",
      "P"
    ],
    "questionPrompt": "¿Qué seca Lola?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_tito_mano",
    "phrase": "Tito seca la mano.",
    "words": [
      "Tito",
      "seca",
      "la",
      "mano."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "L",
      "M",
      "N"
    ],
    "questionPrompt": "¿Qué seca Tito?",
    "correctArt": "mano",
    "correctLabel": "la mano",
    "distractors": [
      {
        "label": "la ropa",
        "artKey": "ropa"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_tito_ropa",
    "phrase": "Tito seca la ropa.",
    "words": [
      "Tito",
      "seca",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "L",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué seca Tito?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_tito_copa",
    "phrase": "Tito seca la copa.",
    "words": [
      "Tito",
      "seca",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué seca Tito?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_tito_pala",
    "phrase": "Tito seca la pala.",
    "words": [
      "Tito",
      "seca",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "T",
      "S",
      "C",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué seca Tito?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_nena_mano",
    "phrase": "Nena seca la mano.",
    "words": [
      "Nena",
      "seca",
      "la",
      "mano."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "C",
      "L",
      "M"
    ],
    "questionPrompt": "¿Qué seca Nena?",
    "correctArt": "mano",
    "correctLabel": "la mano",
    "distractors": [
      {
        "label": "la ropa",
        "artKey": "ropa"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_nena_ropa",
    "phrase": "Nena seca la ropa.",
    "words": [
      "Nena",
      "seca",
      "la",
      "ropa."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "C",
      "L",
      "R",
      "P"
    ],
    "questionPrompt": "¿Qué seca Nena?",
    "correctArt": "ropa",
    "correctLabel": "la ropa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la copa",
        "artKey": "copa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_nena_copa",
    "phrase": "Nena seca la copa.",
    "words": [
      "Nena",
      "seca",
      "la",
      "copa."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "C",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué seca Nena?",
    "correctArt": "copa",
    "correctLabel": "la copa",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_seca_nena_pala",
    "phrase": "Nena seca la pala.",
    "words": [
      "Nena",
      "seca",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "N",
      "S",
      "C",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué seca Nena?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mano",
        "artKey": "mano"
      },
      {
        "label": "la ropa",
        "artKey": "ropa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_memo_luna",
    "phrase": "Memo dibuja la luna.",
    "words": [
      "Memo",
      "dibuja",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "B",
      "J",
      "L",
      "N"
    ],
    "questionPrompt": "¿Qué dibuja Memo?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_memo_casa",
    "phrase": "Memo dibuja la casa.",
    "words": [
      "Memo",
      "dibuja",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "B",
      "J",
      "L",
      "C",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Memo?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_memo_rosa",
    "phrase": "Memo dibuja la rosa.",
    "words": [
      "Memo",
      "dibuja",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "B",
      "J",
      "L",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Memo?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_memo_gato",
    "phrase": "Memo dibuja su gato.",
    "words": [
      "Memo",
      "dibuja",
      "su",
      "gato."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "B",
      "J",
      "S",
      "G",
      "T"
    ],
    "questionPrompt": "¿Qué dibuja Memo?",
    "correctArt": "gato",
    "correctLabel": "su gato",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_lola_luna",
    "phrase": "Lola dibuja la luna.",
    "words": [
      "Lola",
      "dibuja",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "B",
      "J",
      "N"
    ],
    "questionPrompt": "¿Qué dibuja Lola?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_lola_casa",
    "phrase": "Lola dibuja la casa.",
    "words": [
      "Lola",
      "dibuja",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "B",
      "J",
      "C",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Lola?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_lola_rosa",
    "phrase": "Lola dibuja la rosa.",
    "words": [
      "Lola",
      "dibuja",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "B",
      "J",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Lola?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_lola_gato",
    "phrase": "Lola dibuja su gato.",
    "words": [
      "Lola",
      "dibuja",
      "su",
      "gato."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "B",
      "J",
      "S",
      "G",
      "T"
    ],
    "questionPrompt": "¿Qué dibuja Lola?",
    "correctArt": "gato",
    "correctLabel": "su gato",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_tito_luna",
    "phrase": "Tito dibuja la luna.",
    "words": [
      "Tito",
      "dibuja",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "B",
      "J",
      "L",
      "N"
    ],
    "questionPrompt": "¿Qué dibuja Tito?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_tito_casa",
    "phrase": "Tito dibuja la casa.",
    "words": [
      "Tito",
      "dibuja",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "B",
      "J",
      "L",
      "C",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Tito?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_tito_rosa",
    "phrase": "Tito dibuja la rosa.",
    "words": [
      "Tito",
      "dibuja",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "B",
      "J",
      "L",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Tito?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_tito_gato",
    "phrase": "Tito dibuja su gato.",
    "words": [
      "Tito",
      "dibuja",
      "su",
      "gato."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "B",
      "J",
      "S",
      "G"
    ],
    "questionPrompt": "¿Qué dibuja Tito?",
    "correctArt": "gato",
    "correctLabel": "su gato",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_dani_luna",
    "phrase": "Dani dibuja la luna.",
    "words": [
      "Dani",
      "dibuja",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "B",
      "J",
      "L"
    ],
    "questionPrompt": "¿Qué dibuja Dani?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_dani_casa",
    "phrase": "Dani dibuja la casa.",
    "words": [
      "Dani",
      "dibuja",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "B",
      "J",
      "L",
      "C",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Dani?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_dani_rosa",
    "phrase": "Dani dibuja la rosa.",
    "words": [
      "Dani",
      "dibuja",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "B",
      "J",
      "L",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Dani?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_dani_gato",
    "phrase": "Dani dibuja su gato.",
    "words": [
      "Dani",
      "dibuja",
      "su",
      "gato."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "B",
      "J",
      "S",
      "G",
      "T"
    ],
    "questionPrompt": "¿Qué dibuja Dani?",
    "correctArt": "gato",
    "correctLabel": "su gato",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_nena_luna",
    "phrase": "Nena dibuja la luna.",
    "words": [
      "Nena",
      "dibuja",
      "la",
      "luna."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "B",
      "J",
      "L"
    ],
    "questionPrompt": "¿Qué dibuja Nena?",
    "correctArt": "luna",
    "correctLabel": "la luna",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_nena_casa",
    "phrase": "Nena dibuja la casa.",
    "words": [
      "Nena",
      "dibuja",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "B",
      "J",
      "L",
      "C",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Nena?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la rosa",
        "artKey": "rosa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_nena_rosa",
    "phrase": "Nena dibuja la rosa.",
    "words": [
      "Nena",
      "dibuja",
      "la",
      "rosa."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "B",
      "J",
      "L",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué dibuja Nena?",
    "correctArt": "rosa",
    "correctLabel": "la rosa",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dibuja_nena_gato",
    "phrase": "Nena dibuja su gato.",
    "words": [
      "Nena",
      "dibuja",
      "su",
      "gato."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "B",
      "J",
      "S",
      "G",
      "T"
    ],
    "questionPrompt": "¿Qué dibuja Nena?",
    "correctArt": "gato",
    "correctLabel": "su gato",
    "distractors": [
      {
        "label": "la luna",
        "artKey": "luna"
      },
      {
        "label": "la casa",
        "artKey": "casa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_mide_mama_mesa",
    "phrase": "Mamá mide la mesa.",
    "words": [
      "Mamá",
      "mide",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mide Mamá?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la tela",
        "artKey": "tela"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_mama_tela",
    "phrase": "Mamá mide la tela.",
    "words": [
      "Mamá",
      "mide",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué mide Mamá?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_mama_pala",
    "phrase": "Mamá mide la pala.",
    "words": [
      "Mamá",
      "mide",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué mide Mamá?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_mama_mano",
    "phrase": "Mamá mide su mano.",
    "words": [
      "Mamá",
      "mide",
      "su",
      "mano."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "S",
      "N"
    ],
    "questionPrompt": "¿Qué mide Mamá?",
    "correctArt": "mano",
    "correctLabel": "su mano",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_papa_mesa",
    "phrase": "Papá mide la mesa.",
    "words": [
      "Papá",
      "mide",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mide Papá?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la tela",
        "artKey": "tela"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_papa_tela",
    "phrase": "Papá mide la tela.",
    "words": [
      "Papá",
      "mide",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué mide Papá?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_papa_pala",
    "phrase": "Papá mide la pala.",
    "words": [
      "Papá",
      "mide",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "L"
    ],
    "questionPrompt": "¿Qué mide Papá?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_papa_mano",
    "phrase": "Papá mide su mano.",
    "words": [
      "Papá",
      "mide",
      "su",
      "mano."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "S",
      "N"
    ],
    "questionPrompt": "¿Qué mide Papá?",
    "correctArt": "mano",
    "correctLabel": "su mano",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_pepe_mesa",
    "phrase": "Pepe mide la mesa.",
    "words": [
      "Pepe",
      "mide",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mide Pepe?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la tela",
        "artKey": "tela"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_pepe_tela",
    "phrase": "Pepe mide la tela.",
    "words": [
      "Pepe",
      "mide",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué mide Pepe?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_pepe_pala",
    "phrase": "Pepe mide la pala.",
    "words": [
      "Pepe",
      "mide",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "L"
    ],
    "questionPrompt": "¿Qué mide Pepe?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_pepe_mano",
    "phrase": "Pepe mide su mano.",
    "words": [
      "Pepe",
      "mide",
      "su",
      "mano."
    ],
    "requiredFamilies": [
      "P",
      "M",
      "D",
      "S",
      "N"
    ],
    "questionPrompt": "¿Qué mide Pepe?",
    "correctArt": "mano",
    "correctLabel": "su mano",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_lola_mesa",
    "phrase": "Lola mide la mesa.",
    "words": [
      "Lola",
      "mide",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "D",
      "S"
    ],
    "questionPrompt": "¿Qué mide Lola?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la tela",
        "artKey": "tela"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_lola_tela",
    "phrase": "Lola mide la tela.",
    "words": [
      "Lola",
      "mide",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "D",
      "T"
    ],
    "questionPrompt": "¿Qué mide Lola?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_lola_pala",
    "phrase": "Lola mide la pala.",
    "words": [
      "Lola",
      "mide",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "D",
      "P"
    ],
    "questionPrompt": "¿Qué mide Lola?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_lola_mano",
    "phrase": "Lola mide su mano.",
    "words": [
      "Lola",
      "mide",
      "su",
      "mano."
    ],
    "requiredFamilies": [
      "L",
      "M",
      "D",
      "S",
      "N"
    ],
    "questionPrompt": "¿Qué mide Lola?",
    "correctArt": "mano",
    "correctLabel": "su mano",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_dani_mesa",
    "phrase": "Dani mide la mesa.",
    "words": [
      "Dani",
      "mide",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "M",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué mide Dani?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la tela",
        "artKey": "tela"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_dani_tela",
    "phrase": "Dani mide la tela.",
    "words": [
      "Dani",
      "mide",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "M",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué mide Dani?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_dani_pala",
    "phrase": "Dani mide la pala.",
    "words": [
      "Dani",
      "mide",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "M",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué mide Dani?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_mide_dani_mano",
    "phrase": "Dani mide su mano.",
    "words": [
      "Dani",
      "mide",
      "su",
      "mano."
    ],
    "requiredFamilies": [
      "D",
      "N",
      "M",
      "S"
    ],
    "questionPrompt": "¿Qué mide Dani?",
    "correctArt": "mano",
    "correctLabel": "su mano",
    "distractors": [
      {
        "label": "la mesa",
        "artKey": "mesa"
      },
      {
        "label": "la tela",
        "artKey": "tela"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_decora_mama_casa",
    "phrase": "Mamá decora la casa.",
    "words": [
      "Mamá",
      "decora",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Mamá?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la sala",
        "artKey": "sala"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_mama_sala",
    "phrase": "Mamá decora la sala.",
    "words": [
      "Mamá",
      "decora",
      "la",
      "sala."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Mamá?",
    "correctArt": "sala",
    "correctLabel": "la sala",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_mama_mesa",
    "phrase": "Mamá decora la mesa.",
    "words": [
      "Mamá",
      "decora",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Mamá?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_mama_cama",
    "phrase": "Mamá decora su cama.",
    "words": [
      "Mamá",
      "decora",
      "su",
      "cama."
    ],
    "requiredFamilies": [
      "M",
      "D",
      "C",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué decora Mamá?",
    "correctArt": "cama",
    "correctLabel": "su cama",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_papa_casa",
    "phrase": "Papá decora la casa.",
    "words": [
      "Papá",
      "decora",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Papá?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la sala",
        "artKey": "sala"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_papa_sala",
    "phrase": "Papá decora la sala.",
    "words": [
      "Papá",
      "decora",
      "la",
      "sala."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Papá?",
    "correctArt": "sala",
    "correctLabel": "la sala",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_papa_mesa",
    "phrase": "Papá decora la mesa.",
    "words": [
      "Papá",
      "decora",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "C",
      "R",
      "L",
      "M",
      "S"
    ],
    "questionPrompt": "¿Qué decora Papá?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_papa_cama",
    "phrase": "Papá decora su cama.",
    "words": [
      "Papá",
      "decora",
      "su",
      "cama."
    ],
    "requiredFamilies": [
      "P",
      "D",
      "C",
      "R",
      "S",
      "M"
    ],
    "questionPrompt": "¿Qué decora Papá?",
    "correctArt": "cama",
    "correctLabel": "su cama",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_lola_casa",
    "phrase": "Lola decora la casa.",
    "words": [
      "Lola",
      "decora",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "C",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué decora Lola?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la sala",
        "artKey": "sala"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_lola_sala",
    "phrase": "Lola decora la sala.",
    "words": [
      "Lola",
      "decora",
      "la",
      "sala."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "C",
      "R",
      "S"
    ],
    "questionPrompt": "¿Qué decora Lola?",
    "correctArt": "sala",
    "correctLabel": "la sala",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_lola_mesa",
    "phrase": "Lola decora la mesa.",
    "words": [
      "Lola",
      "decora",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "C",
      "R",
      "M",
      "S"
    ],
    "questionPrompt": "¿Qué decora Lola?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_lola_cama",
    "phrase": "Lola decora su cama.",
    "words": [
      "Lola",
      "decora",
      "su",
      "cama."
    ],
    "requiredFamilies": [
      "L",
      "D",
      "C",
      "R",
      "S",
      "M"
    ],
    "questionPrompt": "¿Qué decora Lola?",
    "correctArt": "cama",
    "correctLabel": "su cama",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_tito_casa",
    "phrase": "Tito decora la casa.",
    "words": [
      "Tito",
      "decora",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Tito?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la sala",
        "artKey": "sala"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_tito_sala",
    "phrase": "Tito decora la sala.",
    "words": [
      "Tito",
      "decora",
      "la",
      "sala."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Tito?",
    "correctArt": "sala",
    "correctLabel": "la sala",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_tito_mesa",
    "phrase": "Tito decora la mesa.",
    "words": [
      "Tito",
      "decora",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "C",
      "R",
      "L",
      "M",
      "S"
    ],
    "questionPrompt": "¿Qué decora Tito?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_tito_cama",
    "phrase": "Tito decora su cama.",
    "words": [
      "Tito",
      "decora",
      "su",
      "cama."
    ],
    "requiredFamilies": [
      "T",
      "D",
      "C",
      "R",
      "S",
      "M"
    ],
    "questionPrompt": "¿Qué decora Tito?",
    "correctArt": "cama",
    "correctLabel": "su cama",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_nena_casa",
    "phrase": "Nena decora la casa.",
    "words": [
      "Nena",
      "decora",
      "la",
      "casa."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Nena?",
    "correctArt": "casa",
    "correctLabel": "la casa",
    "distractors": [
      {
        "label": "la sala",
        "artKey": "sala"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_nena_sala",
    "phrase": "Nena decora la sala.",
    "words": [
      "Nena",
      "decora",
      "la",
      "sala."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "C",
      "R",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué decora Nena?",
    "correctArt": "sala",
    "correctLabel": "la sala",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la mesa",
        "artKey": "mesa"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_nena_mesa",
    "phrase": "Nena decora la mesa.",
    "words": [
      "Nena",
      "decora",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "C",
      "R",
      "L",
      "M",
      "S"
    ],
    "questionPrompt": "¿Qué decora Nena?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_decora_nena_cama",
    "phrase": "Nena decora su cama.",
    "words": [
      "Nena",
      "decora",
      "su",
      "cama."
    ],
    "requiredFamilies": [
      "N",
      "D",
      "C",
      "R",
      "S",
      "M"
    ],
    "questionPrompt": "¿Qué decora Nena?",
    "correctArt": "cama",
    "correctLabel": "su cama",
    "distractors": [
      {
        "label": "la casa",
        "artKey": "casa"
      },
      {
        "label": "la sala",
        "artKey": "sala"
      }
    ],
    "tier": 4
  },
  {
    "id": "phrase_exp_dame_mapa",
    "phrase": "Dame mi mapa.",
    "words": [
      "Dame",
      "mi",
      "mapa."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "mapa",
    "correctLabel": "mi mapa",
    "distractors": [
      {
        "label": "la pala",
        "artKey": "pala"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_pala",
    "phrase": "Dame la pala.",
    "words": [
      "Dame",
      "la",
      "pala."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "pala",
    "correctLabel": "la pala",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la lupa",
        "artKey": "lupa"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_lupa",
    "phrase": "Dame la lupa.",
    "words": [
      "Dame",
      "la",
      "lupa."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "L",
      "P"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "lupa",
    "correctLabel": "la lupa",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_mesa",
    "phrase": "Dame la mesa.",
    "words": [
      "Dame",
      "la",
      "mesa."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "L",
      "S"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "mesa",
    "correctLabel": "la mesa",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_pelota",
    "phrase": "Dame la pelota.",
    "words": [
      "Dame",
      "la",
      "pelota."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "L",
      "P",
      "T"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "pelota",
    "correctLabel": "la pelota",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_tela",
    "phrase": "Dame la tela.",
    "words": [
      "Dame",
      "la",
      "tela."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "tela",
    "correctLabel": "la tela",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_lata",
    "phrase": "Dame la lata.",
    "words": [
      "Dame",
      "la",
      "lata."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "L",
      "T"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "lata",
    "correctLabel": "la lata",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_moneda",
    "phrase": "Dame la moneda.",
    "words": [
      "Dame",
      "la",
      "moneda."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "L",
      "N"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "moneda",
    "correctLabel": "la moneda",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  },
  {
    "id": "phrase_exp_dame_pomo",
    "phrase": "Dame mi pomo.",
    "words": [
      "Dame",
      "mi",
      "pomo."
    ],
    "requiredFamilies": [
      "D",
      "M",
      "P"
    ],
    "questionPrompt": "¿Qué pide la persona?",
    "correctArt": "pomo",
    "correctLabel": "mi pomo",
    "distractors": [
      {
        "label": "mi mapa",
        "artKey": "mapa"
      },
      {
        "label": "la pala",
        "artKey": "pala"
      }
    ],
    "tier": 3
  }
];

export const EXPANDED_SENTENCE_SYLLABLES: Record<string,string[]> = {
  "phrase_exp_mira_mama_luna": [
    "ma",
    "mi",
    "ra",
    "la",
    "lu",
    "na"
  ],
  "phrase_exp_mira_mama_rosa": [
    "ma",
    "mi",
    "ra",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_mira_mama_mapa": [
    "ma",
    "mi",
    "ra",
    "su",
    "pa"
  ],
  "phrase_exp_mira_mama_nube": [
    "ma",
    "mi",
    "ra",
    "la",
    "nu",
    "be"
  ],
  "phrase_exp_mira_papa_luna": [
    "pa",
    "mi",
    "ra",
    "la",
    "lu",
    "na"
  ],
  "phrase_exp_mira_papa_rosa": [
    "pa",
    "mi",
    "ra",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_mira_papa_mapa": [
    "pa",
    "mi",
    "ra",
    "su",
    "ma"
  ],
  "phrase_exp_mira_papa_nube": [
    "pa",
    "mi",
    "ra",
    "la",
    "nu",
    "be"
  ],
  "phrase_exp_mira_lola_luna": [
    "lo",
    "la",
    "mi",
    "ra",
    "lu",
    "na"
  ],
  "phrase_exp_mira_lola_rosa": [
    "lo",
    "la",
    "mi",
    "ra",
    "ro",
    "sa"
  ],
  "phrase_exp_mira_lola_mapa": [
    "lo",
    "la",
    "mi",
    "ra",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_mira_lola_nube": [
    "lo",
    "la",
    "mi",
    "ra",
    "nu",
    "be"
  ],
  "phrase_exp_mira_tito_luna": [
    "ti",
    "to",
    "mi",
    "ra",
    "la",
    "lu",
    "na"
  ],
  "phrase_exp_mira_tito_rosa": [
    "ti",
    "to",
    "mi",
    "ra",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_mira_tito_mapa": [
    "ti",
    "to",
    "mi",
    "ra",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_mira_tito_nube": [
    "ti",
    "to",
    "mi",
    "ra",
    "la",
    "nu",
    "be"
  ],
  "phrase_exp_mira_nena_luna": [
    "ne",
    "na",
    "mi",
    "ra",
    "la",
    "lu"
  ],
  "phrase_exp_mira_nena_rosa": [
    "ne",
    "na",
    "mi",
    "ra",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_mira_nena_mapa": [
    "ne",
    "na",
    "mi",
    "ra",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_mira_nena_nube": [
    "ne",
    "na",
    "mi",
    "ra",
    "la",
    "nu",
    "be"
  ],
  "phrase_exp_usa_pepe_lupa": [
    "pe",
    "sa",
    "la",
    "lu",
    "pa"
  ],
  "phrase_exp_usa_pepe_mapa": [
    "pe",
    "sa",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_usa_pepe_tela": [
    "pe",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_usa_memo_pala": [
    "me",
    "mo",
    "sa",
    "la",
    "pa"
  ],
  "phrase_exp_usa_memo_lupa": [
    "me",
    "mo",
    "sa",
    "la",
    "lu",
    "pa"
  ],
  "phrase_exp_usa_memo_mapa": [
    "me",
    "mo",
    "sa",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_usa_memo_tela": [
    "me",
    "mo",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_usa_lola_pala": [
    "lo",
    "la",
    "sa",
    "pa"
  ],
  "phrase_exp_usa_lola_lupa": [
    "lo",
    "la",
    "sa",
    "lu",
    "pa"
  ],
  "phrase_exp_usa_lola_mapa": [
    "lo",
    "la",
    "sa",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_usa_lola_tela": [
    "lo",
    "la",
    "sa",
    "te"
  ],
  "phrase_exp_usa_dani_pala": [
    "da",
    "ni",
    "sa",
    "la",
    "pa"
  ],
  "phrase_exp_usa_dani_lupa": [
    "da",
    "ni",
    "sa",
    "la",
    "lu",
    "pa"
  ],
  "phrase_exp_usa_dani_mapa": [
    "da",
    "ni",
    "sa",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_usa_dani_tela": [
    "da",
    "ni",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_usa_nena_pala": [
    "ne",
    "na",
    "sa",
    "la",
    "pa"
  ],
  "phrase_exp_usa_nena_lupa": [
    "ne",
    "na",
    "sa",
    "la",
    "lu",
    "pa"
  ],
  "phrase_exp_usa_nena_mapa": [
    "ne",
    "na",
    "sa",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_usa_nena_tela": [
    "ne",
    "na",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_toma_mama_sopa": [
    "ma",
    "to",
    "so",
    "pa"
  ],
  "phrase_exp_toma_mama_limonada": [
    "ma",
    "to",
    "li",
    "mo",
    "na",
    "da"
  ],
  "phrase_exp_toma_mama_jugo": [
    "ma",
    "to",
    "ju",
    "go"
  ],
  "phrase_exp_toma_mama_avena": [
    "ma",
    "to",
    "ve",
    "na"
  ],
  "phrase_exp_toma_papa_sopa": [
    "pa",
    "to",
    "ma",
    "so"
  ],
  "phrase_exp_toma_papa_limonada": [
    "pa",
    "to",
    "ma",
    "li",
    "mo",
    "na",
    "da"
  ],
  "phrase_exp_toma_papa_jugo": [
    "pa",
    "to",
    "ma",
    "ju",
    "go"
  ],
  "phrase_exp_toma_papa_avena": [
    "pa",
    "to",
    "ma",
    "ve",
    "na"
  ],
  "phrase_exp_toma_lola_limonada": [
    "lo",
    "la",
    "to",
    "ma",
    "li",
    "mo",
    "na",
    "da"
  ],
  "phrase_exp_toma_lola_jugo": [
    "lo",
    "la",
    "to",
    "ma",
    "ju",
    "go"
  ],
  "phrase_exp_toma_lola_avena": [
    "lo",
    "la",
    "to",
    "ma",
    "ve",
    "na"
  ],
  "phrase_exp_toma_tito_sopa": [
    "ti",
    "to",
    "ma",
    "so",
    "pa"
  ],
  "phrase_exp_toma_tito_limonada": [
    "ti",
    "to",
    "ma",
    "li",
    "mo",
    "na",
    "da"
  ],
  "phrase_exp_toma_tito_jugo": [
    "ti",
    "to",
    "ma",
    "ju",
    "go"
  ],
  "phrase_exp_toma_tito_avena": [
    "ti",
    "to",
    "ma",
    "ve",
    "na"
  ],
  "phrase_exp_toma_nena_sopa": [
    "ne",
    "na",
    "to",
    "ma",
    "so",
    "pa"
  ],
  "phrase_exp_toma_nena_limonada": [
    "ne",
    "na",
    "to",
    "ma",
    "li",
    "mo",
    "da"
  ],
  "phrase_exp_toma_nena_jugo": [
    "ne",
    "na",
    "to",
    "ma",
    "ju",
    "go"
  ],
  "phrase_exp_toma_nena_avena": [
    "ne",
    "na",
    "to",
    "ma",
    "ve"
  ],
  "phrase_exp_come_memo_papa_tuberculo": [
    "me",
    "mo",
    "co",
    "na",
    "pa"
  ],
  "phrase_exp_come_memo_dona": [
    "me",
    "mo",
    "co",
    "na",
    "do"
  ],
  "phrase_exp_come_memo_tuna": [
    "me",
    "mo",
    "co",
    "na",
    "tu"
  ],
  "phrase_exp_come_memo_pera": [
    "me",
    "mo",
    "co",
    "na",
    "pe",
    "ra"
  ],
  "phrase_exp_come_pepe_papa_tuberculo": [
    "pe",
    "co",
    "me",
    "na",
    "pa"
  ],
  "phrase_exp_come_pepe_dona": [
    "pe",
    "co",
    "me",
    "na",
    "do"
  ],
  "phrase_exp_come_pepe_tuna": [
    "pe",
    "co",
    "me",
    "na",
    "tu"
  ],
  "phrase_exp_come_pepe_pera": [
    "pe",
    "co",
    "me",
    "na",
    "ra"
  ],
  "phrase_exp_come_lola_papa_tuberculo": [
    "lo",
    "la",
    "co",
    "me",
    "na",
    "pa"
  ],
  "phrase_exp_come_lola_dona": [
    "lo",
    "la",
    "co",
    "me",
    "na",
    "do"
  ],
  "phrase_exp_come_lola_tuna": [
    "lo",
    "la",
    "co",
    "me",
    "na",
    "tu"
  ],
  "phrase_exp_come_lola_pera": [
    "lo",
    "la",
    "co",
    "me",
    "na",
    "pe",
    "ra"
  ],
  "phrase_exp_come_dani_papa_tuberculo": [
    "da",
    "ni",
    "co",
    "me",
    "na",
    "pa"
  ],
  "phrase_exp_come_dani_dona": [
    "da",
    "ni",
    "co",
    "me",
    "na",
    "do"
  ],
  "phrase_exp_come_dani_tuna": [
    "da",
    "ni",
    "co",
    "me",
    "na",
    "tu"
  ],
  "phrase_exp_come_dani_pera": [
    "da",
    "ni",
    "co",
    "me",
    "na",
    "pe",
    "ra"
  ],
  "phrase_exp_come_nena_papa_tuberculo": [
    "ne",
    "na",
    "co",
    "me",
    "pa"
  ],
  "phrase_exp_come_nena_dona": [
    "ne",
    "na",
    "co",
    "me",
    "do"
  ],
  "phrase_exp_come_nena_tuna": [
    "ne",
    "na",
    "co",
    "me",
    "tu"
  ],
  "phrase_exp_come_nena_pera": [
    "ne",
    "na",
    "co",
    "me",
    "pe",
    "ra"
  ],
  "phrase_exp_pide_mama_paleta": [
    "ma",
    "pi",
    "de",
    "na",
    "pa",
    "le",
    "ta"
  ],
  "phrase_exp_pide_mama_sopa": [
    "ma",
    "pi",
    "de",
    "la",
    "so",
    "pa"
  ],
  "phrase_exp_pide_mama_pelota": [
    "ma",
    "pi",
    "de",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_pide_mama_dado": [
    "ma",
    "pi",
    "de",
    "su",
    "da",
    "do"
  ],
  "phrase_exp_pide_papa_paleta": [
    "pa",
    "pi",
    "de",
    "na",
    "le",
    "ta"
  ],
  "phrase_exp_pide_papa_sopa": [
    "pa",
    "pi",
    "de",
    "la",
    "so"
  ],
  "phrase_exp_pide_papa_pelota": [
    "pa",
    "pi",
    "de",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_pide_papa_dado": [
    "pa",
    "pi",
    "de",
    "su",
    "da",
    "do"
  ],
  "phrase_exp_pide_lola_paleta": [
    "lo",
    "la",
    "pi",
    "de",
    "na",
    "pa",
    "le",
    "ta"
  ],
  "phrase_exp_pide_lola_sopa": [
    "lo",
    "la",
    "pi",
    "de",
    "so",
    "pa"
  ],
  "phrase_exp_pide_lola_pelota": [
    "lo",
    "la",
    "pi",
    "de",
    "pe",
    "ta"
  ],
  "phrase_exp_pide_lola_dado": [
    "lo",
    "la",
    "pi",
    "de",
    "su",
    "da",
    "do"
  ],
  "phrase_exp_pide_tito_paleta": [
    "ti",
    "to",
    "pi",
    "de",
    "na",
    "pa",
    "le",
    "ta"
  ],
  "phrase_exp_pide_tito_sopa": [
    "ti",
    "to",
    "pi",
    "de",
    "la",
    "so",
    "pa"
  ],
  "phrase_exp_pide_tito_pelota": [
    "ti",
    "to",
    "pi",
    "de",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_pide_tito_dado": [
    "ti",
    "to",
    "pi",
    "de",
    "su",
    "da",
    "do"
  ],
  "phrase_exp_pide_dani_paleta": [
    "da",
    "ni",
    "pi",
    "de",
    "na",
    "pa",
    "le",
    "ta"
  ],
  "phrase_exp_pide_dani_sopa": [
    "da",
    "ni",
    "pi",
    "de",
    "la",
    "so",
    "pa"
  ],
  "phrase_exp_pide_dani_pelota": [
    "da",
    "ni",
    "pi",
    "de",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_pide_dani_dado": [
    "da",
    "ni",
    "pi",
    "de",
    "su",
    "do"
  ],
  "phrase_exp_pasa_pepe_pelota": [
    "pe",
    "pa",
    "sa",
    "la",
    "lo",
    "ta"
  ],
  "phrase_exp_pasa_pepe_moneda": [
    "pe",
    "pa",
    "sa",
    "la",
    "mo",
    "ne",
    "da"
  ],
  "phrase_exp_pasa_pepe_pala": [
    "pe",
    "pa",
    "sa",
    "la"
  ],
  "phrase_exp_pasa_pepe_tela": [
    "pe",
    "pa",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_pasa_memo_pelota": [
    "me",
    "mo",
    "pa",
    "sa",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_pasa_memo_moneda": [
    "me",
    "mo",
    "pa",
    "sa",
    "la",
    "ne",
    "da"
  ],
  "phrase_exp_pasa_memo_pala": [
    "me",
    "mo",
    "pa",
    "sa",
    "la"
  ],
  "phrase_exp_pasa_memo_tela": [
    "me",
    "mo",
    "pa",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_pasa_lola_pelota": [
    "lo",
    "la",
    "pa",
    "sa",
    "pe",
    "ta"
  ],
  "phrase_exp_pasa_lola_moneda": [
    "lo",
    "la",
    "pa",
    "sa",
    "mo",
    "ne",
    "da"
  ],
  "phrase_exp_pasa_lola_pala": [
    "lo",
    "la",
    "pa",
    "sa"
  ],
  "phrase_exp_pasa_lola_tela": [
    "lo",
    "la",
    "pa",
    "sa",
    "te"
  ],
  "phrase_exp_pasa_tito_pelota": [
    "ti",
    "to",
    "pa",
    "sa",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_pasa_tito_moneda": [
    "ti",
    "to",
    "pa",
    "sa",
    "la",
    "mo",
    "ne",
    "da"
  ],
  "phrase_exp_pasa_tito_pala": [
    "ti",
    "to",
    "pa",
    "sa",
    "la"
  ],
  "phrase_exp_pasa_tito_tela": [
    "ti",
    "to",
    "pa",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_pasa_nena_pelota": [
    "ne",
    "na",
    "pa",
    "sa",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_pasa_nena_moneda": [
    "ne",
    "na",
    "pa",
    "sa",
    "la",
    "mo",
    "da"
  ],
  "phrase_exp_pasa_nena_pala": [
    "ne",
    "na",
    "pa",
    "sa",
    "la"
  ],
  "phrase_exp_pasa_nena_tela": [
    "ne",
    "na",
    "pa",
    "sa",
    "la",
    "te"
  ],
  "phrase_exp_tapa_mama_sopa": [
    "ma",
    "ta",
    "pa",
    "la",
    "so"
  ],
  "phrase_exp_tapa_mama_lata": [
    "ma",
    "ta",
    "pa",
    "la"
  ],
  "phrase_exp_tapa_mama_vaso": [
    "ma",
    "ta",
    "pa",
    "su",
    "va",
    "so"
  ],
  "phrase_exp_tapa_mama_bote": [
    "ma",
    "ta",
    "pa",
    "su",
    "bo",
    "te"
  ],
  "phrase_exp_tapa_papa_sopa": [
    "pa",
    "ta",
    "la",
    "so"
  ],
  "phrase_exp_tapa_papa_lata": [
    "pa",
    "ta",
    "la"
  ],
  "phrase_exp_tapa_papa_vaso": [
    "pa",
    "ta",
    "su",
    "va",
    "so"
  ],
  "phrase_exp_tapa_papa_bote": [
    "pa",
    "ta",
    "su",
    "bo",
    "te"
  ],
  "phrase_exp_tapa_memo_sopa": [
    "me",
    "mo",
    "ta",
    "pa",
    "la",
    "so"
  ],
  "phrase_exp_tapa_memo_lata": [
    "me",
    "mo",
    "ta",
    "pa",
    "la"
  ],
  "phrase_exp_tapa_memo_vaso": [
    "me",
    "mo",
    "ta",
    "pa",
    "su",
    "va",
    "so"
  ],
  "phrase_exp_tapa_memo_bote": [
    "me",
    "mo",
    "ta",
    "pa",
    "su",
    "bo",
    "te"
  ],
  "phrase_exp_tapa_lola_sopa": [
    "lo",
    "la",
    "ta",
    "pa",
    "so"
  ],
  "phrase_exp_tapa_lola_lata": [
    "lo",
    "la",
    "ta",
    "pa"
  ],
  "phrase_exp_tapa_lola_vaso": [
    "lo",
    "la",
    "ta",
    "pa",
    "su",
    "va",
    "so"
  ],
  "phrase_exp_tapa_lola_bote": [
    "lo",
    "la",
    "ta",
    "pa",
    "su",
    "bo",
    "te"
  ],
  "phrase_exp_tapa_tito_sopa": [
    "ti",
    "to",
    "ta",
    "pa",
    "la",
    "so"
  ],
  "phrase_exp_tapa_tito_lata": [
    "ti",
    "to",
    "ta",
    "pa",
    "la"
  ],
  "phrase_exp_tapa_tito_vaso": [
    "ti",
    "to",
    "ta",
    "pa",
    "su",
    "va",
    "so"
  ],
  "phrase_exp_tapa_tito_bote": [
    "ti",
    "to",
    "ta",
    "pa",
    "su",
    "bo",
    "te"
  ],
  "phrase_exp_saca_pepe_moneda": [
    "pe",
    "sa",
    "ca",
    "la",
    "mo",
    "ne",
    "da"
  ],
  "phrase_exp_saca_pepe_maleta": [
    "pe",
    "sa",
    "ca",
    "la",
    "ma",
    "le",
    "ta"
  ],
  "phrase_exp_saca_pepe_pelota": [
    "pe",
    "sa",
    "ca",
    "la",
    "lo",
    "ta"
  ],
  "phrase_exp_saca_pepe_mapa": [
    "pe",
    "sa",
    "ca",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_saca_memo_moneda": [
    "me",
    "mo",
    "sa",
    "ca",
    "la",
    "ne",
    "da"
  ],
  "phrase_exp_saca_memo_maleta": [
    "me",
    "mo",
    "sa",
    "ca",
    "la",
    "ma",
    "le",
    "ta"
  ],
  "phrase_exp_saca_memo_pelota": [
    "me",
    "mo",
    "sa",
    "ca",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_saca_memo_mapa": [
    "me",
    "mo",
    "sa",
    "ca",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_saca_lola_moneda": [
    "lo",
    "la",
    "sa",
    "ca",
    "mo",
    "ne",
    "da"
  ],
  "phrase_exp_saca_lola_maleta": [
    "lo",
    "la",
    "sa",
    "ca",
    "ma",
    "le",
    "ta"
  ],
  "phrase_exp_saca_lola_pelota": [
    "lo",
    "la",
    "sa",
    "ca",
    "pe",
    "ta"
  ],
  "phrase_exp_saca_lola_mapa": [
    "lo",
    "la",
    "sa",
    "ca",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_saca_tito_moneda": [
    "ti",
    "to",
    "sa",
    "ca",
    "la",
    "mo",
    "ne",
    "da"
  ],
  "phrase_exp_saca_tito_maleta": [
    "ti",
    "to",
    "sa",
    "ca",
    "la",
    "ma",
    "le",
    "ta"
  ],
  "phrase_exp_saca_tito_pelota": [
    "ti",
    "to",
    "sa",
    "ca",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_saca_tito_mapa": [
    "ti",
    "to",
    "sa",
    "ca",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_saca_dani_moneda": [
    "da",
    "ni",
    "sa",
    "ca",
    "la",
    "mo",
    "ne"
  ],
  "phrase_exp_saca_dani_maleta": [
    "da",
    "ni",
    "sa",
    "ca",
    "la",
    "ma",
    "le",
    "ta"
  ],
  "phrase_exp_saca_dani_pelota": [
    "da",
    "ni",
    "sa",
    "ca",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_saca_dani_mapa": [
    "da",
    "ni",
    "sa",
    "ca",
    "su",
    "ma",
    "pa"
  ],
  "phrase_exp_lava_mama_papa_tuberculo": [
    "ma",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_mama_pala": [
    "ma",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_mama_copa": [
    "ma",
    "la",
    "va",
    "co",
    "pa"
  ],
  "phrase_exp_lava_mama_ropa": [
    "ma",
    "la",
    "va",
    "ro",
    "pa"
  ],
  "phrase_exp_lava_papa_papa_tuberculo": [
    "pa",
    "la",
    "va"
  ],
  "phrase_exp_lava_papa_pala": [
    "pa",
    "la",
    "va"
  ],
  "phrase_exp_lava_papa_copa": [
    "pa",
    "la",
    "va",
    "co"
  ],
  "phrase_exp_lava_papa_ropa": [
    "pa",
    "la",
    "va",
    "ro"
  ],
  "phrase_exp_lava_lola_papa_tuberculo": [
    "lo",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_lola_pala": [
    "lo",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_lola_copa": [
    "lo",
    "la",
    "va",
    "co",
    "pa"
  ],
  "phrase_exp_lava_lola_ropa": [
    "lo",
    "la",
    "va",
    "ro",
    "pa"
  ],
  "phrase_exp_lava_dani_papa_tuberculo": [
    "da",
    "ni",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_dani_pala": [
    "da",
    "ni",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_dani_copa": [
    "da",
    "ni",
    "la",
    "va",
    "co",
    "pa"
  ],
  "phrase_exp_lava_dani_ropa": [
    "da",
    "ni",
    "la",
    "va",
    "ro",
    "pa"
  ],
  "phrase_exp_lava_nena_papa_tuberculo": [
    "ne",
    "na",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_nena_pala": [
    "ne",
    "na",
    "la",
    "va",
    "pa"
  ],
  "phrase_exp_lava_nena_copa": [
    "ne",
    "na",
    "la",
    "va",
    "co",
    "pa"
  ],
  "phrase_exp_lava_nena_ropa": [
    "ne",
    "na",
    "la",
    "va",
    "ro",
    "pa"
  ],
  "phrase_exp_seca_pepe_mano": [
    "pe",
    "se",
    "ca",
    "la",
    "ma",
    "no"
  ],
  "phrase_exp_seca_pepe_ropa": [
    "pe",
    "se",
    "ca",
    "la",
    "ro",
    "pa"
  ],
  "phrase_exp_seca_pepe_copa": [
    "pe",
    "se",
    "ca",
    "la",
    "co",
    "pa"
  ],
  "phrase_exp_seca_pepe_pala": [
    "pe",
    "se",
    "ca",
    "la",
    "pa"
  ],
  "phrase_exp_seca_memo_mano": [
    "me",
    "mo",
    "se",
    "ca",
    "la",
    "ma",
    "no"
  ],
  "phrase_exp_seca_memo_ropa": [
    "me",
    "mo",
    "se",
    "ca",
    "la",
    "ro",
    "pa"
  ],
  "phrase_exp_seca_memo_copa": [
    "me",
    "mo",
    "se",
    "ca",
    "la",
    "co",
    "pa"
  ],
  "phrase_exp_seca_memo_pala": [
    "me",
    "mo",
    "se",
    "ca",
    "la",
    "pa"
  ],
  "phrase_exp_seca_lola_mano": [
    "lo",
    "la",
    "se",
    "ca",
    "ma",
    "no"
  ],
  "phrase_exp_seca_lola_ropa": [
    "lo",
    "la",
    "se",
    "ca",
    "ro",
    "pa"
  ],
  "phrase_exp_seca_lola_copa": [
    "lo",
    "la",
    "se",
    "ca",
    "co",
    "pa"
  ],
  "phrase_exp_seca_lola_pala": [
    "lo",
    "la",
    "se",
    "ca",
    "pa"
  ],
  "phrase_exp_seca_tito_mano": [
    "ti",
    "to",
    "se",
    "ca",
    "la",
    "ma",
    "no"
  ],
  "phrase_exp_seca_tito_ropa": [
    "ti",
    "to",
    "se",
    "ca",
    "la",
    "ro",
    "pa"
  ],
  "phrase_exp_seca_tito_copa": [
    "ti",
    "to",
    "se",
    "ca",
    "la",
    "co",
    "pa"
  ],
  "phrase_exp_seca_tito_pala": [
    "ti",
    "to",
    "se",
    "ca",
    "la",
    "pa"
  ],
  "phrase_exp_seca_nena_mano": [
    "ne",
    "na",
    "se",
    "ca",
    "la",
    "ma",
    "no"
  ],
  "phrase_exp_seca_nena_ropa": [
    "ne",
    "na",
    "se",
    "ca",
    "la",
    "ro",
    "pa"
  ],
  "phrase_exp_seca_nena_copa": [
    "ne",
    "na",
    "se",
    "ca",
    "la",
    "co",
    "pa"
  ],
  "phrase_exp_seca_nena_pala": [
    "ne",
    "na",
    "se",
    "ca",
    "la",
    "pa"
  ],
  "phrase_exp_dibuja_memo_luna": [
    "me",
    "mo",
    "di",
    "bu",
    "ja",
    "la",
    "lu",
    "na"
  ],
  "phrase_exp_dibuja_memo_casa": [
    "me",
    "mo",
    "di",
    "bu",
    "ja",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_dibuja_memo_rosa": [
    "me",
    "mo",
    "di",
    "bu",
    "ja",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_dibuja_memo_gato": [
    "me",
    "mo",
    "di",
    "bu",
    "ja",
    "su",
    "ga",
    "to"
  ],
  "phrase_exp_dibuja_lola_luna": [
    "lo",
    "la",
    "di",
    "bu",
    "ja",
    "lu",
    "na"
  ],
  "phrase_exp_dibuja_lola_casa": [
    "lo",
    "la",
    "di",
    "bu",
    "ja",
    "ca",
    "sa"
  ],
  "phrase_exp_dibuja_lola_rosa": [
    "lo",
    "la",
    "di",
    "bu",
    "ja",
    "ro",
    "sa"
  ],
  "phrase_exp_dibuja_lola_gato": [
    "lo",
    "la",
    "di",
    "bu",
    "ja",
    "su",
    "ga",
    "to"
  ],
  "phrase_exp_dibuja_tito_luna": [
    "ti",
    "to",
    "di",
    "bu",
    "ja",
    "la",
    "lu",
    "na"
  ],
  "phrase_exp_dibuja_tito_casa": [
    "ti",
    "to",
    "di",
    "bu",
    "ja",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_dibuja_tito_rosa": [
    "ti",
    "to",
    "di",
    "bu",
    "ja",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_dibuja_tito_gato": [
    "ti",
    "to",
    "di",
    "bu",
    "ja",
    "su",
    "ga"
  ],
  "phrase_exp_dibuja_dani_luna": [
    "da",
    "ni",
    "di",
    "bu",
    "ja",
    "la",
    "lu",
    "na"
  ],
  "phrase_exp_dibuja_dani_casa": [
    "da",
    "ni",
    "di",
    "bu",
    "ja",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_dibuja_dani_rosa": [
    "da",
    "ni",
    "di",
    "bu",
    "ja",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_dibuja_dani_gato": [
    "da",
    "ni",
    "di",
    "bu",
    "ja",
    "su",
    "ga",
    "to"
  ],
  "phrase_exp_dibuja_nena_luna": [
    "ne",
    "na",
    "di",
    "bu",
    "ja",
    "la",
    "lu"
  ],
  "phrase_exp_dibuja_nena_casa": [
    "ne",
    "na",
    "di",
    "bu",
    "ja",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_dibuja_nena_rosa": [
    "ne",
    "na",
    "di",
    "bu",
    "ja",
    "la",
    "ro",
    "sa"
  ],
  "phrase_exp_dibuja_nena_gato": [
    "ne",
    "na",
    "di",
    "bu",
    "ja",
    "su",
    "ga",
    "to"
  ],
  "phrase_exp_mide_mama_mesa": [
    "ma",
    "mi",
    "de",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_mide_mama_tela": [
    "ma",
    "mi",
    "de",
    "la",
    "te"
  ],
  "phrase_exp_mide_mama_pala": [
    "ma",
    "mi",
    "de",
    "la",
    "pa"
  ],
  "phrase_exp_mide_mama_mano": [
    "ma",
    "mi",
    "de",
    "su",
    "no"
  ],
  "phrase_exp_mide_papa_mesa": [
    "pa",
    "mi",
    "de",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_mide_papa_tela": [
    "pa",
    "mi",
    "de",
    "la",
    "te"
  ],
  "phrase_exp_mide_papa_pala": [
    "pa",
    "mi",
    "de",
    "la"
  ],
  "phrase_exp_mide_papa_mano": [
    "pa",
    "mi",
    "de",
    "su",
    "ma",
    "no"
  ],
  "phrase_exp_mide_pepe_mesa": [
    "pe",
    "mi",
    "de",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_mide_pepe_tela": [
    "pe",
    "mi",
    "de",
    "la",
    "te"
  ],
  "phrase_exp_mide_pepe_pala": [
    "pe",
    "mi",
    "de",
    "la",
    "pa"
  ],
  "phrase_exp_mide_pepe_mano": [
    "pe",
    "mi",
    "de",
    "su",
    "ma",
    "no"
  ],
  "phrase_exp_mide_lola_mesa": [
    "lo",
    "la",
    "mi",
    "de",
    "me",
    "sa"
  ],
  "phrase_exp_mide_lola_tela": [
    "lo",
    "la",
    "mi",
    "de",
    "te"
  ],
  "phrase_exp_mide_lola_pala": [
    "lo",
    "la",
    "mi",
    "de",
    "pa"
  ],
  "phrase_exp_mide_lola_mano": [
    "lo",
    "la",
    "mi",
    "de",
    "su",
    "ma",
    "no"
  ],
  "phrase_exp_mide_dani_mesa": [
    "da",
    "ni",
    "mi",
    "de",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_mide_dani_tela": [
    "da",
    "ni",
    "mi",
    "de",
    "la",
    "te"
  ],
  "phrase_exp_mide_dani_pala": [
    "da",
    "ni",
    "mi",
    "de",
    "la",
    "pa"
  ],
  "phrase_exp_mide_dani_mano": [
    "da",
    "ni",
    "mi",
    "de",
    "su",
    "ma",
    "no"
  ],
  "phrase_exp_decora_mama_casa": [
    "ma",
    "de",
    "co",
    "ra",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_decora_mama_sala": [
    "ma",
    "de",
    "co",
    "ra",
    "la",
    "sa"
  ],
  "phrase_exp_decora_mama_mesa": [
    "ma",
    "de",
    "co",
    "ra",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_decora_mama_cama": [
    "ma",
    "de",
    "co",
    "ra",
    "su",
    "ca"
  ],
  "phrase_exp_decora_papa_casa": [
    "pa",
    "de",
    "co",
    "ra",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_decora_papa_sala": [
    "pa",
    "de",
    "co",
    "ra",
    "la",
    "sa"
  ],
  "phrase_exp_decora_papa_mesa": [
    "pa",
    "de",
    "co",
    "ra",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_decora_papa_cama": [
    "pa",
    "de",
    "co",
    "ra",
    "su",
    "ca",
    "ma"
  ],
  "phrase_exp_decora_lola_casa": [
    "lo",
    "la",
    "de",
    "co",
    "ra",
    "ca",
    "sa"
  ],
  "phrase_exp_decora_lola_sala": [
    "lo",
    "la",
    "de",
    "co",
    "ra",
    "sa"
  ],
  "phrase_exp_decora_lola_mesa": [
    "lo",
    "la",
    "de",
    "co",
    "ra",
    "me",
    "sa"
  ],
  "phrase_exp_decora_lola_cama": [
    "lo",
    "la",
    "de",
    "co",
    "ra",
    "su",
    "ca",
    "ma"
  ],
  "phrase_exp_decora_tito_casa": [
    "ti",
    "to",
    "de",
    "co",
    "ra",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_decora_tito_sala": [
    "ti",
    "to",
    "de",
    "co",
    "ra",
    "la",
    "sa"
  ],
  "phrase_exp_decora_tito_mesa": [
    "ti",
    "to",
    "de",
    "co",
    "ra",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_decora_tito_cama": [
    "ti",
    "to",
    "de",
    "co",
    "ra",
    "su",
    "ca",
    "ma"
  ],
  "phrase_exp_decora_nena_casa": [
    "ne",
    "na",
    "de",
    "co",
    "ra",
    "la",
    "ca",
    "sa"
  ],
  "phrase_exp_decora_nena_sala": [
    "ne",
    "na",
    "de",
    "co",
    "ra",
    "la",
    "sa"
  ],
  "phrase_exp_decora_nena_mesa": [
    "ne",
    "na",
    "de",
    "co",
    "ra",
    "la",
    "me",
    "sa"
  ],
  "phrase_exp_decora_nena_cama": [
    "ne",
    "na",
    "de",
    "co",
    "ra",
    "su",
    "ca",
    "ma"
  ],
  "phrase_exp_dame_mapa": [
    "da",
    "me",
    "mi",
    "ma",
    "pa"
  ],
  "phrase_exp_dame_pala": [
    "da",
    "me",
    "la",
    "pa"
  ],
  "phrase_exp_dame_lupa": [
    "da",
    "me",
    "la",
    "lu",
    "pa"
  ],
  "phrase_exp_dame_mesa": [
    "da",
    "me",
    "la",
    "sa"
  ],
  "phrase_exp_dame_pelota": [
    "da",
    "me",
    "la",
    "pe",
    "lo",
    "ta"
  ],
  "phrase_exp_dame_tela": [
    "da",
    "me",
    "la",
    "te"
  ],
  "phrase_exp_dame_lata": [
    "da",
    "me",
    "la",
    "ta"
  ],
  "phrase_exp_dame_moneda": [
    "da",
    "me",
    "la",
    "mo",
    "ne"
  ],
  "phrase_exp_dame_pomo": [
    "da",
    "me",
    "mi",
    "po",
    "mo"
  ]
};
