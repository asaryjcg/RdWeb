/* =============================================================
   ✏️  AQUÍ SE EDITA TODO EL CONTENIDO DE LA WEB
   -------------------------------------------------------------
   Para añadir un sitio nuevo: copia un bloque { ... } de SITIOS,
   pégalo debajo (separado por una coma) y cambia los datos.
   Los campos que no tengas, bórralos y ya está.
   ============================================================= */

const CONFIG = {
  titulo: "Viaje a<br>Rep. Dominicana",
  anio: "’27",
  kicker: "Febrero 2027 · Temporada de ballenas 🐋",
  intro:
    "Hemos recopilado algunos sitios, actividades y recomendaciones para que aprovechéis al máximo vuestra estancia en República Dominicana.",
  // Pon la fecha de salida (AAAA-MM-DD) para que aparezca la cuenta atrás. null = sin cuenta atrás.
  fechaViaje: null,
};

// Carpeta donde están las fotos (mete las nuevas en la carpeta "fotos").
const FOTOS = "fotos/";

const CATEGORIAS = {
  naturaleza: { nombre: "Naturaleza y paraísos", emoji: "🌴" },
  excursiones: { nombre: "Excursiones", emoji: "⛵" },
  gastronomia: { nombre: "Gastronomía", emoji: "🍽️" },
  ciudades: { nombre: "Ciudades", emoji: "🏙️" },
  jangueo: { nombre: "Jangueo", emoji: "🍹" },
};

