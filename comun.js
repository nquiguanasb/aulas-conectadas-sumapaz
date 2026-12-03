/* Funciones compartidas por la app y el panel de administrador */
"use strict";
const C = window.AULA_CONFIG;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2,'0');
const MESES = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
const mod = id => MODULOS.find(m => m.id === id);
const temaDe = id => { const m = mod(id); return m ? `M${m.num}. ${m.tema}` : id; };
const sello = () => { const d = new Date(); return `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`; };
const colCorto = c => { const s = String(c||''); const sede = s.replace(/^.*CENT EDUC DIST RURAL\s*/,''); const ied = /JAIME GARZON/.test(s) ? 'Jaime Garzón' : /JUAN DE LA CRUZ/.test(s) ? 'Juan de la Cruz Varela' : ''; return ied ? `${sede} · ${ied}` : s; };

const store = {
  ok: true,
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ this.ok = false; return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ this.ok = false; return false; } }
};

/* ---- Base64 <-> bytes ---- */
const bufAb64 = buf => { const b = new Uint8Array(buf); let s = ''; for(let i=0;i<b.length;i+=0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i+0x8000)); return btoa(s); };
const b64aBuf = s => { const bin = atob(s); const b = new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) b[i] = bin.charCodeAt(i); return b.buffer; };

/* ---- Reporte de asistencia y calificación: orden oficial de columnas ----
   Cada registro debe tener: fecha (AAAA-MM-DD), doc, nom, car, gen, con, col, modulo, capacitador, intento, porcentaje */
const COLS = [
  ['FECHA',             r => r.fecha ? r.fecha.split('-').reverse().join('/') : ''],
  ['MES',               r => r.fecha ? MESES[Number(r.fecha.slice(5,7)) - 1] : ''],
  ['AÑO',               r => r.fecha ? r.fecha.slice(0,4) : ''],
  ['IDENTIFICACIÓN',    r => r.doc],
  ['NOMBRES COMPLETOS', r => String(r.nom||'').toUpperCase()],
  ['CARGO',             r => r.car],
  ['GÉNERO',            r => r.gen],
  ['TIPO DE CONTRATO',  r => r.con],
  ['COLEGIO',           r => r.col],
  ['TEMA',              r => temaDe(r.modulo)],
  ['CAPACITADOR',       r => r.capacitador || C.capacitador],
  ['N.° INTENTO',       r => r.intento],
  ['EVALUACIÓN FINAL',  r => r.porcentaje]
];
function aCSV(regs){
  const q = v => { v = String(v ?? ''); return /[;"\n\r]/.test(v) ? '"' + v.replace(/"/g,'""') + '"' : v; };
  const orden = regs.slice().sort((a,b) => (a.fecha + (a.hora||'')).localeCompare(b.fecha + (b.hora||'')));
  return '﻿' + [COLS.map(c => c[0]).join(';')].concat(orden.map(r => COLS.map(c => q(c[1](r))).join(';'))).join('\r\n');
}
/* Entrega un archivo: en iPhone/iPad usa "Compartir" (Guardar en Archivos, WhatsApp, correo); en lo demás, descarga directa */
async function entregarArchivo(nombre, texto, tipo){
  const blob = new Blob([texto], {type: tipo});
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if(ios && navigator.canShare){
    try{ const f = new File([blob], nombre, {type: tipo}); if(navigator.canShare({files:[f]})){ await navigator.share({files:[f], title: nombre}); return; } }
    catch(e){ if(e && e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
function alertar(t, ms){ const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms || 3500); }
