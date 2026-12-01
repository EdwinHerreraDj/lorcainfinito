/**
 * Textos de la página «La exposición».
 * TODO(cliente): horarios, precio, dirección exacta y fechas de la exposición.
 * Mientras no estén, la página remite a contacto para consultarlos.
 */
import clubDeJazzH from '../assets/obras/club-de-jazz-horizontal.jpg';
import laMascara from '../assets/obras/la-mascara.jpg';

export const seoExposicion = {
  titulo: 'Exposición sobre Federico García Lorca en Granada | Lorca Infinito',
  descripcion:
    'Exposición de ilustración contemporánea sobre Federico García Lorca en el Palacio de los Olvidados, en el Albaicín de Granada. Visitas guiadas y talleres.',
};

export const cabecera = {
  rotulo: 'La exposición · Granada',
  entradilla:
    'Una muestra de ilustración digital que recorre la vida y la obra de Federico García Lorca con la mirada de artistas de hoy. En pleno Albaicín, en el Palacio de los Olvidados.',
  imagen: clubDeJazzH,
  imagenAlt: 'Pianista tocando entre teclados gigantes y un saxofonista, en una composición de colores vivos.',
  pie: 'Club de jazz',
};

export const sobre = {
  rotulo: 'La muestra',
  titulo: 'Un viaje visual al corazón de su mundo creativo',
  parrafos: [
    'Lorca Infinito es una exposición única que celebra la vida y la obra del poeta granadino. A través de ilustraciones digitales inspiradas en sus poemas y en sus experiencias, su legado se convierte en un recorrido visual y emotivo.',
    'Cada pieza cuenta una historia, conecta emociones y relee su poesía desde una perspectiva actual. El arte, la literatura y la tecnología se dan la mano en un espacio donde la creatividad se funde con la memoria.',
    'El escenario no podía ser otro que Granada: el Palacio de los Olvidados, en el Albaicín, a un paso de los lugares que el propio Lorca recorrió.',
  ],
  imagen: laMascara,
  imagenAlt:
    'Dos rostros enfrentados en verde y ocre bajo una estatua de la Libertad roja, con pintura que gotea sobre ellos.',
  pie: 'La máscara',
};

export const visitas = {
  rotulo: 'Visitas',
  titulo: 'Recórrela acompañado',
  opciones: [
    {
      titulo: 'Visita guiada',
      texto:
        'Especialistas en la obra de Lorca te acompañan por cada pieza y por el contexto histórico y cultural que la inspira.',
    },
    {
      titulo: 'Grupos y centros educativos',
      texto:
        'Visitas y talleres adaptados a cada edad y nivel, pensados para descubrir a Lorca de una forma cercana y participativa.',
    },
    {
      titulo: 'Talleres',
      texto:
        'Actividades inspiradas en la poesía, el teatro y las técnicas artísticas que influyeron en Lorca, para todas las edades.',
    },
  ],
};

/** Preguntas frecuentes: solo con información confirmada. */
export const preguntas = [
  {
    pregunta: '¿Dónde está la exposición Lorca Infinito?',
    respuesta:
      'En el Palacio de los Olvidados, en el barrio del Albaicín de Granada. Desde el enlace «Cómo llegar» puedes abrir la ubicación en el mapa.',
  },
  {
    pregunta: '¿Qué tipo de obras se exponen?',
    respuesta:
      'Ilustraciones digitales de artistas internacionales inspiradas en la poesía, el teatro y la vida de Federico García Lorca. Cada obra va acompañada de un comentario que la relaciona con su legado.',
  },
  {
    pregunta: '¿Hay visitas guiadas?',
    respuesta:
      'Sí. Organizamos visitas guiadas con especialistas en la obra de Lorca, también para grupos y centros educativos. Escríbenos para reservar.',
  },
  {
    pregunta: '¿Es una exposición para todos los públicos?',
    respuesta:
      'Sí. Además de la visita, ofrecemos talleres pensados para todas las edades y niveles, desde quien descubre a Lorca por primera vez hasta quien lo conoce a fondo.',
  },
  {
    pregunta: '¿Cómo consulto horarios y precios?',
    respuesta:
      'Puedes llamarnos, escribirnos por WhatsApp o enviarnos un mensaje desde la página de contacto y te responderemos con toda la información actualizada.',
  },
];
