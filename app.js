/* Aulas conectadas Sumapaz — app del personal (funciona sin internet) */
"use strict";
const K = {per:'acs.personas', act:'acs.activa', res:'acs.resultados', llave:'acs.llave', disp:'acs.dispositivo', inst:'acs.instalar.oculto'};
(function(){ try{ localStorage.setItem('acs.t','1'); localStorage.removeItem('acs.t'); }catch(e){ store.ok = false; } })();

let PERSONAS = store.get(K.per, []);
let ACTIVA = store.get(K.act, null);
let RES = store.get(K.res, []);
let DISP = store.get(K.disp, null) || ('EQ-' + Math.random().toString(36).slice(2,8).toUpperCase());
store.set(K.disp, DISP);
const guardarRes = () => store.set(K.res, RES);
const guardarPer = () => { store.set(K.per, PERSONAS); store.set(K.act, ACTIVA); };
const persona = () => PERSONAS.find(p => p.doc === ACTIVA) || null;
const misRes = () => RES.filter(r => r.doc === ACTIVA);
const APROBAR = C.aprobar, NPREG = C.npreg;
const letras = 'ABCDEFG';
const uid = () => Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,10);
const fechaLocal = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const horaLocal = d => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const barajar = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const ult4 = d => String(d).slice(-4);
const enCola = r => r.estado === 'pendiente';
/* Mejor calificación por persona y módulo: mayor porcentaje; en empate, la primera que la obtuvo */
const mejorDe = (doc, modulo) => RES.filter(r => r.doc === doc && r.modulo === modulo).reduce((m, r) => (!m || r.porcentaje > m.porcentaje) ? r : m, null);
const mejores = lista => { const g = new Map(); lista.forEach(r => { const k = r.doc + '|' + r.modulo, m = g.get(k); if(!m || r.porcentaje > m.porcentaje) g.set(k, r); }); return [...g.values()]; };
/* Deja en cola solo la mejor calificación de cada persona y módulo, si aún no se ha enviado.
   Un intento que no supera la mejor no se envía; uno pendiente que fue superado sale de la cola. */
function normalizarCola(){
  mejores(RES).forEach(best => {
    RES.filter(r => r.doc === best.doc && r.modulo === best.modulo).forEach(r => {
      if(r === best){ if(r.estado !== 'enviado') r.estado = 'pendiente'; }
      else if(r.estado === 'pendiente' || !r.estado) r.estado = 'no_sube';
    });
  });
}
let SEL = {vista:'inicio'};

/* ================= Navegación ================= */
function ir(vista, extra){ SEL = Object.assign({vista}, extra||{}); render(); window.scrollTo(0,0); }
function render(){
  if(!persona() && !['personas','registro'].includes(SEL.vista)) SEL = {vista: PERSONAS.length ? 'personas' : 'registro'};
  pintarCabecera();
  const v = SEL.vista;
  ({personas:vPersonas, registro:vRegistro, inicio:vInicio, modulo:vModulo, eval:vEval, resultado:vResultado, mios:vMios}[v] || vInicio)();
  pintarEstado();
}
function pintarCabecera(){
  const p = persona();
  $('#who').innerHTML = p && !['personas','registro'].includes(SEL.vista) ? `${esc(p.nom.split(' ')[0])}<br><u>cambiar</u>` : '';
}
function avisoAlmacen(){ return store.ok ? '' : `<div class="aviso rojo"><b>Este navegador no está guardando datos.</b> Instala la app desde Chrome (Android) o Safari (iPhone) para no perder resultados.</div>`; }

