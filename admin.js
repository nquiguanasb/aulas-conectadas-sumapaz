/* Aulas conectadas Sumapaz — panel de administración
   - Inicio de sesión con usuario de Supabase (solo correos registrados en la tabla admins)
   - La identificación llega cifrada; se descifra en este navegador con la frase del administrador
   - La frase nunca sale del navegador ni se guarda */
"use strict";
const API = C.supabaseUrl;
let SES = null;            // {token, email, exp}
let PRIV = null;           // llave privada RSA desbloqueada (solo en memoria)
let DATOS = [];            // registros descifrados
let F = {col:'', mod:'', desde:'', hasta:'', todos:false};
const ITER = 600000;

try{ const s = JSON.parse(sessionStorage.getItem('acs.admin') || 'null'); if(s && s.exp > Date.now()) SES = s; }catch(e){}

async function api(ruta, opc){
  opc = opc || {};
  const h = Object.assign({apikey: C.supabaseKey, 'Content-Type': 'application/json'}, opc.headers || {});
  if(SES) h.Authorization = 'Bearer ' + SES.token;
  const r = await fetch(API + ruta, Object.assign({}, opc, {headers: h}));
  if(r.status === 401 && SES){ cerrarSesion('Tu sesión expiró. Inicia sesión de nuevo.'); throw new Error('sesión expirada'); }
  if(!r.ok){ const t = await r.text(); throw new Error(`${r.status}: ${t.slice(0,200)}`); }
  const tx = await r.text(); return tx ? JSON.parse(tx) : null;
}
function cerrarSesion(msg){ SES = null; PRIV = null; DATOS = []; sessionStorage.removeItem('acs.admin'); vLogin(msg); }
$('#salir').onclick = () => cerrarSesion('Sesión cerrada.');

/* ---------- 1. Inicio de sesión ---------- */
function vLogin(msg){
  $('#salir').style.display = 'none';
  $('#app').innerHTML = `<h1>Panel de administración</h1><p class="sub">Ingresa con tu usuario de administrador.</p>${msg?`<div class="aviso">${esc(msg)}</div>`:''}
  <div class="card" style="max-width:460px"><label class="campo" for="em">Correo</label><input type="text" id="em" autocomplete="username" inputmode="email">
  <label class="campo" for="pw">Contraseña</label><input type="password" id="pw" autocomplete="current-password"><div id="err"></div>
  <div class="fila"><button class="btn" id="ent">Ingresar</button></div></div>`;
  const ir = async () => {
    $('#err').innerHTML = ''; $('#ent').disabled = true;
    try{
      const r = await fetch(`${API}/auth/v1/token?grant_type=password`, {method:'POST', headers:{apikey:C.supabaseKey, 'Content-Type':'application/json'}, body:JSON.stringify({email:$('#em').value.trim(), password:$('#pw').value})});
      const j = await r.json();
      if(!r.ok) throw new Error(j.error_description || j.msg || 'Correo o contraseña incorrectos');
      SES = {token: j.access_token, email: j.user && j.user.email, exp: Date.now() + (j.expires_in||3600)*1000 - 60000};
      sessionStorage.setItem('acs.admin', JSON.stringify(SES));
      await despuesDeEntrar();
    }catch(e){ $('#err').innerHTML = `<div class="retro mal">${esc(e.message)}</div>`; $('#ent').disabled = false; }
  };
  $('#ent').onclick = ir; $('#pw').onkeydown = e => { if(e.key === 'Enter') ir(); };
}
async function despuesDeEntrar(){
  $('#salir').style.display = '';
  const esAdmin = await api('/rest/v1/rpc/es_admin', {method:'POST', body:'{}'});
  if(esAdmin !== true){ cerrarSesion(`El usuario ${SES && SES.email || ''} no está registrado como administrador (tabla admins).`); return; }
  const ll = await api('/rest/v1/llave_admin?select=*&id=eq.1');
  if(!ll.length) vConfigurar(); else vDesbloquear(ll[0]);
}

