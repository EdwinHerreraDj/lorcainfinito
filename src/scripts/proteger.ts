/**
 * Disuasión básica para los documentos del fondo documental: sin menú contextual,
 * sin arrastrar y sin «mantener pulsado para guardar» en móvil.
 * No impide una captura de pantalla; la protección real es la marca de agua incrustada.
 */
document.querySelectorAll<HTMLElement>('[data-protegido]').forEach((zona) => {
  const bloquear = (e: Event) => e.preventDefault();
  zona.addEventListener('contextmenu', bloquear);
  zona.addEventListener('dragstart', bloquear);
});