/* ================= Instalación (PWA) ================= */
let promptInstalar = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptInstalar = e; if(SEL.vista==='inicio') render(); });
const instalada = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
function bloqueInstalar(){
  if(instalada() || store.get(K.inst, false)) return '';
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const pasos = ios ? 'En Safari toca <b>Compartir</b> <span aria-hidden="true">⬆️</span> y luego <b>Agregar a inicio</b>.' : (promptInstalar ? '' : 'En Chrome toca el menú <b>⋮</b> y luego <b>Instalar app</b> o <b>Agregar a la pantalla principal</b>.');
  return `<div class="aviso"><b>Instala la app en tu celular</b> para usarla sin internet desde un ícono. ${pasos}
    <div class="fila" style="margin-top:8px">${promptInstalar ? '<button class="btn" id="bInst">Instalar ahora</button>' : ''}<button class="btn sec" id="bInstNo">Ocultar</button></div></div>`;
}
function activarInstalar(){
  const b = $('#bInst'); if(b) b.onclick = async () => { promptInstalar.prompt(); await promptInstalar.userChoice; promptInstalar = null; render(); };
  const n = $('#bInstNo'); if(n) n.onclick = () => { store.set(K.inst, true); render(); };
}

/* ================= Personas en este celular ================= */
function vPersonas(){
  let h = avisoAlmacen() + `<h1>¿Quién va a capacitarse?</h1><p class="sub">Elige tu nombre. Si es la primera vez que usas este celular, toca “Soy otra persona”.</p><div style="display:flex;flex-direction:column;gap:10px">`;
  PERSONAS.forEach(p => {
    const ap = new Set(RES.filter(r => r.doc === p.doc && r.aprobado).map(r => r.modulo)).size;
    h += `<button class="card persona" data-doc="${esc(p.doc)}"><span class="av">${esc(p.nom.trim()[0]||'?')}</span><span><b>${esc(p.nom)}</b><br><span class="sub">•••• ${esc(ult4(p.doc))} · ${ap} de ${MODULOS.length} módulos aprobados</span></span></button>`;
  });
  h += `</div><div class="fila"><button class="btn" onclick="ir('registro',{nuevo:true})">＋ Soy otra persona</button></div>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('[data-doc]').forEach(b => b.onclick = () => { ACTIVA = b.dataset.doc; guardarPer(); ir('inicio'); });
}
function vRegistro(){
  const p = SEL.nuevo ? null : persona();
  const opt = (lista, val) => `<option value="">Selecciona…</option>` + lista.map(x => `<option ${x===val?'selected':''}>${esc(x)}</option>`).join('');
  const conDef = p ? p.con : (C.tiposContrato.length === 1 ? C.tiposContrato[0] : '');
  let h = avisoAlmacen() + `<h1>${p ? 'Mis datos' : 'Identifícate'}</h1><p class="sub">Todos los campos son obligatorios. Tus resultados quedarán guardados con estos datos.</p>
  <div class="card">
    <label class="campo" for="fDoc">Identificación (solo números)</label><input type="text" id="fDoc" inputmode="numeric" autocomplete="off" value="${esc(p?p.doc:'')}" ${p?'readonly':''}>
    <label class="campo" for="fNom">Nombres completos</label><input type="text" id="fNom" autocomplete="name" value="${esc(p?p.nom:'')}">
    <label class="campo" for="fCar">Cargo</label><select id="fCar">${opt(C.cargos, p&&p.car)}</select>
    <label class="campo" for="fGen">Género</label><select id="fGen">${opt(C.generos, p&&p.gen)}</select>
    <label class="campo" for="fCon">Tipo de contrato</label><select id="fCon">${opt(C.tiposContrato, conDef)}</select>
    <label class="campo" for="fCol">Colegio</label><select id="fCol">${opt(C.colegios, p&&p.col)}</select>
    <label class="campo">Autorización de tratamiento de datos</label><div class="aut">${esc(C.autorizacionTexto)}</div>
    <label class="check"><input type="checkbox" id="fAut" ${p&&p.autFecha?'checked':''}> <span>Acepto y autorizo el tratamiento de mis datos personales</span></label>
    <div id="err"></div>
    <div class="fila fin">${PERSONAS.length ? `<button class="btn sec" onclick="${p?"ir('inicio')":"ir('personas')"}">← Volver</button>` : '<span></span>'}<button class="btn" id="fOk">${p ? 'Guardar' : 'Continuar'}</button></div>
  </div>`;
  $('#app').innerHTML = h;
  $('#fOk').onclick = () => {
    const d = {doc: $('#fDoc').value.replace(/\D/g,''), nom: $('#fNom').value.trim().replace(/\s+/g,' ').toUpperCase(), car: $('#fCar').value, gen: $('#fGen').value, con: $('#fCon').value, col: $('#fCol').value};
    const falta = [];
    if(d.doc.length < 5 || d.doc.length > 15) falta.push('identificación (5 a 15 números)');
    if(d.nom.length < 5 || d.nom.split(' ').length < 2) falta.push('nombres completos (nombre y apellido)');
    if(!d.car) falta.push('cargo'); if(!d.gen) falta.push('género'); if(!d.con) falta.push('tipo de contrato'); if(!d.col) falta.push('colegio');
    if(!$('#fAut').checked) falta.push('aceptar la autorización de datos');
    if(falta.length){ $('#err').innerHTML = `<div class="retro mal">Falta: ${falta.join(', ')}.</div>`; return; }
    const prev = PERSONAS.find(x => x.doc === d.doc);
    if(!p && prev && !confirm(`Ya hay una persona registrada con la identificación terminada en ${ult4(d.doc)} (${prev.nom}). ¿Actualizar sus datos y continuar como esa persona?`)) return;
    const autFecha = (prev && prev.autFecha) || new Date().toISOString();
    const nueva = Object.assign({}, prev||{}, d, {autFecha, autVersion: (prev && prev.autVersion) || C.autorizacionVersion});
    PERSONAS = PERSONAS.filter(x => x.doc !== d.doc).concat(nueva);
    // los resultados aún no enviados toman los datos corregidos
    RES.forEach(r => { if(r.doc === d.doc && enCola(r)){ Object.assign(r, {nom:d.nom, car:d.car, gen:d.gen, con:d.con, col:d.col}); } });
    guardarRes(); ACTIVA = d.doc; guardarPer(); ir('inicio');
  };
}

/* ================= Inicio ================= */
function vInicio(){
  const p = persona(), mios = misRes();
  let h = avisoAlmacen() + bloqueInstalar();
  h += `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><div><b style="font-size:19px">Hola, ${esc(p.nom.split(' ')[0])}</b><br><span class="sub">${esc(colCorto(p.col))}</span></div>
    <div class="fila" style="margin:0"><button class="btn sec" onclick="ir('mios')">Mis resultados</button></div></div><div id="lineaEstado"></div></div>`;
  h += `<h1 style="margin-top:18px">Capacitación 2027</h1><p class="sub">Elige un módulo, lee las tarjetas, haz la actividad y presenta la evaluación de ${NPREG} preguntas. Funciona sin internet.</p><div class="grid">`;
  MODULOS.forEach(m => {
    const rs = mios.filter(r => r.modulo === m.id), ok = rs.some(r => r.aprobado), mejor = rs.length ? Math.max(...rs.map(r => r.porcentaje)) : null;
    const chip = ok ? `<span class="chip">✔ Aprobado · mejor ${mejor}</span>` : rs.length ? `<span class="chip" style="background:var(--rojo-claro);color:var(--rojo)">Por aprobar · mejor ${mejor}</span>` : `<span class="chip gris">Pendiente</span>`;
    h += `<button class="card mod" onclick="ir('modulo',{id:'${m.id}',paso:0})"><div class="ico">${m.icono}</div><div><div class="num">Módulo ${m.num}</div><div class="tit">${esc(m.titulo)}</div><span class="chip gris">⏱ ${esc(m.duracion)}</span>${chip}</div></button>`;
  });
  h += `</div><p class="pie">${esc(C.app)} · v${esc(C.version)} · ${esc(DISP)}</p>`;
  $('#app').innerHTML = h; activarInstalar();
}

/* ================= Módulo: tarjetas + actividad ================= */
function vModulo(){
  const m = mod(SEL.id), total = m.tarjetas.length + 1, p = SEL.paso;
  let h = `<div class="num" style="color:var(--suave)">${m.icono} Módulo ${m.num} · ${esc(m.duracion)}</div><h1>${esc(m.titulo)}</h1><div class="progreso"><i style="width:${Math.round((p+1)/(total+1)*100)}%"></i></div>`;
  if(p === 0) h += `<div class="nota" style="margin:0 0 12px"><b>Objetivo:</b> ${esc(m.objetivo)}</div>`;
  if(p < m.tarjetas.length){
    const t = m.tarjetas[p];
    h += `<div class="card tarjeta"><div class="chip gris">Tarjeta ${p+1} de ${m.tarjetas.length}</div><h2>${esc(t.t)}</h2>${t.x}</div>
      <div class="fila fin"><button class="btn sec" onclick="${p===0 ? "ir('inicio')" : `ir('modulo',{id:'${m.id}',paso:${p-1}})`}">← ${p===0?'Módulos':'Anterior'}</button><button class="btn" onclick="ir('modulo',{id:'${m.id}',paso:${p+1}})">Siguiente →</button></div>`;
  } else {
    h += `<div class="card tarjeta" id="act"></div><div class="fila fin"><button class="btn sec" onclick="ir('modulo',{id:'${m.id}',paso:${p-1}})">← Anterior</button><button class="btn" id="bEval">Presentar evaluación →</button></div>`;
  }
  $('#app').innerHTML = h;
  if(p >= m.tarjetas.length){ actividad(m); $('#bEval').onclick = () => iniciarEval(m); }
}
function actividad(m){
  const a = m.actividad, box = $('#act');
  let h = `<div class="chip">Actividad</div><h2>${esc(a.t)}</h2>`;
  if(a.tipo === 'caso'){
    box.innerHTML = h + `<p>${esc(a.situacion)}</p><div class="opciones">` + a.opciones.map((o,i) => `<button class="op" data-i="${i}"><span class="letra">${letras[i]}</span>${esc(o.x)}</button>`).join('') + `</div><div id="retro"></div>`;
    box.querySelectorAll('.op').forEach(b => b.onclick = () => { const o = a.opciones[+b.dataset.i]; box.querySelectorAll('.op').forEach(x => x.classList.remove('ok','mal')); b.classList.add(o.ok?'ok':'mal'); $('#retro').innerHTML = `<div class="retro ${o.ok?'ok':'mal'}">${o.ok?'✔':'✖'} ${esc(o.f)}</div>`; });
  } else if(a.tipo === 'ordenar'){
    const orden = barajar(a.pasos.map((p,i) => ({p,i}))); let sig = 0;
    box.innerHTML = h + `<p>${esc(a.instruccion)}</p><div class="orden-sel" id="hechos"></div><div class="opciones" id="pend"></div><div id="retro"></div>`;
    const pintar = () => {
      $('#pend').innerHTML = orden.filter(x => x.i >= sig).map(x => `<button class="op" data-i="${x.i}">${esc(x.p)}</button>`).join('');
      $('#pend').querySelectorAll('.op').forEach(b => b.onclick = () => {
        if(+b.dataset.i === sig){ $('#hechos').insertAdjacentHTML('beforeend', `<div class="paso-ok"><b>${sig+1}.</b> ${esc(a.pasos[sig])}</div>`); sig++; pintar(); $('#retro').innerHTML = sig === a.pasos.length ? `<div class="retro ok">✔ ¡Muy bien! Orden correcto.</div>` : ''; }
        else { b.classList.add('mal','shake'); setTimeout(() => b.classList.remove('mal','shake'), 500); $('#retro').innerHTML = `<div class="retro mal">✖ Ese no es el paso ${sig+1}. Intenta otra vez.</div>`; }
      });
    };
    pintar();
  } else if(a.tipo === 'clasificar'){
    const items = barajar(a.items); let k = 0, bien = 0;
    box.innerHTML = h + `<p>${esc(a.instruccion)}</p><div id="cl"></div>`;
    const pintar = () => {
      if(k >= items.length){ $('#cl').innerHTML = `<div class="retro ${bien===items.length?'ok':'mal'}">Resultado: ${bien} de ${items.length} correctas. ${bien===items.length?'¡Excelente!':'Repasa las tarjetas y vuelve a intentarlo.'}</div><div class="fila"><button class="btn sec" id="rep">Repetir actividad</button></div>`; $('#rep').onclick = () => actividad(m); return; }
      const it = items[k];
      $('#cl').innerHTML = `<div class="chip gris">${k+1} de ${items.length}</div><div class="big" style="color:var(--tinta)">${esc(it.x)}</div><div class="opciones">` + a.categorias.map((c,i) => `<button class="op" data-i="${i}">${esc(c)}</button>`).join('') + `</div><div id="retro"></div>`;
      $('#cl').querySelectorAll('.op').forEach(b => b.onclick = () => {
        const ok = +b.dataset.i === it.c; if(ok) bien++;
        $('#cl').querySelectorAll('.op').forEach(x => { x.disabled = true; if(+x.dataset.i === it.c) x.classList.add('ok'); }); if(!ok) b.classList.add('mal');
        $('#retro').innerHTML = `<div class="retro ${ok?'ok':'mal'}">${ok?'✔ Correcto':'✖ Va en: '+esc(a.categorias[it.c])}</div><div class="fila"><button class="btn" id="sg">Siguiente</button></div>`;
        $('#sg').onclick = () => { k++; pintar(); };
      });
    };
    pintar();
  } else if(a.tipo === 'texto'){
    box.innerHTML = h + `<p>${esc(a.instruccion)}</p><input type="text" id="tx" inputmode="numeric" autocomplete="off" placeholder="Escribe aquí"><div class="fila"><button class="btn" id="chk">Revisar</button></div><div id="retro"></div>`;
    $('#chk').onclick = () => { const v = $('#tx').value.replace(/\D/g,''); $('#retro').innerHTML = v === a.respuesta ? `<div class="retro ok">✔ Correcto: ${esc(a.respuesta)}</div>` : `<div class="retro mal">✖ Revisa: ${esc(a.pista)}</div>`; };
  }
}

/* ================= Evaluación ================= */
function iniciarEval(m){
  const preg = barajar(m.preguntas.map((q,i) => i)).slice(0, Math.min(NPREG, m.preguntas.length));
  ir('eval', {id:m.id, preg, resp:Array(preg.length).fill(null), i:0, t0:Date.now()});
}
function vEval(){
  const m = mod(SEL.id), i = SEL.i, n = SEL.preg.length, q = m.preguntas[SEL.preg[i]], p = persona();
  let h = `<div class="num" style="color:var(--suave)">${m.icono} ${esc(m.corto)} · ${esc(p.nom)}</div><h1>Pregunta ${i+1} de ${n}</h1><div class="progreso"><i style="width:${Math.round(i/n*100)}%"></i></div>
    <div class="card"><div style="font-weight:600;font-size:18px">${esc(q.q)}</div><div class="opciones">` + q.op.map((o,k) => `<button class="op ${SEL.resp[i]===k?'sel':''}" data-k="${k}"><span class="letra">${letras[k]}</span>${esc(o)}</button>`).join('') + `</div></div>
    <div class="fila fin"><button class="btn sec" ${i===0?'disabled':''} id="ant">← Anterior</button><button class="btn" id="sig" ${SEL.resp[i]===null?'disabled':''}>${i===n-1?'Terminar y guardar':'Siguiente →'}</button></div>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('.op').forEach(b => b.onclick = () => { SEL.resp[i] = +b.dataset.k; document.querySelectorAll('.op').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); $('#sig').disabled = false; });
  $('#ant').onclick = () => { SEL.i--; render(); };
  $('#sig').onclick = () => { if(i < n-1){ SEL.i++; render(); window.scrollTo(0,0); } else terminar(); };
}
function terminar(){
  const m = mod(SEL.id), p = persona(), now = new Date();
  const aciertos = SEL.preg.reduce((s,qi,k) => s + (m.preguntas[qi].c === SEL.resp[k] ? 1 : 0), 0);
  const total = SEL.preg.length, pct = Math.round(aciertos/total*100);
  const r = {
    id: uid(), fecha: fechaLocal(now), hora: horaLocal(now),
    doc: p.doc, nom: p.nom, car: p.car, gen: p.gen, con: p.con, col: p.col, autFecha: p.autFecha, autVersion: p.autVersion,
    modulo: m.id, capacitador: C.capacitador, intento: RES.filter(x => x.doc === p.doc && x.modulo === m.id).length + 1,
    aciertos, total, porcentaje: pct, aprobado: pct >= APROBAR,
    respuestas: SEL.preg.map((qi,k) => `P${qi+1}=${letras[SEL.resp[k]]}`).join(' '),
    duracionMin: Math.max(1, Math.round((Date.now() - SEL.t0)/60000)), estado: 'pendiente'
  };
  const previa = mejorDe(p.doc, m.id); RES.push(r); normalizarCola(); const ok = guardarRes();
  ir('resultado', {id:m.id, rid:r.id, preg:SEL.preg, resp:SEL.resp, guardado:ok, previa: previa ? previa.porcentaje : null});
  sincronizar();
}
function vResultado(){
  const m = mod(SEL.id), r = RES.find(x => x.id === SEL.rid);
  let h = SEL.guardado ? '' : `<div class="aviso rojo">No se pudo guardar en este celular. Instala la app o descarga tus resultados ahora.</div>`;
  h += `<div class="card" style="text-align:center"><div class="num" style="color:var(--suave)">${esc(r.nom)} · ${esc(m.corto)}</div><div class="res-score ${r.aprobado?'ok':'mal'}">${r.aciertos}/${r.total}</div>
    <div style="font-size:20px;font-weight:700;color:${r.aprobado?'var(--verde)':'var(--rojo)'}">${r.aprobado?'✔ Aprobado':'Aún no aprueba: repasa y vuelve a intentarlo'}</div><div class="chip gris" style="margin-top:8px">Intento ${r.intento} · ${r.fecha.split('-').reverse().join('/')} ${r.hora}</div>
    <div class="linea-estado ${r.estado==='no_sube'?'':'ok'}" style="justify-content:center">${SEL.previa === null ? '★ Es tu primera nota en este módulo.' : r.estado === 'no_sube' ? `Tu mejor nota sigue siendo <b>${SEL.previa}</b>. Esta no reemplaza a la anterior.` : `★ ¡Nueva mejor nota! Reemplaza tu nota anterior (${SEL.previa}).`}</div><div id="lineaEstado"></div></div>`;
  h += `<div class="card repaso" style="margin-top:12px"><h2 style="margin-top:0">Repaso de respuestas</h2>`;
  SEL.preg.forEach((qi,k) => { const q = m.preguntas[qi], ok = q.c === SEL.resp[k];
    h += `<div class="it"><div class="q">${ok?'✔':'✖'} ${esc(q.q)}</div>${ok?'':`<div style="color:var(--rojo)">Tu respuesta: ${esc(q.op[SEL.resp[k]])}</div>`}<div style="color:var(--verde)">Correcta: ${esc(q.op[q.c])}</div></div>`; });
  h += `</div><div class="fila fin"><button class="btn sec" onclick="ir('inicio')">Módulos</button>${r.aprobado ? '' : `<button class="btn sec" onclick="ir('modulo',{id:'${m.id}',paso:0})">Repasar</button>`}<button class="btn" id="otra">Otra persona va a usar el celular</button></div>`;
  $('#app').innerHTML = h;
  $('#otra').onclick = () => { ACTIVA = null; guardarPer(); ir('personas'); };
}

