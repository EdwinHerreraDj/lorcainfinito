import { getCollection, type CollectionEntry } from 'astro:content';

export type Articulo = CollectionEntry<'lorquiario'>;

/** Artículos publicados, del más reciente al más antiguo. */
export async function articulosPublicados(): Promise<Articulo[]> {
  const todos = await getCollection('lorquiario', ({ data }) => !data.borrador);
  return todos.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

const formato = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
export const fechaLarga = (fecha: Date) => formato.format(fecha);

/** Minutos de lectura aproximados (200 palabras por minuto). */
export const minutosLectura = (texto = '') => Math.max(1, Math.round(texto.split(/\s+/).filter(Boolean).length / 200));
