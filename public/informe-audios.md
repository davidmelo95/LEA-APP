# Informe de audios LEA

- Generado: 2026-12-14T01:48:54+00:00
- Catálogo: `/home/hatch/workspace/lea-audios-src/Muse Audios/LEA-audios-pendientes-Muse.json` — 3467 locuciones
- Voces: femenina-natural, masculina (sintéticas juveniles, ver nota honesta)
- Tamaño total de audio: 288.6 MiB (302574381 bytes)

## Veredicto

✅ Sin observaciones: catálogo completo en ambas voces, sin extra ni inválidos y muestra ffprobe dentro de especificación.

## Resumen por voz

| Voz | Esperados | Presentes | Válidos | Faltantes | Extra | Inválidos | Tamaño total | Promedio |
|---|---|---|---|---|---|---|---|---|
| femenina-natural | 3467 | 3467 | 3467 | 0 | 0 | 0 | 147.7 MiB | 43.6 KiB |
| masculina | 3467 | 3467 | 3467 | 0 | 0 | 0 | 140.8 MiB | 41.6 KiB |

## Por categoría y voz

| Categoría | Esperados | femenina-natural presentes | femenina-natural faltantes | masculina presentes | masculina faltantes |
|---|---|---|---|---|---|
| cuentos | 72 | 72 | 0 | 72 | 0 |
| fonologia | 1138 | 1138 | 0 | 1138 | 0 |
| frases_lectura | 405 | 405 | 0 | 405 | 0 |
| instrucciones | 882 | 882 | 0 | 882 | 0 |
| letras | 81 | 81 | 0 | 81 | 0 |
| motivacion | 201 | 201 | 0 | 201 | 0 |
| numeros | 1 | 1 | 0 | 1 | 0 |
| palabras | 687 | 687 | 0 | 687 | 0 |

## Pares entre voces y duplicados

Los nombres idénticos entre carpetas son lo esperado (la misma locución en dos voces). El problema es un nombre presente en una voz y ausente en la otra.

- Nombres idénticos en ambas carpetas (pares completos): 3467
- Solo en femenina-natural: 0
- Solo en masculina: 0
- Duplicados dentro del catálogo: 0
- Colisiones sin distinguir mayúsculas: 0

## Especificaciones verificadas

Esperado: MP3, 44100 Hz, mono, 128 kbps. Método: tamaño mínimo y cabecera MP3 verificados en TODOS los archivos presentes; ffprobe solo en una muestra por categoría y voz (primer archivo presente en orden de catálogo). Tamaño mínimo exigido: 4000 bytes.

Muestra ffprobe: 16/16 dentro de especificación.

| Voz | Categoría | Archivo | Codec | Hz | Canales | kbps | Duración (s) | OK |
|---|---|---|---|---|---|---|---|---|
| femenina-natural | cuentos | story_jardin_hadas_p1.mp3 | mp3 | 44100 | 1 | 128 | 4.401 | ✅ |
| femenina-natural | fonologia | phono_phoneme_m_letra.mp3 | mp3 | 44100 | 1 | 128 | 4.314 | ✅ |
| femenina-natural | frases_lectura | phrase_papa_mapa.mp3 | mp3 | 44100 | 1 | 128 | 1.879 | ✅ |
| femenina-natural | instrucciones | extra_a9f44173.mp3 | mp3 | 44100 | 1 | 128 | 5.488 | ✅ |
| femenina-natural | letras | extra_a856fc29.mp3 | mp3 | 44100 | 1 | 128 | 1.488 | ✅ |
| femenina-natural | motivacion | extra_e4f3bbb1.mp3 | mp3 | 44100 | 1 | 128 | 3.053 | ✅ |
| femenina-natural | numeros | num_0.mp3 | mp3 | 44100 | 1 | 128 | 0.662 | ✅ |
| femenina-natural | palabras | word_ola.mp3 | mp3 | 44100 | 1 | 128 | 0.619 | ✅ |
| masculina | cuentos | story_jardin_hadas_p1.mp3 | mp3 | 44100 | 1 | 128 | 4.14 | ✅ |
| masculina | fonologia | phono_phoneme_m_letra.mp3 | mp3 | 44100 | 1 | 128 | 3.749 | ✅ |
| masculina | frases_lectura | phrase_papa_mapa.mp3 | mp3 | 44100 | 1 | 128 | 2.01 | ✅ |
| masculina | instrucciones | extra_a9f44173.mp3 | mp3 | 44100 | 1 | 128 | 4.836 | ✅ |
| masculina | letras | extra_a856fc29.mp3 | mp3 | 44100 | 1 | 128 | 1.358 | ✅ |
| masculina | motivacion | extra_e4f3bbb1.mp3 | mp3 | 44100 | 1 | 128 | 2.749 | ✅ |
| masculina | numeros | num_0.mp3 | mp3 | 44100 | 1 | 128 | 0.706 | ✅ |
| masculina | palabras | word_ola.mp3 | mp3 | 44100 | 1 | 128 | 0.576 | ✅ |