/* ================= Mis resultados y CSV ================= */
function vMios(){
  const p = persona(), mios = misRes().slice().sort((a,b) => (b.fecha+b.hora).localeCompare(a.fecha+a.hora));
  let h = `<h1>Mis resultados</h1><p class="sub">${esc(p.nom)} · •••• ${esc(ult4(p.doc))}</p><div id="lineaEstado"></div>`;
  h += `<div class="fila"><button class="btn" id="csvMio" ${mios.length?'':'disabled'}>⬇ Descargar mis resultados (CSV)</button><button class="btn sec" id="envAhora">↻ Enviar pendientes ahora</button></div>`;
  if(!mios.length) h += `<p class="sub" style="margin-top:14px">Aún no has presentado evaluaciones.</p>`;
  else h += `<p class="sub" style="margin:10px 0 0">★ = tu mejor nota en ese módulo: es la que se envía y la que cuenta en el reporte. Puedes repetir cualquier evaluación para mejorarla.</p><div class="tabla-wrap"><table class="datos"><tr><th>Fecha</th><th>Tema</th><th class="n">Nota</th><th>Intento</th><th>Envío</th></tr>` +
    mios.map(r => { const best = mejorDe(r.doc, r.modulo) === r; return `<tr${best?'':' style="color:var(--suave)"'}><td>${r.fecha.split('-').reverse().join('/')} ${r.hora}</td><td>${best?'★ ':''}${esc(temaDe(r.modulo))}</td><td class="n"><span class="tag ${r.aprobado?'ok':'mal'}">${r.porcentaje}</span></td><td class="n">${r.intento}</td><td>${r.estado==='enviado'?'<span class="tag gris">✔ Enviado</span>':r.estado==='pendiente'?'<span class="tag mal">En cola</span>':'<span class="tag gris">No se envía</span>'}</td></tr>`; }).join('') + `</table></div>`;
  h += `<h2>Mis datos</h2><div class="card"><div>${esc(p.nom)}<br><span class="sub">${esc(p.car)} · ${esc(p.gen)} · ${esc(p.con)}<br>${esc(p.col)}</span></div><div class="fila"><button class="btn sec" onclick="ir('registro')">Editar mis datos</button><button class="btn sec" onclick="ACTIVA=null;guardarPer();ir('personas')">Cambiar de persona</button></div></div>`;
  h += `<h2>Opciones de este celular</h2><div class="card"><p class="sub" style="margin-top:0">${PERSONAS.length} persona(s) y ${RES.length} evaluación(es) guardadas en este celular.</p><button class="btn sec" id="csvTodos" ${RES.length?'':'disabled'}>⬇ Resultados de todas las personas (CSV)</button></div>`;
  h += `<div class="fila"><button class="btn sec" onclick="ir('inicio')">← Módulos</button></div>`;
  $('#app').innerHTML = h;
  const nombre = s => `Reporte_asistencia_${s}_${sello()}.csv`;
  $('#csvMio').onclick = () => entregarArchivo(nombre(p.doc), aCSV(mejores(misRes())), 'text/csv;charset=utf-8');
  $('#csvTodos').onclick = () => entregarArchivo(nombre('celular_' + DISP), aCSV(mejores(RES)), 'text/csv;charset=utf-8');
  $('#envAhora').onclick = () => { llaveRevisada = false; sincronizar(true); };
}