const SITIOS = [
  {
    id: "ballenas",
    nombre: "Ballenas jorobadas",
    categoria: "excursiones",
    zona: "Bahía de Samaná",
    foto: FOTOS + "ballenas.jpg",
    descripcion:
      "Cada año, las ballenas jorobadas visitan la bahía de Samaná para reproducirse y cuidar de sus crías. ¡Y tenemos suerte! Viajamos en febrero, justo en plena temporada de avistamiento, así que estaremos allí en una de las mejores épocas para verlas. 👀",
    precio: "80 $ aprox.",
    duracion: "Día completo",
    consejo: "La excursión incluye también la visita a Cayo Levantado.",
    enlace: "https://albyaventuras.com/tour/%F0%9F%90%8B-excursion-ballenas-jorobadas-cayo-levantado/",
    coords: [19.2034, -69.3353], // salida desde el puerto de Samaná
  },
  {
    id: "cayo-levantado",
    nombre: "Cayo Levantado",
    categoria: "naturaleza",
    zona: "Bahía de Samaná",
    foto: FOTOS + "cayo-levantado.jpg",
    descripcion:
      "Una islita preciosa en la bahía de Samaná, con playas de arena blanca y agua cristalina. Se puede llegar en barco desde Samaná y aprovechar para combinarlo con la excursión de las ballenas.",
    precio: "Incluido con las ballenas (80 $ aprox.)",
    duracion: "Día completo",
    enlace: "https://albyaventuras.com/tour/%F0%9F%90%8B-excursion-ballenas-jorobadas-cayo-levantado/",
    coords: [19.1697, -69.2722],
  },
  {
    id: "salto-el-limon",
    nombre: "Salto El Limón",
    categoria: "naturaleza",
    zona: "Samaná",
    foto: FOTOS + "salto-el-limon.jpg",
    descripcion:
      "En plena vegetación tropical de Samaná encontraréis esta cascada de unos 40 metros, con una poza natural perfecta para darse un chapuzón después del recorrido.",
    precio: "100 RD$ (≈ 1,50 €)",
    duracion: "3 – 5 horas",
    nivel: "Intermedio",
    consejo: "Nuestra recomendación: hacer el camino a pie y evitar los paseos a caballo 💚",
    masInfo:
      "Una de las opciones para visitar el Salto El Limón es hacer el recorrido desde Parada La Manzana. Es una ruta a pie por un entorno natural precioso y una alternativa que puede resultar más llevadera que otros accesos.",
    enlace: "https://loc.wiki/t/94039509?wa=sc",
    coords: [19.2792, -69.4406],
  },
  {
    id: "playa-fronton",
    nombre: "Playa Frontón",
    categoria: "naturaleza",
    zona: "Las Galeras, Samaná",
    foto: FOTOS + "galeria-2.jpg",
    descripcion:
      "Una playa salvaje escondida bajo un acantilado gigante, con palmeras y agua turquesa. No hay carretera: solo se llega en lancha desde Las Galeras o caminando por la selva. Perfecta para hacer snorkel.",
    precio: "Desde 65 € (tour en lancha)",
    duracion: "4 – 5 horas",
    consejo: "El tour para también en Playa Madama (con cueva) y en La Playita, e incluye equipo de snorkel, comida y bebida.",
    masInfo:
      "Recogida en el hotel en Samaná (8:30) o quedada en La Playita, en Las Galeras (9:00). Es una playa virgen, así que si vais por libre llevad agua y algo de comer.",
    enlace: "https://www.civitatis.com/en/samana/beaches-speedboat-tour/",
    coords: [19.2972, -69.1516],
  },
  {
    id: "playa-rincon",
    nombre: "Playa Rincón",
    categoria: "naturaleza",
    zona: "Las Galeras, Samaná",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Playa_Rinc%C3%B3n_December_2020_2.jpg/1280px-Playa_Rinc%C3%B3n_December_2020_2.jpg",
    credito: { texto: "Foto: Danu Widjajanto · CC BY-SA 4.0", enlace: "https://commons.wikimedia.org/wiki/File:Playa_Rinc%C3%B3n_December_2020_2.jpg" },
    descripcion:
      "Kilómetros de arena blanca y palmeras, considerada una de las mejores playas del Caribe. En la orilla hay chiringuitos donde comer pescado fresco frito con tostones.",
    precio: "Lancha desde Las Galeras: 30 – 50 $ aprox.",
    duracion: "Día de playa",
    consejo: "Pedid el pescado entero frito con tostones 🐟",
    masInfo:
      "Lo más cómodo es la lancha desde Las Galeras (15–20 min). También se puede ir en coche, pero el camino es de tierra y conviene un 4x4. Se puede combinar con Playa Frontón.",
    enlace: "https://www.godominicanrepublic.com/things-to-do/playa-rincon",
    coords: [19.2911, -69.2518],
  },
  {
    id: "playa-ermitano",
    nombre: "Playa Ermitaño",
    categoria: "naturaleza",
    zona: "Costa norte de Samaná (entre Playa Morón y El Valle)",
    foto: FOTOS + "playa-ermitano.webp",
    descripcion:
      "Playa salvaje y escondida, sin carretera: solo se llega en barco o a pie por la selva. En realidad son dos calas, Ermitaño I y II, y se suele combinar con la vecina Playa Onda.",
    precio: "Sin entrada · excursiones de 25 a 70 $",
    duracion: "4,5 – 7 horas",
    consejo: "Id temprano (7–8 h) o reservad antes: febrero es temporada alta.",
    masInfo:
      "En barco desde Playa Morón o El Valle (unos 20 min), a pie desde Las Canas (unos 45 min pasando por Playa Onda) o con un pescador local (20–30 $). Cafetours sale desde Playa Morón por unos 60 $ (5 h). Playa Morón es también donde acaba el quad del Salto El Limón.",
    enlace: "https://www.civitatis.com/en/samana/playas-onda-ermitano-day-trip",
    coords: [19.3039, -69.3757],
  },
  {
    id: "isla-saona",
    nombre: "Isla Saona",
    categoria: "excursiones",
    zona: "Bayahibe · P. N. Cotubanamá",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Isla_Saona_Republica_Dominicana.JPG/960px-Isla_Saona_Republica_Dominicana.JPG",
    credito: { texto: "Foto: Soniamonje23 · CC BY-SA 3.0", enlace: "https://commons.wikimedia.org/wiki/File:Isla_Saona_Republica_Dominicana.JPG" },
    descripcion:
      "La isla más famosa del país, dentro del Parque Nacional Cotubanamá: playas de arena blanca, palmeras y agua turquesa. Las excursiones suelen parar en la piscina natural, un banco de arena en mitad del mar donde el agua os llega por la cintura.",
    precio: "35 – 70 $ desde Bayahibe (con comida)",
    duracion: "Día completo",
    consejo: "Comparad qué incluye cada excursión: recogida en el hotel, comida, bebida y parada en la piscina natural.",
    enlace: "https://www.civitatis.com/es/la-romana/excursion-isla-saona/",
    coords: [18.1545, -68.6768],
  },
  {
    id: "buggy-las-terrenas",
    nombre: "Buggy por Samaná",
    categoria: "excursiones",
    zona: "El Limón · os recogen en Las Terrenas",
    foto: FOTOS + "buggy.webp",
    descripcion:
      "Medio día en buggy por caminos de barro y cruces de río: cata de cacao, café y fruta en una casa dominicana, playas Las Canas y Morón, y para acabar un baño en la poza natural del río de El Limón.",
    precio: "35 $ por persona yendo 4 por buggy",
    duracion: "Medio día",
    nivel: "Fácil",
    consejo: "Confirmad el precio por WhatsApp antes: la web pone 60 $ por persona en un sitio y 35 $ yendo 4 en otro.",
    masInfo:
      "Operador: Las Terrenas Transfers & Tours (Joana). Reservas por WhatsApp: +1 849 257 5577, sin pagar nada al reservar. Precios: 35 $ cada uno yendo 3–4, 60 $ yendo 2, 120 $ yendo solo. Incluye recogida en el alojamiento, buggy y refrescos. No incluye la comida: podéis comer después en Valerio.",
    enlace: "http://lasterrenas-bestexcursions.com/tours/buggy-adventure/",
    coords: [19.2885, -69.4435],
  },
  {
    id: "cueva-padre-nuestro",
    nombre: "Cueva Padre Nuestro",
    categoria: "naturaleza",
    zona: "Bayahibe · P. N. Cotubanamá",
    foto: FOTOS + "cueva-padre-nuestro.webp",
    descripcion:
      "Un túnel de unos 290 metros inundado de agua dulce, lleno de estalactitas y estalagmitas, en el que se puede nadar. Se llega por un sendero de unos 2 km por la selva, con grabados y pinturas taínas.",
    precio: "Entrada al parque (se paga en Bayahibe)",
    duracion: "Medio día",
    consejo: "Id por la mañana: el sendero abre más o menos de 9:00 a 17:00.",
    masInfo:
      "La entrada se paga antes en la oficina del parque en Bayahibe. Si preferís ir con guía, el tour en bici eléctrica por Cotubanamá (desde 70 €) también pasa por cuevas y un cenote.",
    enlace: "https://www.lonelyplanet.com/points-of-interest/padre-nuestro/1559646",
    coords: [18.3739, -68.8135],
  },
  {
    id: "rio-partido",
    nombre: "Río Partido",
    categoria: "naturaleza",
    zona: "Reserva Científica Salcedo (Hermanas Mirabal)",
    foto: FOTOS + "rio-partido.webp",
    descripcion:
      "Uno de los ríos más bonitos del país, de un azul turquesa que parece de mentira. Se recorre a pie y nadando, unos 8 km entre pozas y paredes de roca en plena selva.",
    precio: "Tour desde Santo Domingo: ≈ 170 $",
    duracion: "Mínimo 3 horas de ruta",
    nivel: "Exigente",
    consejo: "Hace falta buena forma física: se camina, se nada y hay cuestas fuertes. Id con guía local y chaleco salvavidas.",
    masInfo:
      "El mejor acceso es por Villa Trina (Moca): parte del camino es pedregoso, pero es la opción más viable. La entrada por Jamao al Norte no se recomienda porque la carretera está muy mal.",
    enlace: "https://bookingadventures.com.do/dominicantour/santo-domingo-hiking-the-rio-partido-paradise/",
    coords: [19.5565, -70.411],
  },
  {
    id: "laguna-dudu",
    nombre: "Laguna Dudú",
    categoria: "naturaleza",
    zona: "Cabrera (costa norte)",
    foto: "https://upload.wikimedia.org/wikipedia/commons/8/84/Dudu_lagoon_%282359528937%29.jpg",
    credito: { texto: "Foto: gosheshe · CC BY 2.0", enlace: "https://commons.wikimedia.org/wiki/File:Dudu_lagoon_(2359528937).jpg" },
    descripcion:
      "Dos lagunas de agua dulce, azul cristalino, unidas por un túnel bajo tierra. Hay una tirolina que acaba en el agua, cuevas y se puede bucear.",
    precio: "Entrada ≈ 6 – 7 $ (sin confirmar)",
    duracion: "2 – 3 horas",
    consejo: "Está a 10 minutos de Playa Diamante: se puede juntar con el día de Cabrera.",
    enlace: "https://eldia.com.do/laguna-dudu-adrenalina-y-naturaleza-en-un-solo-destino/",
    coords: [19.5639, -69.9077],
  },
  {
    id: "cabrera",
    nombre: "Cabrera",
    categoria: "naturaleza",
    zona: "María Trinidad Sánchez (costa norte)",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/El_Saltadero%2C_Cabrera%2C_Rep%C3%BAblica_Dominicana_-_panoramio.jpg/960px-El_Saltadero%2C_Cabrera%2C_Rep%C3%BAblica_Dominicana_-_panoramio.jpg",
    credito: { texto: "Foto: josealfonso · CC BY-SA 3.0", enlace: "https://commons.wikimedia.org/wiki/File:El_Saltadero,_Cabrera,_Rep%C3%BAblica_Dominicana_-_panoramio.jpg" },
    descripcion:
      "Un rincón de la costa norte poco turístico, con acantilados, calas escondidas, cascadas y playas larguísimas con chiringuitos de marisco.",
    precio: "Casi todo gratis",
    duracion: "Día completo",
    puntos: [
      "Cabo Francés Viejo: acantilados y las ruinas de un faro.",
      "Playa El Bretón: cala pequeña cerrada por acantilados.",
      "El Saltadero: cascada desde la que se tiran los chavales del pueblo.",
      "Playa Diamante: arena blanca y agua fría y caliente mezcladas.",
      "Playa Arroyo Salado: más de 4 km de arena con restaurantes de marisco.",
    ],
    enlace: "https://acento.com.do/el-financiero/que-hacer-en-cabrera-el-paraiso-del-nordeste-9059255.html",
    coords: [19.642, -69.9037],
  },
  {
    id: "meson-de-la-cava",
    nombre: "Mesón de la Cava",
    categoria: "gastronomia",
    zona: "Santo Domingo",
    foto: FOTOS + "meson-de-la-cava.webp",
    descripcion:
      "Un restaurante dentro de una cueva natural de piedra caliza: se baja por unas escaleras y se cena bajo las rocas. Las reseñas de 2025 son muy buenas.",
    precio: "≈ 40 – 60 € por persona (todo incluido)",
    duracion: "Cena",
    consejo: "Reservad antes: +1 809 533 2818. En hora punta el servicio puede ir lento.",
    masInfo:
      "OpenTable lo sitúa en 31–50 $ por persona. A la cuenta se le suele sumar el 18 % de impuesto (ITBIS) y un 10 % de servicio. Dirección: Av. Mirador Sur 1.",
    enlace: "https://www.opentable.com/r/el-meson-de-la-cava-santo-domingo",
    coords: [18.4532, -69.9334],
  },
  {
    id: "valerio",
    nombre: "Valerio (Donde Valerio)",
    categoria: "jangueo",
    zona: "Playa Cosón, Las Terrenas · al lado de la villa",
    foto: FOTOS + "valerio.png",
    descripcion:
      "Chiringuito familiar de pescadores en la misma arena de Cosón. Pescado fresco, langosta y la piña colada servida dentro de la piña, que en las reseñas sale de 10. A veces hay música en directo.",
    precio: "Barato, según las reseñas",
    duracion: "Día de playa",
    consejo: "Solo aceptan efectivo: llevad pesos.",
    masInfo:
      "La carta es corta pero todo está bueno, según las reseñas. Teléfono: +1 809 909 1806.",
    enlace: "https://wanderlog.com/place/details/3194518/valerio-en-playa-cos%C3%B3n",
    coords: [19.3, -69.5874],
  },
  {
    id: "tumbonas-casa-coson",
    nombre: "Tumbonas (hotel Casa Cosón)",
    categoria: "jangueo",
    zona: "Playa Cosón, Las Terrenas",
    foto: FOTOS + "tumbonas-casa-coson.webp",
    descripcion:
      "Restaurante y bar de cócteles frente al mar, con tumbonas en la arena. Más rollo chill out que Valerio: para tomar algo tranquilos mirando el mar.",
    precio: "Precio medio (no publican carta)",
    duracion: "De 11:00 a 23:00",
    consejo: "La comida tiene opiniones mixtas, pero todas coinciden en que el sitio es precioso: ideal para unos cócteles.",
    masInfo: "Tienen pescado fresco y langosta. Es el bar del hotel Casa Cosón, a unos 7 km del centro de Las Terrenas.",
    enlace: "https://casacoson-beachhotel.com/en/restaurant/",
    coords: [19.2957, -69.5972],
  },
  {
    id: "santo-domingo",
    nombre: "Santo Domingo",
    categoria: "ciudades",
    zona: "Capital",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Santo_Domingo_-_Alcazar_de_Colon_02.JPG/960px-Santo_Domingo_-_Alcazar_de_Colon_02.JPG",
    credito: { texto: "Foto: Martin Falbisoner · CC BY-SA 4.0", enlace: "https://commons.wikimedia.org/wiki/File:Santo_Domingo_-_Alcazar_de_Colon_02.JPG" },
    descripcion:
      "La primera ciudad europea de América. Su Zona Colonial es Patrimonio de la Humanidad, con calles empedradas, casas de colores y mucha vida por la noche.",
    precio: "Free tour: la propina que queráis",
    duracion: "1 – 2 días",
    puntos: [
      "Zona Colonial: Catedral Primada, Alcázar de Colón, Calle de las Damas y Museo de las Casas Reales.",
      "Calle El Conde: la calle peatonal, de la Puerta del Conde al Parque Colón.",
      "Malecón: paseo junto al mar, mejor al atardecer.",
      "Los Tres Ojos: lagunas dentro de cuevas, a 8 km del centro (≈ 200 RD$).",
      "Cenar en el Mesón de la Cava, dentro de una cueva.",
    ],
    enlace: "https://www.guruwalk.com/es/santo-domingo",
    coords: [18.4715, -69.8868],
  },
  {
    id: "puerto-plata",
    nombre: "Puerto Plata",
    categoria: "ciudades",
    zona: "Costa norte",
    foto: FOTOS + "galeria-3.jpg",
    descripcion:
      "Ciudad con encanto, con casas victorianas de colores, calles decoradas y un malecón precioso al atardecer.",
    precio: "Pasear es gratis",
    duracion: "1 día",
    puntos: [
      "Calle de la Sombrilla y Paseo de Doña Blanca (la calle rosa).",
      "Fortaleza San Felipe, del siglo XVI, con el faro.",
      "Malecón al atardecer.",
      "Centro histórico: Parque Central, catedral y casas victorianas.",
      "Museo del Ámbar: fósiles de insectos atrapados en ámbar.",
    ],
    consejo: "⚠️ El teleférico está cerrado por obras hasta 2028 aproximadamente.",
    enlace: "https://www.godominicanrepublic.com/destinations/puerto-plata/",
    coords: [19.7934, -70.6884],
  },
  {
    id: "santiago",
    nombre: "Santiago de los Caballeros",
    categoria: "ciudades",
    zona: "El Cibao (interior)",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Santiago-de-los-Caballeros.jpg/960px-Santiago-de-los-Caballeros.jpg",
    credito: { texto: "Foto: Jabdiel Ventura · CC BY-SA 4.0", enlace: "https://commons.wikimedia.org/wiki/File:Santiago-de-los-Caballeros.jpg" },
    descripcion:
      "La segunda ciudad del país y la capital del tabaco y el ron. Más auténtica y menos turística que la costa.",
    precio: "Pasear es gratis",
    duracion: "Medio día – 1 día",
    puntos: [
      "Monumento a los Héroes de la Restauración: torre de unos 70 m con museo y vistas de toda la ciudad.",
      "Centro León: centro cultural con exposiciones.",
      "Visita a una fábrica de tabaco para ver cómo se hacen los puros.",
      "Gran Teatro del Cibao y la Catedral.",
    ],
    enlace: "https://www.diariolibre.com/actualidad/nacional/2024/04/08/explora-la-ciudad-de-santiago-de-los-caballeros/2664843",
    coords: [19.4509, -70.6947],
  },
  {
    id: "jarabacoa",
    nombre: "Jarabacoa",
    categoria: "ciudades",
    zona: "Cordillera Central",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Salto_jimenoa.jpg/960px-Salto_jimenoa.jpg",
    credito: { texto: "Foto: Will056t · CC BY-SA 4.0", enlace: "https://commons.wikimedia.org/wiki/File:Salto_jimenoa.jpg" },
    descripcion:
      "Pueblo de montaña, fresquito, entre pinos, ríos y cascadas. El sitio para aventura: rafting y barranquismo.",
    precio: "Cascadas gratis o con entrada pequeña",
    duracion: "1 – 2 días",
    puntos: [
      "Salto de Baiguate: gratis, con poza para bañarse.",
      "Saltos de Jimenoa: entrada pequeña. Mejor temprano y entre semana.",
      "Rafting en el río Yaque del Norte (rápidos de grado III–IV).",
      "Barranquismo en los cañones de la zona.",
    ],
    enlace: "https://www.godominicanrepublic.com/destinos/jarabacoa",
    coords: [19.1209, -70.6419],
  },
];

// Fotos para la galería (se abren en grande al pulsar)
const GALERIA = [
  FOTOS + "galeria-1.jpg",
  FOTOS + "galeria-4.jpg",
  FOTOS + "galeria-5.jpg",
  FOTOS + "galeria-6.jpg",
  FOTOS + "galeria-7.jpg",
  FOTOS + "galeria-santo-domingo.webp",
  FOTOS + "galeria-casetas-playa.webp",
  FOTOS + "galeria-mirador-costa.webp",
];

const FOTO_PORTADA = FOTOS + "portada.jpg";
