import type {WorldId,WardrobeSlot} from '../types/lea';
import type {Wearable} from './motivation';
import {WORLDS} from './worlds';

// Curated designs, not random permutations. IDs are stable for local backups.
const designs: readonly (readonly [WorldId,...string[]])[] = [
  [
    "hadas",
    "head:flower:Diadema de campanillas",
    "clothes:petal:Vestido de pétalos",
    "back:fairy:Alas de rocío",
    "hand:wand:Varita de luciérnaga"
  ],
  [
    "sirenas",
    "head:tiara:Tiara de coral",
    "clothes:scale:Túnica de escamas",
    "neck:beads:Collar de perlas",
    "hand:shell:Caracola musical"
  ],
  [
    "hielo",
    "head:earmuffs:Orejeras de nieve",
    "clothes:coat:Abrigo de cristal",
    "neck:scarf:Bufanda de ventisca",
    "hand:snowglobe:Esfera de nieve"
  ],
  [
    "guerreraDragon",
    "head:headband:Cinta de cerezo",
    "clothes:kimono:Chaqueta de seda",
    "back:dragon:Alas de jade",
    "hand:fan:Abanico de cerezo"
  ],
  [
    "bosque",
    "head:hood:Capucha de bellota",
    "clothes:overalls:Peto de jardinero",
    "back:leaf:Alas de hojas",
    "hand:basket:Cestita de setas"
  ],
  [
    "baile",
    "head:tiara:Tiara de cristal",
    "clothes:ballgown:Traje de gala de medianoche",
    "neck:ribbon:Lazo de satén",
    "hand:slipper:Zapatilla de cristal"
  ],
  [
    "biblioteca",
    "head:beret:Boina de biblioteca",
    "face:square:Gafas de lecturas antiguas",
    "clothes:apron:Delantal de encuadernador",
    "hand:book:Libro dorado de historias"
  ],
  [
    "luciernagas",
    "head:bow:Moño de lavanda",
    "clothes:tunic:Túnica de farolitos",
    "back:braid:Trenza de flores",
    "hand:lantern:Farol de la torre"
  ],
  [
    "suenos",
    "head:sleepcap:Gorro de luna",
    "face:sleepmask:Antifaz de nubes",
    "clothes:pajamas:Pijama de constelaciones",
    "hand:pillow:Cojín de luna"
  ],
  [
    "milEstrellas",
    "head:turban:Turbante de seda",
    "clothes:kimono:Traje de palacio bordado",
    "neck:beads:Collar de gemas",
    "hand:lantern:Farol calado"
  ],
  [
    "oceano",
    "head:flower:Corona de hibiscos",
    "clothes:sailor:Camisa de navegante",
    "back:pack:Mochila de viaje marítimo",
    "hand:paddle:Remo de exploración"
  ],
  [
    "arquera",
    "head:hood:Capucha de guardabosques",
    "clothes:vest:Chaleco de hoja de roble",
    "back:quiver:Carcaj de bosque",
    "hand:compass:Brújula de madera"
  ],
  [
    "deseos",
    "head:tiara:Diadema de nenúfares",
    "clothes:petal:Traje de nenúfar",
    "neck:medal:Colgante de gota",
    "hand:flower:Ramo de loto"
  ],
  [
    "reinoDragones",
    "head:sunhat:Sombrero de palma",
    "face:heart:Gafas de sol tropical",
    "clothes:shirt:Camisa de hibiscos",
    "hand:ukulele:Ukelele de isla"
  ],
  [
    "heroes",
    "head:helmet:Casco de patrulla",
    "face:mask:Antifaz de telaraña",
    "clothes:armor:Traje de rescate urbano",
    "back:cape:Capa de la ciudad"
  ],
  [
    "trueno",
    "head:crown:Corona de relámpagos",
    "clothes:armor:Peto de tormenta",
    "back:cape:Capa de nubes",
    "hand:hammer:Martillo de nubes"
  ],
  [
    "estrellasGuardianes",
    "head:visor:Visera galáctica",
    "clothes:armor:Traje de guardián cósmico",
    "back:rocket:Propulsor de nebulosa",
    "hand:orb:Orbe estelar"
  ],
  [
    "detectives",
    "head:fedora:Sombrero de investigador",
    "face:round:Gafas de pistas",
    "clothes:coat:Gabardina nocturna",
    "hand:magnifier:Lupa de detective"
  ],
  [
    "legendarios",
    "head:helmet:Yelmo de leyenda",
    "clothes:armor:Armadura de sol",
    "back:feather:Alas de grifo",
    "hand:shield:Escudo solar"
  ],
  [
    "velocidad",
    "head:visor:Casco de circuito",
    "face:goggles:Gafas de piloto",
    "clothes:jersey:Mono de carreras",
    "hand:flag:Bandera a cuadros"
  ],
  [
    "robots",
    "head:helmet:Casco de inventor",
    "face:visor:Gafas de circuito",
    "clothes:robot:Chaleco de engranajes",
    "hand:tool:Llave de robot"
  ],
  [
    "plataformas",
    "head:cap:Gorra de salto",
    "clothes:overalls:Peto de explorador de bloques",
    "back:pack:Mochila de monedas",
    "hand:flag:Bandera de meta"
  ],
  [
    "campeones",
    "head:headband:Cinta de campeón",
    "clothes:jersey:Camiseta de torneo",
    "neck:medal:Medalla de la isla",
    "hand:trophy:Copa de campeón"
  ],
  [
    "espacio",
    "head:helmet:Casco lunar",
    "clothes:spacesuit:Traje de astronauta",
    "back:rocket:Mochila de oxígeno",
    "hand:orb:Planeta de bolsillo"
  ],
  [
    "juguetes",
    "head:propeller:Gorra con hélice",
    "clothes:overalls:Peto de taller de juguetes",
    "neck:bowtie:Corbatín de botones",
    "hand:toy:Tren de juguete"
  ],
  [
    "dinosaurios",
    "head:hood:Capucha de dinosaurio",
    "clothes:scale:Chaleco de escamas fósiles",
    "back:spikes:Espinas de estegosaurio",
    "hand:fossil:Fósil de explorador"
  ],
  [
    "monstruos",
    "head:horns:Gorrito de cuernitos",
    "face:round:Gafas de inventor curioso",
    "clothes:sweater:Suéter de monstruo suave",
    "hand:toy:Muñeco de ojitos"
  ],
  [
    "submarinos",
    "head:helmet:Casco de buceo",
    "face:goggles:Máscara de buceador",
    "clothes:wetsuit:Traje de inmersión",
    "back:rocket:Tanques de exploración"
  ],
  [
    "construccion",
    "head:hardhat:Casco de obra",
    "clothes:workvest:Chaleco reflectante",
    "back:pack:Mochila de herramientas",
    "hand:tool:Llave de taller"
  ],
  [
    "ninja",
    "head:headband:Cinta de futbolista",
    "clothes:jersey:Uniforme de fútbol",
    "neck:scarf:Bufanda de afición",
    "hand:ball:Balón de fútbol"
  ],
  [
    "caballeros",
    "head:helmet:Yelmo del castillo",
    "clothes:armor:Cota de escamas",
    "back:cape:Manto heráldico",
    "hand:shield:Escudo del castillo"
  ],
  [
    "criaturas",
    "head:horns:Diadema de criatura mágica",
    "clothes:petal:Traje de bosque luminoso",
    "back:feather:Alas de criatura encantada",
    "hand:orb:Cristal de compañía"
  ]
];
export const THEMED_WEARABLES: Wearable[]=designs.flatMap(([world,...items])=>items.map((entry,index)=>{
 const [slot,shape,name]=entry.split(':'); const w=WORLDS[world];
 return {id:'atelier_'+world+'_'+index,slot:slot as WardrobeSlot,shape,name,color:index%2?w.palette.secondary:w.palette.cloth,world,rule:{kind:'studyWorld',world,n:[3,6,10,15][index]},motif:w.objects[(index+2)%w.objects.length]};
}));
