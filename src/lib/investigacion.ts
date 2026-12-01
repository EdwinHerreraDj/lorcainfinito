import { getCollection, type CollectionEntry } from 'astro:content';

export type Investigacion = CollectionEntry<'investigacion'>;

/** Investigaciones en el orden fijado por la asociación. */
export async function investigaciones(): Promise<Investigacion[]> {
  return (await getCollection('investigacion')).sort((a, b) => a.data.orden - b.data.orden);
}

export const numeroExpediente = (orden: number) => String(orden).padStart(2, '0');