## Pendientes / fallidos

progreso.json: presente. progreso.json refleja la última corrida registrada por generate.py; la verificación válida es lo que hay en disco.
Última corrida registrada: total 6934, completados/omitidos 6934, generados 215, ya existentes 6715, fallidos 0, actualizado 2026-12-14T01:48:24+0000.

Sin pendientes: no falta ningún archivo en ninguna voz.

## Ajustes fonéticos

Total: 134 · por tipo: {'punto-final': 95, 'exclamacion': 29, 'acento-fonetico': 5, 'fonetico': 1, 'manual-reintento': 4} · por voz: {'femenina-natural': 45, 'masculina': 89}

| Voz | Archivo | Categoría | Texto original | Ajuste | Texto pronunciado |
|---|---|---|---|---|---|
| femenina-natural | word_mota.mp3 | palabras | mota | punto-final | mota. |
| femenina-natural | word_pote.mp3 | palabras | pote | punto-final | pote. |
| femenina-natural | extra_25c43b3f.mp3 | instrucciones | Traza la sílaba la | punto-final | Traza la sílaba la. |
| femenina-natural | extra_35c69306.mp3 | instrucciones | Traza la sílaba mu | punto-final | Traza la sílaba mu. |
| femenina-natural | extra_45b56315.mp3 | instrucciones | Traza la sílaba fe | punto-final | Traza la sílaba fe. |
| femenina-natural | extra_25ddd325.mp3 | instrucciones | Traza la sílaba ve | punto-final | Traza la sílaba ve. |
| femenina-natural | extra_2bdddc97.mp3 | instrucciones | Traza la sílaba vo | punto-final | Traza la sílaba vo. |
| femenina-natural | extra_89bb2fa3.mp3 | instrucciones | Traza la palabra papá | punto-final | Traza la palabra papá. |
| femenina-natural | extra_c467158d.mp3 | instrucciones | Traza la palabra suma | punto-final | Traza la palabra suma. |
| femenina-natural | extra_fc348561.mp3 | instrucciones | Traza la palabra foto | punto-final | Traza la palabra foto. |
| femenina-natural | extra_c95a22ef.mp3 | instrucciones | Traza la palabra goma | punto-final | Traza la palabra goma. |
| femenina-natural | extra_5ed040ca.mp3 | instrucciones | Traza la palabra pico | punto-final | Traza la palabra pico. |
| femenina-natural | extra_5a997f8c.mp3 | instrucciones | Traza la palabra eco | punto-final | Traza la palabra eco. |
| femenina-natural | extra_9bd23693.mp3 | instrucciones | Traza la palabra pela | punto-final | Traza la palabra pela. |
| femenina-natural | extra_de84d90a.mp3 | palabras | muy | punto-final | muy. |
| femenina-natural | extra_911d75c0.mp3 | palabras | rueda | punto-final | rueda. |
| femenina-natural | extra_8f7c089a.mp3 | palabras | amarilla | punto-final | amarilla. |
| femenina-natural | extra_b8c80eb6.mp3 | palabras | flor | punto-final | flor. |
| femenina-natural | extra_b12f9017.mp3 | palabras | astronauta | punto-final | astronauta. |
| femenina-natural | extra_7d187e86.mp3 | palabras | bufanda | punto-final | bufanda. |
| femenina-natural | extra_82306882.mp3 | palabras | ver | punto-final | ver. |
| femenina-natural | extra_b03f7191.mp3 | letras | F minúscula | punto-final | F minúscula. |
| femenina-natural | extra_f520b882.mp3 | letras | K minúscula | punto-final | K minúscula. |
| femenina-natural | extra_35b508e0.mp3 | palabras | Naranja | punto-final | Naranja. |
| femenina-natural | extra_6117d157.mp3 | palabras | tiza | punto-final | tiza. |
| femenina-natural | extra_b878fdef.mp3 | palabras | esponja | punto-final | esponja. |
| femenina-natural | extra_70452e6c.mp3 | palabras | violín | punto-final | violín. |
| masculina | word_bota.mp3 | palabras | bota | punto-final | bota. |
| masculina | word_roca.mp3 | palabras | roca | punto-final | roca. |
| masculina | word_rosa.mp3 | palabras | rosa | punto-final | rosa. |
| masculina | word_canica.mp3 | palabras | canica | punto-final | canica. |
| masculina | word_aro.mp3 | palabras | aro | punto-final | aro. |
| masculina | word_trono.mp3 | palabras | trono | punto-final | trono. |
| masculina | word_platano.mp3 | palabras | plátano | punto-final | plátano. |
| masculina | word_vela.mp3 | palabras | vela | punto-final | vela. |
| masculina | word_pico.mp3 | palabras | pico | punto-final | pico. |
| masculina | word_nave.mp3 | palabras | nave | punto-final | nave. |
| masculina | word_dinero.mp3 | palabras | dinero | punto-final | dinero. |
| masculina | word_mota.mp3 | palabras | mota | punto-final | mota. |
| masculina | word_pote.mp3 | palabras | pote | punto-final | pote. |
| masculina | word_lona.mp3 | palabras | lona | punto-final | lona. |
| masculina | word_visera.mp3 | palabras | visera | punto-final | visera. |
| masculina | word_regadera.mp3 | palabras | regadera | punto-final | regadera. |
| masculina | word_regata.mp3 | palabras | regata | punto-final | regata. |
| masculina | word_joropo.mp3 | palabras | joropo | punto-final | joropo. |
| masculina | word_cosido.mp3 | palabras | cosido | punto-final | cosido. |
| masculina | word_aljibe.mp3 | palabras | aljibe | punto-final | aljibe. |
| masculina | word_tripa.mp3 | palabras | tripa | punto-final | tripa. |
| masculina | word_trusa.mp3 | palabras | trusa | punto-final | trusa. |
| masculina | word_amiga.mp3 | palabras | amiga | punto-final | amiga. |
| masculina | word_abeto.mp3 | palabras | abeto | punto-final | abeto. |
| masculina | word_caravana.mp3 | palabras | caravana | punto-final | caravana. |
| masculina | word_lava.mp3 | palabras | lava | punto-final | lava. |
| masculina | word_pide.mp3 | palabras | pide | punto-final | pide. |
| masculina | word_suda.mp3 | palabras | suda | punto-final | suda. |
| masculina | extra_84ed1e5b.mp3 | instrucciones | Traza una estrella mágica | punto-final | Traza una estrella mágica. |
| masculina | extra_442a4b4c.mp3 | instrucciones | Traza la letra T de Tigre | punto-final | Traza la letra T de Tigre. |
| masculina | extra_2bc8c1df.mp3 | instrucciones | Traza la sílaba no | punto-final | Traza la sílaba no. |
| masculina | extra_51d38b0d.mp3 | instrucciones | Traza la sílaba ri | punto-final | Traza la sílaba ri. |
| masculina | extra_bf356b05.mp3 | instrucciones | Traza la sílaba que | punto-final | Traza la sílaba que. |
| masculina | extra_5edc9cd3.mp3 | instrucciones | Traza la sílaba plu | punto-final | Traza la sílaba plu. |
| masculina | extra_88b1bc31.mp3 | instrucciones | Traza la palabra dedo | punto-final | Traza la palabra dedo. |
| masculina | extra_0cb81873.mp3 | instrucciones | Traza la palabra ola | punto-final | Traza la palabra ola. |
| masculina | extra_25ad9c77.mp3 | instrucciones | Traza la palabra coco | punto-final | Traza la palabra coco. |
| masculina | extra_f8bb3e91.mp3 | instrucciones | Traza la palabra loro | punto-final | Traza la palabra loro. |
| masculina | extra_b0039890.mp3 | instrucciones | Traza la palabra chile | punto-final | Traza la palabra chile. |
| masculina | extra_f8ddd0d3.mp3 | instrucciones | Traza la palabra lodo | punto-final | Traza la palabra lodo. |
| masculina | extra_693e32e5.mp3 | instrucciones | Traza la palabra nabo | punto-final | Traza la palabra nabo. |
| masculina | extra_088d50b8.mp3 | instrucciones | Traza la palabra mota | punto-final | Traza la palabra mota. |
| masculina | extra_7a6a3db3.mp3 | instrucciones | Traza la palabra canoa | punto-final | Traza la palabra canoa. |
| masculina | extra_b9eba368.mp3 | instrucciones | Traza la palabra chivo | punto-final | Traza la palabra chivo. |
| masculina | extra_e0ed9dac.mp3 | instrucciones | Traza la palabra amiga | punto-final | Traza la palabra amiga. |
| masculina | extra_cea68967.mp3 | instrucciones | Traza la palabra ave | punto-final | Traza la palabra ave. |
| masculina | extra_eaff4948.mp3 | instrucciones | Traza la palabra seta | punto-final | Traza la palabra seta. |
| masculina | extra_f3c39683.mp3 | palabras | hoy | punto-final | hoy. |
| masculina | extra_c5f3ec87.mp3 | palabras | flota | punto-final | flota. |
| masculina | extra_ad54d423.mp3 | palabras | regala | punto-final | regala. |
| masculina | extra_85fe55a4.mp3 | palabras | mete | punto-final | mete. |
| masculina | extra_cb89f30a.mp3 | palabras | lejos | punto-final | lejos. |
| masculina | extra_a5632782.mp3 | letras | D mayúscula | punto-final | D mayúscula. |
| masculina | extra_82306882.mp3 | palabras | ver | punto-final | ver. |
| masculina | extra_964bfed7.mp3 | letras | G mayúscula | punto-final | G mayúscula. |
| masculina | extra_5d95c3dc.mp3 | letras | Encuentra la minúscula de F de Flor | punto-final | Encuentra la minúscula de F de Flor. |
| masculina | extra_7504a2f8.mp3 | letras | J mayúscula | punto-final | J mayúscula. |
| masculina | extra_ce2dbcb0.mp3 | letras | R mayúscula | punto-final | R mayúscula. |
| masculina | extra_9a3d2faa.mp3 | letras | S minúscula | punto-final | S minúscula. |
| masculina | extra_515fd1f8.mp3 | palabras | melón | punto-final | melón. |
| masculina | extra_73a1679b.mp3 | palabras | ungüento | punto-final | ungüento. |
| masculina | extra_53443bb7.mp3 | palabras | mecedora | punto-final | mecedora. |
| masculina | extra_b76613ae.mp3 | palabras | duende | punto-final | duende. |
| masculina | extra_be2d0439.mp3 | palabras | jengibre | punto-final | jengibre. |
| masculina | extra_195a6ff5.mp3 | palabras | pliego | punto-final | pliego. |
| masculina | extra_603da67d.mp3 | palabras | fusible | punto-final | fusible. |
| masculina | extra_6525b246.mp3 | palabras | refugio | punto-final | refugio. |
| masculina | extra_28e1d0c4.mp3 | palabras | enfermera | punto-final | enfermera. |
| femenina-natural | phrase_exp_mira_lola_luna.mp3 | frases_lectura | Lola mira la luna. | exclamacion | ¡Lola mira la luna! |
| femenina-natural | phrase_exp_mira_lola_nube.mp3 | frases_lectura | Lola mira la nube. | exclamacion | ¡Lola mira la nube! |
| femenina-natural | phrase_exp_mira_tito_mapa.mp3 | frases_lectura | Tito mira su mapa. | exclamacion | ¡Tito mira su mapa! |
| femenina-natural | phrase_exp_toma_lola_jugo.mp3 | frases_lectura | Lola toma jugo. | exclamacion | ¡Lola toma jugo! |
| femenina-natural | word_aplica.mp3 | palabras | aplica | exclamacion | ¡Aplica! |
| femenina-natural | word_seda.mp3 | palabras | seda | exclamacion | ¡Seda! |
| femenina-natural | word_pupitre.mp3 | palabras | pupitre | exclamacion | ¡Pupitre! |
| femenina-natural | phrase_exp_toma_tito_jugo.mp3 | frases_lectura | Tito toma jugo. | exclamacion | ¡Tito toma jugo! |
| femenina-natural | phrase_exp_saca_lola_moneda.mp3 | frases_lectura | Lola saca la moneda. | exclamacion | ¡Lola saca la moneda! |
| femenina-natural | phrase_exp_saca_tito_mapa.mp3 | frases_lectura | Tito saca su mapa. | exclamacion | ¡Tito saca su mapa! |
| femenina-natural | phrase_exp_saca_dani_mapa.mp3 | frases_lectura | Dani saca su mapa. | exclamacion | ¡Dani saca su mapa! |
| femenina-natural | phrase_exp_dibuja_tito_gato.mp3 | frases_lectura | Tito dibuja su gato. | exclamacion | ¡Tito dibuja su gato! |
| femenina-natural | phrase_exp_come_pepe_tuna.mp3 | frases_lectura | Pepe come una tuna. | acento-fonetico | Pépe come una tuna. |
| femenina-natural | phrase_exp_mide_pepe_mesa.mp3 | frases_lectura | Pepe mide la mesa. | exclamacion | ¡Pepe mide la mesa! |
| femenina-natural | phrase_exp_mide_pepe_mano.mp3 | frases_lectura | Pepe mide su mano. | exclamacion | ¡Pepe mide su mano! |
| femenina-natural | phrase_exp_mide_pepe_pala.mp3 | frases_lectura | Pepe mide la pala. | exclamacion | ¡Pepe mide la pala! |
| femenina-natural | extra_b2cf6c52.mp3 | palabras | válvula | exclamacion | ¡Válvula! |
| masculina | word_seda.mp3 | palabras | seda | exclamacion | ¡Seda! |
| masculina | word_pupitre.mp3 | palabras | pupitre | exclamacion | ¡Pupitre! |
| masculina | phrase_exp_mira_tito_mapa.mp3 | frases_lectura | Tito mira su mapa. | exclamacion | ¡Tito mira su mapa! |
| masculina | phono_practice_count_labio.mp3 | fonologia | ¿Cuántas sílabas tiene la palabra labio? | fonetico | ¿cuántas sílabas tiene la palabra labio?. |
| masculina | phrase_exp_toma_tito_jugo.mp3 | frases_lectura | Tito toma jugo. | exclamacion | ¡Tito toma jugo! |
| masculina | phono_practice_rhyme_toro.mp3 | fonologia | ¿Qué dibujo rima con toro? | exclamacion | ¡¿qué dibujo rima con toro?! |
| masculina | phrase_exp_toma_lola_jugo.mp3 | frases_lectura | Lola toma jugo. | exclamacion | ¡Lola toma jugo! |
| masculina | phrase_exp_mira_lola_nube.mp3 | frases_lectura | Lola mira la nube. | acento-fonetico | Lóla mira la nube. |
| masculina | phrase_exp_saca_tito_mapa.mp3 | frases_lectura | Tito saca su mapa. | exclamacion | ¡Tito saca su mapa! |
| masculina | phrase_exp_come_pepe_tuna.mp3 | frases_lectura | Pepe come una tuna. | acento-fonetico | Pépe come una tuna. |
| masculina | phrase_exp_dibuja_tito_gato.mp3 | frases_lectura | Tito dibuja su gato. | exclamacion | ¡Tito dibuja su gato! |
| masculina | phrase_exp_mide_pepe_pala.mp3 | frases_lectura | Pepe mide la pala. | exclamacion | ¡Pepe mide la pala! |
| masculina | phrase_exp_saca_dani_moneda.mp3 | frases_lectura | Dani saca la moneda. | exclamacion | ¡Dani saca la moneda! |
| masculina | phrase_exp_mide_pepe_mano.mp3 | frases_lectura | Pepe mide su mano. | exclamacion | ¡Pepe mide su mano! |
| masculina | phrase_exp_saca_dani_mapa.mp3 | frases_lectura | Dani saca su mapa. | exclamacion | ¡Dani saca su mapa! |
| masculina | phrase_exp_mide_pepe_mesa.mp3 | frases_lectura | Pepe mide la mesa. | acento-fonetico | Pépe mide la mesa. |
| masculina | phrase_exp_saca_lola_moneda.mp3 | frases_lectura | Lola saca la moneda. | acento-fonetico | Lóla saca la moneda. |
| masculina | extra_b2cf6c52.mp3 | palabras | válvula | exclamacion | ¡Válvula! |
| femenina-natural | word_jicama.mp3 | palabras | jícama | manual-reintento | jicama. |
| masculina | word_jicama.mp3 | palabras | jícama | manual-reintento | jicama. |
| masculina | word_aplica.mp3 | palabras | aplica | manual-reintento | ¡Aplica! |
| masculina | phrase_exp_mira_lola_luna.mp3 | frases_lectura | Lola mira la luna. | manual-reintento | ¡Lola mira la luna! |


