/**
 * Ayudas para datos estructurados (schema.org).
 */
import { site } from '../config/site';

export interface Miga {
  texto: string;
  /** Ruta absoluta desde la raíz (/coleccion). La última miga puede ir sin enlace. */
  href?: string;
}

export const urlAbsoluta = (ruta: string) => new URL(ruta, site.url).href;

export function migasJsonLd(migas: Miga[], rutaActual: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: migas.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.texto,
      item: urlAbsoluta(m.href ?? rutaActual),
    })),
  };
}

export const organizacionRef = { '@id': `${site.url}/#organizacion` };
