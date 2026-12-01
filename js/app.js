// Los enlaces conservan la URL de cada vista y permiten usar Atrás y Adelante.
(() => {
  const paginas = [...document.querySelectorAll('[data-page]')];
  const main = document.querySelector('main');
  document.querySelector('.skip').addEventListener('click', evento => {
    evento.preventDefault();
    main.focus();
    main.scrollIntoView({block:'start'});
  });
  const tituloBase = 'Evacua Perú';
  function navegar(cambio) {
    const id = location.hash.slice(1);
    if (id === 'contenido') { main.focus(); return; }
    const destino = paginas.find(seccion => seccion.id === id) || paginas[0];
    for (const seccion of paginas) seccion.hidden = seccion !== destino;
    document.querySelectorAll('nav a').forEach(enlace => {
      if (enlace.hash === '#' + destino.id) enlace.setAttribute('aria-current','page');
      else enlace.removeAttribute('aria-current');
    });
    document.title = (destino.id === 'inicio' ? 'Inicio' : destino.querySelector('h1').textContent) + ' | ' + tituloBase;
    if (cambio) {
      const titulo = destino.querySelector('h1');
      titulo.tabIndex = -1;
      titulo.focus({preventScroll:true});
      window.scrollTo(0,0);
    }
    document.dispatchEvent(new CustomEvent('evacua:page', {detail:{id:destino.id}}));
  }
  window.addEventListener('hashchange', () => navegar(true));
  const ajustes = document.querySelector('#ajustes');
  const nombre = document.querySelector('#apodo');
  const grande = document.querySelector('#texto-grande');
  function aplicar() {
    document.documentElement.classList.toggle('letra-grande',grande.checked);
    document.querySelector('#saludo').textContent = nombre.value.trim() ? 'Hola, ' + nombre.value.trim() : 'Mi panel';
  }
  try {
    const preferencia = JSON.parse(localStorage.getItem('evacua.preferencias') || '{}');
    nombre.value = typeof preferencia.nombre === 'string' ? preferencia.nombre : '';
    grande.checked = preferencia.grande === true;
  } catch { /* Se conservan los valores iniciales si el navegador restringe el almacenamiento. */ }
  aplicar();
  ajustes.addEventListener('submit', evento => {
    evento.preventDefault();
    aplicar();
    const aviso = document.querySelector('#estado-ajustes');
    try {
      localStorage.setItem('evacua.preferencias', JSON.stringify({nombre:nombre.value.trim(),grande:grande.checked}));
      aviso.textContent = 'Preferencias guardadas en este dispositivo.';
    } catch { aviso.textContent = 'Preferencias aplicadas durante esta visita.'; }
  });
  navegar(false);
})();
