/** Ruta pública sin «.html», sin «/index» y sin barra final: /coleccion/duende */
export const rutaLimpia = (pathname: string) =>
  pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';
