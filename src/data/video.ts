/**
 * Vídeo de presentación: versión vertical (móvil) y horizontal (ordenador).
 * Los archivos están en public/video/. La transcripción es la locución completa.
 */
import portadaVertical from '../assets/video/portada-vertical.jpg';
import portadaHorizontal from '../assets/video/portada-horizontal.jpg';

export const video = {
  titulo: 'Lorca Infinito: hay voces que el tiempo no consigue apagar',
  descripcion:
    'Presentación de Lorca Infinito, asociación cultural de Granada que reinterpreta la vida y la obra de Federico García Lorca a través del arte.',
  vertical: '/video/lorca-infinito-vertical.mp4',
  horizontal: '/video/lorca-infinito-horizontal.mp4',
  portadaVertical,
  portadaHorizontal,
  duracionIso: 'PT1M8S',
  publicado: '2026-12-01',
  transcripcion: [
      "Hay voces que el tiempo no consigue apagar. Palabras que atraviesan generaciones, que habitan en los silencios y encuentran nuevas formas de volver a nacer. En Granada, entre la luz de sus calles y la memoria de sus rincones, nace Lorca Infinito.",
      "Un espacio donde la poesía se transforma en imagen, el arte en emoción y la memoria en presente. Una asociación cultural que invita a descubrir, sentir y reinterpretar el universo de Federico García Lorca. A través de la pintura, la ilustración, el teatro, la música y la palabra, su legado encuentra nuevas miradas, nuevas sensibilidades y nuevas maneras de permanecer.",
      "Porque Lorca no pertenece únicamente al pasado. Pertenece a quienes lo leen, a quienes lo sienten, y a quienes encuentran en el arte una forma de libertad.",
      "No se trata solamente de recordar al poeta. Se trata de mantener viva su poesía. Lorca Infinito. Porque hay voces que nunca terminan de escribirse."
  ],
};
