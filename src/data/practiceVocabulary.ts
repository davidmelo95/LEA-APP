import type {WordEntry} from './curriculum';
import { isWordActiveForChild, PROMOTED_ES_MX_REPLACEMENTS } from './vocabularyPolicy';
import { getWrittenSyllableKey } from '../engine/linguisticsEsMx';
export interface PracticeWord {id:string;word:string;syllables:string[];artKey:string}
/** Exact syllable boundaries; oral vocabulary is not automatically assigned to decoding. */
export const PRACTICE_WORDS:PracticeWord[]=[
  {
    "id": "medalla",
    "word": "medalla",
    "syllables": [
      "me",
      "da",
      "lla"
    ],
    "artKey": "medalla"
  },
  {
    "id": "mesita",
    "word": "mesita",
    "syllables": [
      "me",
      "si",
      "ta"
    ],
    "artKey": "mesita"
  },
  {
    "id": "mecedora",
    "word": "mecedora",
    "syllables": [
      "me",
      "ce",
      "do",
      "ra"
    ],
    "artKey": "mecedora"
  },
  {
    "id": "mejilla",
    "word": "mejilla",
    "syllables": [
      "me",
      "ji",
      "lla"
    ],
    "artKey": "mejilla"
  },
  {
    "id": "mina",
    "word": "mina",
    "syllables": [
      "mi",
      "na"
    ],
    "artKey": "mina"
  },
  {
    "id": "microfono",
    "word": "micrófono",
    "syllables": [
      "mi",
      "cró",
      "fo",
      "no"
    ],
    "artKey": "microfono"
  },
  {
    "id": "mijo",
    "word": "mijo",
    "syllables": [
      "mi",
      "jo"
    ],
    "artKey": "mijo"
  },
  {
    "id": "mochila",
    "word": "mochila",
    "syllables": [
      "mo",
      "chi",
      "la"
    ],
    "artKey": "mochila"
  },
  {
    "id": "molino",
    "word": "molino",
    "syllables": [
      "mo",
      "li",
      "no"
    ],
    "artKey": "molino"
  },
  {
    "id": "mora",
    "word": "mora",
    "syllables": [
      "mo",
      "ra"
    ],
    "artKey": "mora"
  },
  {
    "id": "momia",
    "word": "momia",
    "syllables": [
      "mo",
      "mia"
    ],
    "artKey": "momia"
  },
  {
    "id": "muro",
    "word": "muro",
    "syllables": [
      "mu",
      "ro"
    ],
    "artKey": "muro"
  },
  {
    "id": "muleta",
    "word": "muleta",
    "syllables": [
      "mu",
      "le",
      "ta"
    ],
    "artKey": "muleta"
  },
  {
    "id": "musica",
    "word": "música",
    "syllables": [
      "mú",
      "si",
      "ca"
    ],
    "artKey": "musica"
  },
  {
    "id": "museo",
    "word": "museo",
    "syllables": [
      "mu",
      "se",
      "o"
    ],
    "artKey": "museo"
  },
  {
    "id": "muneco",
    "word": "muñeco",
    "syllables": [
      "mu",
      "ñe",
      "co"
    ],
    "artKey": "muneco"
  },
  {
    "id": "maceta",
    "word": "maceta",
    "syllables": [
      "ma",
      "ce",
      "ta"
    ],
    "artKey": "maceta"
  },
  {
    "id": "mango",
    "word": "mango",
    "syllables": [
      "man",
      "go"
    ],
    "artKey": "mango"
  },
  {
    "id": "maraca",
    "word": "maraca",
    "syllables": [
      "ma",
      "ra",
      "ca"
    ],
    "artKey": "maraca"
  },
  {
    "id": "mascara",
    "word": "máscara",
    "syllables": [
      "más",
      "ca",
      "ra"
    ],
    "artKey": "mascara"
  },
  {
    "id": "pajaro",
    "word": "pájaro",
    "syllables": [
      "pá",
      "ja",
      "ro"
    ],
    "artKey": "pajaro"
  },
  {
    "id": "pico",
    "word": "pico",
    "syllables": [
      "pi",
      "co"
    ],
    "artKey": "pico"
  },
  {
    "id": "polo",
    "word": "polo",
    "syllables": [
      "po",
      "lo"
    ],
    "artKey": "polo"
  },
  {
    "id": "pulpo",
    "word": "pulpo",
    "syllables": [
      "pul",
      "po"
    ],
    "artKey": "pulpo"
  },
  {
    "id": "pupa",
    "word": "pupa",
    "syllables": [
      "pu",
      "pa"
    ],
    "artKey": "pupa"
  },
  {
    "id": "saco",
    "word": "saco",
    "syllables": [
      "sa",
      "co"
    ],
    "artKey": "saco"
  },
  {
    "id": "semilla",
    "word": "semilla",
    "syllables": [
      "se",
      "mi",
      "lla"
    ],
    "artKey": "semilla"
  },
  {
    "id": "seda",
    "word": "seda",
    "syllables": [
      "se",
      "da"
    ],
    "artKey": "seda"
  },
  {
    "id": "silo",
    "word": "silo",
    "syllables": [
      "si",
      "lo"
    ],
    "artKey": "silo"
  },
  {
    "id": "sombrero",
    "word": "sombrero",
    "syllables": [
      "som",
      "bre",
      "ro"
    ],
    "artKey": "sombrero"
  },
  {
    "id": "soda",
    "word": "soda",
    "syllables": [
      "so",
      "da"
    ],
    "artKey": "soda"
  },
  {
    "id": "sudadera",
    "word": "sudadera",
    "syllables": [
      "su",
      "da",
      "de",
      "ra"
    ],
    "artKey": "sudadera"
  },
  {
    "id": "sube",
    "word": "sube",
    "syllables": [
      "su",
      "be"
    ],
    "artKey": "sube"
  },
  {
    "id": "labio",
    "word": "labio",
    "syllables": [
      "la",
      "bio"
    ],
    "artKey": "labio"
  },
  {
    "id": "lavabo",
    "word": "lavabo",
    "syllables": [
      "la",
      "va",
      "bo"
    ],
    "artKey": "lavabo"
  },
  {
    "id": "leche",
    "word": "leche",
    "syllables": [
      "le",
      "che"
    ],
    "artKey": "leche"
  },
  {
    "id": "lechuza",
    "word": "lechuza",
    "syllables": [
      "le",
      "chu",
      "za"
    ],
    "artKey": "lechuza"
  },
  {
    "id": "lirio",
    "word": "lirio",
    "syllables": [
      "li",
      "rio"
    ],
    "artKey": "lirio"
  },
  {
    "id": "lodo",
    "word": "lodo",
    "syllables": [
      "lo",
      "do"
    ],
    "artKey": "lodo"
  },
  {
    "id": "luciernaga_vocab",
    "word": "luciérnaga",
    "syllables": [
      "lu",
      "ciér",
      "na",
      "ga"
    ],
    "artKey": "luciernaga_vocab"
  },
  {
    "id": "lucha",
    "word": "lucha",
    "syllables": [
      "lu",
      "cha"
    ],
    "artKey": "lucha"
  },
  {
    "id": "techo",
    "word": "techo",
    "syllables": [
      "te",
      "cho"
    ],
    "artKey": "techo"
  },
  {
    "id": "tenedor",
    "word": "tenedor",
    "syllables": [
      "te",
      "ne",
      "dor"
    ],
    "artKey": "tenedor"
  },
  {
    "id": "tijera",
    "word": "tijera",
    "syllables": [
      "ti",
      "je",
      "ra"
    ],
    "artKey": "tijera"
  },
  {
    "id": "tiza",
    "word": "tiza",
    "syllables": [
      "ti",
      "za"
    ],
    "artKey": "tiza"
  },
  {
    "id": "tobogan",
    "word": "tobogán",
    "syllables": [
      "to",
      "bo",
      "gán"
    ],
    "artKey": "tobogan"
  },
  {
    "id": "tubo",
    "word": "tubo",
    "syllables": [
      "tu",
      "bo"
    ],
    "artKey": "tubo"
  },
  {
    "id": "nabo",
    "word": "nabo",
    "syllables": [
      "na",
      "bo"
    ],
    "artKey": "nabo"
  },
  {
    "id": "nave",
    "word": "nave",
    "syllables": [
      "na",
      "ve"
    ],
    "artKey": "nave"
  },
  {
    "id": "nevera",
    "word": "nevera",
    "syllables": [
      "ne",
      "ve",
      "ra"
    ],
    "artKey": "nevera"
  },
  {
    "id": "nevada",
    "word": "nevada",
    "syllables": [
      "ne",
      "va",
      "da"
    ],
    "artKey": "nevada"
  },
  {
    "id": "nina_vocab",
    "word": "niña",
    "syllables": [
      "ni",
      "ña"
    ],
    "artKey": "nina_vocab"
  },
  {
    "id": "nino_vocab",
    "word": "niño",
    "syllables": [
      "ni",
      "ño"
    ],
    "artKey": "nino_vocab"
  },
  {
    "id": "nopal",
    "word": "nopal",
    "syllables": [
      "no",
      "pal"
    ],
    "artKey": "nopal"
  },
  {
    "id": "nuez",
    "word": "nuez",
    "syllables": [
      "nuez"
    ],
    "artKey": "nuez"
  },
  {
    "id": "dalia",
    "word": "dalia",
    "syllables": [
      "da",
      "lia"
    ],
    "artKey": "dalia"
  },
  {
    "id": "delantal",
    "word": "delantal",
    "syllables": [
      "de",
      "lan",
      "tal"
    ],
    "artKey": "delantal"
  },
  {
    "id": "diamante",
    "word": "diamante",
    "syllables": [
      "dia",
      "man",
      "te"
    ],
    "artKey": "diamante"
  },
  {
    "id": "dinero",
    "word": "dinero",
    "syllables": [
      "di",
      "ne",
      "ro"
    ],
    "artKey": "dinero"
  },
  {
    "id": "diente",
    "word": "diente",
    "syllables": [
      "dien",
      "te"
    ],
    "artKey": "diente"
  },
  {
    "id": "dibujo",
    "word": "dibujo",
    "syllables": [
      "di",
      "bu",
      "jo"
    ],
    "artKey": "dibujo"
  },
  {
    "id": "dos",
    "word": "dos",
    "syllables": [
      "dos"
    ],
    "artKey": "dos"
  },
  {
    "id": "duende",
    "word": "duende",
    "syllables": [
      "duen",
      "de"
    ],
    "artKey": "duende"
  },
  {
    "id": "dulce",
    "word": "dulce",
    "syllables": [
      "dul",
      "ce"
    ],
    "artKey": "dulce"
  },
  {
    "id": "duo",
    "word": "dúo",
    "syllables": [
      "dú",
      "o"
    ],
    "artKey": "duo"
  },
  {
    "id": "faja",
    "word": "faja",
    "syllables": [
      "fa",
      "ja"
    ],
    "artKey": "faja"
  },
  {
    "id": "farol",
    "word": "farol",
    "syllables": [
      "fa",
      "rol"
    ],
    "artKey": "farol"
  },
  {
    "id": "felino",
    "word": "felino",
    "syllables": [
      "fe",
      "li",
      "no"
    ],
    "artKey": "felino"
  },
  {
    "id": "ficha",
    "word": "ficha",
    "syllables": [
      "fi",
      "cha"
    ],
    "artKey": "ficha"
  },
  {
    "id": "funda",
    "word": "funda",
    "syllables": [
      "fun",
      "da"
    ],
    "artKey": "funda"
  },
  {
    "id": "bufanda",
    "word": "bufanda",
    "syllables": [
      "bu",
      "fan",
      "da"
    ],
    "artKey": "bufanda"
  },
  {
    "id": "burbuja",
    "word": "burbuja",
    "syllables": [
      "bur",
      "bu",
      "ja"
    ],
    "artKey": "burbuja"
  },
  {
    "id": "bebe_vocab",
    "word": "bebé",
    "syllables": [
      "be",
      "bé"
    ],
    "artKey": "bebe_vocab"
  },
  {
    "id": "biberon",
    "word": "biberón",
    "syllables": [
      "bi",
      "be",
      "rón"
    ],
    "artKey": "biberon"
  },
  {
    "id": "bisonte",
    "word": "bisonte",
    "syllables": [
      "bi",
      "son",
      "te"
    ],
    "artKey": "bisonte"
  },
  {
    "id": "vapor",
    "word": "vapor",
    "syllables": [
      "va",
      "por"
    ],
    "artKey": "vapor"
  },
  {
    "id": "vestido",
    "word": "vestido",
    "syllables": [
      "ves",
      "ti",
      "do"
    ],
    "artKey": "vestido"
  },
  {
    "id": "veleta",
    "word": "veleta",
    "syllables": [
      "ve",
      "le",
      "ta"
    ],
    "artKey": "veleta"
  },
  {
    "id": "vibora",
    "word": "víbora",
    "syllables": [
      "ví",
      "bo",
      "ra"
    ],
    "artKey": "vibora"
  },
  {
    "id": "voto",
    "word": "voto",
    "syllables": [
      "vo",
      "to"
    ],
    "artKey": "voto"
  },
  {
    "id": "reja",
    "word": "reja",
    "syllables": [
      "re",
      "ja"
    ],
    "artKey": "reja"
  },
  {
    "id": "regalo",
    "word": "regalo",
    "syllables": [
      "re",
      "ga",
      "lo"
    ],
    "artKey": "regalo"
  },
  {
    "id": "rio_vocab",
    "word": "río",
    "syllables": [
      "rí",
      "o"
    ],
    "artKey": "rio_vocab"
  },
  {
    "id": "risa",
    "word": "risa",
    "syllables": [
      "ri",
      "sa"
    ],
    "artKey": "risa"
  },
  {
    "id": "rulo",
    "word": "rulo",
    "syllables": [
      "ru",
      "lo"
    ],
    "artKey": "rulo"
  },
  {
    "id": "ruta",
    "word": "ruta",
    "syllables": [
      "ru",
      "ta"
    ],
    "artKey": "ruta"
  },
  {
    "id": "jabon",
    "word": "jabón",
    "syllables": [
      "ja",
      "bón"
    ],
    "artKey": "jabon"
  },
  {
    "id": "jaula",
    "word": "jaula",
    "syllables": [
      "jau",
      "la"
    ],
    "artKey": "jaula"
  },
  {
    "id": "jefe",
    "word": "jefe",
    "syllables": [
      "je",
      "fe"
    ],
    "artKey": "jefe"
  },
  {
    "id": "jicara",
    "word": "jícara",
    "syllables": [
      "jí",
      "ca",
      "ra"
    ],
    "artKey": "jicara"
  },
  {
    "id": "joroba",
    "word": "joroba",
    "syllables": [
      "jo",
      "ro",
      "ba"
    ],
    "artKey": "joroba"
  },
  {
    "id": "joyero",
    "word": "joyero",
    "syllables": [
      "jo",
      "ye",
      "ro"
    ],
    "artKey": "joyero"
  },
  {
    "id": "judo",
    "word": "judo",
    "syllables": [
      "ju",
      "do"
    ],
    "artKey": "judo"
  },
  {
    "id": "nu_animal",
    "word": "ñu",
    "syllables": [
      "ñu"
    ],
    "artKey": "nu_animal"
  },
  {
    "id": "ninita_vocab",
    "word": "niñita",
    "syllables": [
      "ni",
      "ñi",
      "ta"
    ],
    "artKey": "ninita_vocab"
  },
  {
    "id": "bano_vocab",
    "word": "baño",
    "syllables": [
      "ba",
      "ño"
    ],
    "artKey": "bano_vocab"
  },
  {
    "id": "lena_vocab",
    "word": "leña",
    "syllables": [
      "le",
      "ña"
    ],
    "artKey": "lena_vocab"
  },
  {
    "id": "chapa",
    "word": "chapa",
    "syllables": [
      "cha",
      "pa"
    ],
    "artKey": "chapa"
  },
  {
    "id": "chelo",
    "word": "chelo",
    "syllables": [
      "che",
      "lo"
    ],
    "artKey": "chelo"
  },
  {
    "id": "chicle",
    "word": "chicle",
    "syllables": [
      "chi",
      "cle"
    ],
    "artKey": "chicle"
  },
  {
    "id": "chopo",
    "word": "chopo",
    "syllables": [
      "cho",
      "po"
    ],
    "artKey": "chopo"
  },
  {
    "id": "chupete",
    "word": "chupete",
    "syllables": [
      "chu",
      "pe",
      "te"
    ],
    "artKey": "chupete"
  },
  {
    "id": "quema",
    "word": "quema",
    "syllables": [
      "que",
      "ma"
    ],
    "artKey": "quema"
  },
  {
    "id": "quimono",
    "word": "quimono",
    "syllables": [
      "qui",
      "mo",
      "no"
    ],
    "artKey": "quimono"
  },
  {
    "id": "guante",
    "word": "guante",
    "syllables": [
      "guan",
      "te"
    ],
    "artKey": "guante"
  },
  {
    "id": "manguera",
    "word": "manguera",
    "syllables": [
      "man",
      "gue",
      "ra"
    ],
    "artKey": "manguera"
  },
  {
    "id": "guisante",
    "word": "guisante",
    "syllables": [
      "gui",
      "san",
      "te"
    ],
    "artKey": "guisante"
  },
  {
    "id": "aguila",
    "word": "águila",
    "syllables": [
      "á",
      "gui",
      "la"
    ],
    "artKey": "aguila"
  },
  {
    "id": "alce",
    "word": "alce",
    "syllables": [
      "al",
      "ce"
    ],
    "artKey": "alce"
  },
  {
    "id": "elfo",
    "word": "elfo",
    "syllables": [
      "el",
      "fo"
    ],
    "artKey": "elfo"
  },
  {
    "id": "esponja",
    "word": "esponja",
    "syllables": [
      "es",
      "pon",
      "ja"
    ],
    "artKey": "esponja"
  },
  {
    "id": "enchufe",
    "word": "enchufe",
    "syllables": [
      "en",
      "chu",
      "fe"
    ],
    "artKey": "enchufe"
  },
  {
    "id": "unguento",
    "word": "ungüento",
    "syllables": [
      "un",
      "güen",
      "to"
    ],
    "artKey": "unguento"
  },
  {
    "id": "plaza",
    "word": "plaza",
    "syllables": [
      "pla",
      "za"
    ],
    "artKey": "plaza"
  },
  {
    "id": "plegable",
    "word": "plegable",
    "syllables": [
      "ple",
      "ga",
      "ble"
    ],
    "artKey": "plegable"
  },
  {
    "id": "plisado",
    "word": "plisado",
    "syllables": [
      "pli",
      "sa",
      "do"
    ],
    "artKey": "plisado"
  },
  {
    "id": "aplicador",
    "word": "aplicador",
    "syllables": [
      "a",
      "pli",
      "ca",
      "dor"
    ],
    "artKey": "aplicador"
  },
  {
    "id": "plomo",
    "word": "plomo",
    "syllables": [
      "plo",
      "mo"
    ],
    "artKey": "plomo"
  },
  {
    "id": "plumero",
    "word": "plumero",
    "syllables": [
      "plu",
      "me",
      "ro"
    ],
    "artKey": "plumero"
  },
  {
    "id": "trebol",
    "word": "trébol",
    "syllables": [
      "tré",
      "bol"
    ],
    "artKey": "trebol"
  },
  {
    "id": "trineo",
    "word": "trineo",
    "syllables": [
      "tri",
      "ne",
      "o"
    ],
    "artKey": "trineo"
  },
  {
    "id": "trofeo_vocab",
    "word": "trofeo",
    "syllables": [
      "tro",
      "fe",
      "o"
    ],
    "artKey": "trofeo_vocab"
  },
  {
    "id": "trufa",
    "word": "trufa",
    "syllables": [
      "tru",
      "fa"
    ],
    "artKey": "trufa"
  },
  {
    "id": "brasa",
    "word": "brasa",
    "syllables": [
      "bra",
      "sa"
    ],
    "artKey": "brasa"
  },
  {
    "id": "brecha",
    "word": "brecha",
    "syllables": [
      "bre",
      "cha"
    ],
    "artKey": "brecha"
  },
  {
    "id": "broma",
    "word": "broma",
    "syllables": [
      "bro",
      "ma"
    ],
    "artKey": "broma"
  },
  {
    "id": "bruma",
    "word": "bruma",
    "syllables": [
      "bru",
      "ma"
    ],
    "artKey": "bruma"
  },
  {
    "id": "oral_ballena",
    "word": "ballena",
    "syllables": [
      "ba",
      "lle",
      "na"
    ],
    "artKey": "ballena"
  },
  {
    "id": "oral_buho",
    "word": "búho",
    "syllables": [
      "bú",
      "ho"
    ],
    "artKey": "buho"
  },
  {
    "id": "oral_delfin",
    "word": "delfín",
    "syllables": [
      "del",
      "fín"
    ],
    "artKey": "delfin"
  },
  {
    "id": "oral_dino",
    "word": "dinosaurio",
    "syllables": [
      "di",
      "no",
      "sau",
      "rio"
    ],
    "artKey": "dino"
  },
  {
    "id": "oral_iguana",
    "word": "iguana",
    "syllables": [
      "i",
      "gua",
      "na"
    ],
    "artKey": "iguana"
  },
  {
    "id": "oral_koala",
    "word": "koala",
    "syllables": [
      "ko",
      "a",
      "la"
    ],
    "artKey": "koala"
  },
  {
    "id": "oral_leon",
    "word": "león",
    "syllables": [
      "le",
      "ón"
    ],
    "artKey": "leon"
  },
  {
    "id": "oral_nandu",
    "word": "ñandú",
    "syllables": [
      "ñan",
      "dú"
    ],
    "artKey": "nandu"
  },
  {
    "id": "oral_perro",
    "word": "perro",
    "syllables": [
      "pe",
      "rro"
    ],
    "artKey": "perro"
  },
  {
    "id": "oral_pollo",
    "word": "pollo",
    "syllables": [
      "po",
      "llo"
    ],
    "artKey": "pollo"
  },
  {
    "id": "oral_raton",
    "word": "ratón",
    "syllables": [
      "ra",
      "tón"
    ],
    "artKey": "raton"
  },
  {
    "id": "oral_serpiente",
    "word": "serpiente",
    "syllables": [
      "ser",
      "pien",
      "te"
    ],
    "artKey": "serpiente"
  },
  {
    "id": "oral_tigre",
    "word": "tigre",
    "syllables": [
      "ti",
      "gre"
    ],
    "artKey": "tigre"
  },
  {
    "id": "oral_churro",
    "word": "churro",
    "syllables": [
      "chu",
      "rro"
    ],
    "artKey": "churro"
  },
  {
    "id": "oral_cumple",
    "word": "cumple",
    "syllables": [
      "cum",
      "ple"
    ],
    "artKey": "cumple"
  },
  {
    "id": "oral_ensalada",
    "word": "ensalada",
    "syllables": [
      "en",
      "sa",
      "la",
      "da"
    ],
    "artKey": "ensalada"
  },
  {
    "id": "oral_helado",
    "word": "helado",
    "syllables": [
      "he",
      "la",
      "do"
    ],
    "artKey": "helado"
  },
  {
    "id": "oral_jengibre",
    "word": "jengibre",
    "syllables": [
      "jen",
      "gi",
      "bre"
    ],
    "artKey": "jengibre"
  },
  {
    "id": "oral_limon",
    "word": "limón",
    "syllables": [
      "li",
      "món"
    ],
    "artKey": "limon"
  },
  {
    "id": "oral_melon",
    "word": "melón",
    "syllables": [
      "me",
      "lón"
    ],
    "artKey": "melon"
  },
  {
    "id": "oral_miel",
    "word": "miel",
    "syllables": [
      "miel"
    ],
    "artKey": "miel"
  },
  {
    "id": "oral_naranja",
    "word": "naranja",
    "syllables": [
      "na",
      "ran",
      "ja"
    ],
    "artKey": "naranja"
  },
  {
    "id": "oral_estrella",
    "word": "estrella",
    "syllables": [
      "es",
      "tre",
      "lla"
    ],
    "artKey": "estrella"
  },
  {
    "id": "oral_flor",
    "word": "flor",
    "syllables": [
      "flor"
    ],
    "artKey": "flor"
  },
  {
    "id": "oral_fuego",
    "word": "fuego",
    "syllables": [
      "fue",
      "go"
    ],
    "artKey": "fuego"
  },
  {
    "id": "oral_sol",
    "word": "sol",
    "syllables": [
      "sol"
    ],
    "artKey": "sol"
  },
  {
    "id": "oral_tulipan",
    "word": "tulipán",
    "syllables": [
      "tu",
      "li",
      "pán"
    ],
    "artKey": "tulipan"
  },
  {
    "id": "oral_volcan",
    "word": "volcán",
    "syllables": [
      "vol",
      "cán"
    ],
    "artKey": "volcan"
  },
  {
    "id": "oral_brazo",
    "word": "brazo",
    "syllables": [
      "bra",
      "zo"
    ],
    "artKey": "brazo"
  },
  {
    "id": "oral_chef",
    "word": "chef",
    "syllables": [
      "chef"
    ],
    "artKey": "chef"
  },
  {
    "id": "oral_feria",
    "word": "feria",
    "syllables": [
      "fe",
      "ria"
    ],
    "artKey": "feria"
  },
  {
    "id": "oral_bici",
    "word": "bici",
    "syllables": [
      "bi",
      "ci"
    ],
    "artKey": "bici"
  },
  {
    "id": "oral_tren",
    "word": "tren",
    "syllables": [
      "tren"
    ],
    "artKey": "tren"
  },
  {
    "id": "oral_vuelo",
    "word": "vuelo",
    "syllables": [
      "vue",
      "lo"
    ],
    "artKey": "vuelo"
  },
  {
    "id": "oral_almohada",
    "word": "almohada",
    "syllables": [
      "al",
      "mo",
      "ha",
      "da"
    ],
    "artKey": "almohada"
  },
  {
    "id": "oral_brillo",
    "word": "brillo",
    "syllables": [
      "bri",
      "llo"
    ],
    "artKey": "brillo"
  },
  {
    "id": "oral_fiesta",
    "word": "fiesta",
    "syllables": [
      "fies",
      "ta"
    ],
    "artKey": "fiesta"
  },
  {
    "id": "oral_globo",
    "word": "globo",
    "syllables": [
      "glo",
      "bo"
    ],
    "artKey": "globo"
  },
  {
    "id": "oral_guitarra",
    "word": "guitarra",
    "syllables": [
      "gui",
      "ta",
      "rra"
    ],
    "artKey": "guitarra"
  },
  {
    "id": "oral_jarra",
    "word": "jarra",
    "syllables": [
      "ja",
      "rra"
    ],
    "artKey": "jarra"
  },
  {
    "id": "oral_joya",
    "word": "joya",
    "syllables": [
      "jo",
      "ya"
    ],
    "artKey": "joya"
  },
  {
    "id": "oral_lapiz",
    "word": "lápiz",
    "syllables": [
      "lá",
      "piz"
    ],
    "artKey": "lapiz"
  },
  {
    "id": "oral_libro",
    "word": "libro",
    "syllables": [
      "li",
      "bro"
    ],
    "artKey": "libro"
  },
  {
    "id": "oral_pliego",
    "word": "pliego",
    "syllables": [
      "plie",
      "go"
    ],
    "artKey": "pliego"
  },
  {
    "id": "oral_puerta",
    "word": "puerta",
    "syllables": [
      "puer",
      "ta"
    ],
    "artKey": "puerta"
  },
  {
    "id": "oral_quince",
    "word": "quince",
    "syllables": [
      "quin",
      "ce"
    ],
    "artKey": "quince"
  },
  {
    "id": "oral_reloj",
    "word": "reloj",
    "syllables": [
      "re",
      "loj"
    ],
    "artKey": "reloj"
  },
  {
    "id": "oral_rueda",
    "word": "rueda",
    "syllables": [
      "rue",
      "da"
    ],
    "artKey": "rueda"
  },
  {
    "id": "oral_silla",
    "word": "silla",
    "syllables": [
      "si",
      "lla"
    ],
    "artKey": "silla"
  },
  {
    "id": "oral_sueter",
    "word": "suéter",
    "syllables": [
      "sué",
      "ter"
    ],
    "artKey": "sueter"
  },
  {
    "id": "oral_taza",
    "word": "taza",
    "syllables": [
      "ta",
      "za"
    ],
    "artKey": "taza"
  },
  {
    "id": "oral_trompo",
    "word": "trompo",
    "syllables": [
      "trom",
      "po"
    ],
    "artKey": "trompo"
  },
  {
    "id": "oral_truco",
    "word": "truco",
    "syllables": [
      "tru",
      "co"
    ],
    "artKey": "truco"
  },
  {
    "id": "oral_violin",
    "word": "violín",
    "syllables": [
      "vio",
      "lín"
    ],
    "artKey": "violin"
  },
  {
    "id": "oral_xilofono",
    "word": "xilófono",
    "syllables": [
      "xi",
      "ló",
      "fo",
      "no"
    ],
    "artKey": "xilofono"
  },
  {
    "id": "oral_yoyo",
    "word": "yoyo",
    "syllables": [
      "yo",
      "yo"
    ],
    "artKey": "yoyo"
  },
  {
    "id": "oral_zapato",
    "word": "zapato",
    "syllables": [
      "za",
      "pa",
      "to"
    ],
    "artKey": "zapato"
  },
  {
    "id": "pupila",
    "word": "pupila",
    "syllables": [
      "pu",
      "pi",
      "la"
    ],
    "artKey": "pupila"
  },
  {
    "id": "puno_vocab",
    "word": "puño",
    "syllables": [
      "pu",
      "ño"
    ],
    "artKey": "puno_vocab"
  },
  {
    "id": "nuca",
    "word": "nuca",
    "syllables": [
      "nu",
      "ca"
    ],
    "artKey": "nuca"
  },
  {
    "id": "numero_vocab",
    "word": "número",
    "syllables": [
      "nú",
      "me",
      "ro"
    ],
    "artKey": "numero_vocab"
  },
  {
    "id": "fila",
    "word": "fila",
    "syllables": [
      "fi",
      "la"
    ],
    "artKey": "fila"
  },
  {
    "id": "figura",
    "word": "figura",
    "syllables": [
      "fi",
      "gu",
      "ra"
    ],
    "artKey": "figura"
  },
  {
    "id": "fuga",
    "word": "fuga",
    "syllables": [
      "fu",
      "ga"
    ],
    "artKey": "fuga"
  },
  {
    "id": "fusible",
    "word": "fusible",
    "syllables": [
      "fu",
      "si",
      "ble"
    ],
    "artKey": "fusible"
  },
  {
    "id": "video_vocab",
    "word": "video",
    "syllables": [
      "vi",
      "de",
      "o"
    ],
    "artKey": "video_vocab"
  },
  {
    "id": "viruta",
    "word": "viruta",
    "syllables": [
      "vi",
      "ru",
      "ta"
    ],
    "artKey": "viruta"
  },
  {
    "id": "vocales",
    "word": "vocales",
    "syllables": [
      "vo",
      "ca",
      "les"
    ],
    "artKey": "vocales"
  },
  {
    "id": "volante",
    "word": "volante",
    "syllables": [
      "vo",
      "lan",
      "te"
    ],
    "artKey": "volante"
  },
  {
    "id": "coche",
    "word": "coche",
    "syllables": [
      "co",
      "che"
    ],
    "artKey": "coche"
  },
  {
    "id": "broche",
    "word": "broche",
    "syllables": [
      "bro",
      "che"
    ],
    "artKey": "broche"
  },
  {
    "id": "paquete",
    "word": "paquete",
    "syllables": [
      "pa",
      "que",
      "te"
    ],
    "artKey": "paquete"
  },
  {
    "id": "raqueta",
    "word": "raqueta",
    "syllables": [
      "ra",
      "que",
      "ta"
    ],
    "artKey": "raqueta"
  },
  {
    "id": "chaqueta",
    "word": "chaqueta",
    "syllables": [
      "cha",
      "que",
      "ta"
    ],
    "artKey": "chaqueta"
  },
  {
    "id": "mosquito",
    "word": "mosquito",
    "syllables": [
      "mos",
      "qui",
      "to"
    ],
    "artKey": "mosquito"
  },
  {
    "id": "esquina",
    "word": "esquina",
    "syllables": [
      "es",
      "qui",
      "na"
    ],
    "artKey": "esquina"
  },
  {
    "id": "maquina",
    "word": "máquina",
    "syllables": [
      "má",
      "qui",
      "na"
    ],
    "artKey": "maquina"
  },
  {
    "id": "aguja",
    "word": "aguja",
    "syllables": [
      "a",
      "gu",
      "ja"
    ],
    "artKey": "aguja"
  },
  {
    "id": "laguna",
    "word": "laguna",
    "syllables": [
      "la",
      "gu",
      "na"
    ],
    "artKey": "laguna"
  },
  {
    "id": "higuera",
    "word": "higuera",
    "syllables": [
      "hi",
      "gue",
      "ra"
    ],
    "artKey": "higuera"
  },
  {
    "id": "hoguera",
    "word": "hoguera",
    "syllables": [
      "ho",
      "gue",
      "ra"
    ],
    "artKey": "hoguera"
  },
  {
    "id": "alga",
    "word": "alga",
    "syllables": [
      "al",
      "ga"
    ],
    "artKey": "alga"
  },
  {
    "id": "escalera",
    "word": "escalera",
    "syllables": [
      "es",
      "ca",
      "le",
      "ra"
    ],
    "artKey": "escalera"
  },
  {
    "id": "escudo",
    "word": "escudo",
    "syllables": [
      "es",
      "cu",
      "do"
    ],
    "artKey": "escudo"
  },
  {
    "id": "escoba",
    "word": "escoba",
    "syllables": [
      "es",
      "co",
      "ba"
    ],
    "artKey": "escoba"
  },
  {
    "id": "envase",
    "word": "envase",
    "syllables": [
      "en",
      "va",
      "se"
    ],
    "artKey": "envase"
  },
  {
    "id": "enfermera",
    "word": "enfermera",
    "syllables": [
      "en",
      "fer",
      "me",
      "ra"
    ],
    "artKey": "enfermera"
  },
  {
    "id": "trece",
    "word": "trece",
    "syllables": [
      "tre",
      "ce"
    ],
    "artKey": "trece"
  },
  {
    "id": "triciclo",
    "word": "triciclo",
    "syllables": [
      "tri",
      "ci",
      "clo"
    ],
    "artKey": "triciclo"
  },
  {
    "id": "trozo",
    "word": "trozo",
    "syllables": [
      "tro",
      "zo"
    ],
    "artKey": "trozo"
  },
  {
    "id": "brazalete",
    "word": "brazalete",
    "syllables": [
      "bra",
      "za",
      "le",
      "te"
    ],
    "artKey": "brazalete"
  },
  {
    "id": "abrigo",
    "word": "abrigo",
    "syllables": [
      "a",
      "bri",
      "go"
    ],
    "artKey": "abrigo"
  },
  {
    "id": "bruja",
    "word": "bruja",
    "syllables": [
      "bru",
      "ja"
    ],
    "artKey": "bruja"
  },
  {
    "id": "mopa",
    "word": "mopa",
    "syllables": [
      "mo",
      "pa"
    ],
    "artKey": "mopa"
  },
  {
    "id": "mole",
    "word": "mole",
    "syllables": [
      "mo",
      "le"
    ],
    "artKey": "mole"
  },
  {
    "id": "mota",
    "word": "mota",
    "syllables": [
      "mo",
      "ta"
    ],
    "artKey": "mota"
  },
  {
    "id": "pesa",
    "word": "pesa",
    "syllables": [
      "pe",
      "sa"
    ],
    "artKey": "pesa"
  },
  {
    "id": "pomada",
    "word": "pomada",
    "syllables": [
      "po",
      "ma",
      "da"
    ],
    "artKey": "pomada"
  },
  {
    "id": "púa",
    "word": "púa",
    "syllables": [
      "pú",
      "a"
    ],
    "artKey": "púa"
  },
  {
    "id": "pupitre",
    "word": "pupitre",
    "syllables": [
      "pu",
      "pi",
      "tre"
    ],
    "artKey": "pupitre"
  },
  {
    "id": "pupusa",
    "word": "pupusa",
    "syllables": [
      "pu",
      "pu",
      "sa"
    ],
    "artKey": "pupusa"
  },
  {
    "id": "palapa",
    "word": "palapa",
    "syllables": [
      "pa",
      "la",
      "pa"
    ],
    "artKey": "palapa"
  },
  {
    "id": "pata",
    "word": "pata",
    "syllables": [
      "pa",
      "ta"
    ],
    "artKey": "pata"
  },
  {
    "id": "pito",
    "word": "pito",
    "syllables": [
      "pi",
      "to"
    ],
    "artKey": "pito"
  },
  {
    "id": "pote",
    "word": "pote",
    "syllables": [
      "po",
      "te"
    ],
    "artKey": "pote"
  },
  {
    "id": "paso",
    "word": "paso",
    "syllables": [
      "pa",
      "so"
    ],
    "artKey": "paso"
  },
  {
    "id": "soga",
    "word": "soga",
    "syllables": [
      "so",
      "ga"
    ],
    "artKey": "soga"
  },
  {
    "id": "sofá",
    "word": "sofá",
    "syllables": [
      "so",
      "fá"
    ],
    "artKey": "sofá"
  },
  {
    "id": "sótano",
    "word": "sótano",
    "syllables": [
      "só",
      "ta",
      "no"
    ],
    "artKey": "sótano"
  },
  {
    "id": "sábana",
    "word": "sábana",
    "syllables": [
      "sá",
      "ba",
      "na"
    ],
    "artKey": "sábana"
  },
  {
    "id": "lado",
    "word": "lado",
    "syllables": [
      "la",
      "do"
    ],
    "artKey": "lado"
  },
  {
    "id": "limonero",
    "word": "limonero",
    "syllables": [
      "li",
      "mo",
      "ne",
      "ro"
    ],
    "artKey": "limonero"
  },
  {
    "id": "limusina",
    "word": "limusina",
    "syllables": [
      "li",
      "mu",
      "si",
      "na"
    ],
    "artKey": "limusina"
  },
  {
    "id": "litera",
    "word": "litera",
    "syllables": [
      "li",
      "te",
      "ra"
    ],
    "artKey": "litera"
  },
  {
    "id": "loto",
    "word": "loto",
    "syllables": [
      "lo",
      "to"
    ],
    "artKey": "loto"
  },
  {
    "id": "lona",
    "word": "lona",
    "syllables": [
      "lo",
      "na"
    ],
    "artKey": "lona"
  },
  {
    "id": "tapa_olla",
    "word": "tapadera",
    "syllables": [
      "ta",
      "pa",
      "de",
      "ra"
    ],
    "artKey": "tapa_olla"
  },
  {
    "id": "tejado",
    "word": "tejado",
    "syllables": [
      "te",
      "ja",
      "do"
    ],
    "artKey": "tejado"
  },
  {
    "id": "tejido",
    "word": "tejido",
    "syllables": [
      "te",
      "ji",
      "do"
    ],
    "artKey": "tejido"
  },
  {
    "id": "toma",
    "word": "toma",
    "syllables": [
      "to",
      "ma"
    ],
    "artKey": "toma"
  },
  {
    "id": "nata",
    "word": "nata",
    "syllables": [
      "na",
      "ta"
    ],
    "artKey": "nata"
  },
  {
    "id": "nada",
    "word": "nada",
    "syllables": [
      "na",
      "da"
    ],
    "artKey": "nada"
  },
  {
    "id": "novato",
    "word": "novato",
    "syllables": [
      "no",
      "va",
      "to"
    ],
    "artKey": "novato"
  },
  {
    "id": "dínamo",
    "word": "dínamo",
    "syllables": [
      "dí",
      "na",
      "mo"
    ],
    "artKey": "dínamo"
  },
  {
    "id": "dorado",
    "word": "dorado",
    "syllables": [
      "do",
      "ra",
      "do"
    ],
    "artKey": "dorado"
  },
  {
    "id": "duque",
    "word": "duque",
    "syllables": [
      "du",
      "que"
    ],
    "artKey": "duque"
  },
  {
    "id": "duquesa",
    "word": "duquesa",
    "syllables": [
      "du",
      "que",
      "sa"
    ],
    "artKey": "duquesa"
  },
  {
    "id": "fábula",
    "word": "fábula",
    "syllables": [
      "fá",
      "bu",
      "la"
    ],
    "artKey": "fábula"
  },
  {
    "id": "faro_luz",
    "word": "farola",
    "syllables": [
      "fa",
      "ro",
      "la"
    ],
    "artKey": "faro_luz"
  },
  {
    "id": "fosa",
    "word": "fosa",
    "syllables": [
      "fo",
      "sa"
    ],
    "artKey": "fosa"
  },
  {
    "id": "futuro",
    "word": "futuro",
    "syllables": [
      "fu",
      "tu",
      "ro"
    ],
    "artKey": "futuro"
  },
  {
    "id": "babero",
    "word": "babero",
    "syllables": [
      "ba",
      "be",
      "ro"
    ],
    "artKey": "babero"
  },
  {
    "id": "babosa",
    "word": "babosa",
    "syllables": [
      "ba",
      "bo",
      "sa"
    ],
    "artKey": "babosa"
  },
  {
    "id": "bacalao",
    "word": "bacalao",
    "syllables": [
      "ba",
      "ca",
      "la",
      "o"
    ],
    "artKey": "bacalao"
  },
  {
    "id": "balada",
    "word": "balada",
    "syllables": [
      "ba",
      "la",
      "da"
    ],
    "artKey": "balada"
  },
  {
    "id": "baraja",
    "word": "baraja",
    "syllables": [
      "ba",
      "ra",
      "ja"
    ],
    "artKey": "baraja"
  },
  {
    "id": "batuta",
    "word": "batuta",
    "syllables": [
      "ba",
      "tu",
      "ta"
    ],
    "artKey": "batuta"
  },
  {
    "id": "batea",
    "word": "batea",
    "syllables": [
      "ba",
      "te",
      "a"
    ],
    "artKey": "batea"
  },
  {
    "id": "batido",
    "word": "batido",
    "syllables": [
      "ba",
      "ti",
      "do"
    ],
    "artKey": "batido"
  },
  {
    "id": "bebida",
    "word": "bebida",
    "syllables": [
      "be",
      "bi",
      "da"
    ],
    "artKey": "bebida"
  },
  {
    "id": "beso",
    "word": "beso",
    "syllables": [
      "be",
      "so"
    ],
    "artKey": "beso"
  },
  {
    "id": "bípedo",
    "word": "bípedo",
    "syllables": [
      "bí",
      "pe",
      "do"
    ],
    "artKey": "bípedo"
  },
  {
    "id": "bobina",
    "word": "bobina",
    "syllables": [
      "bo",
      "bi",
      "na"
    ],
    "artKey": "bobina"
  },
  {
    "id": "bodega",
    "word": "bodega",
    "syllables": [
      "bo",
      "de",
      "ga"
    ],
    "artKey": "bodega"
  },
  {
    "id": "bolero",
    "word": "bolero",
    "syllables": [
      "bo",
      "le",
      "ro"
    ],
    "artKey": "bolero"
  },
  {
    "id": "bóveda",
    "word": "bóveda",
    "syllables": [
      "bó",
      "ve",
      "da"
    ],
    "artKey": "bóveda"
  },
  {
    "id": "búfalo",
    "word": "búfalo",
    "syllables": [
      "bú",
      "fa",
      "lo"
    ],
    "artKey": "búfalo"
  },
  {
    "id": "bule",
    "word": "bule",
    "syllables": [
      "bu",
      "le"
    ],
    "artKey": "bule"
  },
  {
    "id": "buró",
    "word": "buró",
    "syllables": [
      "bu",
      "ró"
    ],
    "artKey": "buró"
  },
  {
    "id": "vacuna",
    "word": "vacuna",
    "syllables": [
      "va",
      "cu",
      "na"
    ],
    "artKey": "vacuna"
  },
  {
    "id": "valija",
    "word": "valija",
    "syllables": [
      "va",
      "li",
      "ja"
    ],
    "artKey": "valija"
  },
  {
    "id": "varita",
    "word": "varita",
    "syllables": [
      "va",
      "ri",
      "ta"
    ],
    "artKey": "varita"
  },
  {
    "id": "vega",
    "word": "vega",
    "syllables": [
      "ve",
      "ga"
    ],
    "artKey": "vega"
  },
  {
    "id": "velada",
    "word": "velada",
    "syllables": [
      "ve",
      "la",
      "da"
    ],
    "artKey": "velada"
  },
  {
    "id": "velero",
    "word": "velero",
    "syllables": [
      "ve",
      "le",
      "ro"
    ],
    "artKey": "velero"
  },
  {
    "id": "vena",
    "word": "vena",
    "syllables": [
      "ve",
      "na"
    ],
    "artKey": "vena"
  },
  {
    "id": "verano",
    "word": "verano",
    "syllables": [
      "ve",
      "ra",
      "no"
    ],
    "artKey": "verano"
  },
  {
    "id": "vinilo",
    "word": "vinilo",
    "syllables": [
      "vi",
      "ni",
      "lo"
    ],
    "artKey": "vinilo"
  },
  {
    "id": "visera",
    "word": "visera",
    "syllables": [
      "vi",
      "se",
      "ra"
    ],
    "artKey": "visera"
  },
  {
    "id": "voluta",
    "word": "voluta",
    "syllables": [
      "vo",
      "lu",
      "ta"
    ],
    "artKey": "voluta"
  },
  {
    "id": "rábano",
    "word": "rábano",
    "syllables": [
      "rá",
      "ba",
      "no"
    ],
    "artKey": "rábano"
  },
  {
    "id": "ráfaga",
    "word": "ráfaga",
    "syllables": [
      "rá",
      "fa",
      "ga"
    ],
    "artKey": "ráfaga"
  },
  {
    "id": "rápido",
    "word": "rápido",
    "syllables": [
      "rá",
      "pi",
      "do"
    ],
    "artKey": "rápido"
  },
  {
    "id": "recado",
    "word": "recado",
    "syllables": [
      "re",
      "ca",
      "do"
    ],
    "artKey": "recado"
  },
  {
    "id": "regadera",
    "word": "regadera",
    "syllables": [
      "re",
      "ga",
      "de",
      "ra"
    ],
    "artKey": "regadera"
  },
  {
    "id": "regata",
    "word": "regata",
    "syllables": [
      "re",
      "ga",
      "ta"
    ],
    "artKey": "regata"
  },
  {
    "id": "relato",
    "word": "relato",
    "syllables": [
      "re",
      "la",
      "to"
    ],
    "artKey": "relato"
  },
  {
    "id": "resina",
    "word": "resina",
    "syllables": [
      "re",
      "si",
      "na"
    ],
    "artKey": "resina"
  },
  {
    "id": "retina",
    "word": "retina",
    "syllables": [
      "re",
      "ti",
      "na"
    ],
    "artKey": "retina"
  },
  {
    "id": "ribete",
    "word": "ribete",
    "syllables": [
      "ri",
      "be",
      "te"
    ],
    "artKey": "ribete"
  },
  {
    "id": "ropero",
    "word": "ropero",
    "syllables": [
      "ro",
      "pe",
      "ro"
    ],
    "artKey": "ropero"
  },
  {
    "id": "roto",
    "word": "roto",
    "syllables": [
      "ro",
      "to"
    ],
    "artKey": "roto"
  },
  {
    "id": "rotula",
    "word": "rótula",
    "syllables": [
      "ró",
      "tu",
      "la"
    ],
    "artKey": "rotula"
  },
  {
    "id": "rubí",
    "word": "rubí",
    "syllables": [
      "ru",
      "bí"
    ],
    "artKey": "rubí"
  },
  {
    "id": "ruda",
    "word": "ruda",
    "syllables": [
      "ru",
      "da"
    ],
    "artKey": "ruda"
  },
  {
    "id": "jabato",
    "word": "jabato",
    "syllables": [
      "ja",
      "ba",
      "to"
    ],
    "artKey": "jabato"
  },
  {
    "id": "jalea",
    "word": "jalea",
    "syllables": [
      "ja",
      "le",
      "a"
    ],
    "artKey": "jalea"
  },
  {
    "id": "jalapeño",
    "word": "jalapeño",
    "syllables": [
      "ja",
      "la",
      "pe",
      "ño"
    ],
    "artKey": "jalapeño"
  },
  {
    "id": "jarabe",
    "word": "jarabe",
    "syllables": [
      "ja",
      "ra",
      "be"
    ],
    "artKey": "jarabe"
  },
  {
    "id": "jarana",
    "word": "jarana",
    "syllables": [
      "ja",
      "ra",
      "na"
    ],
    "artKey": "jarana"
  },
  {
    "id": "jinete",
    "word": "jinete",
    "syllables": [
      "ji",
      "ne",
      "te"
    ],
    "artKey": "jinete"
  },
  {
    "id": "joropo",
    "word": "joropo",
    "syllables": [
      "jo",
      "ro",
      "po"
    ],
    "artKey": "joropo"
  },
  {
    "id": "juguetería",
    "word": "juguetería",
    "syllables": [
      "ju",
      "gue",
      "te",
      "rí",
      "a"
    ],
    "artKey": "juguetería"
  },
  {
    "id": "ñame",
    "word": "ñame",
    "syllables": [
      "ña",
      "me"
    ],
    "artKey": "ñame"
  },
  {
    "id": "añejo",
    "word": "añejo",
    "syllables": [
      "a",
      "ñe",
      "jo"
    ],
    "artKey": "añejo"
  },
  {
    "id": "paño",
    "word": "paño",
    "syllables": [
      "pa",
      "ño"
    ],
    "artKey": "paño"
  },
  {
    "id": "chalina",
    "word": "chalina",
    "syllables": [
      "cha",
      "li",
      "na"
    ],
    "artKey": "chalina"
  },
  {
    "id": "chamaco",
    "word": "chamaco",
    "syllables": [
      "cha",
      "ma",
      "co"
    ],
    "artKey": "chamaco"
  },
  {
    "id": "cheque",
    "word": "cheque",
    "syllables": [
      "che",
      "que"
    ],
    "artKey": "cheque"
  },
  {
    "id": "chico",
    "word": "chico",
    "syllables": [
      "chi",
      "co"
    ],
    "artKey": "chico"
  },
  {
    "id": "chilaca",
    "word": "chilaca",
    "syllables": [
      "chi",
      "la",
      "ca"
    ],
    "artKey": "chilaca"
  },
  {
    "id": "chivo",
    "word": "chivo",
    "syllables": [
      "chi",
      "vo"
    ],
    "artKey": "chivo"
  },
  {
    "id": "cabaña",
    "word": "cabaña",
    "syllables": [
      "ca",
      "ba",
      "ña"
    ],
    "artKey": "cabaña"
  },
  {
    "id": "cacao",
    "word": "cacao",
    "syllables": [
      "ca",
      "ca",
      "o"
    ],
    "artKey": "cacao"
  },
  {
    "id": "canaleta",
    "word": "canaleta",
    "syllables": [
      "ca",
      "na",
      "le",
      "ta"
    ],
    "artKey": "canaleta"
  },
  {
    "id": "canela",
    "word": "canela",
    "syllables": [
      "ca",
      "ne",
      "la"
    ],
    "artKey": "canela"
  },
  {
    "id": "canoa",
    "word": "canoa",
    "syllables": [
      "ca",
      "no",
      "a"
    ],
    "artKey": "canoa"
  },
  {
    "id": "capote",
    "word": "capote",
    "syllables": [
      "ca",
      "po",
      "te"
    ],
    "artKey": "capote"
  },
  {
    "id": "careta",
    "word": "careta",
    "syllables": [
      "ca",
      "re",
      "ta"
    ],
    "artKey": "careta"
  },
  {
    "id": "casaca",
    "word": "casaca",
    "syllables": [
      "ca",
      "sa",
      "ca"
    ],
    "artKey": "casaca"
  },
  {
    "id": "caseta",
    "word": "caseta",
    "syllables": [
      "ca",
      "se",
      "ta"
    ],
    "artKey": "caseta"
  },
  {
    "id": "catalejo",
    "word": "catalejo",
    "syllables": [
      "ca",
      "ta",
      "le",
      "jo"
    ],
    "artKey": "catalejo"
  },
  {
    "id": "cocada",
    "word": "cocada",
    "syllables": [
      "co",
      "ca",
      "da"
    ],
    "artKey": "cocada"
  },
  {
    "id": "colada",
    "word": "colada",
    "syllables": [
      "co",
      "la",
      "da"
    ],
    "artKey": "colada"
  },
  {
    "id": "colina",
    "word": "colina",
    "syllables": [
      "co",
      "li",
      "na"
    ],
    "artKey": "colina"
  },
  {
    "id": "comino",
    "word": "comino",
    "syllables": [
      "co",
      "mi",
      "no"
    ],
    "artKey": "comino"
  },
  {
    "id": "cono",
    "word": "cono",
    "syllables": [
      "co",
      "no"
    ],
    "artKey": "cono"
  },
  {
    "id": "cosido",
    "word": "cosido",
    "syllables": [
      "co",
      "si",
      "do"
    ],
    "artKey": "cosido"
  },
  {
    "id": "cubeta",
    "word": "cubeta",
    "syllables": [
      "cu",
      "be",
      "ta"
    ],
    "artKey": "cubeta"
  },
  {
    "id": "cuco",
    "word": "cuco",
    "syllables": [
      "cu",
      "co"
    ],
    "artKey": "cuco"
  },
  {
    "id": "cúpula",
    "word": "cúpula",
    "syllables": [
      "cú",
      "pu",
      "la"
    ],
    "artKey": "cúpula"
  },
  {
    "id": "curita",
    "word": "curita",
    "syllables": [
      "cu",
      "ri",
      "ta"
    ],
    "artKey": "curita"
  },
  {
    "id": "quesera",
    "word": "quesera",
    "syllables": [
      "que",
      "se",
      "ra"
    ],
    "artKey": "quesera"
  },
  {
    "id": "quínoa",
    "word": "quínoa",
    "syllables": [
      "quí",
      "no",
      "a"
    ],
    "artKey": "quínoa"
  },
  {
    "id": "gajo",
    "word": "gajo",
    "syllables": [
      "ga",
      "jo"
    ],
    "artKey": "gajo"
  },
  {
    "id": "galope",
    "word": "galope",
    "syllables": [
      "ga",
      "lo",
      "pe"
    ],
    "artKey": "galope"
  },
  {
    "id": "ganado",
    "word": "ganado",
    "syllables": [
      "ga",
      "na",
      "do"
    ],
    "artKey": "ganado"
  },
  {
    "id": "garabato",
    "word": "garabato",
    "syllables": [
      "ga",
      "ra",
      "ba",
      "to"
    ],
    "artKey": "garabato"
  },
  {
    "id": "garaje",
    "word": "garaje",
    "syllables": [
      "ga",
      "ra",
      "je"
    ],
    "artKey": "garaje"
  },
  {
    "id": "gorila",
    "word": "gorila",
    "syllables": [
      "go",
      "ri",
      "la"
    ],
    "artKey": "gorila"
  },
  {
    "id": "gotera",
    "word": "gotera",
    "syllables": [
      "go",
      "te",
      "ra"
    ],
    "artKey": "gotera"
  },
  {
    "id": "guedeja",
    "word": "guedeja",
    "syllables": [
      "gue",
      "de",
      "ja"
    ],
    "artKey": "guedeja"
  },
  {
    "id": "guía",
    "word": "guía",
    "syllables": [
      "guí",
      "a"
    ],
    "artKey": "guía"
  },
  {
    "id": "guiñapo",
    "word": "guiñapo",
    "syllables": [
      "gui",
      "ña",
      "po"
    ],
    "artKey": "guiñapo"
  },
  {
    "id": "guiño",
    "word": "guiño",
    "syllables": [
      "gui",
      "ño"
    ],
    "artKey": "guiño"
  },
  {
    "id": "guisado",
    "word": "guisado",
    "syllables": [
      "gui",
      "sa",
      "do"
    ],
    "artKey": "guisado"
  },
  {
    "id": "alameda",
    "word": "alameda",
    "syllables": [
      "a",
      "la",
      "me",
      "da"
    ],
    "artKey": "alameda"
  },
  {
    "id": "aleta",
    "word": "aleta",
    "syllables": [
      "a",
      "le",
      "ta"
    ],
    "artKey": "aleta"
  },
  {
    "id": "aljibe",
    "word": "aljibe",
    "syllables": [
      "al",
      "ji",
      "be"
    ],
    "artKey": "aljibe"
  },
  {
    "id": "alpaca",
    "word": "alpaca",
    "syllables": [
      "al",
      "pa",
      "ca"
    ],
    "artKey": "alpaca"
  },
  {
    "id": "elmo",
    "word": "elmo",
    "syllables": [
      "el",
      "mo"
    ],
    "artKey": "elmo"
  },
  {
    "id": "esfera",
    "word": "esfera",
    "syllables": [
      "es",
      "fe",
      "ra"
    ],
    "artKey": "esfera"
  },
  {
    "id": "espada",
    "word": "espada",
    "syllables": [
      "es",
      "pa",
      "da"
    ],
    "artKey": "espada"
  },
  {
    "id": "espuma",
    "word": "espuma",
    "syllables": [
      "es",
      "pu",
      "ma"
    ],
    "artKey": "espuma"
  },
  {
    "id": "estaca",
    "word": "estaca",
    "syllables": [
      "es",
      "ta",
      "ca"
    ],
    "artKey": "estaca"
  },
  {
    "id": "estufa",
    "word": "estufa",
    "syllables": [
      "es",
      "tu",
      "fa"
    ],
    "artKey": "estufa"
  },
  {
    "id": "enano",
    "word": "enano",
    "syllables": [
      "e",
      "na",
      "no"
    ],
    "artKey": "enano"
  },
  {
    "id": "encaje",
    "word": "encaje",
    "syllables": [
      "en",
      "ca",
      "je"
    ],
    "artKey": "encaje"
  },
  {
    "id": "enfado",
    "word": "enfado",
    "syllables": [
      "en",
      "fa",
      "do"
    ],
    "artKey": "enfado"
  },
  {
    "id": "enredo",
    "word": "enredo",
    "syllables": [
      "en",
      "re",
      "do"
    ],
    "artKey": "enredo"
  },
  {
    "id": "ensena",
    "word": "enseña",
    "syllables": [
      "en",
      "se",
      "ña"
    ],
    "artKey": "ensena"
  },
  {
    "id": "entero",
    "word": "entero",
    "syllables": [
      "en",
      "te",
      "ro"
    ],
    "artKey": "entero"
  },
  {
    "id": "plano",
    "word": "plano",
    "syllables": [
      "pla",
      "no"
    ],
    "artKey": "plano"
  },
  {
    "id": "plateado",
    "word": "plateado",
    "syllables": [
      "pla",
      "te",
      "a",
      "do"
    ],
    "artKey": "plateado"
  },
  {
    "id": "plegado",
    "word": "plegado",
    "syllables": [
      "ple",
      "ga",
      "do"
    ],
    "artKey": "plegado"
  },
  {
    "id": "aplica",
    "word": "aplica",
    "syllables": [
      "a",
      "pli",
      "ca"
    ],
    "artKey": "aplica"
  },
  {
    "id": "duplica",
    "word": "duplica",
    "syllables": [
      "du",
      "pli",
      "ca"
    ],
    "artKey": "duplica"
  },
  {
    "id": "soplo",
    "word": "soplo",
    "syllables": [
      "so",
      "plo"
    ],
    "artKey": "soplo"
  },
  {
    "id": "plumaje",
    "word": "plumaje",
    "syllables": [
      "plu",
      "ma",
      "je"
    ],
    "artKey": "plumaje"
  },
  {
    "id": "traba",
    "word": "traba",
    "syllables": [
      "tra",
      "ba"
    ],
    "artKey": "traba"
  },
  {
    "id": "trama",
    "word": "trama",
    "syllables": [
      "tra",
      "ma"
    ],
    "artKey": "trama"
  },
  {
    "id": "trepa",
    "word": "trepa",
    "syllables": [
      "tre",
      "pa"
    ],
    "artKey": "trepa"
  },
  {
    "id": "trío",
    "word": "trío",
    "syllables": [
      "trí",
      "o"
    ],
    "artKey": "trío"
  },
  {
    "id": "tripa",
    "word": "tripa",
    "syllables": [
      "tri",
      "pa"
    ],
    "artKey": "tripa"
  },
  {
    "id": "trota",
    "word": "trota",
    "syllables": [
      "tro",
      "ta"
    ],
    "artKey": "trota"
  },
  {
    "id": "trusa",
    "word": "trusa",
    "syllables": [
      "tru",
      "sa"
    ],
    "artKey": "trusa"
  },
  {
    "id": "brebaje",
    "word": "brebaje",
    "syllables": [
      "bre",
      "ba",
      "je"
    ],
    "artKey": "brebaje"
  },
  {
    "id": "brida",
    "word": "brida",
    "syllables": [
      "bri",
      "da"
    ],
    "artKey": "brida"
  },
  {
    "id": "brocado",
    "word": "brocado",
    "syllables": [
      "bro",
      "ca",
      "do"
    ],
    "artKey": "brocado"
  },
  {
    "id": "brote",
    "word": "brote",
    "syllables": [
      "bro",
      "te"
    ],
    "artKey": "brote"
  },
  {
    "id": "fuego_refugio",
    "word": "refugio",
    "syllables": [
      "re",
      "fu",
      "gio"
    ],
    "artKey": "fuego_refugio"
  },
  {
    "id": "válvula",
    "word": "válvula",
    "syllables": [
      "vál",
      "vu",
      "la"
    ],
    "artKey": "válvula"
  },
  {
    "id": "abanico",
    "word": "abanico",
    "syllables": [
      "a",
      "ba",
      "ni",
      "co"
    ],
    "artKey": "abanico"
  },
  {
    "id": "abeto",
    "word": "abeto",
    "syllables": [
      "a",
      "be",
      "to"
    ],
    "artKey": "abeto"
  },
  {
    "id": "abono",
    "word": "abono",
    "syllables": [
      "a",
      "bo",
      "no"
    ],
    "artKey": "abono"
  },
  {
    "id": "adobe",
    "word": "adobe",
    "syllables": [
      "a",
      "do",
      "be"
    ],
    "artKey": "adobe"
  },
  {
    "id": "adobo",
    "word": "adobo",
    "syllables": [
      "a",
      "do",
      "bo"
    ],
    "artKey": "adobo"
  },
  {
    "id": "agave",
    "word": "agave",
    "syllables": [
      "a",
      "ga",
      "ve"
    ],
    "artKey": "agave"
  },
  {
    "id": "ajo",
    "word": "ajo",
    "syllables": [
      "a",
      "jo"
    ],
    "artKey": "ajo"
  },
  {
    "id": "amapola",
    "word": "amapola",
    "syllables": [
      "a",
      "ma",
      "po",
      "la"
    ],
    "artKey": "amapola"
  },
  {
    "id": "amasa",
    "word": "amasa",
    "syllables": [
      "a",
      "ma",
      "sa"
    ],
    "artKey": "amasa"
  },
  {
    "id": "amiga",
    "word": "amiga",
    "syllables": [
      "a",
      "mi",
      "ga"
    ],
    "artKey": "amiga"
  },
  {
    "id": "anona",
    "word": "anona",
    "syllables": [
      "a",
      "no",
      "na"
    ],
    "artKey": "anona"
  },
  {
    "id": "apaga",
    "word": "apaga",
    "syllables": [
      "a",
      "pa",
      "ga"
    ],
    "artKey": "apaga"
  },
  {
    "id": "apila",
    "word": "apila",
    "syllables": [
      "a",
      "pi",
      "la"
    ],
    "artKey": "apila"
  },
  {
    "id": "arado",
    "word": "arado",
    "syllables": [
      "a",
      "ra",
      "do"
    ],
    "artKey": "arado"
  },
  {
    "id": "aseo",
    "word": "aseo",
    "syllables": [
      "a",
      "se",
      "o"
    ],
    "artKey": "aseo"
  },
  {
    "id": "atado",
    "word": "atado",
    "syllables": [
      "a",
      "ta",
      "do"
    ],
    "artKey": "atado"
  },
  {
    "id": "ave",
    "word": "ave",
    "syllables": [
      "a",
      "ve"
    ],
    "artKey": "ave"
  },
  {
    "id": "babucha",
    "word": "babucha",
    "syllables": [
      "ba",
      "bu",
      "cha"
    ],
    "artKey": "babucha"
  },
  {
    "id": "bebedero",
    "word": "bebedero",
    "syllables": [
      "be",
      "be",
      "de",
      "ro"
    ],
    "artKey": "bebedero"
  },
  {
    "id": "botana",
    "word": "botana",
    "syllables": [
      "bo",
      "ta",
      "na"
    ],
    "artKey": "botana"
  },
  {
    "id": "botica",
    "word": "botica",
    "syllables": [
      "bo",
      "ti",
      "ca"
    ],
    "artKey": "botica"
  },
  {
    "id": "botijo",
    "word": "botijo",
    "syllables": [
      "bo",
      "ti",
      "jo"
    ],
    "artKey": "botijo"
  },
  {
    "id": "cacatua",
    "word": "cacatúa",
    "syllables": [
      "ca",
      "ca",
      "tú",
      "a"
    ],
    "artKey": "cacatua"
  },
  {
    "id": "cafetera",
    "word": "cafetera",
    "syllables": [
      "ca",
      "fe",
      "te",
      "ra"
    ],
    "artKey": "cafetera"
  },
  {
    "id": "camote",
    "word": "camote",
    "syllables": [
      "ca",
      "mo",
      "te"
    ],
    "artKey": "camote"
  },
  {
    "id": "canape",
    "word": "canapé",
    "syllables": [
      "ca",
      "na",
      "pé"
    ],
    "artKey": "canape"
  },
  {
    "id": "capibara",
    "word": "capibara",
    "syllables": [
      "ca",
      "pi",
      "ba",
      "ra"
    ],
    "artKey": "capibara"
  },
  {
    "id": "caramelo",
    "word": "caramelo",
    "syllables": [
      "ca",
      "ra",
      "me",
      "lo"
    ],
    "artKey": "caramelo"
  },
  {
    "id": "caravana",
    "word": "caravana",
    "syllables": [
      "ca",
      "ra",
      "va",
      "na"
    ],
    "artKey": "caravana"
  },
  {
    "id": "codigo",
    "word": "código",
    "syllables": [
      "có",
      "di",
      "go"
    ],
    "artKey": "codigo"
  },
  {
    "id": "comida",
    "word": "comida",
    "syllables": [
      "co",
      "mi",
      "da"
    ],
    "artKey": "comida"
  },
  {
    "id": "copete",
    "word": "copete",
    "syllables": [
      "co",
      "pe",
      "te"
    ],
    "artKey": "copete"
  },
  {
    "id": "cose",
    "word": "cose",
    "syllables": [
      "co",
      "se"
    ],
    "artKey": "cose"
  },
  {
    "id": "cucaracha",
    "word": "cucaracha",
    "syllables": [
      "cu",
      "ca",
      "ra",
      "cha"
    ],
    "artKey": "cucaracha"
  },
  {
    "id": "decora",
    "word": "decora",
    "syllables": [
      "de",
      "co",
      "ra"
    ],
    "artKey": "decora"
  },
  {
    "id": "dibuja",
    "word": "dibuja",
    "syllables": [
      "di",
      "bu",
      "ja"
    ],
    "artKey": "dibuja"
  },
  {
    "id": "eco",
    "word": "eco",
    "syllables": [
      "e",
      "co"
    ],
    "artKey": "eco"
  },
  {
    "id": "equipo",
    "word": "equipo",
    "syllables": [
      "e",
      "qui",
      "po"
    ],
    "artKey": "equipo"
  },
  {
    "id": "envio",
    "word": "envío",
    "syllables": [
      "en",
      "ví",
      "o"
    ],
    "artKey": "envio"
  },
  {
    "id": "espiga",
    "word": "espiga",
    "syllables": [
      "es",
      "pi",
      "ga"
    ],
    "artKey": "espiga"
  },
  {
    "id": "esqui",
    "word": "esquí",
    "syllables": [
      "es",
      "quí"
    ],
    "artKey": "esqui"
  },
  {
    "id": "lava",
    "word": "lava",
    "syllables": [
      "la",
      "va"
    ],
    "artKey": "lava"
  },
  {
    "id": "seca",
    "word": "seca",
    "syllables": [
      "se",
      "ca"
    ],
    "artKey": "seca"
  },
  {
    "id": "mide",
    "word": "mide",
    "syllables": [
      "mi",
      "de"
    ],
    "artKey": "mide"
  },
  {
    "id": "cava",
    "word": "cava",
    "syllables": [
      "ca",
      "va"
    ],
    "artKey": "cava"
  },
  {
    "id": "pela",
    "word": "pela",
    "syllables": [
      "pe",
      "la"
    ],
    "artKey": "pela"
  },
  {
    "id": "pide",
    "word": "pide",
    "syllables": [
      "pi",
      "de"
    ],
    "artKey": "pide"
  },
  {
    "id": "saca",
    "word": "saca",
    "syllables": [
      "sa",
      "ca"
    ],
    "artKey": "saca"
  },
  {
    "id": "suda",
    "word": "suda",
    "syllables": [
      "su",
      "da"
    ],
    "artKey": "suda"
  },
  {
    "id": "tira",
    "word": "tira",
    "syllables": [
      "ti",
      "ra"
    ],
    "artKey": "tira"
  },
  {
    "id": "toca",
    "word": "toca",
    "syllables": [
      "to",
      "ca"
    ],
    "artKey": "toca"
  },
  {
    "id": "baja",
    "word": "baja",
    "syllables": [
      "ba",
      "ja"
    ],
    "artKey": "baja"
  },
  {
    "id": "muda",
    "word": "muda",
    "syllables": [
      "mu",
      "da"
    ],
    "artKey": "muda"
  },
  {
    "id": "meta",
    "word": "meta",
    "syllables": [
      "me",
      "ta"
    ],
    "artKey": "meta"
  },
  {
    "id": "lavadora",
    "word": "lavadora",
    "syllables": [
      "la",
      "va",
      "do",
      "ra"
    ],
    "artKey": "lavadora"
  },
  {
    "id": "medica",
    "word": "médica",
    "syllables": [
      "mé",
      "di",
      "ca"
    ],
    "artKey": "medica"
  },
  {
    "id": "mimosa",
    "word": "mimosa",
    "syllables": [
      "mi",
      "mo",
      "sa"
    ],
    "artKey": "mimosa"
  },
  {
    "id": "morado",
    "word": "morado",
    "syllables": [
      "mo",
      "ra",
      "do"
    ],
    "artKey": "morado"
  },
  {
    "id": "papalote",
    "word": "papalote",
    "syllables": [
      "pa",
      "pa",
      "lo",
      "te"
    ],
    "artKey": "papalote"
  },
  {
    "id": "pepita",
    "word": "pepita",
    "syllables": [
      "pe",
      "pi",
      "ta"
    ],
    "artKey": "pepita"
  },
  {
    "id": "pijama",
    "word": "pijama",
    "syllables": [
      "pi",
      "ja",
      "ma"
    ],
    "artKey": "pijama"
  },
  {
    "id": "pirata",
    "word": "pirata",
    "syllables": [
      "pi",
      "ra",
      "ta"
    ],
    "artKey": "pirata"
  },
  {
    "id": "remada",
    "word": "remada",
    "syllables": [
      "re",
      "ma",
      "da"
    ],
    "artKey": "remada"
  },
  {
    "id": "remolino",
    "word": "remolino",
    "syllables": [
      "re",
      "mo",
      "li",
      "no"
    ],
    "artKey": "remolino"
  },
  {
    "id": "reposa",
    "word": "reposa",
    "syllables": [
      "re",
      "po",
      "sa"
    ],
    "artKey": "reposa"
  },
  {
    "id": "rótulo",
    "word": "rótulo",
    "syllables": [
      "ró",
      "tu",
      "lo"
    ],
    "artKey": "rótulo"
  },
  {
    "id": "seta",
    "word": "seta",
    "syllables": [
      "se",
      "ta"
    ],
    "artKey": "seta"
  },
  {
    "id": "sonaja",
    "word": "sonaja",
    "syllables": [
      "so",
      "na",
      "ja"
    ],
    "artKey": "sonaja"
  },
  {
    "id": "tabique",
    "word": "tabique",
    "syllables": [
      "ta",
      "bi",
      "que"
    ],
    "artKey": "tabique"
  },
  {
    "id": "tetera",
    "word": "tetera",
    "syllables": [
      "te",
      "te",
      "ra"
    ],
    "artKey": "tetera"
  },
  {
    "id": "totopo",
    "word": "totopo",
    "syllables": [
      "to",
      "to",
      "po"
    ],
    "artKey": "totopo"
  },
  {
    "id": "túnica",
    "word": "túnica",
    "syllables": [
      "tú",
      "ni",
      "ca"
    ],
    "artKey": "túnica"
  },
  {
    "id": "manada",
    "word": "manada",
    "syllables": [
      "ma",
      "na",
      "da"
    ],
    "artKey": "manada"
  },
  {
    "id": "canita_popote",
    "word": "cañita",
    "syllables": [
      "ca",
      "ñi",
      "ta"
    ],
    "artKey": "canita_popote"
  },
  {
    "id": "popote",
    "word": "popote",
    "syllables": [
      "po",
      "po",
      "te"
    ],
    "artKey": "popote"
  },
  {
    "id": "subida",
    "word": "subida",
    "syllables": [
      "su",
      "bi",
      "da"
    ],
    "artKey": "subida"
  },
  {
    "id": "sujeta",
    "word": "sujeta",
    "syllables": [
      "su",
      "je",
      "ta"
    ],
    "artKey": "sujeta"
  },
  {
    "id": "palomita_maiz",
    "word": "palomita",
    "syllables": [
      "pa",
      "lo",
      "mi",
      "ta"
    ],
    "artKey": "palomita_maiz"
  }
];
export const normalizeSyllable = getWrittenSyllableKey;
const basicFamilies=['M','P','S','L','T','N','D','F','B','V','R','J','Ñ','CH'];
const familyMap:Record<string,string>=Object.fromEntries(basicFamilies.flatMap(f=>[...'aeiou'].map(v=>[f.toLowerCase()+v,f])));
for(const [family,values] of Object.entries({C:['ca','co','cu','que','qui'],G:['ga','go','gu','gue','gui'],INV:['al','el','es','en','un'],PL:['pla','ple','pli','plo','plu'],TR:['tra','tre','tri','tro','tru'],BR:['bra','bre','bri','bro','bru']}))for(const value of values)familyMap[value]=family;
const familyTier=(f:string)=>['M','P','S'].includes(f)?1:['L','T','N'].includes(f)?2:['D','F','B','V'].includes(f)?3:['PL','TR','BR'].includes(f)?5:4;
function toDecodableEntry(w: PracticeWord, clipFile?: string): WordEntry | null {
  const normalized = w.syllables.map(normalizeSyllable);
  if (normalized.some((s) => !familyMap[s] && !/^[aeiou]$/.test(s))) return null;
  const requiredFamilies = [...new Set(normalized.map((s) => familyMap[s]).filter(Boolean))];
  if (!requiredFamilies.length) return null;
  const tier = Math.max(...requiredFamilies.map(familyTier), w.syllables.length >= 4 ? 3 : 1) as WordEntry['tier'];
  return { ...w, word: w.word.toUpperCase(), requiredFamilies, tier, ...(clipFile ? { clipFile } : {}) };
}
/** Only fully decodable entries enter the word-building bank. No closed or complex syllables are silently simplified. */
export const PRACTICE_DECODABLE_WORDS: WordEntry[] = PRACTICE_WORDS.flatMap((w) => {
  const entry = toDecodableEntry(w);
  return entry ? [entry] : [];
});
/** 34 reemplazos/refuerzos es-MX integrados en Fase 11 tras Lote 3 de Muse (`1a8c318`). */
export const PROMOTED_ES_MX_PRACTICE_WORDS: PracticeWord[] = PROMOTED_ES_MX_REPLACEMENTS.map((spec) => ({
  id: spec.id,
  word: spec.word,
  syllables: spec.syllables,
  artKey: spec.artStrategy.artKey,
}));
export const PROMOTED_ES_MX_DECODABLE_WORDS: WordEntry[] = PROMOTED_ES_MX_REPLACEMENTS.flatMap((spec) => {
  if (spec.mode !== 'decodificable') return [];
  const clipFile = spec.id === 'ocho_vocab' ? 'num_8.mp3' : `word_${spec.id}.mp3`;
  const entry = toDecodableEntry(
    { id: spec.id, word: spec.word, syllables: spec.syllables, artKey: spec.artStrategy.artKey },
    clipFile,
  );
  if (!entry) throw new Error(`Reemplazo decodificable inválido en PROMOTED_ES_MX_DECODABLE_WORDS: ${spec.id}`);
  return [entry];
});
export const ACTIVE_PRACTICE_WORDS: PracticeWord[] = [
  ...PRACTICE_WORDS.filter((w) => isWordActiveForChild(w.id)),
  ...PROMOTED_ES_MX_PRACTICE_WORDS,
];
export const ACTIVE_PRACTICE_DECODABLE_WORDS: WordEntry[] = [
  ...PRACTICE_DECODABLE_WORDS.filter((w) => isWordActiveForChild(w.id)),
  ...PROMOTED_ES_MX_DECODABLE_WORDS,
];
