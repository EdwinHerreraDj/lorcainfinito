/**
 * Datos generales de Lorca Infinito.
 * Todo lo que sea contacto, navegación o identidad se edita aquí.
 */

export const site = {
  nombre: 'Lorca Infinito',
  nombreLegal: 'Asociación Cultural Lorca Infinito',
  url: 'https://lorcainfinito.es',
  idioma: 'es-ES',
  lema: 'Arte contemporáneo en torno a Federico García Lorca',
  descripcion:
    'Asociación cultural de Granada que reinterpreta la vida y la obra de Federico García Lorca a través del arte contemporáneo.',
  imagenSocial: '/og/lorca-infinito.jpg',

  contacto: {
    // TODO(cliente): confirmar que el correo definitivo es @lorcainfinito.com (el dominio de la web es .es).
    email: 'info@lorcainfinito.com',
    telefono: '+34 670 32 21 56',
    telefonoHref: '+34670322156',
    // TODO(cliente): confirmar que este número atiende WhatsApp.
    whatsapp: '34670322156',
    direccion: {
      calle: 'Paseo del Emperador Carlos V, 1',
      codigoPostal: '18007',
      ciudad: 'Granada',
      provincia: 'Granada',
      pais: 'ES',
    },
  },

  exposicion: {
    lugar: 'Palacio de los Olvidados',
    barrio: 'Albaicín',
    ciudad: 'Granada',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Palacio+de+los+Olvidados+Granada',
    // TODO(cliente): horarios, precio de entrada y dirección exacta de la exposición.
  },

  // Datos para el aviso legal y la política de privacidad. Los vacíos no se muestran.
  datosLegales: {
    // TODO(cliente): NIF de la asociación.
    nif: '',
    // TODO(cliente): registro de asociaciones y número de inscripción.
    registro: '',
  },

  // TODO(cliente): enlaces reales a redes sociales. Las que estén vacías no se muestran.
  redes: [
    { nombre: 'Instagram', url: '' },
    { nombre: 'Facebook', url: '' },
    { nombre: 'YouTube', url: '' },
  ],

  navegacion: [
    { texto: 'La asociación', href: '/la-asociacion' },
    { texto: 'La exposición', href: '/exposicion' },
    { texto: 'Colección', href: '/coleccion' },
    { texto: 'Investigación', href: '/investigacion' },
    { texto: 'Lorquiario', href: '/lorquiario' },
    { texto: 'Contacto', href: '/contacto' },
  ],

  legal: [
    { texto: 'Aviso legal', href: '/aviso-legal' },
    { texto: 'Privacidad', href: '/privacidad' },
    { texto: 'Cookies', href: '/cookies' },
  ],
} as const;

export const direccionCompleta = `${site.contacto.direccion.calle}, ${site.contacto.direccion.codigoPostal} ${site.contacto.direccion.ciudad}`;

export const whatsappHref = (mensaje = 'Hola, me gustaría recibir información sobre Lorca Infinito.') =>
  `https://wa.me/${site.contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const redesActivas = site.redes.filter((r) => r.url);
