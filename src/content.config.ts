import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Lorquiario: artículos y prensa. Cada artículo es un archivo .md en
 * src/content/lorquiario/. El nombre del archivo es la URL.
 */
const lorquiario = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lorquiario' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string().max(170),
      fecha: z.coerce.date(),
      actualizado: z.coerce.date().optional(),
      categoria: z.enum(['Arte y literatura', 'Cultura y tradición', 'Ensayo', 'Granada lorquiana', 'Prensa']),
      etiquetas: z.array(z.string()).default([]),
      imagen: image(),
      imagenAlt: z.string(),
      pieImagen: z.string().optional(),
      autor: z.string().default('Lorca Infinito'),
      borrador: z.boolean().default(false),
    }),
});

/**
 * Investigación: expedientes del fondo documental de Lorca Infinito.
 * Cada archivo .md es una investigación con la foto del documento original.
 * El texto se publica tal cual lo entrega la asociación.
 */
const investigacion = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/investigacion' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string().max(170),
      orden: z.number(),
      fecha: z.coerce.date(),
      imagen: image(),
      imagenAlt: z.string(),
      pie: z.string(),
      fondo: z.string(),
      documento: z.string(),
      fechaDocumento: z.string(),
      lugar: z.string(),
      autorDocumento: z.string(),
      personas: z.array(z.string()).default([]),
    }),
});

export const collections = { lorquiario, investigacion };
