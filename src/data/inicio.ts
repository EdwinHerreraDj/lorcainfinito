/**
 * Textos de la página de inicio.
 */
import fondoAlhambra from '../assets/inicio/alhambra-blanco-y-negro.jpg';
import bombines from '../assets/inicio/hero-bombines.jpg';
import laMascara from '../assets/obras/la-mascara.jpg';
import metamorfosis from '../assets/obras/metamorfosis-horizontal.jpg';

export const seoInicio = {
  titulo: 'Lorca Infinito · Arte sobre García Lorca en Granada',
  descripcion:
    'Asociación cultural de Granada que reinterpreta la vida y la obra de Federico García Lorca con arte contemporáneo. Exposición en el Palacio de los Olvidados.',
};

export const hero = {
  antetitulo: 'Asociación cultural · Granada',
  titulo: 'Lorca Infinito',
  subtitulo: 'Arte contemporáneo en torno a Federico García Lorca, desde Granada',
  entradilla:
    'Artistas de distintos países reinterpretan la vida, los versos y los amigos del poeta granadino. Una colección que se recorre como se lee un poema: con los ojos, con la memoria y con duende.',
  acciones: [
    { texto: 'Descubre la exposición', href: '/exposicion', principal: true },
    { texto: 'Recorre la colección', href: '/coleccion', principal: false },
  ],
  /** Fotografía de fondo en blanco y negro (decorativa). TODO(cliente): confirmar derechos de uso. */
  fondo: fondoAlhambra,
  imagen: bombines,
  imagenAlt:
    'Ilustración de dos hombres con bombín y pajarita sobre un fondo de partituras en tonos rojos.',
  // TODO(cliente): título de esta obra. Mientras no lo haya, el pie solo nombra la colección.
  pieDeObra: '',
};

export const citaPrincipal = {
  texto: 'La poesía no quiere adeptos, quiere amantes.',
  autor: 'Federico García Lorca',
};

export const asociacion = {
  antetitulo: 'Quiénes somos',
  titulo: 'Una asociación que mira a Lorca a través del arte',
  parrafos: [
    'Lorca Infinito nace en Granada, la ciudad donde todo empezó para Federico, con un propósito claro: preservar, difundir y mantener viva su herencia literaria, artística y personal.',
    'Lo hacemos de una forma distinta. En lugar de vitrinas y manuscritos, invitamos a artistas internacionales a crear obra nueva a partir de sus poemas, sus inquietudes, sus amistades y su peripecia vital. Cada pieza llega acompañada de un comentario que la conecta con el universo lorquiano.',
    'Queremos ser un puente entre generaciones y abrir espacios de diálogo sobre los valores que atraviesan su obra: la libertad, la justicia y la diversidad.',
  ],
  accion: { texto: 'Conoce la asociación', href: '/la-asociacion' },
  imagen: metamorfosis,
  imagenAlt:
    'Retrato de Lorca partido en dos: una mitad en blanco y negro y la otra pintada, con remolinos de color y un patio con flores.',
  pieDeObra: 'Metamorfosis',
};

export const exposicion = {
  antetitulo: 'La exposición',
  titulo: 'Lorca Infinito en el Palacio de los Olvidados',
  parrafos: [
    'En pleno Albaicín, el Palacio de los Olvidados acoge nuestra muestra de ilustración digital dedicada a Federico García Lorca: un recorrido en el que cada obra cuenta una historia y relee su poesía con una mirada de hoy.',
    'Un romance convertido en escena, un retrato partido en dos, un tribunal, un piano, un espejo. Cada pieza abre una puerta distinta al mundo creativo del poeta, y el visitante no se limita a mirar: entra.',
  ],
  puntos: [
    'Ilustración digital de artistas internacionales',
    'Obras comentadas que enlazan cada pieza con su poesía, su teatro y su vida',
    'Visitas guiadas con especialistas en la obra de Lorca',
  ],
  acciones: [
    { texto: 'Planifica tu visita', href: '/exposicion', principal: true },
    { texto: 'Pregunta por horarios', href: '/contacto', principal: false },
  ],
  imagen: laMascara,
  imagenAlt:
    'Dos rostros enfrentados en verde y ocre bajo una estatua de la Libertad roja, con pintura que gotea sobre ellos.',
  pieDeObra: 'La máscara',
};

/** Obras que se muestran en la portada (por slug, en este orden). */
export const obrasDestacadas = [
  'antonito-el-camborio',
  'duende',
  'el-elegido',
  'inocencia',
  'glamur',
  'acordes-de-pasion',
  'el-proceso',
  'amantes',
];