/* ---------- 2. Cifrado: crear llaves (una sola vez) ---------- */
async function derivar(frase, sal, iter){
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(frase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt:sal, iterations:iter, hash:'SHA-256'}, base, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
}
function vConfigurar(){
  $('#app').innerHTML = `<h1>Activar la recepción de resultados</h1>
  <div class="aviso">Este paso se hace <b>una sola vez</b>. Se crea la llave que cifra la identificación de las personas.
  Elige una <b>frase de administrador</b> de al menos 12 caracteres y guárdala en un lugar seguro.
  <b>Si se pierde, las identificaciones ya guardadas no se podrán recuperar.</b> Compártela solo con las demás personas administradoras.</div>
  <div class="card" style="max-width:520px"><label class="campo" for="f1">Frase de administrador</label><input type="password" id="f1" autocomplete="new-password">
  <label class="campo" for="f2">Repite la frase</label><input type="password" id="f2" autocomplete="new-password"><div id="err"></div>
  <div class="fila"><button class="btn" id="crear">Crear llaves y activar</button></div></div>`;
  $('#crear').onclick = async () => {
    const f1 = $('#f1').value, f2 = $('#f2').value;
    if(f1.length < 12){ $('#err').innerHTML = '<div class="retro mal">La frase debe tener al menos 12 caracteres.</div>'; return; }
    if(f1 !== f2){ $('#err').innerHTML = '<div class="retro mal">Las frases no coinciden.</div>'; return; }
    $('#crear').disabled = true; $('#err').innerHTML = '<div class="retro ok">Creando llaves…</div>';
    try{
      const par = await crypto.subtle.generateKey({name:'RSA-OAEP', modulusLength:2048, publicExponent:new Uint8Array([1,0,1]), hash:'SHA-256'}, true, ['encrypt','decrypt']);
      const spki = await crypto.subtle.exportKey('spki', par.publicKey), pkcs8 = await crypto.subtle.exportKey('pkcs8', par.privateKey);
      const sal = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const cifrada = await crypto.subtle.encrypt({name:'AES-GCM', iv}, await derivar(f1, sal, ITER), pkcs8);
      await api('/rest/v1/llave_admin', {method:'POST', headers:{Prefer:'return=minimal'}, body:JSON.stringify({id:1, privada_cifrada:bufAb64(cifrada), sal:bufAb64(sal), iv:bufAb64(iv), iteraciones:ITER})});
      await api('/rest/v1/llave_publica', {method:'POST', headers:{Prefer:'return=minimal'}, body:JSON.stringify({id:1, spki:bufAb64(spki)})});
      PRIV = par.privateKey; alertar('Recepción activada. Los celulares empezarán a enviar resultados.', 5000);
      await cargar();
    }catch(e){ $('#err').innerHTML = `<div class="retro mal">${esc(e.message)}</div>`; $('#crear').disabled = false; }
  };
}
function vDesbloquear(ll){
  $('#app').innerHTML = `<h1>Desbloquear identificaciones</h1><p class="sub">Escribe la frase de administrador para ver y descargar las identificaciones completas. La frase no se envía a ningún lado.</p>
  <div class="card" style="max-width:520px"><label class="campo" for="fr">Frase de administrador</label><input type="password" id="fr" autocomplete="off"><div id="err"></div>
  <div class="fila"><button class="btn" id="des">Desbloquear</button></div></div>`;
  const ir = async () => {
    $('#des').disabled = true; $('#err').innerHTML = '';
    try{
      const clave = await derivar($('#fr').value, new Uint8Array(b64aBuf(ll.sal)), ll.iteraciones);
      let pkcs8; try{ pkcs8 = await crypto.subtle.decrypt({name:'AES-GCM', iv:new Uint8Array(b64aBuf(ll.iv))}, clave, b64aBuf(ll.privada_cifrada)); }catch(e){ throw new Error('Frase incorrecta.'); }
      PRIV = await crypto.subtle.importKey('pkcs8', pkcs8, {name:'RSA-OAEP', hash:'SHA-256'}, false, ['decrypt']);
      await cargar();
    }catch(e){ $('#err').innerHTML = `<div class="retro mal">${esc(e.message)}</div>`; $('#des').disabled = false; }
  };
  $('#des').onclick = ir; $('#fr').onkeydown = e => { if(e.key === 'Enter') ir(); }; $('#fr').focus();
}

