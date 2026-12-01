/* Red peatonal ficticia. Todas las calles, distancias y capas viajan con el sitio. */
(() => {
  'use strict';
  const root = document.getElementById('mapa');
  if (!root) return;
  const el = name => document.getElementById('ruta-' + name);
  const puntos = {
    A: {nombre:'Mercado del Sol', x:65, y:64}, B: {nombre:'Escuela Mirador', x:223, y:64},
    C: {nombre:'Plaza del Faro', x:402, y:64, zona:'Plaza abierta · sector noreste'},
    D: {nombre:'Casa Comunal', x:65, y:178}, E: {nombre:'Parque del Encuentro', x:223, y:178, zona:'Parque central · sector centro'},
    F: {nombre:'Centro Cultural', x:402, y:178}, G: {nombre:'Polideportivo', x:65, y:290},
    H: {nombre:'Estación Sur', x:223, y:290}, I: {nombre:'Campo de las Lomas', x:402, y:290, zona:'Campo abierto · sector sureste'}
  };
  const calles = {
    AB:['Paseo de los Artesanos',180], BC:['Paseo del Faro',215], AD:['Calle Cedros',145],
    BE:['Calle de las Lomas',140], CF:['Camino del Viento',145], DE:['Pasaje de las Flores',200],
    EF:['Alameda del Mirador',210], DG:['Calle Jardines',145], EH:['Calle del Encuentro',140],
    FI:['Pasaje del Sur',140], GH:['Av. de las Aves',200], HI:['Camino del Campo',215]
  };
  const escenarios = {DE:'inundacion',FI:'bloqueo'};
  let riesgos = {...escenarios};
  const reportesLocales = {};
  const clave = (a,b) => [a,b].sort().join('');
  const zonas = Object.keys(puntos).filter(id => puntos[id].zona);
  const distancia = metros => metros >= 1000 ? (metros/1000).toLocaleString('es-PE',{maximumFractionDigits:2})+' km' : metros+' m';
  const largo = ruta => ruta.slice(1).reduce((s,id,i) => s + calles[clave(ruta[i],id)][1],0);
  function vecinos(id) {
    return Object.keys(calles).filter(k => k.includes(id)).map(k => k.replace(id,''));
  }
  /* Se enumeran los caminos simples de un plano pequeño (9 cruces). Cada ruta mantiene
     su lista de puntos. El dibujo, las instrucciones y las distancias usan la misma lista. */
  function compararRutas(origen,destino) {
    const candidatas = [];
    function recorrer(camino) {
      const actual = camino[camino.length-1];
      if (actual === destino) {
        candidatas.push(camino);
        return;
      }
      for (const vecino of vecinos(actual)) {
        if (!camino.includes(vecino) && riesgos[clave(actual,vecino)] !== 'bloqueo') recorrer([...camino,vecino]);
      }
    }
    recorrer([origen]);
    candidatas.sort((a,b) => largo(a)-largo(b) || a.join('').localeCompare(b.join('')));
    if (!candidatas.length) return [];
    const [principal] = candidatas;
    const alternativas = candidatas.slice(1);
    const otra = alternativas.find(r => r[1] !== principal[1]) || alternativas[0];
    return otra ? [principal,otra] : [principal];
  }
  function recomendacion(origen) {
    return zonas.map(id => ({id, ruta:compararRutas(origen,id)[0]})).filter(z => z.ruta)
      .sort((a,b) => largo(a.ruta)-largo(b.ruta))[0]?.id;
  }
  let origen='A', destino=recomendacion('A'), opciones=[], opcion=0, paso=0, posicion='A';
  let iniciado=false, manual=false, voz=false, pendiente=false, puntoCentrado='', zoom=false;
  let riesgoSeleccionado='', vigilancia=null, seUsaGps=false, solicitudGps=0;
  const texto = (id,valor) => { el(id).textContent=valor; };
  const visible = (id,mostrar) => { el(id).hidden=!mostrar; };
  const notificar = mensaje => texto('estado',mensaje);
  const rutaActual = () => opciones[opcion] || [];
  const agregarOpcion = (select,value,label) => select.add(new Option(label,value));
  function opcionesDesde(a,b) {
    opciones=compararRutas(a,b);
    opcion=0; paso=0; posicion=a; pendiente=false;
  }
  function fijarOrigen(id, mensaje) {
    if (!puntos[id]) return;
    origen=id; destino=recomendacion(id) || destino; iniciado=false; manual=false; puntoCentrado=id;
    opcionesDesde(id,destino); renderizar(); notificar(mensaje || 'Partida seleccionada: '+puntos[id].nombre+'.');
  }
  function fijarDestino(id) {
    if (!zonas.includes(id)) return;
    if (iniciado) origen=posicion;
    destino=id; iniciado=false; manual=false; puntoCentrado=id;
    opcionesDesde(origen,id); renderizar(); notificar('Destino seleccionado: '+puntos[id].nombre+'.');
  }
  function tiposRiesgo(t) {
    if(!['bloqueo','inundacion','obstaculo'].includes(t)) return '';
    return ({bloqueo:'Tramo bloqueado',inundacion:'Zona con inundación',obstaculo:'Obstáculo en la vía'})[t];
  }
  function avisos(camino) {
    return camino.slice(1).map((id,i)=>clave(camino[i],id)).filter(k => riesgos[k]);
  }
  function siguientePaso() {
    const ruta=rutaActual(), desde=ruta[paso], hacia=ruta[paso+1];
    if (pendiente) return {flecha:'!', frase:'Recalcula la ruta desde tu posición.'};
    if (!hacia) return {flecha:'✓', frase:'Has llegado a '+puntos[destino].nombre+'.'};
    const dx=puntos[hacia].x-puntos[desde].x, dy=puntos[hacia].y-puntos[desde].y;
    const [flecha,rumbo] = dx>0?['→','este']:dx<0?['←','oeste']:dy>0?['↓','sur']:['↑','norte'];
    return {flecha,frase:'Sigue al '+rumbo+' por '+calles[clave(desde,hacia)][0]+'.'};
  }
  function hablar() {
    if (!voz || !iniciado || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    window.speechSynthesis.cancel();
    const frase=new SpeechSynthesisUtterance(siguientePaso().frase);
    frase.lang='es-PE'; window.speechSynthesis.speak(frase);
  }
  function avance(nuevaPosicion) {
    if (!iniciado || !puntos[nuevaPosicion] || nuevaPosicion===posicion) return;
    posicion=nuevaPosicion;
    const indice=rutaActual().indexOf(posicion);
    if (indice>=paso) {
      paso=indice; pendiente=false;
      notificar(posicion===destino?'Llegada confirmada en el simulacro.':'Posición actualizada: '+puntos[posicion].nombre+'.');
    } else {
      pendiente=true;
      notificar('Desvío detectado cerca de '+puntos[posicion].nombre+'. Puedes recalcular la ruta.');
    }
    renderizar(); hablar();
  }
  function calcularDesdePosicion() {
    origen=posicion; opcionesDesde(origen,destino);
    iniciado=Boolean(opciones.length);
    renderizar(); hablar();
    notificar(opciones.length?'Ruta recalculada desde '+puntos[origen].nombre+' hasta '+puntos[destino].nombre+'.':'No existe un camino disponible en este escenario. Elige otro destino.');
  }
  function registrarRiesgo(k,tipo) {
    if (!Object.hasOwn(calles,k) || !tiposRiesgo(tipo)) return;
    riesgos[k]=tipo;
    riesgoSeleccionado=k;
    const afecta=avisos(rutaActual().slice(paso)).includes(k);
    if (iniciado && afecta && tipo==='bloqueo') {
      pendiente=true;
    } else if (!iniciado) {
      opcionesDesde(origen,destino);
    }
    renderizar();
    notificar(tiposRiesgo(tipo)+' en '+calles[k][0]+'. '+(afecta&&tipo==='bloqueo'?(iniciado?'Puedes recalcular antes de continuar.':'Se muestran los recorridos disponibles.'):'Capa del mapa actualizada.'));
  }
  function verRiesgo(k) {
    riesgoSeleccionado=k; dibujarMapa();
    const mensaje=tiposRiesgo(riesgos[k])+': '+calles[k][0]+'. '+(riesgos[k]==='bloqueo'?'El tramo queda excluido de los recorridos.':'Reporte del escenario simulado.');
    notificar(mensaje);
  }
  function boton(nombre,accion) {
    const b=document.createElement('button'); b.type='button'; b.textContent=nombre; b.addEventListener('click',accion); return b;
  }
  function opcionesPopulares() {
    const sel=el('destino'); sel.replaceChildren();
    const recomendada=recomendacion(origen);
    zonas.forEach(id=>{
      const r=compararRutas(origen,id)[0];
      agregarOpcion(sel,id,puntos[id].nombre+(r?' · '+distancia(largo(r)):' · sin acceso'));
    });
    sel.value=destino;
    texto('recomendada',recomendada?'Más cercana por calles disponibles: '+puntos[recomendada].nombre+'.':'No hay una zona accesible desde este punto del simulacro.');
    texto('ficha',puntos[destino].zona+'.');
  }
  function dibujarMapa() {
    const ruta=rutaActual();
    const cx = id => puntos[id].x, cy = id => puntos[id].y;
    const b=[];
    const vp=zoom && puntoCentrado ? [Math.max(0,Math.min(120,cx(puntoCentrado)-180)),Math.max(0,Math.min(80,cy(puntoCentrado)-140)),360,280] : [0,0,480,360];
    b.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vp.join(' ')+'" role="group" aria-label="Mapa simulado de calles y puntos del distrito Mirador"><defs><pattern id="ruta-rayado" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(35)"><rect width="8" height="8" fill="#c5e8ef"/><path d="M0 0v8" stroke="#71a6ba" stroke-width="3"/></pattern></defs><rect width="480" height="360" fill="#e7eeec"/>');
    for (let c=0;c<5;c++) for (let f=0;f<4;f++) {
      const x=17+c*104, y=10+f*91;
      b.push('<rect x="'+x+'" y="'+y+'" width="62" height="40" fill="'+((c+f)%4===0?'#c6ddca':'#dce4e0')+'" rx="7"/>');
    }
    for (const k of Object.keys(calles)) {
      const [a,d]=k, line='M'+cx(a)+' '+cy(a)+' L'+cx(d)+' '+cy(d);
      b.push('<path d="'+line+'" stroke="#cbd5d2" fill="none" stroke-width="17"/><path d="'+line+'" stroke="#fff" fill="none" stroke-width="13"/>');
    }
    for (const [k,tipo] of Object.entries(riesgos)) {
      if (tipo!=='inundacion') continue;
      const [a,d]=k;
      b.push('<path d="M'+cx(a)+' '+cy(a)+' L'+cx(d)+' '+cy(d)+'" stroke="url(#ruta-rayado)" stroke-width="33" fill="none" opacity=".86"/>');
    }
    if(ruta.length>1) {
      const trazo=ids=>ids.map(id=>cx(id)+','+cy(id)).join(' ');
      if (opciones.length>1) b.push('<polyline points="'+trazo(opciones[1-opcion])+'" fill="none" stroke="#658396" stroke-width="3" stroke-dasharray="5 6"/>');
      b.push('<polyline points="'+trazo(ruta)+'" fill="none" stroke="white" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><polyline points="'+trazo(ruta)+'" fill="none" stroke="#642b88" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>');
      if(iniciado && paso>0) b.push('<polyline points="'+trazo(ruta.slice(0,paso+1))+'" fill="none" stroke="#88789b" stroke-width="5" stroke-dasharray="3 4"/>');
    }
    b.push('<g fill="#5a6e69" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle"><text x="151" y="53">P.º Artesanos</text><text x="310" y="167">Al. del Mirador</text><text x="151" y="282">Av. de las Aves</text></g>');
    for (const [k,tipo] of Object.entries(riesgos)) {
      const [a,d]=k,x=(cx(a)+cx(d))/2,y=(cy(a)+cy(d))/2,ac=riesgoSeleccionado===k?'#091c38':'white';
      const color=tipo==='inundacion'?'#266789':'#a5540d',label=tipo==='inundacion'?'≈':tipo==='bloqueo'?'×':'!';
      b.push('<g role="button" tabindex="0" data-tramo="'+k+'" aria-label="'+tiposRiesgo(tipo)+' en '+calles[k][0]+'" transform="translate('+x+' '+y+')"><rect x="-15" y="-15" width="30" height="30" fill="transparent"/><rect x="-9" y="-9" width="18" height="18" rx="5" fill="'+color+'" stroke="'+ac+'" stroke-width="2"/><text y="5" text-anchor="middle" fill="white" font-family="system-ui,sans-serif" font-size="15" font-weight="bold">'+label+'</text></g>');
    }
    for(const [id,p] of Object.entries(puntos)) {
      const etiqueta=p.zona?'Zona de práctica: '+p.nombre : p.nombre;
      const destacado=destino===id;
      b.push('<g role="button" tabindex="0" data-punto="'+id+'" aria-label="'+etiqueta+'" transform="translate('+p.x+' '+p.y+')"><circle r="20" fill="transparent"/>');
      if(destacado) b.push('<circle r="16" fill="none" stroke="#195a44" stroke-width="2" stroke-dasharray="3 3"/>');
      if(p.zona) b.push('<rect x="-10" y="-10" width="20" height="20" rx="6" fill="#18644c" stroke="white" stroke-width="2"/><path d="m-4 0 3 3 6-7" fill="none" stroke="white" stroke-width="2.4"/>');
      else b.push('<circle r="5.6" fill="#667d80" stroke="white" stroke-width="2"/>');
      if(id===origen && iniciado && posicion!==origen) b.push('<circle r="9" fill="none" stroke="#275795" stroke-width="2"/>');
      if(id===posicion) b.push('<circle '+(p.zona?'cx="-12" cy="-10" ':'')+'r="8.4" fill="#2471be" stroke="#c5e5ff" stroke-width="4"/>');
      b.push('<text y="24" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="650" fill="#233e48" style="paint-order:stroke;stroke:#eff4f2;stroke-width:3">'+p.nombre+'</text></g>');
    }
    b.push('</svg>');
    const lienzo=el('lienzo'), foco=document.activeElement?.dataset || {};
    const puntoFoco=foco.punto, tramoFoco=foco.tramo;
    // Solo se insertan coordenadas, nombres y códigos del catálogo local cerrado.
    lienzo.innerHTML=b.join('');
    if (puntoFoco || tramoFoco) {
      const selector=puntoFoco?'[data-punto="'+puntoFoco+'"]':'[data-tramo="'+tramoFoco+'"]';
      lienzo.querySelector(selector)?.focus({preventScroll:true});
    }
  }
  function renderizar() {
    const ruta=rutaActual(), fin=iniciado && posicion===destino && !pendiente;
    el('origen').value=origen; el('manual').setAttribute('aria-pressed',String(manual));
    texto('manual',manual?'Cancelar selección':'Elegir en el mapa'); opcionesPopulares();
    const lista=el('opcion'); lista.replaceChildren();
    opciones.forEach((r,i)=>agregarOpcion(lista,i,(i===0?'Principal':'Alternativa')+' · '+distancia(largo(r))));
    if(!opciones.length) agregarOpcion(lista,-1,'Sin recorrido disponible');
    lista.value=opciones.length?String(opcion):'-1'; lista.disabled=iniciado || opciones.length<2;
    const alertas=avisos(ruta.slice(iniciado?paso:0));
    let advert=alertas.map(k=>tiposRiesgo(riesgos[k])+' en '+calles[k][0]+'.').join(' ');
    if(!ruta.length) advert='Los tramos disponibles no conectan con el destino. Cambia de zona o punto de partida.';
    texto('advertencia',advert); visible('advertencia',Boolean(advert));
    el('iniciar').disabled=!ruta.length || iniciado;
    texto('iniciar',iniciado?(fin?'Práctica completada':'Recorrido en curso'):'Iniciar recorrido');
    el('incidencias').replaceChildren(...Object.entries(riesgos).map(([k,t])=>boton(tiposRiesgo(t)+' · '+calles[k][0],()=>verRiesgo(k))));
    visible('guia',iniciado);
    if(iniciado) {
      const info=siguientePaso();
      texto('guia-titulo',fin?'Llegada confirmada':pendiente?'Cambio en el recorrido':'Ruta en curso');
      texto('flecha',info.flecha); texto('instruccion',info.frase);
      const rest=pendiente?compararRutas(posicion,destino)[0]:ruta.slice(paso);
      const detalle=fin?'Destino alcanzado':pendiente?'Recorrido pendiente de recálculo':'Paso '+(paso+1)+' de '+(ruta.length-1);
      texto('avance',detalle+' · '+puntos[posicion].nombre+' · '+(rest?distancia(largo(rest))+' restantes':'sin acceso')+' hasta '+puntos[destino].nombre+'.');
      el('progreso').max=Math.max(1,ruta.length-1); el('progreso').value=fin?el('progreso').max:paso;
      visible('siguiente',!pendiente&&!fin); visible('recalcular',pendiente); visible('simulacion',!pendiente&&!fin);
      el('voz').setAttribute('aria-pressed',String(voz)); texto('voz',voz?'Silenciar voz':'Activar voz');
    }
    dibujarMapa();
  }
  function centroMapa(id) {
    puntoCentrado=id; zoom=true;
    const p=puntos[id]; if(p.zona) fijarDestino(id); else { seUsaGps=false; pararGps(); fijarOrigen(id); }
    zoom=true; dibujarMapa(); visible('restaurar',true);
  }
  function seleccionarEnMapa(evento) {
    if(evento.type==='keydown' && evento.key!=='Enter' && evento.key!==' ') return;
    if(evento.type==='keydown') evento.preventDefault();
    const accion=evento.target.closest('[data-punto],[data-tramo]');
    if(!accion) return;
    if(accion.dataset.tramo) { verRiesgo(accion.dataset.tramo); return; }
    const id=accion.dataset.punto;
    if(manual || !puntos[id].zona) {
      seUsaGps=false; pararGps(); fijarOrigen(id);
    } else fijarDestino(id);
  }
  function iniciar() {
    if(!opciones.length) return;
    iniciado=true; posicion=origen; paso=0; pendiente=false;
    renderizar(); hablar(); el('guia-titulo').focus();
    notificar(posicion===destino?'Ya estás en el destino de práctica.':'Práctica iniciada. Usa «Siguiente indicación» para simular el avance.');
  }
  function pararGps() {
    if(vigilancia!==null) navigator.geolocation.clearWatch(vigilancia);
    vigilancia=null;
    solicitudGps++;
    el('gps').disabled=false;
  }
  /* Las coordenadas del navegador solo se comparan en memoria con un área de práctica.
     Fuera del área, mostramos la posición aproximada y conservamos la elección manual. */
  function nodoGps(coords) {
    const x=223+(coords.longitude+77.035)*110000/1.3;
    const y=178-(coords.latitude+12.064)*110000/1.3;
    if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(coords.accuracy)||x<0 || x>480 || y<0 || y>360 || coords.accuracy>100) return '';
    return Object.keys(puntos).sort((a,b)=> Math.hypot(puntos[a].x-x,puntos[a].y-y)-Math.hypot(puntos[b].x-x,puntos[b].y-y))[0];
  }
  function pedirGps() {
    if(!navigator.geolocation) { texto('gps-info','GPS no disponible. Elige un punto de partida en la lista o en el plano.'); return; }
    pararGps(); seUsaGps=false; el('gps').disabled=true; texto('gps-info','Buscando tu posición…');
    const solicitud=solicitudGps;
    navigator.geolocation.getCurrentPosition(res=>{
      if(solicitud!==solicitudGps || root.hidden) return;
      el('gps').disabled=false;
      const c=res.coords,id=nodoGps(c);
      texto('gps-info','Posición aproximada: '+c.latitude.toFixed(3)+'°, '+c.longitude.toFixed(3)+'° (±'+Math.round(c.accuracy)+' m). '+(id?'Ubicada en el plano ficticio para esta práctica.':'Fuera del plano de práctica o precisión insuficiente. Elige una partida manual.'));
      if(!id) {notificar('Ubicación consultada. El mapa de práctica conserva la partida seleccionada.'); return;}
      seUsaGps=true; fijarOrigen(id,'Partida aproximada del ejercicio: '+puntos[id].nombre+'.');
      if(navigator.geolocation.watchPosition) vigilancia=navigator.geolocation.watchPosition(res2=>{
        const nuevo=nodoGps(res2.coords);
        if(!nuevo || !seUsaGps || solicitud!==solicitudGps || root.hidden || !iniciado) return;
        // Con el GPS de prueba, la llegada exige acercarse a 25 m del punto ficticio.
        if(nuevo===destino) {
          const dx=(res2.coords.longitude+77.035)*110000-(puntos[destino].x-223)*1.3;
          const dy=(res2.coords.latitude+12.064)*110000+(puntos[destino].y-178)*1.3;
          if(res2.coords.accuracy>50 || Math.hypot(dx,dy)>25) return;
        }
        avance(nuevo);
      },()=>{if(solicitud===solicitudGps) texto('gps-info','Seguimiento interrumpido. Puedes continuar paso a paso en el simulacro.');},{enableHighAccuracy:false,maximumAge:30000,timeout:10000});
    },err=>{
      if(solicitud!==solicitudGps || root.hidden) return;
      el('gps').disabled=false;
      texto('gps-info',(err.code===1?'Permiso de ubicación denegado.':'No se pudo obtener la ubicación.')+' Elige un punto de partida en la lista o en el plano.');
      notificar('Selección manual disponible.');
    },{enableHighAccuracy:false,maximumAge:60000,timeout:10000});
  }
  function leerLocal(key) {
    try { const dato=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(dato)?dato.filter(item=>item && typeof item==='object'):[]; } catch { return []; }
  }
  const claveFav='evacua.mapa.lugares.v1';
  function mostrarFavoritos() {
    const favoritos=leerLocal(claveFav).filter(f => zonas.includes(f.destino) && typeof f.nombre==='string');
    el('favoritos').replaceChildren(...favoritos.map(f=>boton('Abrir '+f.nombre+' · '+puntos[f.destino].nombre,()=>fijarDestino(f.destino))));
  }
  function captura() {
    const desde=iniciado?posicion:origen;
    const caminos=compararRutas(desde,destino);
    const actual=rutaActual().slice(iniciado?paso:0);
    const guardado=!pendiente && actual.length && !avisos(actual).some(k=>riesgos[k]==='bloqueo')?actual:caminos[0];
    if(!guardado) return null;
    const nombre=puntos[desde].nombre+' a '+puntos[destino].nombre;
    return {version:1,id:desde+'-'+destino+'-'+guardado.join(''),nombre,titulo:nombre,desde,destino,pasos:[...guardado],distancia:distancia(largo(guardado)),fecha:new Date().toISOString(),riesgos:{...riesgos}};
  }
  function abrir(datos) {
    if(!datos || datos.version!==1 || !Object.hasOwn(puntos,datos.desde) || !zonas.includes(datos.destino)) return false;
    const guardado=datos.pasos;
    if(!Array.isArray(guardado)||guardado[0]!==datos.desde||guardado.at(-1)!==datos.destino||
      guardado.length>Object.keys(puntos).length||new Set(guardado).size!==guardado.length||
      guardado.some((id,i)=>!Object.hasOwn(puntos,id)||(i>0&&!Object.hasOwn(calles,clave(id,guardado[i-1]))))) return false;
    const guardados={...escenarios};
    for(const [k,t] of Object.entries(datos.riesgos||{})) {
      if(Object.hasOwn(calles,k) && tiposRiesgo(t)) guardados[k]=t;
    }
    if (guardado.slice(1).some((id,i)=>guardados[clave(id,guardado[i])]==='bloqueo')) return false;
    // Conserva la información local más reciente, incluso al consultar un mapa descargado.
    riesgos={...guardados,...reportesLocales};
    pararGps(); seUsaGps=false; iniciado=false; zoom=false; manual=false; visible('restaurar',false);
    origen=datos.desde;destino=datos.destino;opcionesDesde(origen,destino);
    const bloqueado=avisos(guardado).some(k=>riesgos[k]==='bloqueo');
    if(!bloqueado) {
      const elegido=opciones.findIndex(r=>r.join('')===guardado.join(''));
      if(elegido<0) {opciones=[opciones[0] || guardado,guardado];opcion=1;} else opcion=elegido;
    }
    const fecha=new Date(datos.fecha);
    const mensaje=bloqueado?'Un reporte local indica que el recorrido guardado está bloqueado. '+(opciones.length?'Se ha recalculado una alternativa.':'No hay una alternativa disponible.'):'Ruta guardada abierta.';
    renderizar(); location.hash='mapa';
    notificar(mensaje+(Number.isNaN(fecha.valueOf())?'':' Datos de práctica del '+fecha.toLocaleDateString('es-PE')+'.'));
    return true;
  }
  function emergencia(accion='mapa') {
    location.hash='mapa';
    if(accion==='zona') {const id=recomendacion(origen);if(id) fijarDestino(id);else notificar('No hay una zona accesible desde el origen seleccionado.');requestAnimationFrame(()=>el('destino').focus());}
    else if(accion==='ruta') requestAnimationFrame(()=>{if(!iniciado) iniciar();else el('guia-titulo').focus();});
    else requestAnimationFrame(()=>el('origen').focus());
  }
  Object.entries(puntos).forEach(([id,p])=>agregarOpcion(el('origen'),id,p.nombre));
  el('origen').addEventListener('change',()=>{seUsaGps=false;pararGps();fijarOrigen(el('origen').value);});
  el('destino').addEventListener('change',()=>fijarDestino(el('destino').value));
  el('opcion').addEventListener('change',()=>{opcion=Number(el('opcion').value);paso=0; renderizar();notificar('Recorrido actualizado.');});
  el('manual').addEventListener('click',()=>{manual=!manual; renderizar();notificar(manual?'Selecciona un cruce del mapa como partida. También puedes usar la lista de puntos.':'Selección de partida cancelada.');});
  el('gps').addEventListener('click',pedirGps);
  el('lienzo').addEventListener('click',seleccionarEnMapa); el('lienzo').addEventListener('keydown',seleccionarEnMapa);
  const restaurar=boton('Ver todo el plano',()=>{zoom=false;visible('restaurar',false);dibujarMapa();el('busqueda').focus();});
  restaurar.id='ruta-restaurar';restaurar.hidden=true;el('lienzo').after(restaurar);
  el('iniciar').addEventListener('click',iniciar);
  el('siguiente').addEventListener('click',()=>{const id=rutaActual()[paso+1];if(id&&!pendiente) avance(id);});
  el('desvio').addEventListener('click',()=>{
    const desvio=vecinos(posicion).find(id=>!rutaActual().slice(paso).includes(id) && riesgos[clave(posicion,id)]!=='bloqueo');
    if(desvio) avance(desvio); else notificar('Este cruce no dispone de un desvío libre. Avanza otro paso en la práctica.');
  });
  el('bloqueo').addEventListener('click',()=>{const siguiente=rutaActual()[paso+1];if(siguiente) registrarRiesgo(clave(posicion,siguiente),'bloqueo');});
  el('recalcular').addEventListener('click',calcularDesdePosicion);
  el('terminar').addEventListener('click',()=>{iniciado=false;opcionesDesde(origen,destino);window.speechSynthesis?.cancel();renderizar();notificar('Práctica finalizada. Puedes elegir otro recorrido.');el('iniciar').focus();});
  el('voz').addEventListener('click',()=>{
    if(!window.speechSynthesis || !window.SpeechSynthesisUtterance){notificar('La lectura por voz no está disponible en este navegador. Las indicaciones siguen visibles.');return;}
    voz=!voz; window.speechSynthesis.cancel(); renderizar(); if(voz) hablar();
  });
  el('busqueda').addEventListener('input',()=>{
    const normalizar=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
    const q=normalizar(el('busqueda').value); const resultados=el('resultados');resultados.replaceChildren();
    if(!q) return;
    const ids=Object.keys(puntos).filter(id=>normalizar(puntos[id].nombre).includes(q));
    ids.forEach(id=>resultados.append(boton(puntos[id].nombre,()=>centroMapa(id))));
    if(!ids.length) resultados.textContent='Sin coincidencias en el plano de práctica.';
  });
  el('guardar').addEventListener('click',()=>{
    const nombre=el('alias').value.trim();
    if(!nombre){notificar('Escribe un nombre para guardar este lugar.');el('alias').focus();return;}
    const anteriores=leerLocal(claveFav).filter(f=>f.nombre!==nombre);
    try{localStorage.setItem(claveFav,JSON.stringify([...anteriores,{nombre,destino}]));mostrarFavoritos();notificar('Lugar guardado como «'+nombre+'» en este navegador.');}
    catch{notificar('El navegador no pudo guardar el lugar.');}
  });
  const traducirTipo=t=>({'Ruta bloqueada':'bloqueo','Inundación':'inundacion','Obstáculo':'obstaculo'})[t];
  leerLocal('evacua.reportes.v1').slice().sort((a,b)=>String(a.fecha).localeCompare(String(b.fecha))).forEach(r=>{
    if(Object.hasOwn(calles,r.tramo)&&tiposRiesgo(traducirTipo(r.tipo))) riesgos[r.tramo]=reportesLocales[r.tramo]=traducirTipo(r.tipo);
  });
  document.addEventListener('evacua:reporte',e=>{
    const r=e.detail||{}, tipo=traducirTipo(r.tipo);
    if(!Object.hasOwn(calles,r.tramo) || !tiposRiesgo(tipo)) return;
    reportesLocales[r.tramo]=tipo;registrarRiesgo(r.tramo,tipo);
  });
  document.addEventListener('evacua:page',e=>{
    if(e.detail?.id!=='mapa'){window.speechSynthesis?.cancel();pararGps();seUsaGps=false;}
  });
  destino=recomendacion(origen) || 'E';opcionesDesde(origen,destino);mostrarFavoritos();renderizar();
  window.EvacuaMapa={capturar:captura,abrir,exportarRuta:captura,abrirRuta:abrir,emergencia};
})();
