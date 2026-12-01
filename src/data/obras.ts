/**
 * Colección de Lorca Infinito.
 * Para sustituir una imagen basta con cambiar el archivo en src/assets/obras/
 * manteniendo el nombre.
 *
 * TODO(cliente): autoría, técnica y año de cada obra, y el texto que la
 * acompaña en la exposición. Las imágenes verticales miden 449×628 px; si
 * existen originales a mayor resolución conviene sustituirlas.
 */
import type { ImageMetadata } from 'astro';

import alhambra from '../assets/obras/alhambra.jpg';
import alhambraTrazo from '../assets/obras/alhambra-trazo.jpg';
import antonito from '../assets/obras/antonito-el-camborio.jpg';
import duende from '../assets/obras/duende.jpg';
import duendeH from '../assets/obras/duende-horizontal.jpg';
import glamur from '../assets/obras/glamur.jpg';
import glamurH from '../assets/obras/glamur-horizontal.jpg';
import homeroH from '../assets/obras/homero-horizontal.jpg';
import elElegido from '../assets/obras/el-elegido.jpg';
import acordes from '../assets/obras/acordes-de-pasion.jpg';
import metamorfosis from '../assets/obras/metamorfosis.jpg';
import metamorfosisH from '../assets/obras/metamorfosis-horizontal.jpg';
import fantasia from '../assets/obras/fantasia.jpg';
import fantasiaH from '../assets/obras/fantasia-horizontal.jpg';
import elProceso from '../assets/obras/el-proceso.jpg';
import surrealista from '../assets/obras/surrealista.jpg';
import amigos from '../assets/obras/amigos.jpg';
import inocencia from '../assets/obras/inocencia.jpg';
import amantes from '../assets/obras/amantes.jpg';
import amantesH from '../assets/obras/amantes-horizontal.jpg';
import clubDeJazzH from '../assets/obras/club-de-jazz-horizontal.jpg';
import laMascara from '../assets/obras/la-mascara.jpg';
import laMascaraH from '../assets/obras/la-mascara-horizontal.jpg';
import cohenH from '../assets/obras/cohen-horizontal.jpg';
import espejoH from '../assets/obras/espejo-horizontal.jpg';

export const temas = ['Retrato', 'Poesía', 'Teatro', 'Música', 'Duende', 'Memoria'] as const;
export type Tema = (typeof temas)[number];

export interface Verso {
  lineas: string[];
  /** Poema u obra y libro de procedencia. */
  fuente: string;
}

export interface Obra {
  slug: string;
  titulo: string;
  tema: Tema;
  /** Versión vertical (formato cartel). */
  vertical?: ImageMetadata;
  /** Versión horizontal (formato panorámico). */
  horizontal?: ImageMetadata;
  /** Describe lo que se ve, no palabras clave. */
  alt: string;
  /** Una frase para listados y meta description. */
  resumen: string;
  /** Texto de la ficha: qué se ve y qué parte de Lorca evoca. */
  claves: string[];
  verso?: Verso;
}

/**
 * Los textos de «claves» son una propuesta editorial basada en la obra de
 * Lorca y en lo que muestra cada imagen.
 * TODO(cliente): sustituirlos o completarlos con el comentario de cada artista.
 */