## Archivos extra e inválidos

Sin archivos extra, inválidos ni subdirectorios en ninguna voz.

## ZIPs por lotes

Lotes de 150 locuciones (cortes fijos del catálogo, en orden), 24 ZIPs en `/home/hatch/workspace/lea-audios-nuevos/zips`, estructura interna `audio/femenina-natural/ + audio/masculina/`. El informe va dentro del primer ZIP y también como archivo aparte en esa carpeta. Los MP3 ya están comprimidos, así que los ZIPs se guardan sin recomprimir (ZIP_STORED).

| ZIP | Locuciones | Archivos de audio | Faltantes en el lote | Tamaño de audio | Primera | Última | Informe |
|---|---|---|---|---|---|---|---|
| lea-audios-lote-01.zip | 150 | 300 | 0 | 3.8 MiB | word_ola.mp3 | word_chelo.mp3 | sí |
| lea-audios-lote-02.zip | 150 | 300 | 0 | 4.1 MiB | word_chopo.mp3 | word_capote.mp3 |  |
| lea-audios-lote-03.zip | 150 | 300 | 0 | 4.9 MiB | word_careta.mp3 | phono_practice_count_puma.mp3 |  |
| lea-audios-lote-04.zip | 150 | 300 | 0 | 14.4 MiB | phono_practice_count_pipa.mp3 | phono_practice_count_mora.mp3 |  |
| lea-audios-lote-05.zip | 150 | 300 | 0 | 14.6 MiB | phono_practice_count_muro.mp3 | phono_practice_count_bobina.mp3 |  |
| lea-audios-lote-06.zip | 150 | 300 | 0 | 14.7 MiB | phono_practice_count_bodega.mp3 | phono_practice_count_cose.mp3 |  |
| lea-audios-lote-07.zip | 150 | 300 | 0 | 14.7 MiB | phono_practice_count_cucaracha.mp3 | phono_practice_count_vocales.mp3 |  |
| lea-audios-lote-08.zip | 150 | 300 | 0 | 18.5 MiB | phono_practice_count_volante.mp3 | phono_practice_initial_tejido.mp3 |  |
| lea-audios-lote-09.zip | 150 | 300 | 0 | 18.7 MiB | phono_practice_initial_tetera.mp3 | phono_practice_initial_bolero.mp3 |  |
| lea-audios-lote-10.zip | 150 | 300 | 0 | 18.8 MiB | phono_practice_initial_bóveda.mp3 | phono_practice_initial_jalapeño.mp3 |  |
| lea-audios-lote-11.zip | 150 | 300 | 0 | 11.3 MiB | phono_practice_initial_jarabe.mp3 | phrase_exp_usa_nena_pala.mp3 |  |
| lea-audios-lote-12.zip | 150 | 300 | 0 | 9.1 MiB | phrase_exp_usa_nena_lupa.mp3 | phrase_exp_seca_memo_pala.mp3 |  |
| lea-audios-lote-13.zip | 150 | 300 | 0 | 12.1 MiB | phrase_exp_seca_lola_mano.mp3 | extra_f14e2434.mp3 |  |
| lea-audios-lote-14.zip | 150 | 300 | 0 | 16.6 MiB | extra_8c6acd88.mp3 | extra_e0e80ebf.mp3 |  |
| lea-audios-lote-15.zip | 150 | 300 | 0 | 15.3 MiB | extra_41cef4af.mp3 | extra_eefbac81.mp3 |  |
| lea-audios-lote-16.zip | 150 | 300 | 0 | 15.7 MiB | extra_4cb32f83.mp3 | extra_c42414f6.mp3 |  |
| lea-audios-lote-17.zip | 150 | 300 | 0 | 15.6 MiB | extra_fcb1e1e6.mp3 | extra_bbfb293f.mp3 |  |
| lea-audios-lote-18.zip | 150 | 300 | 0 | 15.6 MiB | extra_ba3a8203.mp3 | extra_290ac211.mp3 |  |
| lea-audios-lote-19.zip | 150 | 300 | 0 | 11.9 MiB | extra_2969bddf.mp3 | extra_594e785a.mp3 |  |
| lea-audios-lote-20.zip | 150 | 300 | 0 | 7.3 MiB | extra_9633a836.mp3 | extra_53607b57.mp3 |  |
| lea-audios-lote-21.zip | 150 | 300 | 0 | 7.8 MiB | extra_f6d23e19.mp3 | extra_379c8870.mp3 |  |
| lea-audios-lote-22.zip | 150 | 300 | 0 | 7.7 MiB | extra_91107a0c.mp3 | extra_598d4c23.mp3 |  |
| lea-audios-lote-23.zip | 150 | 300 | 0 | 13.7 MiB | extra_0b4b86a8.mp3 | extra_2635affd.mp3 |  |
| lea-audios-lote-24.zip | 17 | 34 | 0 | 1.6 MiB | extra_e53c2e38.mp3 | extra_5057b6a5.mp3 |  |

## Nota honesta sobre las voces

Las dos voces (femenina-natural y masculina) son voces SINTÉTICAS juveniles generadas por TTS, no grabaciones de personas ni voces infantiles reales. Este control de calidad es técnico y automático (conteo, tamaño, cabecera MP3 de todos los archivos y ffprobe de una muestra por categoría y voz): NO hubo validación auditiva humana total de todas las locuciones, así que no se garantiza que la pronunciación y la entonación sean correctas en cada clip. Conviene una escucha humana por muestreo antes de darlos por buenos, y escuchar sí o sí los clips con ajuste fonético o de punto final, que son los de mayor riesgo de sonar raro (sobre todo palabras muy cortas).
