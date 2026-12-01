/**
 * Animaciones de Lorca Infinito.
 *
 * Cada efecto se activa con atributos en el HTML:
 *   data-anim="titulo"      → el texto sube línea a línea desde una máscara
 *   data-anim="aparecer"    → aparece desde abajo
 *   data-anim="escalonar"   → sus hijos aparecen uno tras otro
 *   data-anim="imagen"      → la imagen se descubre como un telón y se asienta
 *   data-anim="palabras"    → las palabras se iluminan al ritmo del scroll
 *   data-parallax           → la imagen interior se desplaza más lento que la página
 *   data-cursor="Texto"     → el cursor muestra ese texto al pasar por encima
 *   data-magnetico          → el elemento se deja atraer por el cursor
 *   data-deriva="20"        → el elemento se desliza en horizontal con el scroll
 *
 * Con «reducir movimiento» activado o sin JavaScript no se oculta nada.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

const html = document.documentElement;
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const punteroFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function todos<T extends Element = HTMLElement>(sel: string, raiz: ParentNode = document): T[] {
  return Array.from(raiz.querySelectorAll<T>(sel));
}

const marcarListo = () => html.classList.add('anim-listo');

if (reducirMovimiento) {
  document.getElementById('telon')?.remove();
  marcarListo();
  filtros(false);
} else {
  document.fonts.ready.then(iniciar).catch(marcarListo);
}

function iniciar() {
  // Se quita la ocultación CSS antes de crear las animaciones: GSAP fija sus estados
  // iniciales en este mismo ciclo, así que no llega a verse ningún parpadeo.
  marcarListo();
  const lenis = scrollSuave();
  cabecera();
  if (punteroFino) {
    cursor();
    magneticos();
  }

  titulos();
  apariciones();
  imagenes();
  parallax();
  palabras();
  cinta();
  galeriaHorizontal();
  cronologia();
  actividades();
  infinito();
  deriva();
  filtros(true);

  const intro = gsap.timeline();
  telon(intro, lenis);
  heroEntrada(intro);

  ScrollTrigger.refresh();
}

/* ───────────── Scroll suave ───────────── */