/* ================= Envío automático a la base de datos ================= */
let sincronizando = false, llaveRevisada = false, estadoSync = 'ok', errorSync = '';
async function obtenerLlave(){
  let spki = store.get(K.llave, null);
  if(!llaveRevisada){
    try{
      const r = await fetch(`${C.supabaseUrl}/rest/v1/llave_publica?select=spki&id=eq.1`, {headers:{apikey:C.supabaseKey}, cache:'no-store'});
      if(r.ok){ const j = await r.json(); if(j[0] && j[0].spki){ spki = j[0].spki; store.set(K.llave, spki); } llaveRevisada = true; }
    }catch(e){}
  }
  if(!spki) return null;
  return crypto.subtle.importKey('spki', b64aBuf(spki), {name:'RSA-OAEP', hash:'SHA-256'}, false, ['encrypt']);
}
async function filaParaBase(r, llave){
  const cifrada = bufAb64(await crypto.subtle.encrypt({name:'RSA-OAEP'}, llave, new TextEncoder().encode(r.doc)));
  return {id:r.id, fecha:r.fecha, hora:r.hora, id_cifrada:cifrada, id_ultimos4:ult4(r.doc), nombres:r.nom, cargo:r.car, genero:r.gen, tipo_contrato:r.con, colegio:r.col,
    modulo:r.modulo, tema:temaDe(r.modulo), capacitador:r.capacitador, intento:r.intento, aciertos:r.aciertos, total:r.total, porcentaje:r.porcentaje, aprobado:r.aprobado,
    duracion_min:r.duracionMin, respuestas:r.respuestas, dispositivo:DISP, autorizacion_fecha:r.autFecha, autorizacion_version:r.autVersion, app_version:C.version};
}
async function sincronizar(manual){
  if(sincronizando) return;
  const pend = RES.filter(enCola);
  if(!pend.length){ estadoSync = 'ok'; pintarEstado(); if(manual) alertar('Todo está enviado ✔'); return; }
  if(!navigator.onLine){ estadoSync = 'off'; pintarEstado(); if(manual) alertar('No hay internet. Se enviarán solos cuando haya conexión.'); return; }
  sincronizando = true; estadoSync = 'enviando'; pintarEstado();
  try{
    const llave = await obtenerLlave();
    if(!llave){ estadoSync = 'sinllave'; return; }
    for(const r of pend){
      const cuerpo = await filaParaBase(r, llave);
      const resp = await fetch(`${C.supabaseUrl}/rest/v1/resultados`, {method:'POST', headers:{apikey:C.supabaseKey, 'Content-Type':'application/json', Prefer:'return=minimal'}, body:JSON.stringify(cuerpo)});
      if(resp.ok || resp.status === 409){ r.estado = 'enviado'; r.enviadoEn = new Date().toISOString(); guardarRes(); }
      else { estadoSync = 'error'; errorSync = `${resp.status} ${(await resp.text()).slice(0,160)}`; return; }
    }
    estadoSync = 'ok'; if(manual) alertar('Resultados enviados ✔');
  }catch(e){ estadoSync = navigator.onLine ? 'error' : 'off'; errorSync = String(e && e.message || e); }
  finally{ sincronizando = false; pintarEstado(); if(SEL.vista === 'mios') vMiosRefrescar(); }
}
function vMiosRefrescar(){ const y = window.scrollY; vMios(); pintarEstado(); window.scrollTo(0,y); }
function pintarEstado(){
  const pend = RES.filter(enCola).length;
  const mp = persona() ? misRes().filter(enCola).length : pend;
  let cls = 'ok', txt = 'Todo enviado', linea = '✔ Tus resultados están enviados a coordinación.';
  if(estadoSync === 'enviando'){ cls = 'pend'; txt = 'Enviando…'; linea = '⏳ Enviando resultados…'; }
  else if(pend && !navigator.onLine){ cls = 'off'; txt = `${pend} sin enviar`; linea = `📶 Sin internet: ${mp} resultado(s) guardado(s) en el celular. Se enviarán solos cuando haya conexión.`; }
  else if(pend && estadoSync === 'sinllave'){ cls = 'pend'; txt = `${pend} sin enviar`; linea = `⏳ ${mp} resultado(s) guardado(s). Coordinación aún no activa la recepción; se enviarán solos más adelante.`; }
  else if(pend && estadoSync === 'error'){ cls = 'err'; txt = `${pend} sin enviar`; linea = `⚠️ No se pudo enviar (${esc(errorSync)}). Está guardado en el celular y se reintentará.`; }
  else if(pend){ cls = 'pend'; txt = `${pend} sin enviar`; linea = `⏳ ${mp} resultado(s) por enviar.`; }
  const e = $('#estado'); e.className = 'estado ' + (cls === 'off' ? 'off' : cls === 'err' ? 'err' : cls === 'pend' ? 'pend' : ''); e.innerHTML = `<i></i>${txt}`;
  const l = $('#lineaEstado'); if(l){ const sinMios = persona() && !misRes().length; l.innerHTML = sinMios ? '' : `<div class="linea-estado ${cls==='off'?'pend':cls}">${linea}</div>`; }
}

/* ================= Arranque ================= */
window.addEventListener('online', () => sincronizar());
window.addEventListener('offline', pintarEstado);
document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible') sincronizar(); });
setInterval(() => { if(RES.some(enCola)) sincronizar(); }, 60000);
if('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(()=>{});
if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});
$('#who').onclick = () => { if(persona()){ ACTIVA = null; guardarPer(); ir('personas'); } };
normalizarCola(); guardarRes();
SEL = {vista: persona() ? 'inicio' : (PERSONAS.length ? 'personas' : 'registro')};
render();
sincronizar();