/* ---------- 3. Datos ---------- */
async function cargar(){
  $('#app').innerHTML = '<p style="padding:20px">Descargando y descifrando resultados…</p>';
  const filas = []; let off = 0;
  for(;;){ const p = await api(`/rest/v1/resultados?select=*&order=creado.asc&limit=1000&offset=${off}`); filas.push(...p); if(p.length < 1000) break; off += 1000; }
  const dec = new TextDecoder(); DATOS = [];
  for(const f of filas){
    let doc = '¿?';
    try{ doc = dec.decode(await crypto.subtle.decrypt({name:'RSA-OAEP'}, PRIV, b64aBuf(f.id_cifrada))); }catch(e){}
    DATOS.push({id:f.id, creado:f.creado, fecha:f.fecha, hora:f.hora, doc, ult4:f.id_ultimos4, nom:f.nombres, car:f.cargo, gen:f.genero, con:f.tipo_contrato, col:f.colegio,
      modulo:f.modulo, capacitador:f.capacitador, intento:f.intento, aciertos:f.aciertos, total:f.total, porcentaje:f.porcentaje, aprobado:f.aprobado});
  }
  vPanel();
}
/* Mejor calificación por persona y módulo (mayor porcentaje; en empate, la primera recibida) */
function mejoresDe(lista){ const g = new Map(); lista.slice().sort((a,b) => (a.fecha+(a.hora||'')+a.creado).localeCompare(b.fecha+(b.hora||'')+b.creado)).forEach(r => { const k = r.doc + '|' + r.modulo, m = g.get(k); if(!m || r.porcentaje > m.porcentaje) g.set(k, r); }); return [...g.values()]; }
const filtrados = () => (F.todos ? DATOS : mejoresDe(DATOS)).filter(r => (!F.col || r.col === F.col) && (!F.mod || r.modulo === F.mod) && (!F.desde || r.fecha >= F.desde) && (!F.hasta || r.fecha <= F.hasta));
function vPanel(){
  const R = filtrados(), cols = [...new Set(DATOS.map(r => r.col))].sort();
  const personas = new Set(R.map(r => r.doc)).size, aprob = R.filter(r => r.aprobado).length;
  const ultima = DATOS.length ? DATOS.map(r => r.creado).sort().at(-1) : null;
  const enviosExtra = DATOS.length - mejoresDe(DATOS).length;
  let h = `<h1>Resultados de la capacitación</h1><p class="sub">${mejoresDe(DATOS).length} calificaciones (la mejor de cada persona por módulo)${enviosExtra ? ` · ${enviosExtra} envío(s) anteriores superados` : ''}${ultima ? ` · última recibida: ${new Date(ultima).toLocaleString('es-CO')}` : ''} · sesión: ${esc(SES.email||'')}</p>`;
  h += `<div class="card"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
    <div><label class="campo" for="fc">Colegio</label><select id="fc"><option value="">Todos (${cols.length})</option>${cols.map(c => `<option value="${esc(c)}" ${c===F.col?'selected':''}>${esc(colCorto(c))}</option>`).join('')}</select></div>
    <div><label class="campo" for="fm">Módulo</label><select id="fm"><option value="">Todos</option>${MODULOS.map(m => `<option value="${m.id}" ${m.id===F.mod?'selected':''}>M${m.num}. ${esc(m.corto)}</option>`).join('')}</select></div>
    <div><label class="campo" for="fd">Desde</label><input type="date" id="fd" value="${F.desde}" style="width:100%;padding:11px;border:1px solid var(--borde);border-radius:10px"></div>
    <div><label class="campo" for="fh">Hasta</label><input type="date" id="fh" value="${F.hasta}" style="width:100%;padding:11px;border:1px solid var(--borde);border-radius:10px"></div></div>
    <div class="fila"><button class="btn" id="csv" ${R.length?'':'disabled'}>⬇ Descargar reporte CSV (${R.length})</button><button class="btn sec" id="rec">↻ Actualizar</button>${F.col||F.mod||F.desde||F.hasta?'<button class="btn sec" id="lim">Quitar filtros</button>':''}</div>
    <label class="check" style="font-weight:400"><input type="checkbox" id="ftod" ${F.todos?'checked':''}> <span>Incluir también las notas anteriores que fueron superadas (por defecto solo cuenta la mejor de cada persona por módulo)</span></label></div>`;
  h += `<div class="kpis" style="margin-top:12px"><div class="kpi"><b>${R.length}</b><span>calificaciones</span></div><div class="kpi"><b>${personas}</b><span>personas</span></div><div class="kpi"><b>${R.length?Math.round(aprob/R.length*100):0} %</b><span>evaluaciones aprobadas</span></div><div class="kpi"><b>${new Set(R.map(r=>r.col)).size}</b><span>colegios</span></div></div>`;
  h += `<h2>Personas que aprobaron, por colegio y módulo</h2>` + matriz(R);
  h += `<h2>Personas que necesitan refuerzo</h2>` + refuerzos(R);
  h += `<h2>Registros</h2>` + tabla(R);
  $('#app').innerHTML = h;
  $('#fc').onchange = e => { F.col = e.target.value; vPanel(); };
  $('#fm').onchange = e => { F.mod = e.target.value; vPanel(); };
  $('#fd').onchange = e => { F.desde = e.target.value; vPanel(); };
  $('#fh').onchange = e => { F.hasta = e.target.value; vPanel(); };
  if($('#lim')) $('#lim').onclick = () => { F = {col:'', mod:'', desde:'', hasta:'', todos:F.todos}; vPanel(); };
  $('#ftod').onchange = e => { F.todos = e.target.checked; vPanel(); };
  $('#rec').onclick = () => cargar().catch(e => alertar(e.message));
  $('#csv').onclick = () => entregarArchivo(`Reporte_asistencia_Sumapaz_${sello()}.csv`, aCSV(R), 'text/csv;charset=utf-8');
}
function matriz(R){
  const cols = [...new Set(R.map(r => r.col))].sort();
  if(!cols.length) return `<p class="sub">Aún no hay resultados${DATOS.length?' con estos filtros':''}.</p>`;
  let h = `<div class="tabla-wrap"><table class="datos"><tr><th>Colegio</th>${MODULOS.map(m => `<th class="n" title="${esc(m.tema)}">M${m.num}</th>`).join('')}<th class="n">Personas</th></tr>`;
  cols.forEach(c => { const rs = R.filter(r => r.col === c);
    h += `<tr><td>${esc(colCorto(c))}</td>` + MODULOS.map(m => { const n = new Set(rs.filter(r => r.modulo === m.id && r.aprobado).map(r => r.doc)).size; return `<td class="n">${n || '·'}</td>`; }).join('') + `<td class="n">${new Set(rs.map(r => r.doc)).size}</td></tr>`; });
  return h + `</table></div>`;
}
function refuerzos(R){
  const g = {}; R.forEach(r => { const k = r.doc + '|' + r.modulo; (g[k] = g[k] || []).push(r); });
  const p = Object.values(g).filter(rs => !rs.some(r => r.aprobado)).map(rs => rs.sort((a,b) => (b.fecha+b.hora).localeCompare(a.fecha+a.hora))[0]);
  if(!p.length) return `<p class="sub">Nadie pendiente de refuerzo.</p>`;
  return `<div class="tabla-wrap"><table class="datos"><tr><th>Nombre</th><th>Identificación</th><th>Colegio</th><th>Tema</th><th class="n">Mejor nota</th></tr>` +
    p.map(r => `<tr><td>${esc(r.nom)}</td><td>•••• ${esc(r.ult4)}</td><td>${esc(colCorto(r.col))}</td><td>${esc(temaDe(r.modulo))}</td><td class="n">${Math.max(...g[r.doc+'|'+r.modulo].map(x=>x.porcentaje))}</td></tr>`).join('') + `</table></div>`;
}
function tabla(R){
  if(!R.length) return '';
  const filas = R.slice().sort((a,b) => (b.fecha+b.hora).localeCompare(a.fecha+a.hora)).slice(0,500);
  return `<div class="tabla-wrap" style="max-height:480px"><table class="datos"><tr><th>Fecha</th><th>Nombre</th><th>Identificación</th><th>Colegio</th><th>Tema</th><th class="n">Nota</th><th>Intento</th></tr>` +
    filas.map(r => `<tr><td>${r.fecha.split('-').reverse().join('/')} ${esc(r.hora||'')}</td><td>${esc(r.nom)}</td><td>•••• ${esc(r.ult4)}</td><td>${esc(colCorto(r.col))}</td><td>${esc(temaDe(r.modulo))}</td><td class="n"><span class="tag ${r.aprobado?'ok':'mal'}">${r.porcentaje}</span></td><td class="n">${r.intento}</td></tr>`).join('') +
    `</table></div>${R.length > 500 ? `<p class="sub">Se muestran los 500 más recientes; el CSV incluye todos (${R.length}).</p>` : ''}<p class="sub">En pantalla la identificación aparece enmascarada; en el CSV sale completa.</p>`;
}

/* ---------- Arranque ---------- */
if(!window.isSecureContext || !crypto.subtle){ $('#app').innerHTML = '<div class="aviso rojo">Este panel necesita abrirse desde la dirección https de GitHub Pages.</div>'; }
else if(SES) despuesDeEntrar().catch(e => vLogin(e.message)); else vLogin();
