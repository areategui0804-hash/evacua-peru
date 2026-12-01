/* Preparación, avisos, reportes y descargas. Este archivo se carga con defer. */
(() => {
  'use strict';
  const porId = id => document.getElementById(id);
  const modulo = porId('preparacion');
  if (!modulo) return;

  const guias = {
    sismo: {
      nombre: 'sismos', fuente: 'Ministerio de Salud', url: 'https://www.gob.pe/40018',
      etapas: [
        ['Prepara tu espacio', 'Identifica lugares de protección lejos de ventanas y objetos que puedan caer.', 'Acuerda con tu familia un punto de reunión y prepara tu mochila.'],
        ['Protégete durante el movimiento', 'Mantén la calma y aléjate de objetos que puedan caer.', 'Ubícate en la zona de protección que ya identificaste. Espera a que termine el movimiento para evacuar.'],
        ['Evacúa por una ruta identificada', 'Cuando termine el movimiento, comprueba que el paso esté libre y dirígete al punto de reunión.', 'Sigue las indicaciones de las autoridades y considera que pueden ocurrir réplicas.']
      ],
      enlaces: ['https://www.gob.pe/institucion/indeci/noticias/699540-indeci-recomienda-medidas-de-preparacion-ante-un-sismo-de-gran-magnitud-frente-a-la-costa-central-del-peru','https://www.gob.pe/40018','https://www.gob.pe/40019'],
      entidades: ['INDECI','Ministerio de Salud','Ministerio de Salud']
    },
    tsunami: {
      nombre: 'tsunamis', fuente: 'INDECI', url: 'https://bvpad.indeci.gob.pe/doc/pdf/esp/doc2390/doc2390-contenido.pdf',
      etapas: [
        ['Identifica la ruta hacia una zona alta', 'Consulta las rutas y zonas seguras por tsunami que ha definido tu municipalidad.', 'Practica el recorrido desde los lugares que visitas en la costa.'],
        ['Evacúa hacia una zona alta', 'Si estás en la costa y el sismo fue tan fuerte que te hizo perder el equilibrio, evacúa apenas termine el movimiento.', 'Si el mar se retira de forma anormal o recibes una alerta de tsunami, aléjate de la costa y sigue las rutas señalizadas.'],
        ['Espera la indicación de retorno', 'Permanece en la zona segura hasta recibir instrucciones de las autoridades.', 'Mantente informado y evita regresar a la playa por tu cuenta.']
      ]
    },
    inundacion: {
      nombre: 'inundaciones', fuente: 'INDECI', url: 'https://www.gob.pe/institucion/indeci/noticias/1369382-indeci-brinda-recomendaciones-ante-temporada-de-lluvias-intensas',
      etapas: [
        ['Reconoce las zonas expuestas', 'Identifica puntos altos y rutas alejadas de los cauces de ríos y quebradas.', 'Acuerda un punto de reunión y revisa el plan familiar de emergencias.'],
        ['Aléjate del agua en movimiento', 'Evita atravesar áreas inundadas, ríos o quebradas. El caudal puede subir de forma repentina.', 'Sigue las indicaciones locales para evacuar hacia la zona segura identificada.'],
        ['Consulta cuándo es seguro regresar', 'Mantente informado por los canales oficiales de tu localidad.', 'Espera las indicaciones de Defensa Civil antes de volver a la zona inundada.']
      ],
      enlaces: [null,null,'https://portal.indeci.gob.pe/wp-content/uploads/2018/09/RECOMENDACIONES-PELIGROS-LLUVIA-INTENSA.pdf']
    }
  };

  const avisos = [
    {tipo:'tsunami', nombre:'Tsunami', nivel:'Emergencia', zona:'Costa de Lima y Callao', hora:'09:15', fuente:'Ministerio de Salud', url:'https://www.gob.pe/40020', detalle:'En este ejercicio, la zona costera recibe una alerta simulada de tsunami. Consulta la guía y ubica en el mapa un punto de encuentro ficticio.'},
    {tipo:'inundacion', nombre:'Inundación', nivel:'Precaución', zona:'Sector Ribera', hora:'09:05', fuente:'INDECI', url:guias.inundacion.url, detalle:'El escenario presenta una crecida simulada cerca de un recorrido. En el mapa puedes identificar los tramos de práctica con riesgo y revisar alternativas.'},
    {tipo:'sismo', nombre:'Sismo', nivel:'Información', zona:'Lima Metropolitana', hora:'08:50', fuente:'Ministerio de Salud', url:'https://www.gob.pe/40018', detalle:'El ejercicio representa un movimiento sísmico. Revisa en la guía la diferencia entre protegerse durante el movimiento y evacuar después.'}
  ];
  const trazos = {
    sismo:'<path d="M2 13h5l3-8 4 15 3-10 2 3h3"/>',
    tsunami:'<path d="M2 18c7 1 6-13 15-12 2 0 4 2 4 5-2-2-5-1-5 2 0 3 3 5 6 5M2 21q3-2 6 0 3-2 6 0 3-2 7 0"/>',
    inundacion:'<path d="M12 2C9 6 5 11 5 15a7 7 0 0 0 14 0c0-4-4-9-7-13zM9 16q0 2 3 3"/>',
    alerta:'<path d="m11 3-9 16a1 1 0 0 0 1 2h18a1 1 0 0 0 1-2L13 3q-1-2-2 0zM12 8v6m0 3v1"/>',
    mochila:'<path d="M8 6V5a4 4 0 0 1 8 0v1M6 7h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 13h6m-3-3v6"/>',
    simular:'<path d="M4 4h16v13H4zM2 21h20M10 8l5 3-5 3z"/>',
    descarga:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>'
  };
  function icono(tipo) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + trazos[tipo] + '</svg>';
  }
  document.querySelectorAll('.ep-mod [data-icon]').forEach(el => { el.innerHTML = icono(el.dataset.icon); });

  function elemento(tag, texto, clase) {
    const el = document.createElement(tag);
    if (texto !== undefined) el.textContent = texto;
    if (clase) el.className = clase;
    return el;
  }
  function listaLocal(clave) {
    try {
      const valor = JSON.parse(localStorage.getItem(clave) || '[]');
      return Array.isArray(valor) ? valor : [];
    } catch { return []; }
  }
  function guardarLista(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); return true; }
    catch { return false; }
  }
  function fechaLegible(iso) {
    const fecha = new Date(iso);
    if (Number.isNaN(fecha.getTime())) return 'Fecha no disponible';
    return fecha.toLocaleString('es-PE',{dateStyle:'short',timeStyle:'short'});
  }

  let guia = 'sismo';
  let etapa = 0;
  function mostrarGuia() {
    const actual = guias[guia];
    const [titulo, ...acciones] = actual.etapas[etapa];
    porId('ep-guia-titulo').textContent = 'Guía de ' + actual.nombre;
    porId('ep-etapa-titulo').textContent = titulo;
    porId('ep-consejos').replaceChildren(...acciones.map(texto => elemento('li',texto)));
    const fuente = porId('ep-fuente-guia');
    fuente.href = actual.enlaces?.[etapa] || actual.url;
    fuente.textContent = 'Consultar orientación de ' + (actual.entidades?.[etapa] || actual.fuente);
    modulo.querySelectorAll('[data-guia]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.guia === guia)));
    modulo.querySelectorAll('[data-etapa]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.etapa) === etapa)));
  }
  modulo.addEventListener('click', evento => {
    const boton = evento.target.closest('[data-guia], [data-etapa]');
    if (!boton) return;
    if (boton.dataset.guia) { guia = boton.dataset.guia; etapa = 0; }
    else etapa = Number(boton.dataset.etapa);
    mostrarGuia();
  });
  mostrarGuia();

  const checks = [...porId('ep-mochila').querySelectorAll('input')];
  const mochila = listaLocal('evacua.mochila.v1');
  checks.forEach(input => { input.checked = mochila.includes(input.value); });
  function mostrarMochila(guardar) {
    const marcados = checks.filter(input => input.checked).map(input => input.value);
    const pudoGuardar = !guardar || guardarLista('evacua.mochila.v1',marcados);
    porId('ep-progreso-mochila').textContent = marcados.length + ' de ' + checks.length + ' artículos preparados.' + (pudoGuardar ? '' : ' El navegador solo permite conservar la selección durante esta sesión.');
  }
  porId('ep-mochila').addEventListener('change',() => mostrarMochila(true));
  mostrarMochila(false);

  const preguntas = [
    {larga:'Terminó el movimiento. ¿A qué punto del barrio ficticio te diriges?', corta:'Elige el punto de reunión.', opciones:['Zona de reunión señalizada','Entrada bajo una fachada dañada']},
    {larga:'El paso corto está bloqueado. ¿Qué recorrido eliges en el simulacro?', corta:'Elige una ruta libre.', opciones:['Paso bloqueado por escombros','Ruta alternativa habilitada']}
  ];
  let paso = 0;
  let respuestas = [];
  function pregunta(moverFoco) {
    const actual = preguntas[paso];
    porId('ep-quiz-pregunta').textContent = (paso+1) + ' de 2 · ' + (porId('ep-modo-simple').checked ? actual.corta : actual.larga);
    const opciones = actual.opciones.map((texto,i) => {
      const label = elemento('label');
      const input = elemento('input');
      input.type = 'radio'; input.name = 'opcion'; input.value = String(i); input.required = true;
      label.append(input,document.createTextNode(texto));
      return label;
    });
    porId('ep-opciones').replaceChildren(...opciones);
    porId('ep-avanzar-quiz').textContent = paso === 0 ? 'Continuar' : 'Ver resultado';
    if (moverFoco) opciones[0].querySelector('input').focus();
  }
  porId('ep-iniciar-simulacro').addEventListener('click',() => {
    paso = 0; respuestas = [];
    porId('ep-quiz-resultado').textContent = '';
    porId('ep-iniciar-simulacro').hidden = true;
    porId('ep-quiz').hidden = false; pregunta(true);
  });
  porId('ep-modo-simple').addEventListener('change',() => {
    if (!porId('ep-quiz').hidden) {
      const actual = preguntas[paso];
      porId('ep-quiz-pregunta').textContent = (paso+1)+' de 2 · '+(porId('ep-modo-simple').checked ? actual.corta : actual.larga);
    }
  });
  porId('ep-quiz').addEventListener('submit',evento => {
    evento.preventDefault();
    respuestas.push(Number(new FormData(evento.currentTarget).get('opcion')));
    if (paso === 0) { paso = 1; pregunta(true); return; }
    const zonaCorrecta = respuestas[0] === 0;
    const rutaCorrecta = respuestas[1] === 1;
    porId('ep-quiz-resultado').textContent = [
      zonaCorrecta && rutaCorrecta ? 'Simulacro completado.' : 'Revisa tu decisión.',
      zonaCorrecta ? 'Identificaste el punto señalizado.' : 'En este ejercicio, la zona de reunión señalizada es la opción adecuada.',
      rutaCorrecta ? 'Elegiste la alternativa habilitada.' : 'En este ejercicio, la ruta alternativa evita el tramo bloqueado.'
    ].join(' ');
    porId('ep-quiz').hidden = true;
    const volver = porId('ep-iniciar-simulacro');
    volver.hidden = false; volver.textContent = 'Repetir simulacro'; volver.focus();
  });

  function mostrarAvisos() {
    const tipo = porId('ep-filtro-tipo').value;
    const nivel = porId('ep-filtro-nivel').value;
    const visibles = avisos.filter(aviso => (!tipo || tipo === aviso.tipo) && (!nivel || nivel === aviso.nivel));
    porId('ep-lista-alertas').replaceChildren(...visibles.map(aviso => {
      const li = elemento('li');
      const boton = elemento('button',undefined,'ep-alertrow'); boton.type = 'button'; boton.dataset.detalle = aviso.tipo;
      const tipoIcono = elemento('span',undefined,'ep-symbol ep-lila'); tipoIcono.innerHTML = icono(aviso.tipo);
      boton.append(tipoIcono,elemento('strong',aviso.nombre),elemento('span',aviso.zona),elemento('span',aviso.nivel,'ep-tag ep-nivel-'+aviso.nivel));
      li.append(boton); return li;
    }));
    porId('ep-avisos-num').textContent = visibles.length ? visibles.length+' de 3 avisos de práctica.' : 'Ningún aviso coincide con estos filtros.';
  }
  porId('ep-filtro-tipo').addEventListener('change',mostrarAvisos);
  porId('ep-filtro-nivel').addEventListener('change',mostrarAvisos);
  mostrarAvisos();

  function detalleAviso(tipo, enfocar = true) {
    const aviso = avisos.find(item => item.tipo === tipo) || avisos[0];
    const enlace = elemento('a','Consultar orientación de '+aviso.fuente,'ep-sourcelink'); enlace.href = aviso.url;
    const caja = porId('ep-alerta-detalle');
    porId('ep-detalle-texto').replaceChildren(elemento('h3',aviso.nombre+' · '+aviso.nivel+' (simulacro)'),elemento('p',aviso.detalle),
      elemento('p','Fecha del escenario: 26 de noviembre de 2026, '+aviso.hora+' (hora de Lima). Archivo de práctica, sin actualización en vivo.','ep-subtle'),enlace);
    caja.open = enfocar;
    if (enfocar) caja.querySelector('summary').focus();
  }
  detalleAviso('tsunami',false);
  porId('alertas').addEventListener('click',evento => {
    const boton = evento.target.closest('[data-detalle]');
    if (boton) detalleAviso(boton.dataset.detalle);
  });
  let emergenciaActiva = false;
  const claveModo = 'evacua.simulacro.activo.v1';
  try { emergenciaActiva = sessionStorage.getItem(claveModo) === 'si'; } catch { /* Usar solo la pestaña actual. */ }
  function modoEmergencia(activo, foco) {
    emergenciaActiva = activo;
    try {
      if (activo) sessionStorage.setItem(claveModo,'si');
      else sessionStorage.removeItem(claveModo);
    } catch { /* El control sigue funcionando en memoria. */ }
    porId('ep-emergencia').hidden = !activo;
    document.querySelector('#alertas .ep-alert-standard').hidden = activo;
    if (foco) (activo ? porId('ep-emergencia').querySelector('h2') : porId('ep-activar-emergencia')).focus();
  }
  porId('ep-activar-emergencia').addEventListener('click',() => modoEmergencia(true,true));
  const abrirDesdeNotificacion = new URLSearchParams(location.search).get('aviso') === 'tsunami';
  if (emergenciaActiva && !abrirDesdeNotificacion) {
    modoEmergencia(true,false);
    if (!location.hash || location.hash === '#inicio') location.hash = 'alertas';
  }
  document.addEventListener('click',event => {
    if (event.target.closest('[data-emergencia]')) {
      modoEmergencia(true,false);
      setTimeout(() => { if (!porId('alertas').hidden) porId('ep-emergencia').querySelector('h2').focus(); },0);
    }
    const enlace = event.target.closest('[data-mapa-emergencia]');
    if (enlace && window.EvacuaMapa?.emergencia) {
      const accion = enlace.dataset.mapaEmergencia;
      setTimeout(() => window.EvacuaMapa.emergencia(accion),0);
    }
  });
  porId('ep-volver-alertas').addEventListener('click',() => modoEmergencia(false,true));
  function nuevoAviso() {
    porId('ep-noticia-local').hidden = false;
    porId('ep-estado-notificacion').textContent = 'Aviso de práctica disponible en esta página.';
  }
  porId('ep-aviso-local').addEventListener('click',nuevoAviso);

  // La notificación del sistema requiere permiso; el aviso en la página siempre se puede usar.
  let registroWorker;
  function obtenerWorker() {
    if (!('serviceWorker' in navigator) || !window.isSecureContext || location.protocol === 'file:') {
      return Promise.reject(new Error('Se requiere HTTPS o localhost.'));
    }
    if (!registroWorker) {
      registroWorker = navigator.serviceWorker.register('./sw.js', {scope:'./'})
        .then(() => navigator.serviceWorker.ready)
        .catch(error => { registroWorker = null; throw error; });
    }
    return registroWorker;
  }
  function conPlazo(promise, milisegundos) {
    return new Promise((resolve,reject) => {
      const temporizador = setTimeout(() => reject(new Error('El navegador no respondió a tiempo.')),milisegundos);
      promise.then(resultado => { clearTimeout(temporizador); resolve(resultado); },
        error => { clearTimeout(temporizador); reject(error); });
    });
  }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    obtenerWorker().catch(() => { /* Se informa al intentar descargar o notificar. */ });
    navigator.serviceWorker.addEventListener('message',event => {
      if (event.data?.tipo !== 'ABRIR_AVISO_DEMO') return;
      location.hash = 'alertas'; modoEmergencia(false,false);
      setTimeout(() => detalleAviso('tsunami'),0);
    });
  }
  if (abrirDesdeNotificacion) {
    location.hash = 'alertas'; modoEmergencia(false,false); detalleAviso('tsunami');
  }
  porId('ep-notificacion').addEventListener('click',async () => {
    const estado = porId('ep-estado-notificacion');
    try {
      if (!('Notification' in window) || !window.isSecureContext) throw new Error('Este navegador no ofrece notificaciones.');
      const permiso = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission;
      if (permiso !== 'granted') throw new Error('El dispositivo no autorizó las notificaciones.');
      const registro = await conPlazo(obtenerWorker(),10000);
      await registro.showNotification('Simulacro de tsunami · Evacua Perú',{
        body:'Aviso académico para la costa. Toca para consultar el detalle de práctica.',
        tag:'evacua-simulacro-tsunami', data:{aviso:'tsunami'}
      });
      estado.textContent = 'Aviso de simulacro enviado al sistema de notificaciones de este dispositivo.';
    } catch (error) {
      nuevoAviso();
      estado.textContent = error.message+' Puedes abrir el aviso aquí.';
    }
  });

  const claveReportes = 'evacua.reportes.v1';
  const tramos = {AB:'Paseo de los Artesanos', BE:'Calle de las Lomas', EF:'Alameda del Mirador', DE:'Pasaje de las Flores'};
  function mostrarReportes() {
    const grupos = new Map();
    listaLocal(claveReportes).forEach(reporte => {
      if (!reporte || !Object.hasOwn(tramos,reporte.tramo) || typeof reporte.tipo !== 'string') return;
      const clave = reporte.tramo + '|' + reporte.tipo;
      if (!grupos.has(clave)) grupos.set(clave,{cantidad:0});
      const grupo = grupos.get(clave); grupo.cantidad++; grupo.ultimo = reporte;
    });
    const items = [...grupos.values()].sort((a,b) => String(b.ultimo.fecha).localeCompare(String(a.ultimo.fecha))).map(grupo => {
      const reporte = grupo.ultimo;
      const li = elemento('li');
      const cantidad = grupo.cantidad === 1 ? '1 registro local' : grupo.cantidad+' registros locales';
      li.append(elemento('strong',reporte.tipo+' · '+tramos[reporte.tramo]),elemento('p',cantidad+' · '+fechaLegible(reporte.fecha),'ep-subtle'));
      if (reporte.detalle) li.append(elemento('p',reporte.detalle));
      return li;
    });
    porId('ep-lista-reportes').replaceChildren(...(items.length ? items : [elemento('li','Todavía no hay reportes en este dispositivo.')]));
  }
  porId('ep-form-reporte').addEventListener('submit',evento => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const reporte = {tramo:datos.get('tramo'),tipo:datos.get('tipo'),detalle:String(datos.get('detalle') || '').trim().slice(0,240),fecha:new Date().toISOString()};
    if (!Object.hasOwn(tramos,reporte.tramo) || !['Ruta bloqueada','Inundación','Obstáculo'].includes(reporte.tipo)) return;
    const reportes = listaLocal(claveReportes);
    reportes.push(reporte);
    if (!guardarLista(claveReportes,reportes)) {
      porId('ep-estado-reporte').textContent = 'El navegador no pudo guardar el reporte. Revisa el almacenamiento e inténtalo de nuevo.';
      return;
    }
    porId('ep-estado-reporte').textContent = 'Reporte guardado en este dispositivo para '+tramos[reporte.tramo]+'.';
    evento.currentTarget.reset(); mostrarReportes();
    document.dispatchEvent(new CustomEvent('evacua:reporte',{detail:reporte}));
  });
  mostrarReportes();

  const avisoRed = elemento('aside','Sin conexión. Las rutas y guías guardadas pueden estar desactualizadas.','ep-offline-global');
  avisoRed.setAttribute('role','status'); avisoRed.hidden = true;
  const principal = document.querySelector('main');
  if (principal) principal.before(avisoRed);
  else document.body.prepend(avisoRed);
  const claveRutas = 'evacua.rutas.descargadas.v1';
  function actualizarConexion() {
    const online = navigator.onLine !== false;
    avisoRed.hidden = online;
    porId('ep-conexion').textContent = online ? 'Con conexión a internet.' : 'Sin conexión. Disponible: material guardado en este dispositivo.';
    porId('ep-descargar').disabled = !online && location.protocol !== 'file:';
    document.querySelectorAll('.ep-mod a[href^="https://"]').forEach(enlace => {
      if (online) { enlace.removeAttribute('aria-disabled'); enlace.removeAttribute('title'); }
      else { enlace.setAttribute('aria-disabled','true'); enlace.title = 'Este recurso necesita internet.'; }
    });
  }
  document.addEventListener('click',event => {
    const externo = event.target.closest('.ep-mod a[aria-disabled="true"]');
    if (externo) { event.preventDefault(); avisoRed.textContent = 'Este recurso necesita internet. Puedes continuar con las guías y rutas guardadas.'; }
  });
  window.addEventListener('online',actualizarConexion);
  window.addEventListener('offline',actualizarConexion);
  actualizarConexion();

  function presentarDescargas() {
    const actual = window.EvacuaMapa?.capturar();
    porId('ep-ruta-previa').textContent = actual ? 'Recorrido seleccionado: '+(actual.titulo || actual.nombre)+'.' : 'Elige primero un recorrido disponible en el mapa.';
    const caja = porId('ep-contenido-descargado');
    const guardadas = listaLocal(claveRutas).filter(item => item && item.ruta && item.guardada);
    if (!guardadas.length) { caja.replaceChildren(elemento('p','Todavía no hay contenido descargado.')); return; }
    const aviso = elemento('p','Contenido previamente descargado. Las rutas guardadas pueden no reflejar cambios recientes.');
    const guiasLink = elemento('a','Abrir guías guardadas','ep-sourcelink'); guiasLink.href = '#preparacion';
    const ul = elemento('ul',undefined,'ep-list');
    guardadas.forEach(item => {
      const li = elemento('li');
      const abrir = elemento('button','Abrir recorrido guardado','ep-secondary'); abrir.type = 'button';
      abrir.addEventListener('click',() => {
        if (!window.EvacuaMapa?.abrir(item.ruta)) porId('ep-estado-descarga').textContent = 'Esta versión no pudo abrir el recorrido. Vuelve a descargarlo desde el mapa.';
      });
      li.append(elemento('strong',item.ruta.titulo || item.ruta.nombre || 'Recorrido de práctica'),elemento('p','Guardado el '+fechaLegible(item.guardada),'ep-subtle'),abrir);
      ul.append(li);
    });
    caja.replaceChildren(aviso,guiasLink,ul);
  }
  async function guardarAplicacion() {
    const registro = await conPlazo(obtenerWorker(),12000);
    const canal = new MessageChannel();
    const preparado = new Promise((resolve,reject) => {
      canal.port1.onmessage = event => {
        if (event.data?.ok === true) resolve();
        else reject(new Error('No se pudieron descargar todos los archivos. Comprueba tu conexión.'));
      };
    });
    try {
      registro.active.postMessage({tipo:'GUARDAR_APLICACION'},[canal.port2]);
      await conPlazo(preparado,45000);
    } finally { canal.port1.close(); }
  }
  porId('ep-descargar').addEventListener('click',async () => {
    const boton = porId('ep-descargar'); const estado = porId('ep-estado-descarga');
    const ruta = window.EvacuaMapa?.capturar();
    if (!ruta) { estado.textContent = 'Selecciona un recorrido disponible en el mapa antes de guardar.'; return; }
    boton.disabled = true; estado.textContent = 'Guardando el recorrido y los recursos para uso sin conexión…';
    try {
      if (location.protocol !== 'file:') await guardarAplicacion();
      const item = {ruta, guardada:new Date().toISOString()};
      const guardadas = listaLocal(claveRutas).filter(prev => prev?.ruta && prev.ruta.id !== ruta.id);
      guardadas.unshift(item);
      if (!guardarLista(claveRutas,guardadas)) throw new Error('El almacenamiento del navegador está lleno o bloqueado.');
      estado.textContent = location.protocol === 'file:' ? 'Recorrido guardado. Para abrir la web sin conexión conserva toda la carpeta extraída en este dispositivo.' : 'Descarga completada. El mapa, las guías y este recorrido ya se pueden abrir sin internet en este navegador.';
      presentarDescargas();
    } catch (error) {
      estado.textContent = 'No se completó la descarga. '+error.message+' Abre esta web con Live Server o por HTTPS e inténtalo de nuevo.';
    } finally { actualizarConexion(); }
  });
  function cambioPagina(id) {
    if (id === 'descargas') presentarDescargas();
    if (id === 'reportes') mostrarReportes();
  }
  document.addEventListener('evacua:page',event => cambioPagina(event.detail?.id));
  window.addEventListener('hashchange',() => cambioPagina(location.hash.slice(1)));
  window.addEventListener('storage',event => {
    if (event.key === claveRutas) presentarDescargas();
    if (event.key === claveReportes) mostrarReportes();
  });
  presentarDescargas();
})();