function scrollSuave() {
  const lenis = new Lenis({ anchors: { offset: -90 }, lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/* ───────────── Telón de entrada ───────────── */

function telon(tl: gsap.core.Timeline, lenis: Lenis) {
  const el = document.getElementById('telon');
  if (!el) return;

  const yaVisto = sessionStorage.getItem('telon-visto') === '1';
  sessionStorage.setItem('telon-visto', '1');

  const paneles = todos('.telon-panel', el);
  const trazo = el.querySelector<SVGPathElement>('.telon-trazo');
  const texto = el.querySelector('.telon-texto');

  lenis.stop();

  if (!yaVisto && trazo) {
    const largo = trazo.getTotalLength();
    gsap.set(trazo, { strokeDasharray: largo, strokeDashoffset: largo });
    tl.to(trazo, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' })
      .from(texto, { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power2.out' }, '-=0.6')
      .to(el.querySelector('.telon-contenido'), { autoAlpha: 0, y: -20, duration: 0.4 }, '+=0.15');
  } else {
    gsap.set(el.querySelector('.telon-contenido'), { autoAlpha: 0 });
  }

  tl.to(paneles, {
    yPercent: -100,
    duration: yaVisto ? 0.7 : 1,
    ease: 'expo.inOut',
    stagger: 0.12,
  }).add(() => {
    el.remove();
    lenis.start();
  });
}

/* ───────────── Hero ───────────── */

function heroEntrada(tl: gsap.core.Timeline) {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;

  const letras = todos('[data-hero-letras]', hero).flatMap(
    (el) => SplitText.create(el, { type: 'chars', charsClass: 'inline-block' }).chars,
  );
  const sub = hero.querySelector('[data-hero-sub]');
  const subLineas = sub ? SplitText.create(sub, { type: 'lines', mask: 'lines' }) : null;
  if (subLineas) gsap.set(subLineas.masks, { paddingBottom: '0.15em', marginBottom: '-0.15em' });

  const imagen = hero.querySelector('[data-hero-imagen] img');
  const resto = todos('[data-hero-resto]', hero);

  gsap.set(hero, { perspective: 800 });
  tl.addLabel('hero', tl.duration() > 0 ? '-=0.55' : 0)
    .from(
      letras,
      {
        yPercent: 70,
        rotateX: -90,
        autoAlpha: 0,
        transformOrigin: '50% 100%',
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.045,
      },
      'hero',
    )
    .from(imagen, { scale: 1.35, duration: 2, ease: 'expo.out' }, 'hero')
    .from('[data-hero-fondo] img', { scale: 1.4, autoAlpha: 0, duration: 2.6, ease: 'expo.out' }, 'hero')
    .from(subLineas?.lines ?? [], { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.1 }, 'hero+=0.45')
    .fromTo(
      resto,
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 },
      'hero+=0.6',
    );

  // Al bajar, la imagen se hunde y el texto se aleja
  gsap.to('[data-hero-imagen] img', {
    yPercent: 6,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('[data-hero-fondo] img', {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('[data-hero-texto]', {
    yPercent: -18,
    autoAlpha: 0.2,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
}

/* ───────────── Cabecera que se esconde al bajar ───────────── */

function cabecera() {
  const header = document.querySelector<HTMLElement>('[data-cabecera]');
  if (!header) return;
  const ocultar = gsap.quickTo(header, 'yPercent', { duration: 0.45, ease: 'power3.out' });
  ScrollTrigger.create({
    start: 'top -160',
    end: 'max',
    onUpdate: (self) => {
      const menuAbierto = header.querySelector('[aria-expanded="true"]');
      ocultar(self.direction === 1 && !menuAbierto ? -100 : 0);
    },
    onLeaveBack: () => ocultar(0),
  });
}

/* ───────────── Cursor ───────────── */

function cursor() {
  const el = document.getElementById('cursor');
  if (!el) return;
  const etiqueta = el.querySelector<HTMLElement>('.cursor-texto')!;
  html.classList.add('con-cursor');

  const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
  const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
  let visible = false;

  window.addEventListener('pointermove', (e) => {
    if (!visible) {
      gsap.set(el, { x: e.clientX, y: e.clientY });
      gsap.to(el, { autoAlpha: 1, duration: 0.3 });
      visible = true;
    }
    x(e.clientX);
    y(e.clientY);
  });
  document.addEventListener('pointerleave', () => {
    gsap.to(el, { autoAlpha: 0, duration: 0.3 });
    visible = false;
  });

  document.addEventListener('pointerover', (e) => {
    const destino = e.target as Element;
    const conTexto = destino.closest<HTMLElement>('[data-cursor]');
    if (conTexto) {
      etiqueta.innerHTML = conTexto.dataset.cursor ?? '';
      el.dataset.estado = 'texto';
    } else if (destino.closest('a, button, [role="button"], label, summary')) {
      el.dataset.estado = 'enlace';
    } else {
      el.dataset.estado = '';
    }
  });
  window.addEventListener('pointerdown', () => gsap.to(el, { scale: 0.8, duration: 0.15 }));
  window.addEventListener('pointerup', () => gsap.to(el, { scale: 1, duration: 0.3, ease: 'back.out(3)' }));
}

/* ───────────── Elementos magnéticos ───────────── */

function magneticos() {
  todos('[data-magnetico]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.35);
      y((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' });
    });
  });
}

/* ───────────── Texto ───────────── */

function titulos() {
  todos('[data-anim="titulo"]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        gsap.set(self.masks, { paddingBottom: '0.14em', marginBottom: '-0.14em' });
        return gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });
}

function palabras() {
  todos('[data-anim="palabras"]').forEach((el) => {
    const { words } = SplitText.create(el, { type: 'words' });
    gsap.fromTo(
      words,
      { opacity: 0.12 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      },
    );
  });
}

function apariciones() {
  todos('[data-anim="aparecer"]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 50 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      },
    );
  });

  todos('[data-anim="escalonar"]').forEach((el) => {
    gsap.fromTo(
      el.children,
      { autoAlpha: 0, y: 50, rotate: el.dataset.rotar ? 2 : 0 },
      {
        autoAlpha: 1,
        y: 0,
        rotate: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    );
  });
}

/* ───────────── Imágenes ───────────── */

function imagenes() {
  todos('[data-anim="imagen"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' });
    // Si además lleva parallax, la escala final debe dejar margen para el desplazamiento
    const escalaFinal = el.dataset.parallax ? 1 + (Number(el.dataset.parallax) || 10) / 50 : 1;
    if (img) tl.fromTo(img, { scale: 1.5 }, { scale: escalaFinal, duration: 1.8, ease: 'expo.out' }, 0.2);
  });
}

function parallax() {
  todos('[data-parallax]').forEach((el) => {
    const img = el.querySelector('img');
    if (!img) return;
    const fuerza = Number(el.dataset.parallax) || 10;
    gsap.set(img, { scale: 1 + fuerza / 50 });
    gsap.fromTo(
      img,
      { yPercent: -fuerza },
      {
        yPercent: fuerza,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

/* ───────────── Cinta de palabras que responde a la velocidad del scroll ───────────── */

function cinta() {
  todos('[data-cinta]').forEach((pista) => {
    const bucle = gsap.to(pista, { xPercent: -50, duration: 45, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      onUpdate: (self) => {
        const impulso = Math.min(Math.abs(self.getVelocity()) / 250, 6);
        bucle.timeScale(self.direction * (1 + impulso));
        gsap.to(bucle, { timeScale: self.direction, duration: 1.2, ease: 'power2.out', overwrite: true });
      },
    });
  });
}

/* ───────────── Colección en horizontal ───────────── */

function galeriaHorizontal() {
  const seccion = document.querySelector<HTMLElement>('[data-galeria]');
  if (!seccion) return;
  const ventana = seccion.querySelector<HTMLElement>('[data-galeria-ventana]')!;
  const pista = seccion.querySelector<HTMLElement>('[data-galeria-pista]')!;
  const barra = seccion.querySelector<HTMLElement>('[data-galeria-barra]');

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    ventana.style.overflow = 'visible';
    const distancia = () => Math.max(0, pista.scrollWidth - window.innerWidth);

    const recorrido = gsap.to(pista, {
      x: () => -distancia(),
      ease: 'none',
      scrollTrigger: {
        trigger: seccion,
        start: 'top top',
        end: () => `+=${distancia()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });

    if (barra) {
      gsap.fromTo(
        barra,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: seccion, start: 'top top', end: () => `+=${distancia()}`, scrub: true },
        },
      );
    }

    todos('[data-galeria-obra]', pista).forEach((obra) => {
      const img = obra.querySelector('img');
      if (!img) return;
      gsap.set(img, { scale: 1.2 });
      gsap.fromTo(
        img,
        { xPercent: -7 },
        {
          xPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: obra,
            containerAnimation: recorrido,
            start: 'left right',
            end: 'right left',
            scrub: true,
          },
        },
      );
    });

    return () => {
      ventana.style.overflow = '';
    };
  });
}

/* ───────────── Cronología ───────────── */

function cronologia() {
  const lista = document.querySelector<HTMLElement>('[data-cronologia]');
  if (!lista) return;
  const linea = lista.querySelector('[data-cronologia-linea]');
  if (linea) {
    gsap.fromTo(
      linea,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: lista, start: 'top 60%', end: 'bottom 60%', scrub: true },
      },
    );
  }
  todos('[data-hito]', lista).forEach((hito) => {
    ScrollTrigger.create({ trigger: hito, start: 'top 62%', toggleClass: 'activo' });
    gsap.from(hito.querySelector('[data-hito-texto]'), {
      autoAlpha: 0,
      y: 24,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: hito, start: 'top 80%', once: true },
    });
  });
}

/* ───────────── Actividades: imagen que sigue al cursor ───────────── */

function actividades() {
  const seccion = document.querySelector<HTMLElement>('[data-actividades]');
  if (!seccion || !punteroFino) return;
  const flotante = seccion.querySelector<HTMLElement>('[data-flotante]');
  if (!flotante) return;
  const imagenesFlotantes = todos('[data-flotante-imagen]', flotante);

  const x = gsap.quickTo(flotante, 'x', { duration: 0.6, ease: 'power3.out' });
  const y = gsap.quickTo(flotante, 'y', { duration: 0.6, ease: 'power3.out' });
  const giro = gsap.quickTo(flotante, 'rotate', { duration: 0.8, ease: 'power3.out' });
  let ultimaX = 0;

  seccion.addEventListener('pointermove', (e) => {
    x(e.clientX);
    y(e.clientY);
    giro(gsap.utils.clamp(-12, 12, (e.clientX - ultimaX) * 0.6));
    ultimaX = e.clientX;
  });

  todos('[data-actividad]', seccion).forEach((fila, i) => {
    fila.addEventListener('pointerenter', () => {
      gsap.to(flotante, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out' });
      imagenesFlotantes.forEach((img, j) =>
        gsap.to(img, { autoAlpha: i === j ? 1 : 0, scale: i === j ? 1 : 1.15, duration: 0.5, ease: 'power3.out' }),
      );
    });
    fila.addEventListener('pointerleave', () => {
      gsap.to(flotante, { autoAlpha: 0, scale: 0.85, duration: 0.35 });
    });
  });
}

/* ───────────── Infinito que se dibuja ───────────── */

function infinito() {
  todos<SVGPathElement>('[data-infinito]').forEach((trazo) => {
    const largo = trazo.getTotalLength();
    gsap.set(trazo, { strokeDasharray: largo, strokeDashoffset: largo });
    gsap.to(trazo, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: { trigger: trazo.closest('section') ?? trazo, start: 'top 85%', end: 'center 45%', scrub: 1 },
    });
  });
}

/* ───────────── Rótulos gigantes que se deslizan ───────────── */

function deriva() {
  todos('[data-deriva]').forEach((el) => {
    const recorrido = Number(el.dataset.deriva) || 15;
    gsap.fromTo(
      el,
      { xPercent: 0 },
      {
        xPercent: -recorrido,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

/* ───────────── Filtros de la colección ───────────── */

function filtros(animar: boolean) {
  const grupo = document.querySelector<HTMLElement>('[data-filtros]');
  const rejilla = document.querySelector<HTMLElement>('[data-rejilla]');
  if (!grupo || !rejilla) return;
  grupo.hidden = false;

  const botones = todos<HTMLButtonElement>('[data-filtro]', grupo);
  const obras = todos('[data-tema]', rejilla);

  botones.forEach((boton) =>
    boton.addEventListener('click', () => {
      const filtro = boton.dataset.filtro;
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
      const estado = animar ? Flip.getState(obras) : null;
      obras.forEach((o) => {
        o.hidden = filtro !== 'todas' && o.dataset.tema !== filtro;
      });
      if (!estado) return;
      Flip.from(estado, {
        duration: 0.8,
        ease: 'power3.inOut',
        absolute: true,
        nested: true,
        onEnter: (el) => gsap.fromTo(el, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.6 }),
        onLeave: (el) => gsap.to(el, { autoAlpha: 0, scale: 0.9, duration: 0.4 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    }),
  );
}
