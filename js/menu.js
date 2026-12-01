// Menú ACME adaptado: un botón en celular y un submenú nativo en ambos tamaños.
(() => {
  const boton = document.querySelector('#boton-menu');
  const nav = document.querySelector('#navegacion');
  const herramientas = document.querySelector('#herramientas');
  const movil = matchMedia('(max-width: 760px)');
  function mostrar(abierto) {
    nav.classList.toggle('abierto', abierto);
    boton.setAttribute('aria-expanded', String(abierto));
    boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    if (!abierto) herramientas.open = false;
  }
  boton.addEventListener('click', () => mostrar(boton.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', evento => {
    if (evento.target.closest('nav a') || !evento.target.closest('.site-header')) mostrar(false);
  });
  document.addEventListener('keydown', evento => {
    if (evento.key !== 'Escape') return;
    if (herramientas.open) {
      herramientas.open = false;
      herramientas.querySelector('summary').focus();
    } else if (movil.matches && nav.classList.contains('abierto')) {
      mostrar(false);
      boton.focus();
    }
  });
  movil.addEventListener('change', () => mostrar(false));
})();