/** Cada actividad lleva una obra (por slug) que aparece al pasar el ratón. */
export const actividades = {
  antetitulo: 'Lo que hacemos',
  titulo: 'Lorca, para todos los públicos',
  entradilla:
    'Desde Granada organizamos actividades para acercar a Lorca a quien lo lee por primera vez y a quien se lo sabe de memoria.',
  lista: [
    {
      titulo: 'Exposiciones',
      obra: 'glamur',
      texto:
        'Recorridos visuales inspirados en su poesía y su teatro, pensados para despertar los sentidos y conectar el arte con las emociones.',
    },
    {
      titulo: 'Visitas guiadas',
      obra: 'el-proceso',
      texto:
        'Especialistas que te acompañan por el contexto histórico y cultural de cada obra y de cada etapa de su vida.',
    },
    {
      titulo: 'Talleres',
      obra: 'surrealista',
      texto:
        'Propuestas inspiradas en la poesía, el teatro y las técnicas artísticas que marcaron a Lorca, para todas las edades y niveles.',
    },
    {
      titulo: 'Recitales y teatro',
      obra: 'acordes-de-pasion',
      texto: 'Lecturas poéticas y representaciones que devuelven sus versos al lugar donde nacieron: la voz.',
    },
    {
      titulo: 'Conferencias y encuentros',
      obra: 'fantasia',
      texto:
        'Espacios de diálogo sobre la libertad, la justicia y la diversidad, los valores que recorren toda su obra.',
    },
  ],
};

export const cronologia = {
  antetitulo: 'El poeta',
  titulo: 'Una vida en siete fechas',
  entradilla:
    'Treinta y ocho años bastaron para cambiar la poesía y el teatro en español. Estos son algunos de los momentos que inspiran nuestra colección.',
  hitos: [
    { anio: '1898', texto: 'Nace el 5 de junio en Fuente Vaqueros, en la Vega de Granada.' },
    {
      anio: '1919',
      texto: 'Llega a la Residencia de Estudiantes de Madrid, donde traba amistad con Dalí y Buñuel.',
    },
    { anio: '1928', texto: 'Publica el <em>Romancero gitano</em> y se convierte en una de las voces más populares de su generación.' },
    { anio: '1929', texto: 'Viaja a Nueva York y a Cuba. De esa experiencia nacerá <em>Poeta en Nueva York</em>.' },
    {
      anio: '1932',
      texto: 'Dirige La Barraca, el teatro universitario que lleva a los clásicos por los pueblos de España.',
    },
    { anio: '1933', texto: 'Estrena <em>Bodas de sangre</em>, la primera de sus grandes tragedias.' },
    {
      anio: '1936',
      texto: 'Termina <em>La casa de Bernarda Alba</em>. En agosto es asesinado en el camino de Víznar a Alfacar.',
    },
  ],
};

export const versos = {
  antetitulo: 'Su palabra',
  titulo: 'Lorca en sus versos',
  lista: [
    {
      versos: [
        'Si muero,',
        'dejad el balcón abierto.',
        'El niño come naranjas.',
        '(Desde mi balcón lo veo.)',
        'El segador siega el trigo.',
        '(Desde mi balcón lo siento.)',
        '¡Si muero,',
        'dejad el balcón abierto!',
      ],
      poema: 'Despedida',
      obra: 'Canciones, 1927',
    },
    {
      versos: [
        'No te conoce el toro ni la higuera,',
        'ni caballos ni hormigas de tu casa.',
        'No te conoce el niño ni la tarde',
        'porque te has muerto para siempre.',
      ],
      poema: 'Alma ausente',
      obra: 'Llanto por Ignacio Sánchez Mejías, 1935',
    },
    {
      versos: [
        'Oye, hijo mío, el silencio.',
        'Es un silencio ondulado,',
        'un silencio,',
        'donde resbalan valles y ecos',
        'y que inclina las frentes',
        'hacia el suelo.',
      ],
      poema: 'El silencio',
      obra: 'Poema del cante jondo, 1931',
    },
    {
      versos: ['Mariposa del aire,', 'qué hermosa eres,', 'mariposa del aire', 'dorada y verde.'],
      poema: '',
      obra: 'Así que pasen cinco años, 1931',
    },
    {
      versos: [
        'Hoy siento en el corazón',
        'un vago temblor de estrellas,',
        'pero mi senda se pierde',
        'en el alma de la niebla.',
      ],
      poema: 'Canción otoñal',
      obra: 'Libro de poemas, 1921',
    },
  ],
};

export const llamada = {
  titulo: 'Ven a conocer Lorca Infinito',
  texto:
    'Escríbenos para reservar una visita guiada, proponer una colaboración o, simplemente, contarnos qué te hace sentir Lorca.',
};