export const obras: Obra[] = [
  {
    slug: 'alhambra',
    titulo: 'Alhambra',
    tema: 'Retrato',
    vertical: alhambra,
    alt: 'Silueta azul de Federico García Lorca con pajarita sobre el perfil de la Alhambra, con su firma en blanco.',
    resumen: 'La silueta del poeta se funde con el perfil de la Alhambra: Lorca y Granada convertidos en una sola imagen.',
    claves: [
      'Un rostro sin rasgos, reconocible solo por el peinado y la pajarita, se recorta en azul sobre la colina de la Alhambra. Al pie, la firma del poeta, la misma que estampaba en cartas y dibujos.',
      'Granada atraviesa toda la obra de Lorca: sus ríos, sus calles, su Vega. Nació a pocos kilómetros de la ciudad, en Fuente Vaqueros, y en ella se formó como músico, poeta y dramaturgo.',
    ],
    verso: {
      lineas: ['Los dos ríos de Granada,', 'uno llanto y otro sangre.'],
      fuente: 'Baladilla de los tres ríos. Poema del cante jondo',
    },
  },
  {
    slug: 'antonito-el-camborio',
    titulo: 'Antoñito el Camborio',
    tema: 'Poesía',
    vertical: antonito,
    alt: 'Joven con sombrero y traje verde que alza un limón junto a un río, entre dos guardias a caballo y bajo una luna grande.',
    resumen: 'El protagonista del Romancero gitano camina hacia Sevilla entre limones, guardias a caballo y una luna enorme.',
    claves: [
      'Un joven de traje verde alza un limón junto al río mientras dos jinetes con tricornio lo flanquean. Al fondo, la silueta de una ciudad y una luna que lo ilumina todo.',
      'La escena procede del «Prendimiento de Antoñito el Camborio en el camino de Sevilla», uno de los romances del Romancero gitano (1928). Antoñito va a ver los toros, se entretiene tirando limones al agua y acaba detenido por la Guardia Civil.',
    ],
    verso: {
      lineas: ['A la mitad del camino', 'cortó limones redondos,', 'y los fue tirando al agua', 'hasta que la puso de oro.'],
      fuente: 'Prendimiento de Antoñito el Camborio en el camino de Sevilla. Romancero gitano',
    },
  },
  {
    slug: 'duende',
    titulo: 'Duende',
    tema: 'Duende',
    vertical: duende,
    horizontal: duendeH,
    alt: 'Caricatura de Lorca con chistera verde y pajarita roja entre libros, una guitarra y el perfil de la Alhambra.',
    resumen: 'Lorca convertido en un duende con chistera, entre libros, una guitarra y la Alhambra.',
    claves: [
      'Una caricatura de Lorca, vestido de verde y con chistera, se pasea entre libros abiertos, una guitarra, una libélula y la Alhambra dibujada a línea. Es un Lorca juguetón, casi de cuento.',
      'En 1933, en Buenos Aires, Lorca pronunció la conferencia «Juego y teoría del duende». En ella definió el duende como un poder misterioso que todos sienten y ningún filósofo explica, una lucha con la muerte que da al arte su temblor verdadero.',
    ],
    verso: {
      lineas: ['El duende no llega si no ve posibilidad de muerte.'],
      fuente: 'Juego y teoría del duende, 1933',
    },
  },
  {
    slug: 'glamur',
    titulo: 'Glamur',
    tema: 'Retrato',
    vertical: glamur,
    horizontal: glamurH,
    alt: 'Lorca sentado con chistera y boquilla, en estilo art déco sobre un fondo naranja.',
    resumen: 'Un Lorca elegante y teatral, con chistera y boquilla, en clave de cartel art déco.',
    claves: [
      'Chistera, boquilla y traje de etiqueta sobre un fondo de naranjas planos. La ilustración recupera la estética de los carteles de los años veinte y treinta, la época en que Lorca triunfaba.',
      'Entre 1933 y 1934 vivió en Buenos Aires uno de sus mayores éxitos: Bodas de sangre llenó teatros y el poeta granadino se convirtió en una celebridad, aclamado en la prensa y en los salones.',
    ],
  },
  {
    slug: 'homero',
    titulo: 'Homero',
    tema: 'Duende',
    horizontal: homeroH,
    alt: 'Lorca de frente con media cara convertida en calavera, entre dos grandes flechas rojas sobre un fondo verde azulado.',
    resumen: 'Media cara viva y media calavera: la muerte que Lorca nombró en tantos de sus versos.',
    claves: [
      'El poeta mira de frente, con una mitad del rostro convertida en calavera. Dos grandes formas rojas lo encierran como un telón o como una amenaza, sobre un fondo frío de columnas.',
      'La muerte es una presencia constante en la obra de Lorca, de los romances al Llanto por Ignacio Sánchez Mejías. La imagen la lleva a su propio rostro, inevitablemente unida a su asesinato en 1936.',
    ],
    verso: {
      lineas: ['A las cinco de la tarde.', 'Eran las cinco en punto de la tarde.'],
      fuente: 'La cogida y la muerte. Llanto por Ignacio Sánchez Mejías',
    },
  },
  {
    slug: 'el-elegido',
    titulo: 'El elegido',
    tema: 'Duende',
    vertical: elElegido,
    alt: 'Rostro de Lorca en un cielo de tormenta atravesado por un rayo amarillo, sobre un camino con dos hombres de espaldas.',
    resumen: 'El rostro de Lorca se alza en un cielo de tormenta sobre un camino que dos hombres recorren de espaldas.',
    claves: [
      'El rostro del poeta ocupa el cielo, atravesado por un rayo amarillo. Abajo, dos figuras caminan de espaldas por un sendero entre árboles, hacia un lugar que no vemos.',
      'Los caminos que no llevan a ninguna parte y los presentimientos aparecen a menudo en sus poemas, como en la «Canción de jinete», donde el viajero sabe desde el principio que no llegará a su destino.',
    ],
    verso: {
      lineas: ['Aunque sepa los caminos', 'yo nunca llegaré a Córdoba.'],
      fuente: 'Canción de jinete. Canciones',
    },
  },
  {
    slug: 'acordes-de-pasion',
    titulo: 'Acordes de pasión',
    tema: 'Música',
    vertical: acordes,
    alt: 'Lorca tocando el piano mientras las partituras se elevan a su alrededor.',
    resumen: 'Lorca al piano, rodeado de partituras que vuelan: el músico que fue antes de ser poeta.',
    claves: [
      'El poeta toca el piano con los ojos entornados mientras las partituras se levantan y giran a su alrededor, como si la música se escapara del atril.',
      'Antes que poeta, Lorca quiso ser músico. Estudió piano en Granada con Antonio Segura Mesa, a cuya memoria dedicó su primer libro, Impresiones y paisajes (1918), y más tarde colaboró con Manuel de Falla y armonizó canciones populares.',
    ],
  },
  {
    slug: 'metamorfosis',
    titulo: 'Metamorfosis',
    tema: 'Retrato',
    vertical: metamorfosis,
    horizontal: metamorfosisH,
    alt: 'Retrato de Lorca partido en dos: una mitad en blanco y negro y la otra pintada, con remolinos de color y un patio con flores.',
    resumen: 'Un retrato partido en dos: el Lorca de las fotografías y el Lorca que se transforma en pintura.',
    claves: [
      'Una mitad del rostro conserva el blanco y negro de las fotografías de época; la otra se ha convertido en pintura, con remolinos de color, un árbol y un patio lleno de macetas.',
      'Es la doble vida de Lorca: el hombre que existió y el mito que no deja de transformarse cada vez que alguien vuelve a leerlo, a representarlo o, como aquí, a pintarlo.',
    ],
  },
  {
    slug: 'fantasia',
    titulo: 'Fantasía',
    tema: 'Duende',
    vertical: fantasia,
    horizontal: fantasiaH,
    alt: 'Lorca en penumbra contempla la llama de una vela rodeado de libélulas.',
    resumen: 'En la penumbra, Lorca contempla la llama de una vela mientras las libélulas revolotean.',
    claves: [
      'La única luz de la escena sale de una vela. El rostro del poeta emerge de la oscuridad, pensativo, y a su alrededor flotan libélulas y pequeñas chispas.',
      'La llama que medita es una imagen del propio Lorca, que en Poema del cante jondo dedicó un poema entero al candil y a su fuego quieto.',
    ],
    verso: {
      lineas: ['¡Oh, qué grave medita', 'la llama del candil!'],
      fuente: 'Candil. Poema del cante jondo',
    },
  },
  {
    slug: 'el-proceso',
    titulo: 'El proceso',
    tema: 'Poesía',
    vertical: elProceso,
    alt: 'Sala de un tribunal en la que Lorca, con traje oscuro, sostiene un ejemplar del Romancero gitano.',
    resumen: 'Lorca, con el Romancero gitano en la mano, ante un tribunal: la poesía frente al poder.',
    claves: [
      'Un tribunal de madera oscura, un juez inclinado sobre sus papeles y, en primer plano, Lorca con un ejemplar del Romancero gitano de cubierta amarilla y roja.',
      'El Romancero gitano dio voz a los marginados y retrató sin miedo a la autoridad, como en el «Romance de la Guardia Civil española». La escena convierte el libro en prueba de un juicio que es, en el fondo, el de la libertad de crear.',
    ],
    verso: {
      lineas: ['Los caballos negros son.', 'Las herraduras son negras.'],
      fuente: 'Romance de la Guardia Civil española. Romancero gitano',
    },
  },
  {
    slug: 'alhambra-trazo',
    titulo: 'Alhambra',
    tema: 'Retrato',
    vertical: alhambraTrazo,
    alt: 'Dibujo a línea del rostro de Lorca sobre fondo ocre, con el perfil de la Alhambra y su firma.',
    resumen: 'Un retrato a línea, de trazo limpio, con la Alhambra y la firma del poeta.',
    claves: [
      'Unas pocas líneas bastan para el rostro, el cuello de la camisa y el perfil de la Alhambra, sobre un fondo ocre de papel antiguo. Abajo, de nuevo, su firma.',
      'Lorca también dibujaba, con un trazo sencillo y lírico. En 1927 expuso sus dibujos en las Galerías Dalmau de Barcelona, y muchos de sus libros y cartas van acompañados de ellos.',
    ],
  },
  {
    slug: 'surrealista',
    titulo: 'Surrealista',
    tema: 'Poesía',
    vertical: surrealista,
    alt: 'Composición en blanco y negro con el perfil de Lorca, un árbol desnudo, mariposas y una bailarina diminuta.',
    resumen: 'Perfil, árbol, mariposas y una bailarina diminuta: el Lorca más onírico en blanco y negro.',
    claves: [
      'El perfil del poeta se mezcla con una puerta, un árbol sin hojas, una silla, unas manos y una bailarina minúscula. Todo en blanco y negro, como en un sueño.',
      'El viaje a Nueva York (1929-1930) llevó su poesía hacia imágenes más libres y desconcertantes, cercanas al surrealismo que conocía bien por su amistad con Dalí y Buñuel. De allí nació Poeta en Nueva York.',
    ],
    verso: {
      lineas: [
        'Asesinado por el cielo,',
        'entre las formas que van hacia la sierpe',
        'y las formas que buscan el cristal,',
        'dejaré crecer mis cabellos.',
      ],
      fuente: 'Vuelta de paseo. Poeta en Nueva York',
    },
  },
  {
    slug: 'amigos',
    titulo: 'Amigos',
    tema: 'Memoria',
    vertical: amigos,
    alt: 'Lorca junto a un joven con gafas redondas en una calle de edificios antiguos, en tonos sepia.',
    resumen: 'Lorca y un amigo en una calle antigua, en sepia: la amistad como parte de su obra.',
    claves: [
      'Dos hombres miran a cámara en una calle de balcones y farolas, con el tono sepia de una fotografía antigua. Uno es Lorca, con su pajarita; el otro, un joven de gafas redondas.',
      'La amistad fue esencial para Lorca. En la Residencia de Estudiantes de Madrid y entre los poetas de la Generación del 27 encontró complicidad, debate y una manera compartida de entender el arte.',
    ],
  },
  {
    slug: 'inocencia',
    titulo: 'Inocencia',
    tema: 'Memoria',
    vertical: inocencia,
    alt: 'Una niña subida a una pila de libros mira un espejo barroco en el que aparece el retrato de Lorca.',
    resumen: 'Una niña subida a unos libros descubre a Lorca dentro de un espejo.',
    claves: [
      'Una niña se sube a una pila de libros para alcanzar un espejo barroco. Dentro no está su reflejo, sino el retrato de Lorca, que la mira con la mano en la mejilla.',
      'La infancia es uno de los grandes territorios de su poesía, llena de canciones, nanas y preguntas de niño. Muchos lo descubren así, de pequeños, en un libro de texto o en una canción.',
    ],
    verso: {
      lineas: ['Mamá,', 'yo quiero ser de plata.', 'Hijo,', 'tendrás mucho frío.'],
      fuente: 'Canción tonta. Canciones',
    },
  },
  {
    slug: 'amantes',
    titulo: 'Amantes',
    tema: 'Poesía',
    vertical: amantes,
    horizontal: amantesH,
    alt: 'Lorca sobre un fondo morado mientras varias manos le ofrecen rosas.',
    resumen: 'Sobre un fondo morado, muchas manos ofrecen rosas al poeta.',
    claves: [
      'Un fondo morado y nocturno, y una docena de manos que surgen de los lados para ofrecer rosas al poeta, que mira hacia otro lugar.',
      'El amor recorre su obra de principio a fin y alcanza su expresión más íntima en los Sonetos del amor oscuro, escritos en sus últimos años y publicados décadas después de su muerte.',
    ],
    verso: {
      lineas: ['Tengo miedo a perder la maravilla', 'de tus ojos de estatua'],
      fuente: 'Soneto de la dulce queja. Sonetos del amor oscuro',
    },
  },
  {
    slug: 'club-de-jazz',
    titulo: 'Club de jazz',
    tema: 'Música',
    horizontal: clubDeJazzH,
    alt: 'Pianista tocando entre teclados gigantes y un saxofonista, en una composición de colores vivos.',
    resumen: 'Teclados gigantes, un saxofonista y un pianista: el ritmo de la Nueva York que deslumbró a Lorca.',
    claves: [
      'Un pianista toca entre teclados que se retuercen por toda la composición mientras un saxofonista se balancea al fondo. Amarillos, azules y negros vibran como una partitura.',
      'En Nueva York, Lorca descubrió Harlem y la música negra, que le pareció lo más vivo de la ciudad. A ella dedicó uno de los poemas más intensos de Poeta en Nueva York.',
    ],
    verso: {
      lineas: ['¡Ay, Harlem! ¡Ay, Harlem! ¡Ay, Harlem!'],
      fuente: 'El rey de Harlem. Poeta en Nueva York',
    },
  },
  {
    slug: 'la-mascara',
    titulo: 'La máscara',
    tema: 'Teatro',
    vertical: laMascara,
    horizontal: laMascaraH,
    alt: 'Dos rostros enfrentados en verde y ocre bajo una estatua de la Libertad roja, con pintura que gotea sobre ellos.',
    resumen: 'Dos rostros enfrentados bajo la estatua de la Libertad: la máscara, el teatro y la Nueva York de Lorca.',
    claves: [
      'Un rostro verde, casi una careta, se superpone a otro en tonos ocres. Sobre ellos se alza una estatua de la Libertad en rojo, con la antorcha encendida, y la pintura gotea hasta mancharlo todo.',
      'Las máscaras ocupan un lugar central en su teatro más arriesgado, como El público (1930), donde los personajes se cambian de disfraz para mostrar lo que esconden. Para Lorca, el teatro debía quitar caretas, no ponerlas.',
    ],
    verso: {
      lineas: ['El teatro es poesía que se levanta del libro y se hace humana.'],
      fuente: 'Federico García Lorca, 1936',
    },
  },
  {
    slug: 'cohen',
    titulo: 'Cohen',
    tema: 'Música',
    horizontal: cohenH,
    alt: 'Retrato de Lorca con pajarita roja dentro de la boca de una guitarra, junto a un hombre con sombrero que canta ante un micrófono.',
    resumen: 'Lorca dentro de una guitarra y un cantante con sombrero: el homenaje de Leonard Cohen al poeta.',
    claves: [
      'El retrato de Lorca, con su pajarita roja, ocupa la boca de una guitarra. A su lado, un hombre con sombrero canta con los ojos cerrados, agarrado al micrófono.',
      'Leonard Cohen descubrió a Lorca en su adolescencia y nunca lo abandonó: llamó Lorca a su hija, adaptó «Pequeño vals vienés» en su canción «Take This Waltz» y lo recordó en su discurso del Premio Príncipe de Asturias de las Letras, en 2011.',
    ],
    verso: {
      lineas: ['En Viena hay diez muchachas,', 'un hombro donde solloza la muerte'],
      fuente: 'Pequeño vals vienés. Poeta en Nueva York',
    },
  },
  {
    slug: 'espejo',
    titulo: 'Espejo',
    tema: 'Memoria',
    horizontal: espejoH,
    alt: 'Una niña mira un espejo en el que se dibuja el contorno del rostro de Lorca y el símbolo del infinito.',
    resumen: 'Una niña frente a un espejo donde Lorca es solo un contorno y un infinito.',
    claves: [
      'Una niña de vestido antiguo se asoma a un espejo. Dentro solo hay una línea: el contorno del rostro de Lorca y, en lugar de pajarita, el símbolo del infinito.',
      'Es la imagen que da nombre a este proyecto: un Lorca que no se agota, que cada generación vuelve a dibujar con sus propios trazos.',
    ],
  },
];

export const obraPorSlug = (slug: string) => obras.find((o) => o.slug === slug);

/** Imagen principal de una obra: la vertical si existe, si no la horizontal. */
export const imagenPrincipal = (obra: Obra) => (obra.vertical ?? obra.horizontal)!;

export const temasConObras = temas.filter((t) => obras.some((o) => o.tema === t));
