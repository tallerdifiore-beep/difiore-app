
import { useState, useEffect, useRef, useMemo, Fragment } from 'react'
import { supabase } from '../lib/supabase'
import { getMarca } from '../lib/marcas'
import styles from '../styles/App.module.css'
import * as XLSX from 'xlsx'

const LOGO_URL = '/logo-difiore.png'

const IgIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
const FbIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
const WaIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
const MapIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C7.802 0 4 3.403 4 7.602 4 11.8 7.469 16.812 12 24c4.531-7.188 8-12.2 8-16.398C20 3.402 16.199 0 12 0zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/></svg>
const TrashIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>

function formatNum(val) {
  if (!val && val !== 0) return ''
  const n = val.toString().replace(/\D/g,'')
  return n.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}
function parseNum(val) { return val.toString().replace(/\./g,'') }
// mayúsculas, sin caracteres raros y con espacio automático: ABC 123 (patente vieja) o AB 123 CD (patente nueva).
// Recibe también el valor anterior y la posición del cursor para poder detectar cuando el
// usuario borra el espacio que puso el formateo automático (el espacio nunca queda al final,
// así que sin esto se reponía solo y había que apretar borrar dos veces para sacar la letra de al lado).
function formatPatente(val, valorAnterior, cursorPos) {
  let base = val
  if (valorAnterior!==undefined && cursorPos!==undefined && val.length===valorAnterior.length-1) {
    const borrado = valorAnterior[cursorPos]
    if (borrado && !/[A-Z0-9]/i.test(borrado)) base = valorAnterior.slice(0,cursorPos-1) + valorAnterior.slice(cursorPos+1)
  }
  const p = (base||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,7)
  return p.length===7 ? `${p.slice(0,2)} ${p.slice(2,5)} ${p.slice(5)}` : p.length===6 ? `${p.slice(0,3)} ${p.slice(3)}` : p
}
// Handlers para un input de patente: mientras el navegador está componiendo un caracter
// (teclados de celular con autocorrección/predictivo, IME) dejamos pasar el valor tal cual,
// sin reformatear — reformatear a mitad de la composición hacía que el teclado del celular
// mezclara las letras (ej. quedaba "AA BAB 1A" en vez de "AB 123 CD"). El formato final se
// aplica recién cuando termina de componer.
function patenteHandlers(valorAnterior, setter) {
  return {
    onChange: e => { if (e.nativeEvent.isComposing) { setter(e.target.value); return } setter(formatPatente(e.target.value, valorAnterior, e.target.selectionStart)) },
    onCompositionEnd: e => setter(formatPatente(e.target.value, valorAnterior, e.target.selectionStart))
  }
}
// formatea el próximo número de documento a partir del último usado en la tabla numeracion
function formatNumeroDoc(ultimoUsado) { return '001-' + String((ultimoUsado||0)+1).padStart(5,'0') }
function formatNumeroFicha(ultimoUsado) { return 'C-' + String((ultimoUsado||0)+1).padStart(5,'0') }
// agrupa una lista ya ordenada (más reciente primero) por una clave (vehículo/patente):
// el primero de cada grupo queda como "principal" y el resto como historial colapsado.
function agruparPorClave(lista, getKey) {
  const grupos = new Map()
  for (const item of lista) {
    const key = getKey(item)
    if (!grupos.has(key)) grupos.set(key, [])
    grupos.get(key).push(item)
  }
  return Array.from(grupos.values()).map(items => ({ key: getKey(items[0]), principal: items[0], historial: items.slice(1), count: items.length }))
}
// redondea a la media hora más cercana (0, 0.5, 1, 1.5...) y muestra sin decimales de más
function formatHoras(h){
  const redondeado=Math.ceil((h||0)*2)/2
  return redondeado%1===0?String(redondeado):redondeado.toFixed(1)
}

// Argentina no tiene horario de verano (siempre UTC-3), así que fijamos el offset a mano en vez de
// confiar en el huso horario configurado en cada dispositivo — así la hora sale bien sin importar
// cómo esté configurado el celu o la compu que use cada uno.
function datetimeLocalAFechaISO(str){
  if(!str) return null
  return new Date(str+':00-03:00').toISOString()
}
function fechaISOAInputLocal(iso){
  if(!iso) return ''
  const ms=new Date(iso).getTime()-3*60*60*1000
  const d=new Date(ms)
  const pad=n=>String(n).padStart(2,'0')
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`
}
function formatFechaAR(iso,conHora){
  if(!iso) return '—'
  const ms=new Date(iso).getTime()-3*60*60*1000
  const d=new Date(ms)
  const pad=n=>String(n).padStart(2,'0')
  const fecha=`${pad(d.getUTCDate())}/${pad(d.getUTCMonth()+1)}/${d.getUTCFullYear()}`
  return conHora?`${fecha} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`:fecha
}

// redimensiona y comprime una foto en el navegador antes de subirla, para no llenar el storage con fotos de celular sin comprimir
function comprimirImagen(file, maxAncho=1600, calidad=0.75) {
  return new Promise((resolve) => {
    if (!file.type || !file.type.startsWith('image/')) { resolve(file); return }
    const lector = new FileReader()
    lector.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        let { width, height } = img
        if (width > maxAncho) { height = Math.round(height * (maxAncho / width)); width = maxAncho }
        const canvas = document.createElement('canvas')
        canvas.width = width; canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        canvas.toBlob((blob) => {
          if (!blob) { resolve(file); return }
          const nombreJpg = file.name.replace(/\.\w+$/, '') + '.jpg'
          resolve(new File([blob], nombreJpg, { type: 'image/jpeg' }))
        }, 'image/jpeg', calidad)
      }
      img.onerror = () => resolve(file)
      img.src = e.target.result
    }
    lector.onerror = () => resolve(file)
    lector.readAsDataURL(file)
  })
}

const CHECKLIST_ITEMS = [
  'BATERIA DE VEHICULO','LÍQUIDOS/FLUIDOS','RUEDAS AJUSTADAS','ENTREGA COMO FOTOS',
  'MOTOR LAVADO','LAVADO DE VEHICULO','CHEQUEADA EN CALLE','TAPA CUBRE MOTOR',
  'ELECTRO 2 VECES PROBADO','CHECK/TESTIGOS APAGADOS','INTERIOR LIMPIO','CHAPÓN',
  'ACEITE DE DIFERENCIAL Y ACEITE DE CAJA'
]

const CHECKLIST_ITEMS_INYECTORES = [
  'FOTO DE CÓDIGO DE INYECTORES CARGADA EN LA PÁGINA',
  'TANQUE LIMPIO',
  'RAMPA DE INYECTORES LIMPIA',
  'CAÑERÍA DE GASOIL Y DE INYECTORES REPARADO LIMPIA',
  'ELECTROVÁLVULAS DE BOMBA: LIMPIEZA POR ULTRASONIDO',
  'FILTRO DE GASOIL NUEVO',
  'ARANDELAS Y O-RINGS NUEVOS',
  'MARCA DEL TALLER EN LOS INYECTORES INSTALADOS',
  'GASOIL NUEVO CARGADO',
  'PURGADO DE LÍNEA DE BAJA (SCANNER O MANUAL)',
  'TORNILLOS MARCADOS (ANTI-AFLOJE)'
]

const CHECKLIST_ITEMS_POR_TIPO = { entrega: CHECKLIST_ITEMS, inyectores: CHECKLIST_ITEMS_INYECTORES }
const CHECKLIST_TITULO_POR_TIPO = { entrega: 'Checklist de Entrega', inyectores: 'Checklist de Inyectores' }

function itemsVacios(tipo){
  return CHECKLIST_ITEMS_POR_TIPO[tipo].reduce((a,k)=>({...a,[k]:{valor:'',obs:''}}),{})
}

const PROCEDIMIENTO_INYECTORES = [
  {titulo:'Sacar inyectores y diagnosticar', descripcion:'Sacar los inyectores del vehículo y llevarlos a diagnosticar.'},
  {titulo:'Foto del código de inyectores', descripcion:'Una vez reparado los inyectores, sacarle foto al código y cargarlo en la página.'},
  {titulo:'Tanque limpio', descripcion:'Dejar el tanque limpio.'},
  {titulo:'Limpieza de rampa y cañerías', descripcion:'Limpiar la rampa de inyectores, la cañería de gasoil y la de inyectores reparado.'},
  {titulo:'Electroválvulas de la bomba', descripcion:'Sacar las electroválvulas de la bomba y hacer limpieza por ultrasonido.'},
  {titulo:'Filtro de gasoil nuevo', descripcion:'Colocar filtro de gasoil nuevo.'},
  {titulo:'Arandelas y o-rings nuevos', descripcion:'Colocar siempre arandelas y o-rings nuevos.'},
  {titulo:'Marca del taller', descripcion:'Marcar con la marca del taller los inyectores que se instalaron en el vehículo.'},
  {titulo:'Gasoil nuevo y purgado', descripcion:'Colocar gasoil nuevo y realizar un purgado de la línea de baja, con escáner o manualmente.'},
  {titulo:'Marcar los tornillos', descripcion:'Marcar los tornillos para que no se pueda aflojar.'},
]

const MAX_TURNOS_POR_DIA = 4
const DIAS_SEMANA = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb']
const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

const footerIconsHTML = `
  <a class="footer-icon" href="https://maps.google.com/maps?ftid=0x9584d9005992c969:0x872bb0a9e0f1a2f1"><svg width="12" height="12" viewBox="0 0 24 24" fill="#EA4335"><path d="M12 0C7.802 0 4 3.403 4 7.602 4 11.8 7.469 16.812 12 24c4.531-7.188 8-12.2 8-16.398C20 3.402 16.199 0 12 0zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/></svg>Malvinas Argentinas 2084, MdP</a>
  <a class="footer-icon" href="tel:+542235299700"><svg width="12" height="12" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>223 529-9700</a>
  <a class="footer-icon" href="https://www.instagram.com/di_fiore_mecanica/"><svg width="12" height="12" viewBox="0 0 24 24" fill="#E1306C"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>@di_fiore_mecanica</a>
  <a class="footer-icon" href="https://www.facebook.com/share/19VHZRovXq/"><svg width="12" height="12" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>di_fiore_mecanica</a>`

// CSS compartido por los comprobantes "serios" (Presupuesto, Recibo): misma identidad
// visual que el resto de la app (gradiente azul, Saira/Barlow Condensed) pero pensada
// para imprimirse en papel, sin los degradés/sombras de la UI.
const comprobanteFonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Saira+Extra+Condensed:wght@800&family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@600;700&display=swap" rel="stylesheet">`
const comprobanteCSS = `
*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;color-adjust:exact}
body{font-family:'Barlow',Arial,sans-serif;font-size:12.5px;color:#0E1118;background:#F7F8FB;padding:30px;max-width:800px;margin:0 auto}
.num{font-variant-numeric:tabular-nums}
.letterhead{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;padding-bottom:18px;border-bottom:2px solid #0D1018}
.brandblock{display:flex;align-items:center;gap:14px}
.brandblock img{height:46px;width:auto;display:block}
.sello{width:76px;height:76px;flex:none;transform:rotate(-6deg)}
.sello .ring-out,.sello .ring-in{fill:none;stroke:#0A2A9C}
.sello .arc-txt{font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1.6px;fill:#0A2A9C}
.sello .mid-txt{font-family:'Saira Extra Condensed',Impact,sans-serif;font-weight:800;fill:#0A2A9C;text-transform:uppercase}
.sello .sub-txt{font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:1.5px;fill:#3D434C}
.sello .star{font-size:9px;fill:#0A2A9C}
.folio{background:#0A2A9C;border-radius:4px;padding:10px 18px;text-align:center;min-width:150px}
.folio .lbl{font-family:'Barlow Condensed',sans-serif;font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.folio .numero{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:20px;color:#fff;margin-top:2px}
.folio .fecha{font-size:10px;color:rgba(255,255,255,.65);margin-top:4px}
.fields{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:22px}
.field{background:#fff;border:1px solid #AAB2BD;border-radius:3px;padding:9px 12px}
.field label{display:block;font-family:'Barlow Condensed',sans-serif;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#3D434C;margin-bottom:4px}
.field span{font-size:14.5px;font-weight:600;color:#0E1118}
.section-lbl{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#3D434C;margin:26px 0 10px}
table{width:100%;border-collapse:collapse;border:1px solid #AAB2BD}
thead th{background:#0A2A9C;color:#fff;text-align:left;padding:10px 12px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
thead th.num-col{text-align:right}
tbody td{padding:12px;border-top:1px solid #AAB2BD;font-size:13.5px;vertical-align:top;background:#fff;color:#0E1118}
tbody td.num-col{text-align:right;font-weight:700}
tbody tr:nth-child(even) td{background:#F1F3F7}
.tag{display:inline-block;margin-top:6px;padding:3px 10px;border-radius:20px;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#fff}
.tag.repuesto{background:#0A2A9C}
.tag.mo{background:#C2410C}
tbody tr.row-repuesto td:first-child{border-left:4px solid #0A2A9C}
tbody tr.row-mo td:first-child{border-left:4px solid #C2410C}
.descuento td{color:#136A3B;font-weight:700}
.foot{display:flex;gap:36px;margin-top:22px;flex-wrap:wrap}
.notes{flex:1;min-width:220px}
.notes ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px}
.notes li{font-size:12.5px;color:#0E1118;line-height:1.55;padding-left:16px;position:relative}
.notes li::before{content:"—";position:absolute;left:0;color:#3D434C}
.validity{margin-top:14px;font-size:11px;color:#3D434C;border-top:1px solid #AAB2BD;padding-top:10px}
.totals{min-width:250px;display:flex;flex-direction:column;gap:8px}
.trow{display:flex;justify-content:space-between;font-size:12.5px;padding:0 4px;color:#0E1118}
.trow.disc{color:#136A3B;font-weight:700}
.trow-tag{font-weight:700}
.trow-tag.repuesto{color:#0A2A9C}
.trow-tag.mo{color:#C2410C}
.total-card{display:flex;justify-content:space-between;align-items:center;border-radius:3px;padding:14px 16px;background:#E8EDFB;border:1px solid #C7D3F2}
.total-card .lbl{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#0A2A9C;opacity:.75}
.total-card .amt{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:21px;color:#0A2A9C}
.content-box{background:#fff;border:1px solid #AAB2BD;border-radius:3px;padding:14px 16px;margin-top:10px}
.content-box label{display:block;font-family:'Barlow Condensed',sans-serif;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#3D434C;margin-bottom:5px}
.content-box p{font-size:13.5px;line-height:1.6;color:#0E1118}
.signoff{display:flex;justify-content:center;gap:20px;margin-top:34px;flex-wrap:wrap}
.sigbox{border-top:1px solid #0D1018;padding-top:7px;text-align:center;width:240px}
.sigbox .cap{font-family:'Barlow Condensed',sans-serif;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:#3D434C}
.sigbox .who{font-size:11.5px;font-weight:700;margin-top:2px;color:#0E1118}
.sigbox .dni{font-size:9px;color:#3D434C;margin-top:5px}
.footer{margin-top:8px;padding-top:14px;border-top:1px solid #AAB2BD;display:flex;gap:16px;align-items:center;flex-wrap:wrap;font-size:10px;color:#3D434C}
.footer-icon{display:flex;align-items:center;gap:5px;text-decoration:none;color:#3D434C}
.b-row{display:flex;gap:0;border-bottom:1px solid #E4E7EC;padding:7px 0}
.b-row label{width:140px;flex:none;font-family:'Barlow Condensed',sans-serif;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#3D434C}
.b-row span{font-size:12.5px;font-weight:600}
.b-cols{display:grid;grid-template-columns:1fr 1fr;gap:0 28px;margin-top:14px}
.chk-line{display:flex;gap:8px;align-items:center;font-size:11px;font-weight:600;color:#3D434C;margin-top:8px}
.chk-line .lbl{font-family:'Barlow Condensed',sans-serif;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:#3D434C}
.box{width:13px;height:13px;border:1.5px solid #0D1018;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;color:#0A2A9C;border-radius:2px}
.trabajo{margin-top:4px;padding:14px 18px;border:1px solid #AAB2BD;border-left:3px solid #0A2A9C;border-radius:3px;background:#FBFCFE}
.trabajo-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.trabajo-list li{position:relative;padding-left:17px;font-size:12.5px;line-height:1.55}
.trabajo-list li::before{content:"";position:absolute;left:0;top:7px;width:6px;height:6px;border-radius:50%;background:#0A2A9C}
.acepto{display:flex;justify-content:center;margin-top:22px}
.tc-bar{font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#0A2A9C;padding:6px 12px;margin-top:20px;border-radius:3px}
.tc-grid{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:0;border:1px solid #AAB2BD;border-top:none}
.tc-item{padding:7px 12px;font-size:9px;line-height:1.55;border-bottom:1px solid #E4E7EC}
.tc-item:nth-child(odd){border-right:1px solid #E4E7EC}
.tc-item .num-lbl{font-family:'Barlow Condensed',sans-serif;font-weight:700;color:#0A2A9C;margin-right:3px}
.tc-foot{margin-top:10px;font-size:9.5px;color:#3D434C;display:flex;gap:26px}
.empty-note{color:#3D434C;font-size:12.5px;font-style:italic}
.closing{margin-top:24px;text-align:center;font-family:'Barlow Condensed',sans-serif;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#0A2A9C;font-weight:700}
.timeline{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.timeline li{font-size:12.5px;line-height:1.5;padding-left:14px;border-left:2px solid #C7D3F2}
.timeline .fecha{font-weight:700;color:#0A2A9C;display:block;font-size:11px;margin-bottom:2px}
.foto-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}
.foto-grid img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:3px;border:1px solid #AAB2BD}
@media print{body{padding:15px}@page{margin:0.5cm}}
@media (max-width:560px){.b-cols{grid-template-columns:1fr}.tc-grid{grid-template-columns:1fr}.tc-item:nth-child(odd){border-right:none}}
`
function buildDocHeader(label,numero,extraInfo){
  const selloId='sello'+String(numero).replace(/[^A-Za-z0-9]/g,'')
  return `<div class="letterhead"><div class="brandblock"><img src="${LOGO_URL}" alt="DiFiore"/></div><div style="display:flex;align-items:center;gap:20px"><div class="folio"><div class="lbl">${label}</div><div class="numero num">${numero}</div><div class="fecha">${extraInfo}</div></div><svg class="sello" viewBox="0 0 120 120"><defs><path id="${selloId}" d="M 14 78 A 50 50 0 1 1 106 78" fill="none"/></defs><circle class="ring-out" cx="60" cy="60" r="56" stroke-width="2"/><circle class="ring-in" cx="60" cy="60" r="47" stroke-width="1"/><text class="arc-txt" font-size="9.5"><textPath href="#${selloId}" startOffset="50%" text-anchor="middle">DI FIORE PERFORMANCE</textPath></text><text class="star" x="25" y="63">&#9733;</text><text class="star" x="88" y="63">&#9733;</text><text class="mid-txt" x="60" y="68" font-size="16" text-anchor="middle">Taller</text><text class="sub-txt" x="60" y="80" font-size="8.5" text-anchor="middle">OFICIAL</text></svg></div></div>`
}

const baseCSS = `
* { box-sizing:border-box; margin:0; padding:0; }
body { font-family:Arial,sans-serif; font-size:11px; color:#000; padding:12px; max-width:720px; margin:0 auto; }
.header { display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; border-bottom:2px solid #000; padding-bottom:6px; }
.header-logo { width:160px; } .header-logo img { width:100%; }
.header-center { text-align:center; flex:1; }
.header-center h1 { font-size:15px; font-weight:900; letter-spacing:1px; margin-bottom:2px; }
.header-center .brand { font-size:12px; font-weight:900; color:#1a56db; letter-spacing:2px; }
.folio { text-align:right; font-size:9px; font-weight:bold; }
.folio-num { font-size:20px; font-weight:900; border-bottom:2px solid #000; display:inline-block; min-width:60px; text-align:center; }
.body { display:grid; grid-template-columns:1fr 1fr; gap:0 16px; margin:8px 0; }
.field { margin-bottom:5px; }
.field label { font-size:9px; color:#444; display:block; }
.field .val { border-bottom:1px solid #000; min-height:15px; font-size:11px; font-weight:600; padding:1px 0; }
.section-title { background:#222; color:#fff; text-align:center; font-weight:bold; font-size:10px; padding:3px; margin:6px 0 0; letter-spacing:1px; }
.grua-seg { display:flex; gap:16px; margin-bottom:4px; }
.grua-item { display:flex; gap:8px; align-items:center; font-size:10px; }
.checkbox { display:inline-flex; align-items:center; gap:4px; }
.box { width:11px; height:11px; border:1.5px solid #000; display:inline-block; vertical-align:middle; text-align:center; line-height:11px; font-size:9px; font-weight:bold; }
.trabajo-box { position:relative; border:1px solid #ccc; border-top:none; }
.trabajo-lineas { position:absolute; top:0; left:0; right:0; bottom:0; display:flex; flex-direction:column; pointer-events:none; }
.trabajo-lineas div { border-bottom:1px solid #ddd; flex:1; }
.trabajo-lineas div:last-child { border-bottom:none; }
.trabajo-texto { position:relative; padding:6px 10px; font-size:13px; font-weight:500; min-height:210px; }
.trabajo-texto div { line-height:2.1; }
.acepto { text-align:center; margin-top:8px; font-size:10px; letter-spacing:2px; }
.acepto-line { display:flex; justify-content:center; align-items:center; gap:20px; margin-top:5px; }
.firma { border-bottom:1px solid #000; width:150px; }
.footer { margin-top:8px; border-top:1px solid #ccc; padding-top:5px; display:flex; gap:10px; align-items:center; flex-wrap:wrap; font-size:9px; color:#444; }
.footer-icon { display:flex; align-items:center; gap:4px; text-decoration:none; color:#444; }
@media print { body { padding:6px; } @page { margin:0.5cm; } }`

function buildTC(trabajo){
  const fecha=trabajo?.fecha_ingreso?new Date(trabajo.fecha_ingreso).toLocaleDateString('es-AR'):new Date().toLocaleDateString('es-AR')
  const patente=trabajo?.vehiculos?.patente||''
  return `
<div class="tc-bar">Términos y condiciones</div>
<div class="tc-grid">
  <div class="tc-item"><span class="num-lbl">1.</span><b>Ingreso al taller.</b> Al ingresar el vehículo, el cliente deberá abonar $150.000 correspondientes al diagnóstico inicial (*). En caso de aceptar el trabajo, el valor del diagnóstico se descuenta de la mano de obra.</div>
  <div class="tc-item"><span class="num-lbl">2.</span><b>Seguro vigente.</b> El cliente declara entregar el vehículo con la póliza de seguro al día. Di Fiore no se responsabiliza por siniestros en caso de que el seguro no se encuentre vigente.</div>
  <div class="tc-item"><span class="num-lbl">3.</span><b>Pertenencias.</b> El cliente deberá retirar todas las pertenencias personales. Di Fiore no se responsabiliza por objetos personales en el interior del vehículo.</div>
  <div class="tc-item"><span class="num-lbl">4.</span><b>Diagnóstico.</b> El diagnóstico es para que los profesionales tengan un panorama del problema. El taller no está obligado a enviar reportes periódicos; al final se entregará un informe detallado del trabajo realizado.</div>
  <div class="tc-item"><span class="num-lbl">5.</span><b>Presupuesto y aceptación.</b> Una vez realizado el diagnóstico se enviará el detalle de repuestos y mano de obra. Si el cliente acepta, contará con 48hs hábiles para entregar el importe y dar inicio a la reparación.</div>
  <div class="tc-item"><span class="num-lbl">6.</span><b>Vencimiento / Cochera.</b> Si pasadas las 48hs hábiles no se realizó el pago, se cobrará cochera a $8.000/día. Las mismas condiciones aplican una vez notificada la finalización del trabajo.</div>
  <div class="tc-item"><span class="num-lbl">7.</span><b>Prueba de manejo.</b> El cliente presta su consentimiento para que el vehículo sea probado en calle entre 10 y 100 km, a fin de realizar las pruebas correspondientes al diagnóstico o reparación.</div>
  <div class="tc-item"><span class="num-lbl">8.</span><b>Combustible.</b> Si durante el diagnóstico, la reparación o las pruebas de manejo fue necesario cargarle combustible al vehículo, el cliente deberá abonar ese importe al momento del retiro.</div>
  <div class="tc-item"><span class="num-lbl">9.</span><b>Repuestos propios.</b> Si el cliente opta por reparar el vehículo aportando sus propios repuestos, el trabajo realizado no cuenta con garantía.</div>
  <div class="tc-item" style="border-bottom:none"><span class="num-lbl">10.</span><b>Garantía (30 días o 15.000 km desde la entrega, lo que ocurra primero).</b> El taller proveerá materiales, repuestos y trabajos tercerizados. La garantía es sobre el trabajo en el vehículo y NO incluye traslados. Si el vehículo es intervenido por otro taller durante este período, la garantía queda anulada. NO TRABAJAMOS DE OTRA MANERA.</div>
</div>
<div class="tc-foot"><span>Fecha: <b class="num">${fecha}</b></span><span>Patente: <b>${patente}</b></span></div>`
}

const autocompleteSyle={position:'absolute',top:'100%',left:0,right:0,background:'#171B25',border:'1px solid #343B4B',borderRadius:'6px',zIndex:100,boxShadow:'0 8px 24px rgba(0,0,0,.4)',maxHeight:'200px',overflowY:'auto'}
const autocompleteItemStyle={padding:'8px 12px',cursor:'pointer',fontSize:'13px',borderBottom:'1px solid #262B38',color:'#EEF1F7'}

// buscador de cliente reutilizable: recibe la lista de trabajos y una función onSeleccionar(trabajo)
function BuscadorCliente({ trabajos, onSeleccionar, placeholder }) {
  const [texto, setTexto] = useState('')
  const [sugerencias, setSugerencias] = useState([])
  function buscar(q) {
    setTexto(q)
    if (!q || q.length < 2) { setSugerencias([]); return }
    const ql = q.toLowerCase()
    const coincidencias = trabajos.filter(t=>t.vehiculos?.clientes?.nombre?.toLowerCase().includes(ql)||t.vehiculos?.patente?.toLowerCase().includes(ql)||t.vehiculos?.marca_modelo?.toLowerCase().includes(ql))
    // Un vehículo con varios reingresos tiene un "trabajo" por cada visita — nos quedamos con
    // uno solo por vehículo (el activo si lo hay, si no el más reciente) para no repetirlo.
    const porVehiculo = {}
    coincidencias.forEach(t=>{
      const clave = t.vehiculos?.id || t.vehiculos?.patente || t.id
      const actual = porVehiculo[clave]
      if (!actual) { porVehiculo[clave] = t; return }
      const actualActivo = actual.estado !== 'Salio'
      const nuevoActivo = t.estado !== 'Salio'
      if (nuevoActivo && !actualActivo) { porVehiculo[clave] = t; return }
      if (!nuevoActivo && actualActivo) { return }
      if (new Date(t.fecha_ingreso) > new Date(actual.fecha_ingreso)) porVehiculo[clave] = t
    })
    setSugerencias(Object.values(porVehiculo).sort((a,b)=>(a.vehiculos?.marca_modelo||'').localeCompare(b.vehiculos?.marca_modelo||'')).slice(0,6))
  }
  function seleccionar(t) {
    onSeleccionar(t)
    setTexto('')
    setSugerencias([])
  }
  return (
    <div style={{position:'relative'}}>
      <input value={texto} onChange={e=>buscar(e.target.value)} placeholder={placeholder||'Escribí nombre, patente o vehículo...'}/>
      {sugerencias.length>0 && <div style={autocompleteSyle}>{sugerencias.map(t=>
        <div key={t.id} style={autocompleteItemStyle} onMouseOver={e=>e.currentTarget.style.background='#1C2130'} onMouseOut={e=>e.currentTarget.style.background='transparent'} onClick={()=>seleccionar(t)}>
          <b>{t.vehiculos?.clientes?.nombre}</b> — {t.vehiculos?.marca_modelo} · {t.vehiculos?.patente}
        </div>
      )}</div>}
    </div>
  )
}

// visor de foto ampliada con zoom (scroll/pellizco) y arrastre para mover cuando está ampliada
function FotoZoomViewer({ url, onClose, styles }) {
  const [escala, setEscala] = useState(1)
  const [pos, setPos] = useState({x:0,y:0})
  const arrastrando = useRef(false)
  const ultimoPunto = useRef({x:0,y:0})
  const distanciaPellizco = useRef(null)

  function manejarWheel(e){
    e.preventDefault()
    const delta = e.deltaY < 0 ? 0.3 : -0.3
    setEscala(prev => { const n = Math.min(5, Math.max(1, prev + delta)); if(n===1) setPos({x:0,y:0}); return n })
  }
  function puntoDe(e){ return e.touches ? e.touches[0] : e }
  function distanciaEntre(t1,t2){ return Math.hypot(t1.clientX-t2.clientX, t1.clientY-t2.clientY) }

  function iniciar(e){
    if(e.touches && e.touches.length===2){
      distanciaPellizco.current = distanciaEntre(e.touches[0], e.touches[1])
      return
    }
    if(escala<=1) return
    arrastrando.current = true
    const p = puntoDe(e)
    ultimoPunto.current = {x:p.clientX, y:p.clientY}
  }
  function mover(e){
    if(e.touches && e.touches.length===2 && distanciaPellizco.current){
      const nueva = distanciaEntre(e.touches[0], e.touches[1])
      const factor = nueva / distanciaPellizco.current
      distanciaPellizco.current = nueva
      setEscala(prev => Math.min(5, Math.max(1, prev * factor)))
      return
    }
    if(!arrastrando.current) return
    const p = puntoDe(e)
    const dx = p.clientX - ultimoPunto.current.x
    const dy = p.clientY - ultimoPunto.current.y
    ultimoPunto.current = {x:p.clientX, y:p.clientY}
    setPos(prev => ({x:prev.x+dx, y:prev.y+dy}))
  }
  function terminar(){ arrastrando.current = false; distanciaPellizco.current = null }
  function dobleClick(e){
    e.stopPropagation()
    if(escala>1){ setEscala(1); setPos({x:0,y:0}) } else { setEscala(2.5) }
  }

  return (
    <div className={styles.modalOverlay} onClick={e=>{if(e.target===e.currentTarget)onClose()}} style={{cursor:escala>1?'grab':'default',touchAction:'none',overflow:'hidden'}}>
      <div style={{position:'fixed',top:'16px',right:'16px',display:'flex',gap:'8px',zIndex:10}}>
        <button onClick={e=>{e.stopPropagation();setEscala(s=>Math.max(1,s-0.5));if(escala-0.5<=1)setPos({x:0,y:0})}} style={{width:'36px',height:'36px',borderRadius:'8px',border:'none',background:'rgba(255,255,255,.9)',fontSize:'18px',cursor:'pointer',fontWeight:'700'}}>−</button>
        <button onClick={e=>{e.stopPropagation();setEscala(1);setPos({x:0,y:0})}} style={{padding:'0 12px',height:'36px',borderRadius:'8px',border:'none',background:'rgba(255,255,255,.9)',fontSize:'12px',cursor:'pointer',fontWeight:'700'}}>1:1</button>
        <button onClick={e=>{e.stopPropagation();setEscala(s=>Math.min(5,s+0.5))}} style={{width:'36px',height:'36px',borderRadius:'8px',border:'none',background:'rgba(255,255,255,.9)',fontSize:'18px',cursor:'pointer',fontWeight:'700'}}>+</button>
        <button onClick={e=>{e.stopPropagation();onClose()}} style={{width:'36px',height:'36px',borderRadius:'8px',border:'none',background:'rgba(255,255,255,.9)',fontSize:'16px',cursor:'pointer',fontWeight:'700'}}>✕</button>
      </div>
      <img
        src={url} alt="zoom" draggable={false}
        onWheel={manejarWheel} onDoubleClick={dobleClick}
        onMouseDown={iniciar} onMouseMove={mover} onMouseUp={terminar} onMouseLeave={terminar}
        onTouchStart={iniciar} onTouchMove={mover} onTouchEnd={terminar}
        style={{
          maxWidth:'90vw',maxHeight:'90vh',objectFit:'contain',borderRadius:'8px',
          transform:`scale(${escala}) translate(${pos.x/escala}px, ${pos.y/escala}px)`,
          transition:arrastrando.current?'none':'transform .15s',
          cursor:escala>1?'grab':'zoom-in',userSelect:'none'
        }}
      />
    </div>
  )
}

export default function Home({ rol, cerrarSesion }) {
  const admin = rol === 'admin'
  const puedeVerApuntes = rol === 'admin' || rol === 'valentin'
  const [seccion, setSeccion] = useState('dashboard')
  const [tallerVista, setTallerVista] = useState(null)
  const [vistaStats, setVistaStats] = useState(null)
  const [vistaMarca, setVistaMarca] = useState(null)
  const [verEntregados, setVerEntregados] = useState(false)
  const [gruposEntregadosAbiertos, setGruposEntregadosAbiertos] = useState({})
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [clientes, setClientes] = useState([])
  const [trabajos, setTrabajos] = useState([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [busquedaEntregados, setBusquedaEntregados] = useState('')
  const [limiteClientes, setLimiteClientes] = useState(40)
  const [limiteChecklists, setLimiteChecklists] = useState(40)
  const [busquedaChecklist, setBusquedaChecklist] = useState('')
  const [gruposChecklistAbiertos, setGruposChecklistAbiertos] = useState({})
  const [numeracion, setNumeracion] = useState({presupuesto:0, recibo:0, cliente:0})
  const [presupuestos, setPresupuestos] = useState([])
  const [presupuestosDetalle, setPresupuestosDetalle] = useState([])
  const [reingresosRaw, setReingresosRaw] = useState([])
  const [actualizacionesRaw, setActualizacionesRaw] = useState([])
  const [checklistsDetalle, setChecklistsDetalle] = useState([])
  const [vistaPresupuesto, setVistaPresupuesto] = useState('nuevo') // 'nuevo' | 'lista'
  const [presupuestoActivo, setPresupuestoActivo] = useState(null)
  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false)
  const [guardandoPresupuesto, setGuardandoPresupuesto] = useState(false)
  const [busquedaPresupuestos, setBusquedaPresupuestos] = useState('')
  const [busquedaGlobal, setBusquedaGlobal] = useState('')
  const [planDiario, setPlanDiario] = useState([])
  const [fechaPlan, setFechaPlan] = useState(new Date().toISOString().split('T')[0])
  const [modalAgregarPlan, setModalAgregarPlan] = useState(null) // 'vehiculo' | 'suelta' | null
  const [formTareaVehiculo, setFormTareaVehiculo] = useState({trabajo_id:'',vehiculo:'',descripcion:'',mecanico:''})
  const [formTareaSuelta, setFormTareaSuelta] = useState({descripcion:'',mecanico:''})
  const [guardandoTareaPlan, setGuardandoTareaPlan] = useState(false)
  const [mesInforme, setMesInforme] = useState(new Date().toISOString().slice(0,7))
  const [notasInformeTaller, setNotasInformeTaller] = useState({})
  const [empleados, setEmpleados] = useState([])
  const [checklists, setChecklists] = useState([])
  const [checklistActivo, setChecklistActivo] = useState(null)
  const [editandoChecklist, setEditandoChecklist] = useState(false)
  const [vistaChecklist, setVistaChecklist] = useState('lista')
  const [tipoChecklist, setTipoChecklist] = useState('entrega') // 'entrega' | 'inyectores'
  const [fotosChecklistSubidas, setFotosChecklistSubidas] = useState([])
  const [subiendoFotoChecklist, setSubiendoFotoChecklist] = useState(false)
  const [empleadoActual, setEmpleadoActual] = useState('')
  const [formChecklist, setFormChecklist] = useState({
    trabajo_id:'', vehiculo:'', patente:'', color:'', tipo:'entrega',
    fecha_entrega: new Date().toISOString().split('T')[0],
    mecanico:'', observacion_general:'',
    items: itemsVacios('entrega')
  })
  const [cargarServiceChecklist, setCargarServiceChecklist] = useState(false)
  const [formServiceChecklist, setFormServiceChecklist] = useState({
    km:'', aceite:'', filtro_aceite:'', filtro_aire:'', aditivo:'', filtro_combustible:'',
    engrase:false, caja:false, diferencial:false,
    proximo_km:'', correa_km:'', correa_proximo_km:'', observaciones:''
  })
  const [nuevoEmpleado, setNuevoEmpleado] = useState({nombre:'',rol:'mecanico'})
  const [turnos, setTurnos] = useState([])
  const [formTurno, setFormTurno] = useState({nombre:'',telefono:'',vehiculo:'',fecha:'',motivo:''})
  const [editandoTurno, setEditandoTurno] = useState(null)
  const [mostrarFormTurno, setMostrarFormTurno] = useState(false)
  const [verRecordatorios, setVerRecordatorios] = useState(false)
  const [diaSeleccionado, setDiaSeleccionado] = useState(null)
  const [mesCalendario, setMesCalendario] = useState(new Date())
  const [form, setForm] = useState({
    nombre:'',telefono:'',email:'',marca_modelo:'',patente:'',anio:'',kilometraje:'',color:'',
    motivo:'',estado:'Diagnóstico',mecanico:'',taller:'Malvinas 2084',llego_en_grua:false,tiene_seguro:false,fecha_ingreso_manual:''
  })
  const [fotoNuevo, setFotoNuevo] = useState([])
  const [clienteDetalle, setClienteDetalle] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [modalSalida, setModalSalida] = useState(null)
  const [observacionFinal, setObservacionFinal] = useState('')
  const [fechaSalidaManual, setFechaSalidaManual] = useState('')
  const [modalReingreso, setModalReingreso] = useState(null)
  const [formReingreso, setFormReingreso] = useState({motivo:'',mecanico:'',taller:'Malvinas 2084',estado:'Diagnóstico',llego_en_grua:false,fecha_ingreso_manual:''})
  const [guardandoReingreso, setGuardandoReingreso] = useState(false)
  const [modalEditar, setModalEditar] = useState(null)
  const [formEditar, setFormEditar] = useState({})
  const [fotos, setFotos] = useState([])
  const [fotosAnteriores, setFotosAnteriores] = useState([])
  const [modalFotosAnteriores, setModalFotosAnteriores] = useState(false)
  const [historial, setHistorial] = useState([])
  const [repuestos, setRepuestos] = useState([])
  const [notasDiarias, setNotasDiarias] = useState([])
  const [notaHoyTexto, setNotaHoyTexto] = useState('')
  const [notaHoyMecanico, setNotaHoyMecanico] = useState('')
  const [guardandoNota, setGuardandoNota] = useState(false)
  const [mecanicoSeleccionadoApuntes, setMecanicoSeleccionadoApuntes] = useState('')
  const [apuntesMecanico, setApuntesMecanico] = useState([])
  const [formApunteVehiculo, setFormApunteVehiculo] = useState({id:null,trabajo_id:'',vehiculo_label:'',es_tarea:false,bloques:[{desde:'',hasta:'',texto:''}],fecha:new Date().toISOString().split('T')[0]})
  const [guardandoApunte, setGuardandoApunte] = useState(false)
  const [modoManualApunte, setModoManualApunte] = useState(false)
  const [textoVehiculoManual, setTextoVehiculoManual] = useState('')
  const [modoTareaApunte, setModoTareaApunte] = useState(false)
  const [textoTareaApunte, setTextoTareaApunte] = useState('')
  const [modalActualizar, setModalActualizar] = useState(null)
  const [modalEditarFecha, setModalEditarFecha] = useState(null)
  const [nuevaFechaHistorial, setNuevaFechaHistorial] = useState('')
  const [nuevoMecanicoHistorial, setNuevoMecanicoHistorial] = useState('')
  const [guardandoFechaHistorial, setGuardandoFechaHistorial] = useState(false)
  const [modalRepuesto, setModalRepuesto] = useState(null)
  const [modalEditarRepuesto, setModalEditarRepuesto] = useState(null)
  const [formEditarRepuesto, setFormEditarRepuesto] = useState({nombre:'',valor:'',lugar:'',fecha:''})
  const [modalFotos, setModalFotos] = useState(null)
  const [modalFotosData, setModalFotosData] = useState([])
  const [fotoZoom, setFotoZoom] = useState(null)
  const [modalWsp, setModalWsp] = useState(null)
  const [msgWsp, setMsgWsp] = useState('')
  const [formRepuesto, setFormRepuesto] = useState({nombre:'',valor:'',lugar:'',fecha:new Date().toISOString().split('T')[0]})
  const [formActualizar, setFormActualizar] = useState({tipo:'estado',descripcion:'',taller_nuevo:'Malvinas 3906',mecanico:'',fecha_manual:''})
  const [subiendo, setSubiendo] = useState(false)
  const [subiendoDiagnostico, setSubiendoDiagnostico] = useState(false)
  const [codigosInput, setCodigosInput] = useState('')
  const [presupuesto, setPresupuesto] = useState({
    numero:'001-00001', fecha:new Date().toISOString().split('T')[0],
    cliente:'', vehiculo:'', trabajo_id:'',
    items:[{descripcion:'',precio_unitario:'',total:'',es_mano_obra:false}],
    notas:'', moneda_mano_obra:'ARS',
    descuento_concepto:'Descuento por diagnóstico', descuento_monto:'', aplicar_descuento:false,
    mostrar_transferencia:false, transferencia_repuestos:true, transferencia_mano_obra:false
  })
  const [recibo, setRecibo] = useState({
    numero:'001-00001', fecha:new Date().toISOString().split('T')[0],
    cliente:'', vehiculo:'', patente:'', trabajo_id:'',
    concepto:'', monto:'', moneda:'ARS', forma_pago:'Efectivo', observaciones:''
  })
  const fileRef = useRef()
  const fileNuevoRef = useRef()
  const fileFotosRef = useRef()
  const fileChecklistFotoRef = useRef()
  const fileDiagnosticoRef = useRef()

  // sistema propio de confirmación/aviso, reemplaza alert()/confirm() nativos
  const [toast, setToast] = useState(null) // {mensaje, tipo}
  const [confirmDialog, setConfirmDialog] = useState(null) // {mensaje, onConfirm}
  function avisar(mensaje, tipo='info'){ setToast({mensaje,tipo}); setTimeout(()=>setToast(null), 3200) }
  function pedirConfirmacion(mensaje, onConfirm){ setConfirmDialog({mensaje,onConfirm}) }

  // banderas de "guardando" para evitar doble click / doble insert
  const [guardandoCliente, setGuardandoCliente] = useState(false)
  const [guardandoChecklist, setGuardandoChecklist] = useState(false)
  const [guardandoEmpleado, setGuardandoEmpleado] = useState(false)
  const [guardandoTurnoForm, setGuardandoTurnoForm] = useState(false)
  const [guardandoEdicion, setGuardandoEdicion] = useState(false)
  const [guardandoActualizacion, setGuardandoActualizacion] = useState(false)
  const [guardandoRepuesto, setGuardandoRepuesto] = useState(false)
  const [guardandoEdicionRepuesto, setGuardandoEdicionRepuesto] = useState(false)
  const [guardandoSalida, setGuardandoSalida] = useState(false)

  const [verPapelera, setVerPapelera] = useState(false)

  useEffect(() => { cargarDatos(); cargarNumeracion(); cargarReingresos(); cargarActualizacionesGlobal() }, [])

  // carga de a partes: presupuestos y plan del día recién cuando se visita esa sección, no en cada carga de la app
  const [presupuestosCargados, setPresupuestosCargados] = useState(false)
  const [planDiarioCargado, setPlanDiarioCargado] = useState(false)
  useEffect(() => {
    if(seccion==='presupuesto'&&!presupuestosCargados){ cargarPresupuestos(); setPresupuestosCargados(true) }
    if(seccion==='plandia'&&!planDiarioCargado){ cargarPlanDiario(fechaPlan); setPlanDiarioCargado(true) }
  }, [seccion])

  function seleccionarClientePresupuesto(t) {
    setPresupuesto({...presupuesto,cliente:t.vehiculos?.clientes?.nombre||'',vehiculo:t.vehiculos?.marca_modelo||'',trabajo_id:t.id})
  }
  function seleccionarClienteRecibo(t) {
    setRecibo({...recibo,cliente:t.vehiculos?.clientes?.nombre||'',vehiculo:t.vehiculos?.marca_modelo||'',patente:t.vehiculos?.patente||'',trabajo_id:t.id})
  }
  function seleccionarClienteChecklist(t) {
    setFormChecklist({...formChecklist,trabajo_id:t.id,vehiculo:t.vehiculos?.marca_modelo||'',patente:t.vehiculos?.patente||'',color:t.vehiculos?.color||''})
    setFotosChecklistSubidas([])
  }

  async function subirFotosChecklist(e){
    const files=Array.from(e.target.files)
    if(!files.length)return
    if(!formChecklist.trabajo_id){avisar('Elegí primero el cliente/vehículo para poder subir fotos','error');e.target.value='';return}
    setSubiendoFotoChecklist(true)
    const nuevas=[]
    for(const f of files){
      const url=await subirFotoStorage(f,formChecklist.trabajo_id)
      if(!url){avisar('No se pudo subir la imagen al storage','error');continue}
      const{data,error}=await supabase.from('fotos').insert({trabajo_id:formChecklist.trabajo_id,url}).select().single()
      if(error){avisar('Error al guardar la foto: '+error.message,'error');continue}
      if(data)nuevas.push(data)
    }
    setFotosChecklistSubidas(prev=>[...prev,...nuevas])
    setSubiendoFotoChecklist(false)
    e.target.value=''
  }

  async function cargarDatos() {
    setLoading(true)
    const{data:clientesData}=await supabase.from('clientes').select('*').order('created_at',{ascending:false})
    const{data:trabajosData}=await supabase.from('trabajos').select('*, vehiculos(*, clientes(*))').order('fecha_ingreso',{ascending:true})
    const{data:empleadosData}=await supabase.from('empleados').select('*').order('rol').order('nombre')
    const{data:checklistsData}=await supabase.from('checklists').select('*').order('created_at',{ascending:false})
    const{data:turnosData}=await supabase.from('turnos').select('*').order('fecha',{ascending:true})
    setClientes(clientesData||[]);setTrabajos(trabajosData||[]);setEmpleados(empleadosData||[])
    setChecklists(checklistsData||[]);setTurnos(turnosData||[]);setLoading(false)
  }

  // recarga liviana: solo la tabla trabajos, para acciones que no tocan clientes/empleados/checklists/turnos
  async function cargarTrabajos() {
    const{data}=await supabase.from('trabajos').select('*, vehiculos(*, clientes(*))').order('fecha_ingreso',{ascending:true})
    setTrabajos(data||[])
    return data||[]
  }

  // numeración automática de presupuestos y recibos, guardada en la tabla numeracion
  async function cargarNumeracion() {
    const{data}=await supabase.from('numeracion').select('*')
    const mapa={presupuesto:0,recibo:0,cliente:0}
    ;(data||[]).forEach(r=>{mapa[r.tipo]=r.ultimo_numero||0})
    setNumeracion(mapa)
    setPresupuesto(p=>({...p,numero:formatNumeroDoc(mapa.presupuesto)}))
    setRecibo(r=>({...r,numero:formatNumeroDoc(mapa.recibo)}))
  }

  async function incrementarNumeracion(tipo) {
    const actual=numeracion[tipo]||0
    const nuevo=actual+1
    await supabase.from('numeracion').update({ultimo_numero:nuevo}).eq('tipo',tipo)
    setNumeracion(prev=>({...prev,[tipo]:nuevo}))
    return nuevo
  }

  async function cargarPresupuestos() {
    const{data}=await supabase.from('presupuestos').select('*').order('created_at',{ascending:false})
    setPresupuestos(data||[])
  }

  async function cargarPresupuestosVehiculo(vehiculoId){
    if(!vehiculoId){setPresupuestosDetalle([]);return}
    const{data:trabajosVeh}=await supabase.from('trabajos').select('id').eq('vehiculo_id',vehiculoId)
    const ids=(trabajosVeh||[]).map(t=>t.id)
    if(ids.length===0){setPresupuestosDetalle([]);return}
    const{data}=await supabase.from('presupuestos').select('*').in('trabajo_id',ids).order('created_at',{ascending:false})
    setPresupuestosDetalle(data||[])
  }

  async function cargarChecklistsVehiculo(vehiculoId){
    if(!vehiculoId){setChecklistsDetalle([]);return}
    const{data:trabajosVeh}=await supabase.from('trabajos').select('id').eq('vehiculo_id',vehiculoId)
    const ids=(trabajosVeh||[]).map(t=>t.id)
    if(ids.length===0){setChecklistsDetalle([]);return}
    const{data}=await supabase.from('checklists').select('*').in('trabajo_id',ids).order('created_at',{ascending:false})
    setChecklistsDetalle(data||[])
  }

  async function cargarReingresos(){
    const{data}=await supabase.from('historial').select('*').eq('tipo','reingreso')
    setReingresosRaw(data||[])
  }

  async function cargarActualizacionesGlobal(){
    const{data}=await supabase.from('actualizaciones').select('trabajo_id, fecha, tipo, mecanico')
    setActualizacionesRaw(data||[])
  }

  async function cargarPlanDiario(fecha){
    const{data,error}=await supabase.from('plan_diario').select('*').eq('fecha',fecha).order('created_at',{ascending:true})
    if(error){avisar('No se pudo cargar el plan: '+error.message,'error');return}
    setPlanDiario(data||[])
  }

  async function agregarTareaVehiculoPlan(){
    if(guardandoTareaPlan)return
    if(!formTareaVehiculo.trabajo_id){avisar('Elegí un vehículo','error');return}
    setGuardandoTareaPlan(true)
    const{error}=await supabase.from('plan_diario').insert({
      fecha:fechaPlan,tipo:'vehiculo',trabajo_id:formTareaVehiculo.trabajo_id,
      descripcion:formTareaVehiculo.descripcion,mecanico:formTareaVehiculo.mecanico,completado:false
    })
    if(error){avisar('No se pudo guardar: '+error.message,'error');setGuardandoTareaPlan(false);return}
    setFormTareaVehiculo({trabajo_id:'',vehiculo:'',descripcion:'',mecanico:''})
    setModalAgregarPlan(null)
    await cargarPlanDiario(fechaPlan)
    setGuardandoTareaPlan(false)
  }

  async function agregarTareaSueltaPlan(){
    if(guardandoTareaPlan)return
    if(!formTareaSuelta.descripcion.trim()){avisar('Escribí la tarea','error');return}
    setGuardandoTareaPlan(true)
    const{error}=await supabase.from('plan_diario').insert({
      fecha:fechaPlan,tipo:'suelta',descripcion:formTareaSuelta.descripcion,mecanico:formTareaSuelta.mecanico,completado:false
    })
    if(error){avisar('No se pudo guardar: '+error.message,'error');setGuardandoTareaPlan(false);return}
    setFormTareaSuelta({descripcion:'',mecanico:''})
    setModalAgregarPlan(null)
    await cargarPlanDiario(fechaPlan)
    setGuardandoTareaPlan(false)
  }

  async function toggleCompletadoPlan(item){
    await supabase.from('plan_diario').update({completado:!item.completado}).eq('id',item.id)
    setPlanDiario(prev=>prev.map(p=>p.id===item.id?{...p,completado:!p.completado}:p))
  }

  async function borrarTareaPlan(item){
    pedirConfirmacion('¿Borrar esta tarea del plan?', async()=>{
      await supabase.from('plan_diario').delete().eq('id',item.id)
      await cargarPlanDiario(fechaPlan)
    })
  }

  function cambiarDiaPlan(delta){
    const d=new Date(fechaPlan+'T12:00:00')
    d.setDate(d.getDate()+delta)
    const nueva=d.toISOString().split('T')[0]
    setFechaPlan(nueva)
    cargarPlanDiario(nueva)
  }

  async function cargarApuntesMecanico(mecanico){
    const{data,error}=await supabase.from('apuntes_diarios').select('*').eq('mecanico',mecanico).order('fecha',{ascending:false}).order('created_at',{ascending:false})
    if(error){avisar('No se pudieron cargar los apuntes: '+error.message,'error');return}
    setApuntesMecanico(data||[])
  }

  function bloqueVacio(){return{desde:'',hasta:'',texto:''}}
  function bloquesDeApunte(apunte){
    if(apunte?.bloques&&apunte.bloques.length) return apunte.bloques.map(b=>({desde:b.desde||'',hasta:b.hasta||'',texto:b.texto||''}))
    return [{desde:'',hasta:'',texto:apunte?.texto||''}]
  }

  function seleccionarMecanicoApuntes(mecanico){
    setMecanicoSeleccionadoApuntes(mecanico)
    setFormApunteVehiculo({id:null,trabajo_id:'',vehiculo_label:'',es_tarea:false,bloques:[bloqueVacio()],fecha:new Date().toISOString().split('T')[0]})
    setModoManualApunte(false)
    setTextoVehiculoManual('')
    setModoTareaApunte(false)
    setTextoTareaApunte('')
    cargarApuntesMecanico(mecanico)
  }

  function buscarApunteExistenteVehiculo(fecha,trabajoId,vehiculoLabel,esTarea){
    if(trabajoId) return apuntesMecanico.find(a=>a.fecha===fecha&&a.trabajo_id===trabajoId)
    if(vehiculoLabel) return apuntesMecanico.find(a=>a.fecha===fecha&&!a.trabajo_id&&!!a.es_tarea===!!esTarea&&(a.vehiculo_label||'').trim().toLowerCase()===vehiculoLabel.trim().toLowerCase())
    return null
  }

  function cambiarFechaApunte(fecha){
    if(formApunteVehiculo.id){
      setFormApunteVehiculo(f=>({...f,fecha}))
      return
    }
    if(formApunteVehiculo.trabajo_id||formApunteVehiculo.vehiculo_label){
      const existente=buscarApunteExistenteVehiculo(fecha,formApunteVehiculo.trabajo_id||null,formApunteVehiculo.trabajo_id?null:formApunteVehiculo.vehiculo_label,formApunteVehiculo.es_tarea)
      setFormApunteVehiculo(f=>({...f,fecha,bloques:existente?bloquesDeApunte(existente):[bloqueVacio()]}))
      return
    }
    setFormApunteVehiculo(f=>({...f,fecha}))
  }

  function elegirVehiculoApunte(t){
    const vehiculo_label=`${t.vehiculos?.marca_modelo||'Vehículo'} (${t.vehiculos?.patente||'—'})`
    const existente=buscarApunteExistenteVehiculo(formApunteVehiculo.fecha,t.id,null)
    setFormApunteVehiculo(f=>({...f,id:null,trabajo_id:t.id,vehiculo_label,es_tarea:false,bloques:existente?bloquesDeApunte(existente):[bloqueVacio()]}))
  }

  function elegirVehiculoManual(label){
    const limpio=(label||'').trim()
    if(!limpio){avisar('Escribí el vehículo','error');return}
    const existente=buscarApunteExistenteVehiculo(formApunteVehiculo.fecha,null,limpio,false)
    setFormApunteVehiculo(f=>({...f,id:null,trabajo_id:'',vehiculo_label:limpio,es_tarea:false,bloques:existente?bloquesDeApunte(existente):[bloqueVacio()]}))
    setModoManualApunte(false)
    setTextoVehiculoManual('')
  }

  function elegirTareaGeneral(texto){
    const limpio=(texto||'').trim()
    if(!limpio){avisar('Escribí la tarea','error');return}
    const existente=buscarApunteExistenteVehiculo(formApunteVehiculo.fecha,null,limpio,true)
    setFormApunteVehiculo(f=>({...f,id:null,trabajo_id:'',vehiculo_label:limpio,es_tarea:true,bloques:existente?bloquesDeApunte(existente):[bloqueVacio()]}))
    setModoTareaApunte(false)
    setTextoTareaApunte('')
  }

  function editarApunteExistente(apunte){
    setFormApunteVehiculo({id:apunte.id,trabajo_id:apunte.trabajo_id||'',vehiculo_label:apunte.vehiculo_label,es_tarea:!!apunte.es_tarea,bloques:bloquesDeApunte(apunte),fecha:apunte.fecha})
  }

  function borrarApunteDiario(apunte){
    pedirConfirmacion('¿Borrar este apunte?', async()=>{
      await supabase.from('apuntes_diarios').delete().eq('id',apunte.id)
      if(formApunteVehiculo.id===apunte.id)cancelarApunteVehiculo()
      await cargarApuntesMecanico(mecanicoSeleccionadoApuntes)
    })
  }

  function cancelarApunteVehiculo(){
    setFormApunteVehiculo(f=>({id:null,trabajo_id:'',vehiculo_label:'',es_tarea:false,bloques:[bloqueVacio()],fecha:f.fecha}))
    setModoManualApunte(false)
    setTextoVehiculoManual('')
    setModoTareaApunte(false)
    setTextoTareaApunte('')
  }

  function actualizarBloqueApunte(idx,campo,valor){
    setFormApunteVehiculo(f=>{
      const bloques=[...f.bloques]
      bloques[idx]={...bloques[idx],[campo]:valor}
      return {...f,bloques}
    })
  }

  function agregarBloqueApunte(){
    setFormApunteVehiculo(f=>({...f,bloques:[...f.bloques,bloqueVacio()]}))
  }

  function quitarBloqueApunte(idx){
    setFormApunteVehiculo(f=>({...f,bloques:f.bloques.filter((_,i)=>i!==idx)}))
  }

  async function guardarApunteVehiculo(){
    if(guardandoApunte)return
    if(!formApunteVehiculo.vehiculo_label&&!formApunteVehiculo.id){avisar('Elegí un vehículo','error');return}
    const bloques=formApunteVehiculo.bloques.map(b=>({desde:b.desde||'',hasta:b.hasta||'',texto:(b.texto||'').trim()})).filter(b=>b.texto)
    if(bloques.length===0){avisar('Escribí al menos un apunte','error');return}
    const texto=bloques.map(b=>b.desde&&b.hasta?`${b.desde}–${b.hasta}: ${b.texto}`:b.texto).join(' / ')
    setGuardandoApunte(true)
    let error
    if(formApunteVehiculo.id){
      ;({error}=await supabase.from('apuntes_diarios').update({texto,bloques,fecha:formApunteVehiculo.fecha}).eq('id',formApunteVehiculo.id))
    } else {
      const vehiculo_label=formApunteVehiculo.vehiculo_label
      const existente=buscarApunteExistenteVehiculo(formApunteVehiculo.fecha,formApunteVehiculo.trabajo_id||null,formApunteVehiculo.trabajo_id?null:vehiculo_label,formApunteVehiculo.es_tarea)
      if(existente){
        ;({error}=await supabase.from('apuntes_diarios').update({texto,bloques,vehiculo_label}).eq('id',existente.id))
      } else {
        ;({error}=await supabase.from('apuntes_diarios').insert({fecha:formApunteVehiculo.fecha,mecanico:mecanicoSeleccionadoApuntes,trabajo_id:formApunteVehiculo.trabajo_id||null,vehiculo_label,es_tarea:formApunteVehiculo.es_tarea,texto,bloques}))
      }
    }
    setGuardandoApunte(false)
    if(error){avisar('No se pudo guardar: '+error.message,'error');return}
    avisar('Apunte guardado','exito')
    setFormApunteVehiculo(f=>({id:null,trabajo_id:'',vehiculo_label:'',es_tarea:false,bloques:[bloqueVacio()],fecha:f.fecha}))
    await cargarApuntesMecanico(mecanicoSeleccionadoApuntes)
  }

  function compartirPlanDiario(){
    const fechaF=new Date(fechaPlan+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})
    const porMecanico={}
    planDiario.forEach(p=>{
      const m=p.mecanico||'Sin asignar'
      if(!porMecanico[m])porMecanico[m]=[]
      const trabajoRef=p.tipo==='vehiculo'?trabajos.find(t=>t.id===p.trabajo_id):null
      const texto=p.tipo==='vehiculo'
        ?`${trabajoRef?.vehiculos?.marca_modelo||'Vehículo'} (${trabajoRef?.vehiculos?.clientes?.nombre||'—'})${p.descripcion?': '+p.descripcion:''}`
        :p.descripcion
      porMecanico[m].push(`${p.completado?'✅':'⬜'} ${texto}`)
    })
    let msg=`📋 Plan del día — ${fechaF}\n`
    Object.entries(porMecanico).forEach(([mecanico,tareas])=>{
      msg+=`\n*${mecanico}*\n${tareas.map(t=>`${t}`).join('\n')}\n`
    })
    if(planDiario.length===0)msg+='\nSin tareas planificadas.'
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank')
  }

  function imprimirPlanDiario(){
    const fechaF=new Date(fechaPlan+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})
    const bloques=planPorMecanico.map(([mecanico,tareas])=>{
      const filas=tareas.map(p=>{
        const trabajoRef=p.tipo==='vehiculo'?trabajos.find(t=>t.id===p.trabajo_id):null
        const texto=p.tipo==='vehiculo'
          ?`${trabajoRef?.vehiculos?.marca_modelo||'Vehículo'} (${trabajoRef?.vehiculos?.clientes?.nombre||'—'})${p.descripcion?' — '+p.descripcion:''}`
          :p.descripcion
        return `<tr><td class="check"><span class="checkbox"></span></td><td>${texto}</td></tr>`
      }).join('')
      return `<div class="mecanico">${mecanico}</div><table>${filas}</table>`
    }).join('')
    const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Plan del día</title><style>*{box-sizing:border-box;margin:0;padding:0;}body{font-family:Arial,sans-serif;font-size:12px;color:#000;padding:16px;max-width:720px;margin:0 auto;}.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:2px solid #000;padding-bottom:8px;}.header-logo{font-weight:900;font-size:18px;color:#1a56db;}.header h1{font-size:16px;font-weight:900;}.header p{font-size:11px;color:#555;text-transform:capitalize;}.mecanico{font-weight:900;font-size:12px;margin:12px 0 4px;text-transform:uppercase;}table{width:100%;border-collapse:collapse;margin-bottom:4px;}td{padding:5px 4px;border-bottom:1px solid #ddd;font-size:11.5px;}.check{width:20px;}.checkbox{width:13px;height:13px;border:1.5px solid #000;display:inline-block;}@media print{body{padding:8px;}@page{margin:0.5cm;}}</style></head><body><div class="header"><div class="header-logo">DiFiore Performance</div><div style="text-align:right"><h1>PLAN DEL DÍA</h1><p>${fechaF}</p></div></div>${bloques||'<p style="color:#999;padding:20px 0;text-align:center;">Sin tareas planificadas para este día.</p>'}<script>window.onload=()=>{window.print()}<\/script></body></html>`
    abrirVentana(html)
  }

  async function actualizarTodo(){
    await Promise.all([cargarDatos(),cargarNumeracion(),cargarPresupuestos(),cargarReingresos(),cargarPlanDiario(fechaPlan),cargarActualizacionesGlobal()])
    if(clienteDetalle?.vehiculos?.id){
      cargarHistorial(clienteDetalle.vehiculos.id)
      cargarPresupuestosVehiculo(clienteDetalle.vehiculos.id)
      cargarChecklistsVehiculo(clienteDetalle.vehiculos.id)
      cargarFotos(clienteDetalle.id)
      cargarFotosAnteriores(clienteDetalle.vehiculos.id,clienteDetalle.id)
      cargarNotasDiarias(clienteDetalle.id)
    }
  }

  // guarda o actualiza el presupuesto actual en la base, sin imprimir. Devuelve el id guardado.
  async function guardarPresupuestoDB(){
    const datos={trabajo_id:presupuesto.trabajo_id||null,numero:presupuesto.numero,fecha:presupuesto.fecha,cliente:presupuesto.cliente,vehiculo:presupuesto.vehiculo,items:presupuesto.items,notas:presupuesto.notas,moneda_mano_obra:presupuesto.moneda_mano_obra,descuento_concepto:presupuesto.descuento_concepto,descuento_monto:presupuesto.descuento_monto,aplicar_descuento:presupuesto.aplicar_descuento,mostrar_transferencia:presupuesto.mostrar_transferencia,transferencia_repuestos:presupuesto.transferencia_repuestos,transferencia_mano_obra:presupuesto.transferencia_mano_obra}
    try{
      if(editandoPresupuesto&&presupuestoActivo){
        const{error}=await supabase.from('presupuestos').update(datos).eq('id',presupuestoActivo.id)
        if(error){avisar('No se pudo guardar: '+error.message,'error');return null}
        return presupuestoActivo.id
      } else {
        const{data,error}=await supabase.from('presupuestos').insert(datos).select().single()
        if(error){avisar('No se pudo guardar: '+error.message,'error');return null}
        return data.id
      }
    }catch(e){
      avisar('No se pudo guardar el presupuesto: '+(e?.message||'error desconocido'),'error')
      return null
    }
  }

  async function guardarPresupuesto(){
    if(guardandoPresupuesto)return
    setGuardandoPresupuesto(true)
    const id=await guardarPresupuestoDB()
    if(id){
      avisar('Presupuesto guardado','exito')
      setPresupuestoActivo({...presupuesto,id})
      setEditandoPresupuesto(true)
      await cargarPresupuestos()
    }
    setGuardandoPresupuesto(false)
  }

  function abrirPresupuesto(p){
    setPresupuesto({
      numero:p.numero||'',fecha:p.fecha||new Date().toISOString().split('T')[0],cliente:p.cliente||'',vehiculo:p.vehiculo||'',trabajo_id:p.trabajo_id||'',
      items:p.items&&p.items.length?p.items:[{descripcion:'',precio_unitario:'',total:'',es_mano_obra:false}],
      notas:p.notas||'',moneda_mano_obra:p.moneda_mano_obra||'ARS',
      descuento_concepto:p.descuento_concepto||'Descuento por diagnóstico',descuento_monto:p.descuento_monto||'',aplicar_descuento:p.aplicar_descuento||false,
      mostrar_transferencia:p.mostrar_transferencia||false,transferencia_repuestos:p.transferencia_repuestos!==false,transferencia_mano_obra:p.transferencia_mano_obra||false
    })
    setPresupuestoActivo(p)
    setEditandoPresupuesto(true)
    setVistaPresupuesto('nuevo')
  }

  function nuevoPresupuesto(){
    setPresupuesto({numero:formatNumeroDoc(numeracion.presupuesto),fecha:new Date().toISOString().split('T')[0],cliente:'',vehiculo:'',trabajo_id:'',items:[{descripcion:'',precio_unitario:'',total:'',es_mano_obra:false}],notas:'',moneda_mano_obra:'ARS',descuento_concepto:'Descuento por diagnóstico',descuento_monto:'',aplicar_descuento:false,mostrar_transferencia:false,transferencia_repuestos:true,transferencia_mano_obra:false})
    setPresupuestoActivo(null)
    setEditandoPresupuesto(false)
    setVistaPresupuesto('nuevo')
  }

  async function borrarPresupuesto(p){
    pedirConfirmacion(`¿Borrar el presupuesto ${p.numero}?`, async()=>{
      await supabase.from('presupuestos').delete().eq('id',p.id)
      await cargarPresupuestos()
      avisar('Presupuesto borrado','exito')
    })
  }

  const presupuestosFiltrados = presupuestos.filter(p=>{
    if(!busquedaPresupuestos.trim())return true
    const q=busquedaPresupuestos.toLowerCase()
    return p.cliente?.toLowerCase().includes(q)||p.vehiculo?.toLowerCase().includes(q)||p.numero?.toLowerCase().includes(q)
  })

  function totalAproxPresupuesto(p){
    try{
      return (p.items||[]).filter(i=>!i.es_mano_obra).reduce((a,i)=>a+(parseFloat((i.total||'0').toString().replace(/\./g,''))||0),0)
    }catch(e){return 0}
  }

  async function cargarFotos(trabajoId){
    if(!trabajoId){setFotos([]);return}
    const{data,error}=await supabase.from('fotos').select('*').eq('trabajo_id',trabajoId).order('created_at',{ascending:false})
    if(!error)setFotos(data||[])
  }
  async function cargarFotosAnteriores(vehiculoId,trabajoActualId){
    if(!vehiculoId){setFotosAnteriores([]);return}
    const{data:trabajosVeh}=await supabase.from('trabajos').select('id').eq('vehiculo_id',vehiculoId).neq('id',trabajoActualId||'')
    const ids=(trabajosVeh||[]).map(t=>t.id)
    if(ids.length===0){setFotosAnteriores([]);return}
    const{data,error}=await supabase.from('fotos').select('*').in('trabajo_id',ids).order('created_at',{ascending:false})
    if(!error)setFotosAnteriores(data||[])
  }
  async function cargarFotosModal(vehiculoId){
    if(!vehiculoId){setModalFotosData([]);return}
    const{data:trabajosVeh}=await supabase.from('trabajos').select('id').eq('vehiculo_id',vehiculoId)
    const ids=(trabajosVeh||[]).map(t=>t.id)
    if(ids.length===0){setModalFotosData([]);return}
    const{data,error}=await supabase.from('fotos').select('*').in('trabajo_id',ids).order('created_at',{ascending:false})
    if(!error)setModalFotosData(data||[])
  }
  async function cargarHistorial(vehiculoId){
    if(!vehiculoId){setHistorial([]);return}
    const{data:trabajosVeh}=await supabase.from('trabajos').select('id').eq('vehiculo_id',vehiculoId)
    const ids=(trabajosVeh||[]).map(t=>t.id)
    if(ids.length===0){setHistorial([]);return}
    const{data:h1}=await supabase.from('historial').select('*').in('trabajo_id',ids)
    const{data:h2}=await supabase.from('actualizaciones').select('*').in('trabajo_id',ids)
    const combinado=[
      ...(h1||[]).map(h=>({...h,_origen:'historial'})),
      ...(h2||[]).map(h=>({...h,_origen:'actualizaciones'}))
    ]
    setHistorial(combinado.sort((a,b)=>new Date(b.fecha)-new Date(a.fecha)))
  }
  async function cargarRepuestos(id){const{data}=await supabase.from('repuestos').select('*').eq('trabajo_id',id).order('fecha',{ascending:false});setRepuestos(data||[])}
  async function cargarNotasDiarias(trabajoId){
    if(!trabajoId){setNotasDiarias([]);setNotaHoyTexto('');setNotaHoyMecanico('');return}
    const{data}=await supabase.from('notas_diarias').select('*').eq('trabajo_id',trabajoId).order('fecha',{ascending:false})
    setNotasDiarias(data||[])
    const hoyStr=new Date().toISOString().split('T')[0]
    const notaHoy=(data||[]).find(n=>n.fecha===hoyStr)
    setNotaHoyTexto(notaHoy?.texto||'')
    setNotaHoyMecanico(notaHoy?.mecanico||'')
  }
  async function guardarNotaDiaria(){
    if(!clienteDetalle||guardandoNota)return
    if(!notaHoyTexto.trim()){avisar('Escribí la nota del día','error');return}
    setGuardandoNota(true)
    const hoyStr=new Date().toISOString().split('T')[0]
    const existente=notasDiarias.find(n=>n.fecha===hoyStr)
    let error
    if(existente){
      ;({error}=await supabase.from('notas_diarias').update({texto:notaHoyTexto,mecanico:notaHoyMecanico||null}).eq('id',existente.id))
    } else {
      ;({error}=await supabase.from('notas_diarias').insert({trabajo_id:clienteDetalle.id,fecha:hoyStr,texto:notaHoyTexto,mecanico:notaHoyMecanico||null}))
    }
    setGuardandoNota(false)
    if(error){avisar('No se pudo guardar: '+error.message,'error');return}
    avisar('Nota guardada','exito')
    await cargarNotasDiarias(clienteDetalle.id)
  }
  async function agregarHistorial(trabajoId,tipo,descripcion,fecha){await supabase.from('historial').insert({trabajo_id:trabajoId,tipo,descripcion,...(fecha?{fecha}:{})})}
  async function subirFotoStorage(file,trabajoId){
    const comprimido=await comprimirImagen(file)
    const ext=comprimido.name.split('.').pop()
    const nombre=`${trabajoId}/${Date.now()}_${Math.random().toString(36).substr(2,9)}.${ext}`
    const{error}=await supabase.storage.from('fotos-vehiculos').upload(nombre,comprimido,{upsert:true})
    if(error)return null
    const{data}=supabase.storage.from('fotos-vehiculos').getPublicUrl(nombre)
    return data.publicUrl
  }
  async function subirDiagnosticoPdf(e){
    const file=e.target.files[0]
    if(!file||!clienteDetalle)return
    setSubiendoDiagnostico(true)
    const nombre=`${clienteDetalle.id}/${Date.now()}_${file.name}`
    const{error}=await supabase.storage.from('diagnosticos-pdf').upload(nombre,file,{upsert:true})
    if(!error){
      const{data}=supabase.storage.from('diagnosticos-pdf').getPublicUrl(nombre)
      await supabase.from('trabajos').update({diagnostico_pdf_url:data.publicUrl}).eq('id',clienteDetalle.id)
      setClienteDetalle(c=>({...c,diagnostico_pdf_url:data.publicUrl}))
    } else avisar('No se pudo subir el PDF.','error')
    setSubiendoDiagnostico(false)
    e.target.value=''
  }
  async function guardarCodigosError(){
    if(!clienteDetalle)return
    await supabase.from('trabajos').update({codigos_error:codigosInput}).eq('id',clienteDetalle.id)
    setClienteDetalle(c=>({...c,codigos_error:codigosInput}))
    avisar('Códigos de error guardados.','exito')
  }
  function formatPeso(v){return Number(v).toLocaleString('es-AR')}

  const checklistsFiltrados = (() => {
    let lista = admin ? checklists : checklists.filter(ch=>ch.mecanico===empleadoActual)
    lista = lista.filter(ch=>(ch.tipo||'entrega')===tipoChecklist)
    if (busquedaChecklist.trim()) {
      const q = busquedaChecklist.toLowerCase()
      lista = lista.filter(ch=>ch.vehiculo?.toLowerCase().includes(q)||ch.patente?.toLowerCase().includes(q)||ch.mecanico?.toLowerCase().includes(q))
    }
    return lista
  })()
  const checklistsAgrupados = agruparPorClave(checklistsFiltrados, ch=>(ch.patente||'').toUpperCase().replace(/[^A-Z0-9]/g,'')||ch.vehiculo||ch.id)

  async function guardarChecklist(){
    if(guardandoChecklist) return
    if(!formChecklist.mecanico){avisar('Seleccioná tu nombre antes de guardar','error');return}
    if((formChecklist.tipo||tipoChecklist)==='entrega'&&cargarServiceChecklist){
      const patenteService=(formChecklist.patente||'').toUpperCase().replace(/[^A-Z0-9]/g,'')
      if(!patenteService){avisar('Completá la patente para poder cargar el service','error');return}
      if(!parseNum(formServiceChecklist.km)){avisar('Completá los km para poder cargar el service','error');return}
    }
    setGuardandoChecklist(true)
    const datos={trabajo_id:formChecklist.trabajo_id||null,fecha_entrega:formChecklist.fecha_entrega,vehiculo:formChecklist.vehiculo,patente:formChecklist.patente,color:formChecklist.color,mecanico:formChecklist.mecanico,items:formChecklist.items,observacion_general:formChecklist.observacion_general,tipo:formChecklist.tipo||tipoChecklist,fotos:fotosChecklistSubidas}
    let error
    if(editandoChecklist&&checklistActivo){
      ;({error}=await supabase.from('checklists').update(datos).eq('id',checklistActivo.id))
      if(!error)avisar('Checklist actualizado correctamente','exito')
    } else {
      ;({error}=await supabase.from('checklists').insert(datos))
      if(!error)avisar('Checklist guardado correctamente','exito')
    }
    if(error){avisar('No se pudo guardar: '+error.message,'error');setGuardandoChecklist(false);return}
    if(formChecklist.trabajo_id){
      const trabajoVinculado=trabajos.find(t=>t.id===formChecklist.trabajo_id)
      if(trabajoVinculado&&!trabajoVinculado.mecanico&&formChecklist.mecanico){
        await supabase.from('trabajos').update({mecanico:formChecklist.mecanico}).eq('id',formChecklist.trabajo_id)
        await cargarTrabajos()
      }
    }
    if((formChecklist.tipo||tipoChecklist)==='entrega'&&cargarServiceChecklist){
      const patenteService=(formChecklist.patente||'').toUpperCase().replace(/[^A-Z0-9]/g,'')
      const{error:errService}=await supabase.from('services').insert({
        patente:patenteService, fecha:formChecklist.fecha_entrega,
        km:Number(parseNum(formServiceChecklist.km))||null,
        aceite:formServiceChecklist.aceite||null, filtro_aceite:formServiceChecklist.filtro_aceite||null,
        filtro_aire:formServiceChecklist.filtro_aire||null, aditivo:formServiceChecklist.aditivo||null,
        filtro_combustible:formServiceChecklist.filtro_combustible||null,
        engrase:formServiceChecklist.engrase, caja:formServiceChecklist.caja, diferencial:formServiceChecklist.diferencial,
        proximo_km:parseNum(formServiceChecklist.proximo_km)?Number(parseNum(formServiceChecklist.proximo_km)):null,
        correa_km:parseNum(formServiceChecklist.correa_km)?Number(parseNum(formServiceChecklist.correa_km)):null,
        correa_proximo_km:parseNum(formServiceChecklist.correa_proximo_km)?Number(parseNum(formServiceChecklist.correa_proximo_km)):null,
        observaciones:formServiceChecklist.observaciones||null
      })
      if(errService){avisar('Checklist guardado, pero el service no se pudo cargar: '+errService.message,'error');setGuardandoChecklist(false);return}
    }
    setFormChecklist({trabajo_id:'',vehiculo:'',patente:'',color:'',tipo:tipoChecklist,fecha_entrega:new Date().toISOString().split('T')[0],mecanico:'',observacion_general:'',items:itemsVacios(tipoChecklist)})
    setCargarServiceChecklist(false)
    setFormServiceChecklist({km:'',aceite:'',filtro_aceite:'',filtro_aire:'',aditivo:'',filtro_combustible:'',engrase:false,caja:false,diferencial:false,proximo_km:'',correa_km:'',correa_proximo_km:'',observaciones:''})
    setVistaChecklist('lista');setChecklistActivo(null);setEditandoChecklist(false)
    const{data}=await supabase.from('checklists').select('*').order('created_at',{ascending:false})
    setChecklists(data||[])
    setGuardandoChecklist(false)
  }

  function abrirEditarChecklist(ch){
    const tipo=ch.tipo||'entrega'
    setTipoChecklist(tipo)
    setFormChecklist({trabajo_id:ch.trabajo_id||'',vehiculo:ch.vehiculo||'',patente:ch.patente||'',color:ch.color||'',tipo,fecha_entrega:ch.fecha_entrega||new Date().toISOString().split('T')[0],mecanico:ch.mecanico||'',observacion_general:ch.observacion_general||'',items:ch.items||itemsVacios(tipo)})
    setFotosChecklistSubidas(ch.fotos||[])
    setCargarServiceChecklist(false)
    setFormServiceChecklist({km:'',aceite:'',filtro_aceite:'',filtro_aire:'',aditivo:'',filtro_combustible:'',engrase:false,caja:false,diferencial:false,proximo_km:'',correa_km:'',correa_proximo_km:'',observaciones:''})
    setChecklistActivo(ch);setEditandoChecklist(true);setVistaChecklist('nuevo')
  }

  async function borrarChecklist(id){
    pedirConfirmacion('¿Borrar este checklist?', async()=>{
      await supabase.from('checklists').delete().eq('id',id)
      const{data}=await supabase.from('checklists').select('*').order('created_at',{ascending:false})
      setChecklists(data||[]);setChecklistActivo(null)
    })
  }

  function getDiasDelMes(fecha){const anio=fecha.getFullYear(),mes=fecha.getMonth();const primerDia=new Date(anio,mes,1).getDay();const diasEnMes=new Date(anio,mes+1,0).getDate();return{primerDia,diasEnMes,anio,mes}}
  function fechaStr(anio,mes,dia){return`${anio}-${String(mes+1).padStart(2,'0')}-${String(dia).padStart(2,'0')}`}
  function turnosPorDia(fecha){return turnos.filter(t=>t.fecha===fecha)}
  function diaCompleto(fecha){return turnosPorDia(fecha).length>=MAX_TURNOS_POR_DIA}
  function abrirDia(fecha){setDiaSeleccionado(fecha);setFormTurno({...formTurno,fecha});setMostrarFormTurno(false);setEditandoTurno(null)}

  async function guardarTurno(){
    if(guardandoTurnoForm) return
    if(!formTurno.nombre||!formTurno.fecha){avisar('Completá nombre y fecha','error');return}
    if(!editandoTurno&&diaCompleto(formTurno.fecha)){avisar(`El día ya tiene ${MAX_TURNOS_POR_DIA} turnos. Elegí otro día.`,'error');return}
    setGuardandoTurnoForm(true)
    if(editandoTurno){await supabase.from('turnos').update({nombre:formTurno.nombre,telefono:formTurno.telefono,vehiculo:formTurno.vehiculo,fecha:formTurno.fecha,motivo:formTurno.motivo}).eq('id',editandoTurno.id)}
    else{await supabase.from('turnos').insert({nombre:formTurno.nombre,telefono:formTurno.telefono,vehiculo:formTurno.vehiculo,fecha:formTurno.fecha,motivo:formTurno.motivo,estado:'pendiente'})}
    if(formTurno.telefono&&!editandoTurno){
      let tel=formTurno.telefono.replace(/\D/g,'')
      if(!tel.startsWith('54'))tel='54'+tel
      const fechaF=new Date(formTurno.fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})
      const msg=`Hola ${formTurno.nombre}! Te confirmamos tu turno en DiFiore Performance.\n\n📅 Fecha: ${fechaF}\n🕘 Horario: 8:30 hs\n🚗 Vehículo: ${formTurno.vehiculo||'—'}\n📝 Motivo: ${formTurno.motivo||'—'}\n\nTe esperamos en Malvinas 2084, Mar del Plata.\n\nNo te olvides de traer el auto LAVADO, con COMBUSTIBLE, tarjeta VERDE y SEGURO.`
      window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`,'_blank')
    }
    setFormTurno({nombre:'',telefono:'',vehiculo:'',fecha:diaSeleccionado||'',motivo:''})
    setEditandoTurno(null);setMostrarFormTurno(false)
    const{data}=await supabase.from('turnos').select('*').order('fecha',{ascending:true})
    setTurnos(data||[])
    setGuardandoTurnoForm(false)
  }

  async function borrarTurno(id){
    pedirConfirmacion('¿Cancelar este turno?', async()=>{
      await supabase.from('turnos').delete().eq('id',id)
      const{data}=await supabase.from('turnos').select('*').order('fecha',{ascending:true})
      setTurnos(data||[])
    })
  }

  function abrirEditarTurno(t){setFormTurno({nombre:t.nombre,telefono:t.telefono||'',vehiculo:t.vehiculo||'',fecha:t.fecha,motivo:t.motivo||''});setEditandoTurno(t);setMostrarFormTurno(true)}

  function enviarRecordatorioTurno(t){
    if(!t.telefono){avisar('Este turno no tiene teléfono cargado','error');return}
    let tel=t.telefono.replace(/\D/g,'')
    if(!tel.startsWith('54'))tel='54'+tel
    const fechaF=new Date(t.fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})
    const msg=`Hola ${t.nombre}! Te recordamos tu turno en DiFiore Performance.\n\n📅 Fecha: ${fechaF}\n🕘 Horario: 8:30 hs\n🚗 Vehículo: ${t.vehiculo||'—'}\n\nTe esperamos en Malvinas 2084, Mar del Plata.`
    window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`,'_blank')
  }

  const fechaManiana=(()=>{const d=new Date();d.setDate(d.getDate()+1);return d.toISOString().split('T')[0]})()
  const turnosManiana=turnos.filter(t=>t.fecha===fechaManiana)

  async function marcarEstadoTurno(turno,estado){
    await supabase.from('turnos').update({estado}).eq('id',turno.id)
    const{data}=await supabase.from('turnos').select('*').order('fecha',{ascending:true})
    setTurnos(data||[])
  }

  function usarTurnoComoNuevoCliente(turno){
    marcarEstadoTurno(turno,'presento')
    setForm({
      nombre:turno.nombre||'',telefono:turno.telefono||'',email:'',
      marca_modelo:turno.vehiculo||'',patente:'',anio:'',kilometraje:'',color:'',
      motivo:turno.motivo||'',estado:'Diagnóstico',mecanico:'',taller:'Malvinas 2084',
      llego_en_grua:false,tiene_seguro:false,fecha_ingreso_manual:''
    })
    setSeccion('nuevo')
  }

  async function agregarEmpleado(){
    if(guardandoEmpleado) return
    if(!nuevoEmpleado.nombre.trim())return
    setGuardandoEmpleado(true)
    await supabase.from('empleados').insert({nombre:nuevoEmpleado.nombre.toUpperCase(),rol:nuevoEmpleado.rol})
    setNuevoEmpleado({nombre:'',rol:'mecanico'})
    const{data}=await supabase.from('empleados').select('*').order('rol').order('nombre')
    setEmpleados(data||[])
    setGuardandoEmpleado(false)
  }

  async function borrarEmpleado(id){
    pedirConfirmacion('¿Borrar empleado?', async()=>{
      await supabase.from('empleados').delete().eq('id',id)
      const{data}=await supabase.from('empleados').select('*').order('rol').order('nombre')
      setEmpleados(data||[])
    })
  }

  function imprimirChecklist(ch){
    const items=ch.items||{}
    const tipo=ch.tipo||'entrega'
    const itemsLista=CHECKLIST_ITEMS_POR_TIPO[tipo]
    const titulo=CHECKLIST_TITULO_POR_TIPO[tipo]
    const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>${titulo}</title><style>*{box-sizing:border-box;margin:0;padding:0;}body{font-family:Arial,sans-serif;font-size:11px;color:#000;padding:20px;max-width:720px;margin:0 auto;}.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;border-bottom:2px solid #000;padding-bottom:10px;}.header-logo img{width:180px;}.header-title h1{font-size:18px;font-weight:900;letter-spacing:1px;}.datos{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:1px solid #000;margin-bottom:12px;}.dato{padding:6px 8px;border-right:1px solid #000;}.dato:last-child{border-right:none;}.dato label{font-size:8px;font-weight:700;text-transform:uppercase;display:block;margin-bottom:3px;}.dato span{font-size:12px;font-weight:600;}table{width:100%;border-collapse:collapse;margin-bottom:16px;}thead th{background:#222;color:#fff;padding:6px 8px;text-align:left;font-size:10px;font-weight:700;letter-spacing:.5px;}tbody td{padding:8px;border:1px solid #ccc;font-size:11px;vertical-align:middle;}tbody tr:nth-child(even){background:#f9f9f9;}.check-cell{text-align:center;font-size:16px;}.firmas{margin-top:16px;}.firmas-title{font-size:11px;font-weight:900;margin-bottom:8px;text-transform:uppercase;letter-spacing:1px;}.firmas-grid{display:grid;grid-template-columns:1fr 1fr;border:1px solid #000;}.firma-item{padding:8px;border-right:1px solid #000;}.firma-item:last-child{border-right:none;}.firma-item label{font-size:9px;font-weight:700;text-transform:uppercase;display:block;margin-bottom:20px;}.firma-item .linea{border-bottom:1px solid #000;height:20px;}.footer{margin-top:12px;border-top:1px solid #ccc;padding-top:6px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:9px;color:#444;}.footer-icon{display:flex;align-items:center;gap:4px;text-decoration:none;color:#444;}@media print{body{padding:10px;}@page{margin:0.5cm;}}</style></head><body><div class="header"><div class="header-logo"><img src="${LOGO_URL}" alt="DiFiore"/></div><div class="header-title"><h1>${titulo.toUpperCase()}</h1><div style="font-size:11px;color:#555;margin-top:4px">Fecha: ${ch.fecha_entrega?new Date(ch.fecha_entrega+'T12:00:00').toLocaleDateString('es-AR'):'—'}</div></div></div><div class="datos"><div class="dato"><label>Vehículo</label><span>${ch.vehiculo||'—'}</span></div><div class="dato"><label>Patente</label><span>${ch.patente||'—'}</span></div><div class="dato"><label>Color</label><span>${ch.color||'—'}</span></div><div class="dato"><label>Fecha</label><span>${ch.fecha_entrega?new Date(ch.fecha_entrega+'T12:00:00').toLocaleDateString('es-AR'):'—'}</span></div></div><table><thead><tr><th style="width:40%">ÍTEM</th><th style="width:15%;text-align:center">SÍ</th><th style="width:15%;text-align:center">NO</th><th>OBSERVACIONES</th></tr></thead><tbody>${itemsLista.map(item=>{const v=items[item]||{};return`<tr><td style="font-weight:500">${item}</td><td class="check-cell">${v.valor==='si'?'✓':''}</td><td class="check-cell">${v.valor==='no'?'✓':''}</td><td>${v.obs||''}</td></tr>`}).join('')}</tbody></table><div class="firmas"><div class="firmas-title">Firmas</div><div class="firmas-grid"><div class="firma-item"><label>Empleado: ${ch.mecanico||'___________'}</label><div class="linea"></div></div><div class="firma-item"><label>Cliente</label><div class="linea"></div></div></div></div><div class="footer">${footerIconsHTML}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`
    const w=window.open('','_blank','width=820,height=1000');w.document.write(html);w.document.close()
  }

  function calcularTotalesPresupuesto(){
    let totalRepuestosPesos=0,totalManoObraUSD=0,totalManoObraPesos=0
    try{
      presupuesto.items.forEach(item=>{
        if(!item.total)return
        const val=parseFloat(parseNum(item.total.toString()))||0
        if(item.es_mano_obra){
          if(presupuesto.moneda_mano_obra==='USD') totalManoObraUSD+=val
          else totalManoObraPesos+=val
        } else totalRepuestosPesos+=val
      })
    }catch(e){}
    const descMonto=presupuesto.aplicar_descuento&&presupuesto.descuento_monto?parseFloat(parseNum(presupuesto.descuento_monto.toString()))||0:0
    const totalEfectivo=totalRepuestosPesos+totalManoObraPesos-descMonto
    let totalTransferencia=totalEfectivo
    if(presupuesto.mostrar_transferencia&&presupuesto.moneda_mano_obra!=='USD'){
      let baseRecargo=0
      if(presupuesto.transferencia_repuestos)baseRecargo+=totalRepuestosPesos
      if(presupuesto.transferencia_mano_obra)baseRecargo+=totalManoObraPesos
      totalTransferencia=totalEfectivo+(baseRecargo*0.20)
    }
    return{totalRepuestosPesos,totalManoObraUSD,totalManoObraPesos,totalEfectivo:Math.max(0,totalEfectivo),totalTransferencia:Math.max(0,totalTransferencia),descMonto}
  }

  function buildDatosVehiculo(trabajo){const v=trabajo.vehiculos;return`<div class="section-lbl">Vehículo</div><div class="b-cols"><div><div class="b-row"><label>Marca / Modelo</label><span>${v?.marca_modelo||''}</span></div><div class="b-row"><label>Color</label><span>${v?.color||''}</span></div><div class="b-row"><label>Kilometraje</label><span>${v?.kilometraje||''}</span></div><div class="b-row"><label>Patente</label><span>${v?.patente||''}</span></div><div class="chk-line"><span class="lbl">Grúa</span><span class="box">${trabajo.llego_en_grua?'✓':''}</span><span>Sí</span><span class="box">${!trabajo.llego_en_grua?'✓':''}</span><span>No</span></div><div class="chk-line"><span class="lbl">Seguro</span><span class="box">${trabajo.tiene_seguro?'✓':''}</span><span>Sí</span><span class="box">${!trabajo.tiene_seguro?'✓':''}</span><span>No</span></div></div><div><div class="b-row"><label>Cliente</label><span>${v?.clientes?.nombre||''}</span></div><div class="b-row"><label>Teléfono</label><span>${v?.clientes?.telefono||''}</span></div><div class="b-row"><label>Email</label><span>${v?.clientes?.email||''}</span></div><div class="b-row"><label>Ingreso</label><span>${trabajo.fecha_ingreso?new Date(trabajo.fecha_ingreso).toLocaleDateString('es-AR'):'—'}</span></div></div></div>`}
  function buildTrabajoBox(motivo){const lineas=(motivo||'').split('.').map(l=>l.trim()).filter(l=>l.length>0);return`<div class="section-lbl">Trabajo a realizar / descripción del problema</div><div class="trabajo"><ul class="trabajo-list">${lineas.length?lineas.map(l=>`<li>${l}.</li>`).join(''):'<li>—</li>'}</ul></div>`}
  function abrirVentana(html){const w=window.open('','_blank','width=820,height=1000');w.document.write(html);w.document.close()}
  function construirDetalleTrabajo(trabajo){
    const items=[]
    if(trabajo.motivo)items.push({fecha:trabajo.fecha_ingreso,texto:`Ingreso: ${trabajo.motivo}`})
    historial.filter(h=>h.trabajo_id===trabajo.id&&h._origen==='actualizaciones').forEach(h=>items.push({fecha:h.fecha,texto:h.descripcion}))
    notasDiarias.filter(n=>n.trabajo_id===trabajo.id).forEach(n=>items.push({fecha:n.fecha,texto:n.texto}))
    if(trabajo.observacion_final)items.push({fecha:trabajo.fecha_salida||trabajo.updated_at||new Date().toISOString(),texto:`Observación final: ${trabajo.observacion_final}`})
    return items.filter(i=>i.fecha&&i.texto).sort((a,b)=>new Date(a.fecha)-new Date(b.fecha))
  }
  function buildTimeline(trabajo){
    const items=construirDetalleTrabajo(trabajo)
    if(!items.length)return '<div class="empty-note">Sin registros cargados.</div>'
    return `<ul class="timeline">${items.map(i=>`<li><span class="fecha">${new Date(i.fecha).toLocaleDateString('es-AR')}</span>${i.texto}</li>`).join('')}</ul>`
  }
  function buildFotosGrid(lista){
    if(!lista||!lista.length)return '<div class="empty-note">Sin fotos cargadas.</div>'
    return `<div class="foto-grid">${lista.map(f=>`<img src="${f.url}" alt="foto"/>`).join('')}</div>`
  }

  function imprimirOrden(trabajo){const nroCliente=trabajo.vehiculos?.clientes?.numero_ficha||'—';const fechaFmt=trabajo.fecha_ingreso?new Date(trabajo.fecha_ingreso).toLocaleDateString('es-AR'):new Date().toLocaleDateString('es-AR');const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Orden de Servicio</title>${comprobanteFonts}<style>${comprobanteCSS}</style></head><body>${buildDocHeader('N° Cliente',nroCliente,`Ingreso: ${fechaFmt}`)}${buildDatosVehiculo(trabajo)}${buildTrabajoBox(trabajo.motivo)}<div class="acepto"><div class="sigbox"><div class="cap">Conforme</div><div class="who">${trabajo.vehiculos?.clientes?.nombre||'Cliente'}</div><div class="dni">DNI: ___________________</div></div></div>${buildTC(trabajo)}<div class="footer">${footerIconsHTML}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`;abrirVentana(html)}
  function imprimirOrdenConObservaciones(trabajo,obs){const nroCliente=trabajo.vehiculos?.clientes?.numero_ficha||'—';const fechaFmt=trabajo.fecha_ingreso?new Date(trabajo.fecha_ingreso).toLocaleDateString('es-AR'):new Date().toLocaleDateString('es-AR');const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Orden de Servicio</title>${comprobanteFonts}<style>${comprobanteCSS}</style></head><body>${buildDocHeader('N° Cliente',nroCliente,`Ingreso: ${fechaFmt}`)}${buildDatosVehiculo(trabajo)}${buildTrabajoBox(trabajo.motivo)}<div class="acepto"><div class="sigbox"><div class="cap">Recibí conforme</div><div class="who">${trabajo.vehiculos?.clientes?.nombre||'Cliente'}</div><div class="dni">DNI: ___________________</div></div></div><div class="content-box"><label>Observaciones finales</label><p>${obs||'—'}</p></div><div class="footer">${footerIconsHTML}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`;abrirVentana(html)}
  function imprimirComprobanteEntrega(trabajo){const nroCliente=trabajo.vehiculos?.clientes?.numero_ficha||'—';const fechaIngreso=trabajo.fecha_ingreso?new Date(trabajo.fecha_ingreso).toLocaleDateString('es-AR'):'—';const fechaSalida=trabajo.fecha_salida?new Date(trabajo.fecha_salida).toLocaleDateString('es-AR'):'—';const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Comprobante de Entrega</title>${comprobanteFonts}<style>${comprobanteCSS}</style></head><body>${buildDocHeader('N° Cliente',nroCliente,`Ingreso: ${fechaIngreso} · Salida: ${fechaSalida}`)}${buildDatosVehiculo(trabajo)}<div class="section-lbl">Trabajo realizado</div>${buildTimeline(trabajo)}<div class="section-lbl">Fotos del ingreso</div>${buildFotosGrid(fotos)}<div class="closing">¡Gracias por confiar en nosotros!</div><div class="acepto"><div class="sigbox"><div class="cap">Conforme con la entrega</div><div class="who">${trabajo.vehiculos?.clientes?.nombre||'Cliente'}</div><div class="dni">DNI: ___________________</div></div></div><div class="footer">${footerIconsHTML}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`;abrirVentana(html)}
  function imprimirRepuestos(trabajo,lista){const c=trabajo.vehiculos?.clientes;const v=trabajo.vehiculos;const total=lista.reduce((a,r)=>a+Number(r.valor),0);const nroCliente=trabajo.vehiculos?.clientes?.numero_ficha||'—';const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Historial de Repuestos</title><style>*{box-sizing:border-box;margin:0;padding:0;}body{font-family:Arial,sans-serif;font-size:11px;color:#000;padding:15px;max-width:720px;margin:0 auto;}.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;border-bottom:2px solid #000;padding-bottom:8px;}.header-logo{width:160px;}.header-logo img{width:100%;}.header-center{text-align:center;flex:1;}.header-center h1{font-size:16px;font-weight:900;letter-spacing:1px;margin-bottom:2px;}.header-center .brand{font-size:13px;font-weight:900;color:#1a56db;letter-spacing:2px;}.folio{text-align:right;font-size:9px;font-weight:bold;}.folio-num{font-size:22px;font-weight:900;border-bottom:2px solid #000;display:inline-block;min-width:60px;text-align:center;}.info{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0;padding:8px;border:1px solid #ddd;border-radius:4px;background:#f9f9f9;}.info-item label{font-size:9px;color:#555;display:block;font-weight:bold;text-transform:uppercase;}.info-item span{font-size:12px;font-weight:700;}table{width:100%;border-collapse:collapse;margin-bottom:12px;}thead th{background:#222;color:#fff;padding:7px 10px;text-align:left;font-size:10px;font-weight:bold;}tbody td{padding:7px 10px;border-bottom:1px solid #ddd;font-size:11px;}tbody tr:nth-child(even){background:#f9f9f9;}.total-row td{font-weight:900;background:#e8f4e8;font-size:13px;border-top:2px solid #000;}.footer{margin-top:10px;border-top:1px solid #ccc;padding-top:6px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:9px;color:#444;}.footer-icon{display:flex;align-items:center;gap:4px;text-decoration:none;color:#444;}@media print{body{padding:8px;}@page{margin:0.5cm;}}</style></head><body><div class="header"><div class="header-logo"><img src="${LOGO_URL}" alt="DiFiore"/></div><div class="header-center"><h1>HISTORIAL DE REPUESTOS</h1><div class="brand">DiFiore<span style="color:#333">Performance</span></div></div><div class="folio">N° CLIENTE<br><span class="folio-num">${nroCliente}</span></div></div><div class="info"><div class="info-item"><label>Cliente</label><span>${c?.nombre||'—'}</span></div><div class="info-item"><label>Teléfono</label><span>${c?.telefono||'—'}</span></div><div class="info-item"><label>Email</label><span>${c?.email||'—'}</span></div><div class="info-item"><label>Vehículo</label><span>${v?.marca_modelo||'—'}</span></div><div class="info-item"><label>Patente</label><span>${v?.patente||'—'}</span></div><div class="info-item"><label>Color</label><span>${v?.color||'—'}</span></div></div><table><thead><tr><th>#</th><th>Repuesto</th><th>Valor</th><th>Lugar</th><th>Fecha</th></tr></thead><tbody>${lista.map((r,i)=>`<tr><td>${i+1}</td><td>${r.nombre}</td><td>$${Number(r.valor).toLocaleString('es-AR')}</td><td>${r.lugar||'—'}</td><td>${new Date(r.fecha).toLocaleDateString('es-AR')}</td></tr>`).join('')}<tr class="total-row"><td colspan="2">TOTAL</td><td>$${total.toLocaleString('es-AR')}</td><td colspan="2"></td></tr></tbody></table><div class="footer">${footerIconsHTML}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`;abrirVentana(html)}

  async function imprimirPresupuesto(){
    const{totalRepuestosPesos,totalManoObraUSD,totalManoObraPesos,totalEfectivo,totalTransferencia,descMonto}=calcularTotalesPresupuesto()
    const usandoUSD=presupuesto.moneda_mano_obra==='USD'
    const manoObra=presupuesto.items.find(i=>i.es_mano_obra)
    const mostrarTransferencia=presupuesto.mostrar_transferencia&&!usandoUSD
    const trabajoRef=trabajos.find(t=>t.id===presupuesto.trabajo_id)
    const numeroFicha=trabajoRef?.vehiculos?.clientes?.numero_ficha||'—'
    const patente=trabajoRef?.vehiculos?.patente||'—'
    const fechaFmt=new Date(presupuesto.fecha+'T12:00:00').toLocaleDateString('es-AR')
    const filas=presupuesto.items.filter(i=>i.descripcion).map(item=>{
      const s=item.es_mano_obra?(usandoUSD?'USS':'$'):'$'
      const tag=item.es_mano_obra?'<span class="tag mo">Mano de obra</span>':'<span class="tag repuesto">Repuesto</span>'
      const filaClase=item.es_mano_obra?'row-mo':'row-repuesto'
      return `<tr class="${filaClase}"><td><div>${item.descripcion}</div>${tag}</td><td class="num-col num">${item.precio_unitario?`${s} ${item.precio_unitario}`:''}</td><td class="num-col num">${item.total?`${s} ${item.total}`:''}</td></tr>`
    }).join('')
    const filaDescuento=descMonto>0?`<tr class="descuento"><td>${presupuesto.descuento_concepto||'Descuento'}</td><td></td><td class="num-col num">− $${formatPeso(descMonto)}</td></tr>`:''
    const notasHTML=presupuesto.notas?presupuesto.notas.split('\n').filter(n=>n.trim()).map(n=>`<li>${n}</li>`).join(''):''
    const totalesHTML=usandoUSD?(
      `${totalRepuestosPesos>0?`<div class="trow"><span class="trow-tag repuesto">Repuestos</span><span class="num">$ ${formatPeso(totalRepuestosPesos)}</span></div>`:''}${manoObra&&manoObra.total?`<div class="trow"><span class="trow-tag mo">Mano de obra</span><span class="num">USS ${manoObra.total}</span></div>`:''}<div class="total-card"><span class="lbl">Total mano de obra</span><span class="amt num">USS ${formatPeso(totalManoObraUSD)}</span></div>${totalRepuestosPesos>0?`<div class="total-card"><span class="lbl">+ Repuestos</span><span class="amt num">$ ${formatPeso(totalRepuestosPesos)}</span></div>`:''}`
    ):(
      `${totalRepuestosPesos>0?`<div class="trow"><span class="trow-tag repuesto">Repuestos</span><span class="num">$ ${formatPeso(totalRepuestosPesos)}</span></div>`:''}${descMonto>0?`<div class="trow disc"><span>${presupuesto.descuento_concepto||'Descuento'}</span><span class="num">− $ ${formatPeso(descMonto)}</span></div>`:''}${mostrarTransferencia?`<div class="total-card"><span class="lbl">Transferencia</span><span class="amt num">$ ${formatPeso(Math.round(totalTransferencia))}</span></div><div class="total-card"><span class="lbl">Efectivo</span><span class="amt num">$ ${formatPeso(Math.round(totalEfectivo))}</span></div>`:`<div class="total-card"><span class="lbl">Efectivo</span><span class="amt num">$ ${formatPeso(Math.round(totalEfectivo))}</span></div>`}`
    )
    const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Presupuesto</title>${comprobanteFonts}<style>${comprobanteCSS}</style></head><body>${buildDocHeader('N° Presupuesto',presupuesto.numero,`Ficha ${numeroFicha} · ${fechaFmt}`)}<div class="fields" style="grid-template-columns:repeat(3,1fr)"><div class="field"><label>Cliente</label><span>${presupuesto.cliente||'—'}</span></div><div class="field"><label>Vehículo</label><span>${presupuesto.vehiculo||'—'}</span></div><div class="field"><label>Patente</label><span>${patente}</span></div></div><div class="section-lbl">Detalle</div><table><thead><tr><th>Descripción</th><th class="num-col" style="width:140px">Precio unitario</th><th class="num-col" style="width:140px">Total</th></tr></thead><tbody>${filas}${filaDescuento}</tbody></table><div class="foot"><div class="notes">${notasHTML?`<div class="section-lbl" style="margin-top:0">Notas</div><ul>${notasHTML}</ul>`:''}<div class="validity">Presupuesto válido por 20 días corridos desde la fecha de emisión.</div></div><div class="totals">${totalesHTML}</div></div><div class="signoff"><div class="sigbox"><div class="cap">Conforme</div><div class="who">${presupuesto.cliente||'Cliente'}</div></div><div class="sigbox"><div class="cap">Recibe</div><div class="who">Di Fiore Performance</div></div></div><div class="footer">${footerIconsHTML}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`
    abrirVentana(html)
    const eraNuevo=!editandoPresupuesto
    const id=await guardarPresupuestoDB()
    if(id){
      await cargarPresupuestos()
      if(eraNuevo){
        const nuevoNum=await incrementarNumeracion('presupuesto')
        setPresupuesto({numero:formatNumeroDoc(nuevoNum),fecha:new Date().toISOString().split('T')[0],cliente:'',vehiculo:'',trabajo_id:'',items:[{descripcion:'',precio_unitario:'',total:'',es_mano_obra:false}],notas:'',moneda_mano_obra:'ARS',descuento_concepto:'Descuento por diagnóstico',descuento_monto:'',aplicar_descuento:false,mostrar_transferencia:false,transferencia_repuestos:true,transferencia_mano_obra:false})
        setPresupuestoActivo(null)
        setEditandoPresupuesto(false)
      } else {
        setPresupuestoActivo({...presupuesto,id})
      }
    }
  }

  async function imprimirRecibo(){
    const esUSD=recibo.moneda==='USD'
    const montoNum=parseFloat(parseNum(recibo.monto.toString()))||0
    const numeroFicha=trabajos.find(t=>t.id===recibo.trabajo_id)?.vehiculos?.clientes?.numero_ficha||'—'
    const fechaFmt=new Date(recibo.fecha+'T12:00:00').toLocaleDateString('es-AR')
    const reciboExtraCSS=`
.recibo-wm{position:fixed;inset:0;z-index:-1;background:url('${LOGO_URL}') no-repeat center 55%/440px auto;opacity:.05;pointer-events:none}
body{max-width:860px;padding:60px 56px}
.brandblock img{height:66px}
.sello{width:92px;height:92px}
.folio{padding:16px 26px;min-width:190px}
.folio .lbl{font-size:11px}
.folio .numero{font-size:26px}
.folio .fecha{font-size:11.5px}
.fields{margin-top:34px;gap:16px}
.field{padding:16px 18px}
.field label{font-size:10.5px}
.field span{font-size:17px}
.total-card{padding:28px 32px}
.total-card .lbl{font-size:13px}
.total-card .amt{font-size:38px}
.content-box{padding:22px 24px;margin-top:22px}
.content-box label{font-size:10.5px}
.content-box p{font-size:16px;line-height:1.7}
.closing{margin-top:40px;font-size:13px}
.signoff{margin-top:56px;gap:40px}
.sigbox{width:260px}
.sigbox .cap{font-size:10.5px}
.sigbox .who{font-size:13px}
.footer{margin-top:30px;font-size:11px;gap:20px}
@media print{body{padding:40px 36px}}
`
    const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Recibo</title>${comprobanteFonts}<style>${comprobanteCSS}${reciboExtraCSS}</style></head><body><div class="recibo-wm"></div>${buildDocHeader('N° Recibo',recibo.numero,`Ficha ${numeroFicha} · ${fechaFmt}`)}<div class="fields"><div class="field"><label>Cliente</label><span>${recibo.cliente||'—'}</span></div><div class="field"><label>Vehículo</label><span>${recibo.vehiculo||'—'}</span></div><div class="field"><label>Patente</label><span>${recibo.patente||'—'}</span></div><div class="field"><label>Forma de pago</label><span>${recibo.forma_pago}</span></div></div><div class="totals" style="margin-top:34px"><div class="total-card"><span class="lbl">Monto recibido</span><span class="amt num">${esUSD?'USS':'$'} ${montoNum?formatPeso(montoNum):'0'}</span></div></div><div class="content-box"><label>Concepto</label><p>${recibo.concepto||'—'}</p></div>${recibo.observaciones?`<div class="content-box"><label>Observaciones</label><p>${recibo.observaciones}</p></div>`:''}<div class="closing">¡Gracias por confiar en nosotros!</div><div class="signoff"><div class="sigbox"><div class="cap">Conforme</div><div class="who">${recibo.cliente||'Cliente'}</div></div><div class="sigbox"><div class="cap">Recibe</div><div class="who">Di Fiore Performance</div></div></div><div class="footer">${footerIconsHTML}</div><script>window.onload=()=>{window.print()}<\/script></body></html>`
    abrirVentana(html)
    const nuevo=await incrementarNumeracion('recibo')
    setRecibo(r=>({...r,numero:formatNumeroDoc(nuevo)}))
  }

  function abrirWsp(trabajo){const tel=trabajo.vehiculos?.clientes?.telefono?.replace(/\D/g,'');setMsgWsp(`Hola ${trabajo.vehiculos?.clientes?.nombre}! Te contactamos desde DiFiore Performance con novedades sobre tu ${trabajo.vehiculos?.marca_modelo} (${trabajo.vehiculos?.patente}).`);setModalWsp({trabajo,tel})}
  function enviarFotoWsp(trabajo,fotoUrl){
    let tel=trabajo?.vehiculos?.clientes?.telefono?.replace(/\D/g,'')
    if(!tel){avisar('Este cliente no tiene teléfono cargado.','error');return}
    if(!tel.startsWith('54'))tel='54'+tel
    const msg=`Hola ${trabajo.vehiculos?.clientes?.nombre||''}! Te compartimos una foto de tu ${trabajo.vehiculos?.marca_modelo||'vehículo'}:\n${fotoUrl}`
    window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`,'_blank')
  }
  function enviarWsp(){if(!modalWsp)return;const t=modalWsp.trabajo;let tel=modalWsp.tel||'';if(!tel.startsWith('54'))tel='54'+tel;const msg=msgWsp+`\n\n_Datos:_\n• Cliente: ${t.vehiculos?.clientes?.nombre||''}\n• Vehículo: ${t.vehiculos?.marca_modelo||''}\n• Patente: ${t.vehiculos?.patente||''}`;window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`,'_blank');setModalWsp(null)}

  async function registrarReingreso(){
    if(guardandoReingreso) return // ya se está guardando, ignorar clics extra
    setGuardandoReingreso(true)
    const trabajo=modalReingreso
    const fechaIngreso=formReingreso.fecha_ingreso_manual?datetimeLocalAFechaISO(formReingreso.fecha_ingreso_manual):new Date().toISOString()
    const{data:nt}=await supabase.from('trabajos').insert({vehiculo_id:trabajo.vehiculos?.id,motivo:formReingreso.motivo,estado:formReingreso.estado,mecanico:formReingreso.mecanico,taller:formReingreso.taller,llego_en_grua:formReingreso.llego_en_grua,tiene_seguro:trabajo.tiene_seguro,fecha_ingreso:fechaIngreso}).select('*, vehiculos(*, clientes(*))').single()
    if(nt){await agregarHistorial(nt.id,'reingreso',`Reingreso al taller ${formReingreso.taller}. Motivo: ${formReingreso.motivo}`,fechaIngreso);await agregarHistorial(nt.id,'estado',`Historial anterior conservado (trabajo N° ${trabajo.id.slice(0,8)}).`)}
    setModalReingreso(null)
    setFormReingreso({motivo:'',mecanico:'',taller:'Malvinas 2084',estado:'Diagnóstico',llego_en_grua:false,fecha_ingreso_manual:''})
    await cargarTrabajos()
    setVerEntregados(false)
    setGuardandoReingreso(false)
  }

  async function guardarCliente(e){
    e.preventDefault()
    if(guardandoCliente) return
    setGuardandoCliente(true)
    const nuevoNumFicha=await incrementarNumeracion('cliente')
    const{data:cliente,error:errC}=await supabase.from('clientes').insert({nombre:form.nombre,telefono:form.telefono,email:form.email,numero_ficha:formatNumeroFicha(nuevoNumFicha)}).select().single()
    if(errC){setMensaje('Error al guardar cliente');setGuardandoCliente(false);return}
    setClientes(prev=>[cliente,...prev])
    const{data:vehiculo,error:errV}=await supabase.from('vehiculos').insert({cliente_id:cliente.id,marca_modelo:form.marca_modelo,patente:form.patente,anio:form.anio,kilometraje:form.kilometraje,color:form.color}).select().single()
    if(errV){setMensaje('Error al guardar vehículo');setGuardandoCliente(false);return}
    const fechaIngreso=form.fecha_ingreso_manual?datetimeLocalAFechaISO(form.fecha_ingreso_manual):new Date().toISOString()
    const{data:trabajo}=await supabase.from('trabajos').insert({vehiculo_id:vehiculo.id,motivo:form.motivo,estado:form.estado,mecanico:form.mecanico,taller:form.taller,llego_en_grua:form.llego_en_grua,tiene_seguro:form.tiene_seguro,fecha_ingreso:fechaIngreso}).select('*, vehiculos(*, clientes(*))').single()
    if(fotoNuevo.length>0&&trabajo)for(const f of fotoNuevo){const url=await subirFotoStorage(f,trabajo.id);if(url)await supabase.from('fotos').insert({trabajo_id:trabajo.id,url})}
    await agregarHistorial(trabajo.id,'ingreso',`Ingresó al taller ${form.taller} ${form.llego_en_grua?'(en grúa)':'(andando)'}. Seguro: ${form.tiene_seguro?'Sí':'No'}. Motivo: ${form.motivo}`,fechaIngreso)
    setForm({nombre:'',telefono:'',email:'',marca_modelo:'',patente:'',anio:'',kilometraje:'',color:'',motivo:'',estado:'Diagnóstico',mecanico:'',taller:'Malvinas 2084',llego_en_grua:false,tiene_seguro:false,fecha_ingreso_manual:''})
    setFotoNuevo([])
    await cargarTrabajos()
    if(trabajo?.vehiculos?.clientes?.telefono){
      const tel=trabajo.vehiculos.clientes.telefono.replace(/\D/g,'')
      setModalWsp({trabajo,tel})
      setMsgWsp(`Hola ${trabajo.vehiculos.clientes.nombre}! Te contactamos desde DiFiore Performance. Tu ${trabajo.vehiculos.marca_modelo} (${trabajo.vehiculos.patente}) ingresó al taller.`)
    } else setSeccion('clientes')
    setGuardandoCliente(false)
  }

  function horasEnTallerModal(){
    if(!modalSalida)return 0
    const fechaSalida=fechaSalidaManual?datetimeLocalAFechaISO(fechaSalidaManual):new Date().toISOString()
    return Math.max(0,(new Date(fechaSalida)-new Date(modalSalida.fecha_ingreso))/(1000*60*60))
  }

  async function registrarSalida(){
    if(guardandoSalida) return
    setGuardandoSalida(true)
    const fechaSalida=fechaSalidaManual?datetimeLocalAFechaISO(fechaSalidaManual):new Date().toISOString()
    await supabase.from('trabajos').update({estado:'Salio',fecha_salida:fechaSalida,observacion_final:observacionFinal}).eq('id',modalSalida.id)
    await agregarHistorial(modalSalida.id,'salida',`Vehículo retirado. ${observacionFinal?'Obs: '+observacionFinal:''}`,fechaSalida)
    const tActualizado={...modalSalida,estado:'Salio',fecha_salida:fechaSalida,observacion_final:observacionFinal}
    setModalSalida(null);setObservacionFinal('');setFechaSalidaManual('')
    if(clienteDetalle?.id===tActualizado.id){setSeccion('clientes');setClienteDetalle(null)}
    await cargarTrabajos()
    setGuardandoSalida(false)
    if(observacionFinal){
      pedirConfirmacion('¿Querés imprimir la orden con las observaciones finales?', ()=>imprimirOrdenConObservaciones(tActualizado,observacionFinal))
    }
  }

  // borrado suave: no elimina nada, solo marca el trabajo como borrado para poder recuperarlo desde la papelera
  async function borrarCliente(trabajo){
    pedirConfirmacion(`¿Borrar a ${trabajo.vehiculos?.clientes?.nombre}? Podés recuperarlo después desde la papelera.`, async()=>{
      await supabase.from('trabajos').update({borrado:true}).eq('id',trabajo.id)
      setSeccion('clientes');setClienteDetalle(null)
      await cargarTrabajos()
      avisar('Movido a la papelera','exito')
    })
  }

  async function restaurarCliente(trabajo){
    await supabase.from('trabajos').update({borrado:false}).eq('id',trabajo.id)
    await cargarTrabajos()
    avisar('Cliente restaurado','exito')
  }

  async function borrarClienteDefinitivo(trabajo){
    pedirConfirmacion(`Esto borra a ${trabajo.vehiculos?.clientes?.nombre} para siempre, sin poder recuperarlo. ¿Confirmás?`, async()=>{
      await supabase.from('historial').delete().eq('trabajo_id',trabajo.id)
      await supabase.from('actualizaciones').delete().eq('trabajo_id',trabajo.id)
      await supabase.from('repuestos').delete().eq('trabajo_id',trabajo.id)
      await supabase.from('fotos').delete().eq('trabajo_id',trabajo.id)
      await supabase.from('trabajos').delete().eq('id',trabajo.id)
      await supabase.from('vehiculos').delete().eq('id',trabajo.vehiculos?.id)
      await supabase.from('clientes').delete().eq('id',trabajo.vehiculos?.clientes?.id)
      setClientes(prev=>prev.filter(c=>c.id!==trabajo.vehiculos?.clientes?.id))
      await cargarTrabajos()
      avisar('Borrado definitivamente','exito')
    })
  }

  async function guardarEdicion(){
    if(guardandoEdicion) return
    setGuardandoEdicion(true)
    const ant=formEditar.taller_anterior,nvo=formEditar.taller
    const nuevaFechaIngreso=formEditar.fecha_ingreso?datetimeLocalAFechaISO(formEditar.fecha_ingreso):null
    await supabase.from('clientes').update({nombre:formEditar.nombre,telefono:formEditar.telefono,email:formEditar.email}).eq('id',formEditar.cliente_id)
    await supabase.from('vehiculos').update({marca_modelo:formEditar.marca_modelo,patente:formEditar.patente,anio:formEditar.anio,kilometraje:formEditar.kilometraje,color:formEditar.color}).eq('id',formEditar.vehiculo_id)
    const datosTrabajo={motivo:formEditar.motivo,estado:formEditar.estado,mecanico:formEditar.mecanico,taller:formEditar.taller,llego_en_grua:formEditar.llego_en_grua,tiene_seguro:formEditar.tiene_seguro}
    if(nuevaFechaIngreso)datosTrabajo.fecha_ingreso=nuevaFechaIngreso
    await supabase.from('trabajos').update(datosTrabajo).eq('id',formEditar.trabajo_id)
    if(nuevaFechaIngreso){
      // sincronizar el registro de ingreso/reingreso del historial con la nueva fecha
      const{data:historialIngreso}=await supabase.from('historial').select('id').eq('trabajo_id',formEditar.trabajo_id).in('tipo',['ingreso','reingreso']).limit(1).single()
      if(historialIngreso)await supabase.from('historial').update({fecha:nuevaFechaIngreso}).eq('id',historialIngreso.id)
    }
    if(ant!==nvo)await agregarHistorial(formEditar.trabajo_id,'movimiento',`Movido de ${ant} a ${nvo}`)
    setModalEditar(null)
    const trabajosActualizados=await cargarTrabajos()
    if(clienteDetalle){
      cargarHistorial(formEditar.vehiculo_id)
      const actualizado=trabajosActualizados.find(t=>t.id===formEditar.trabajo_id)
      if(actualizado)setClienteDetalle(actualizado)
    }
    setGuardandoEdicion(false)
  }

  async function guardarActualizacion(){
    if(guardandoActualizacion) return
    setGuardandoActualizacion(true)
    const t=modalActualizar
    let desc=formActualizar.descripcion,tipo=formActualizar.tipo
    if(tipo==='taller'){await supabase.from('trabajos').update({taller:formActualizar.taller_nuevo}).eq('id',t.id);desc=`Movido a ${formActualizar.taller_nuevo}. ${desc}`;tipo='movimiento'}
    else if(tipo==='prueba')desc=`En prueba. ${desc}`
    else if(tipo==='motor')desc=`Arreglo de motor. ${desc}`
    else if(tipo==='terceros')desc=`Esperando a terceros. ${desc}`
    else if(tipo==='repuestos')desc=`Esperando repuestos. ${desc}`
    else if(tipo==='aprobacion')desc=`Esperando aprobación del cliente. ${desc}`
    else if(tipo==='elevador')desc=`Esperando mecánico/elevador. ${desc}`
    else if(tipo==='diagnostico')desc=`Diagnóstico iniciado. ${desc}`
    else if(tipo==='service')desc=`Service iniciado. ${desc}`
    else if(tipo==='diagnostico_fin')desc=`Diagnóstico finalizado. ${desc}`
    else if(tipo==='cliente_aprobo')desc=`Cliente aprobó el presupuesto. ${desc}`
    else if(tipo==='cliente_pago')desc=`Cliente pagó los repuestos. ${desc}`
    else if(tipo==='oficina_salio')desc=`Salieron a comprar repuestos. ${desc}`
    else if(tipo==='repuestos_llegaron')desc=`Repuestos en el taller. ${desc}`
    else if(tipo==='reparacion')desc=`Reparación iniciada. ${desc}`
    else if(tipo==='repuesto_no_pactado')desc=`Repuesto no pactado necesario. ${desc}`
    else if(tipo==='mecanico_pide_repuestos')desc=`El mecánico pidió repuestos. ${desc}`
    else if(tipo==='esperando_retiro')desc=`Terminado, esperando que el cliente lo retire. ${desc}`
    else if(tipo==='trabajo_iniciado')desc=`Trabajo reiniciado. ${desc}`
    const fechaEvento=formActualizar.fecha_manual?datetimeLocalAFechaISO(formActualizar.fecha_manual):new Date().toISOString()
    const{error}=await supabase.from('actualizaciones').insert({trabajo_id:t.id,tipo,descripcion:desc,mecanico:formActualizar.mecanico||null,fecha:fechaEvento})
    if(error){avisar('No se pudo registrar: '+error.message,'error');setGuardandoActualizacion(false);return}
    setModalActualizar(null)
    setFormActualizar({tipo:'estado',descripcion:'',taller_nuevo:'Malvinas 3906',mecanico:'',fecha_manual:''})
    await cargarTrabajos()
    await cargarActualizacionesGlobal()
    if(clienteDetalle?.id===t.id){await cargarHistorial(t.vehiculos?.id);await cargarRepuestos(t.id)}
    avisar('Actualización registrada','exito')
    setGuardandoActualizacion(false)
  }

  function abrirEditarFechaHistorial(item){
    setNuevaFechaHistorial(fechaISOAInputLocal(item.fecha))
    setNuevoMecanicoHistorial(item.mecanico||'')
    setModalEditarFecha(item)
  }

  async function guardarFechaHistorial(){
    if(guardandoFechaHistorial)return
    if(!nuevaFechaHistorial){avisar('Elegí una fecha y hora','error');return}
    setGuardandoFechaHistorial(true)
    const{error}=await supabase.from('actualizaciones').update({fecha:datetimeLocalAFechaISO(nuevaFechaHistorial),mecanico:nuevoMecanicoHistorial||null}).eq('id',modalEditarFecha.id)
    if(error){avisar('No se pudo guardar: '+error.message,'error');setGuardandoFechaHistorial(false);return}
    setModalEditarFecha(null)
    await cargarActualizacionesGlobal()
    if(clienteDetalle?.vehiculos?.id)await cargarHistorial(clienteDetalle.vehiculos.id)
    setGuardandoFechaHistorial(false)
  }

  async function borrarActualizacion(item){
    pedirConfirmacion('¿Borrar esta actualización del historial?', async()=>{
      const{error}=await supabase.from('actualizaciones').delete().eq('id',item.id)
      if(error){avisar('No se pudo borrar: '+error.message,'error');return}
      await cargarActualizacionesGlobal()
      if(clienteDetalle?.vehiculos?.id)await cargarHistorial(clienteDetalle.vehiculos.id)
      avisar('Actualización borrada','exito')
    })
  }

  async function guardarRepuesto(){
    if(guardandoRepuesto) return
    setGuardandoRepuesto(true)
    const id=modalRepuesto.id
    await supabase.from('repuestos').insert({trabajo_id:id,nombre:formRepuesto.nombre,valor:parseFloat(parseNum(formRepuesto.valor.toString()))||0,lugar:formRepuesto.lugar,fecha:formRepuesto.fecha})
    setModalRepuesto(null)
    setFormRepuesto({nombre:'',valor:'',lugar:'',fecha:new Date().toISOString().split('T')[0]})
    await cargarRepuestos(id)
    setGuardandoRepuesto(false)
  }

  async function guardarEdicionRepuesto(){
    if(guardandoEdicionRepuesto) return
    setGuardandoEdicionRepuesto(true)
    await supabase.from('repuestos').update({nombre:formEditarRepuesto.nombre,valor:parseFloat(parseNum(formEditarRepuesto.valor.toString()))||0,lugar:formEditarRepuesto.lugar,fecha:formEditarRepuesto.fecha}).eq('id',formEditarRepuesto.id)
    setModalEditarRepuesto(null)
    await cargarRepuestos(clienteDetalle.id)
    setGuardandoEdicionRepuesto(false)
  }

  async function borrarRepuesto(r){
    pedirConfirmacion(`¿Borrar repuesto "${r.nombre}"?`, async()=>{
      await supabase.from('repuestos').delete().eq('id',r.id)
      await cargarRepuestos(clienteDetalle.id)
    })
  }
  async function subirFotosModal(e){const files=Array.from(e.target.files);if(!files.length||!modalFotos)return;setSubiendo(true);for(const f of files){const url=await subirFotoStorage(f,modalFotos.id);if(url)await supabase.from('fotos').insert({trabajo_id:modalFotos.id,url})}await cargarFotosModal(modalFotos.vehiculos?.id);setSubiendo(false);e.target.value=''}
  async function borrarFotoModal(f){await supabase.from('fotos').delete().eq('id',f.id);await cargarFotosModal(modalFotos.vehiculos?.id)}
  async function subirFoto(e){const files=Array.from(e.target.files);if(!files.length||!clienteDetalle)return;setSubiendo(true);for(const f of files){const url=await subirFotoStorage(f,clienteDetalle.id);if(url)await supabase.from('fotos').insert({trabajo_id:clienteDetalle.id,url})}await cargarFotos(clienteDetalle.id);setSubiendo(false);e.target.value=''}
  async function borrarFoto(f){await supabase.from('fotos').delete().eq('id',f.id);await cargarFotos(clienteDetalle.id)}
  function verDetalle(t){setClienteDetalle(t);setCodigosInput(t.codigos_error||'');setSeccion('detalle');setSidebarOpen(false);cargarFotos(t.id);cargarFotosAnteriores(t.vehiculos?.id,t.id);cargarHistorial(t.vehiculos?.id);cargarRepuestos(t.id);cargarPresupuestosVehiculo(t.vehiculos?.id);cargarChecklistsVehiculo(t.vehiculos?.id);cargarNotasDiarias(t.id)}
  function abrirEditar(t){
    setFormEditar({trabajo_id:t.id,cliente_id:t.vehiculos?.clientes?.id,vehiculo_id:t.vehiculos?.id,nombre:t.vehiculos?.clientes?.nombre,telefono:t.vehiculos?.clientes?.telefono,email:t.vehiculos?.clientes?.email,marca_modelo:t.vehiculos?.marca_modelo,patente:t.vehiculos?.patente,anio:t.vehiculos?.anio,kilometraje:t.vehiculos?.kilometraje,color:t.vehiculos?.color,motivo:t.motivo,estado:t.estado,mecanico:t.mecanico,taller:t.taller,taller_anterior:t.taller,llego_en_grua:t.llego_en_grua||false,tiene_seguro:t.tiene_seguro||false,fecha_ingreso:fechaISOAInputLocal(t.fecha_ingreso)})
    setModalEditar(true)
  }
  function badgeClass(e){if(e==='Listo')return styles.badgeGreen;if(e==='En proceso')return styles.badgeAmber;if(e==='En espera')return styles.badgeBlue;if(e==='Desarmando')return styles.badgeRed;if(e==='Salio')return styles.badgeGray;return styles.badgeGray}
  function generarInforme(){const[anio,mes]=mesInforme.split('-').map(Number);const inicio=new Date(anio,mes-1,1),fin=new Date(anio,mes,0,23,59,59);const ingresados=trabajos.filter(t=>{const d=new Date(t.fecha_ingreso);return d>=inicio&&d<=fin}).sort((a,b)=>new Date(b.fecha_ingreso)-new Date(a.fecha_ingreso));const salidos=trabajos.filter(t=>{if(!t.fecha_salida)return false;const d=new Date(t.fecha_salida);return d>=inicio&&d<=fin}).sort((a,b)=>new Date(b.fecha_salida)-new Date(a.fecha_salida));const mc={};ingresados.forEach(t=>{const m=getMarca(t.vehiculos?.marca_modelo);mc[m]=(mc[m]||0)+1});const marcaTop=Object.entries(mc).sort((a,b)=>b[1]-a[1])[0];const nombreMes=new Date(anio,mes-1,1).toLocaleDateString('es-AR',{month:'long',year:'numeric'});return{ingresados,salidos,marcaTop,marcasCount:mc,nombreMes}}
  function exportarInformeExcel(){
    const{ingresados,salidos,marcasCount,nombreMes}=generarInforme()
    const hojaIngresados=XLSX.utils.json_to_sheet(ingresados.map(t=>({
      Vehiculo:t.vehiculos?.marca_modelo||'',Cliente:t.vehiculos?.clientes?.nombre||'',Patente:t.vehiculos?.patente||'',
      Taller:t.taller||'',Ingreso:new Date(t.fecha_ingreso).toLocaleDateString('es-AR')
    })))
    const hojaEntregados=XLSX.utils.json_to_sheet(salidos.map(t=>({
      Vehiculo:t.vehiculos?.marca_modelo||'',Cliente:t.vehiculos?.clientes?.nombre||'',Patente:t.vehiculos?.patente||'',
      Taller:t.taller||'',Entrega:t.fecha_salida?new Date(t.fecha_salida).toLocaleDateString('es-AR'):''
    })))
    const hojaMarcas=XLSX.utils.json_to_sheet(Object.entries(marcasCount).sort((a,b)=>b[1]-a[1]).map(([marca,cantidad])=>({Marca:marca,Cantidad:cantidad})))
    const libro=XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(libro,hojaIngresados,'Ingresados')
    XLSX.utils.book_append_sheet(libro,hojaEntregados,'Entregados')
    XLSX.utils.book_append_sheet(libro,hojaMarcas,'Marcas')
    XLSX.writeFile(libro,`informe-difiore-${nombreMes.replace(' ','-')}.xlsx`)
  }

  function exportarInformeTallerExcel(){
    const hoy=new Date()
    const hoja=XLSX.utils.json_to_sheet(trabajosActivos.map(t=>({
      Vehiculo:t.vehiculos?.marca_modelo||'',Patente:t.vehiculos?.patente||'',Color:t.vehiculos?.color||'',
      Anio:t.vehiculos?.anio||'',Km:t.vehiculos?.kilometraje||'',
      Cliente:t.vehiculos?.clientes?.nombre||'',Telefono:t.vehiculos?.clientes?.telefono||'',
      Estado:t.estado||'',Taller:t.taller||'',Mecanico:t.mecanico||'',
      Motivo:t.motivo||'',
      Ingreso:t.fecha_ingreso?new Date(t.fecha_ingreso).toLocaleDateString('es-AR'):'',
      'Dias en el taller':t.fecha_ingreso?Math.floor((hoy-new Date(t.fecha_ingreso))/86400000):'',
      'Llego en grua':t.llego_en_grua?'Sí':'No','Tiene seguro':t.tiene_seguro?'Sí':'No',
      Observaciones:notasInformeTaller[t.id]?.obs||'',Prioridad:notasInformeTaller[t.id]?.prioridad||''
    })))
    hoja['!cols']=[{wch:18},{wch:12},{wch:12},{wch:8},{wch:10},{wch:20},{wch:14},{wch:14},{wch:18},{wch:14},{wch:30},{wch:12},{wch:14},{wch:12},{wch:12},{wch:30},{wch:12}]
    const libro=XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(libro,hoja,'En el taller')
    XLSX.writeFile(libro,`vehiculos-en-el-taller-${new Date().toISOString().slice(0,10)}.xlsx`)
  }
  function imprimirInformeTaller(){
    const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Vehículos en el taller</title><style>*{box-sizing:border-box;margin:0;padding:0;}body{font-family:Arial,sans-serif;font-size:12px;color:#000;padding:30px;max-width:750px;margin:0 auto;}.header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;border-bottom:3px solid #1a56db;padding-bottom:16px;}.header-logo img{width:180px;}table{width:100%;border-collapse:collapse;}thead th{background:#f0f0f0;padding:8px 10px;text-align:left;font-size:10px;font-weight:700;border-bottom:2px solid #ccc;}tbody td{padding:8px 10px;border-bottom:1px solid #eee;font-size:11px;}tbody tr:nth-child(even){background:#f9f9f9;}.bottom{margin-top:24px;border-top:2px solid #1a56db;padding-top:10px;text-align:center;font-size:10px;color:#1a56db;font-weight:600;}@media print{body{padding:15px;}@page{margin:0.5cm;}}</style></head><body><div class="header"><div class="header-logo"><img src="${LOGO_URL}" alt="DiFiore"/></div><div style="text-align:right"><h1 style="font-size:22px;font-weight:900;color:#1a56db;margin-bottom:4px">VEHÍCULOS EN EL TALLER</h1><p style="font-size:11px;color:#555">Generado: ${new Date().toLocaleDateString('es-AR')}</p></div></div><table><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Estado</th><th>Taller</th><th>Observaciones</th><th>Prioridad</th></tr></thead><tbody>${trabajosActivos.map((t,i)=>`<tr><td>${i+1}</td><td>${t.vehiculos?.marca_modelo||'—'}</td><td>${t.vehiculos?.clientes?.nombre||'—'}</td><td>${t.vehiculos?.patente||'—'}</td><td>${t.estado||'—'}</td><td>${t.taller||'—'}</td><td>${notasInformeTaller[t.id]?.obs||''}</td><td>${notasInformeTaller[t.id]?.prioridad||''}</td></tr>`).join('')}${trabajosActivos.length===0?'<tr><td colspan="8" style="text-align:center;color:#999;padding:16px">No hay vehículos en el taller</td></tr>':''}</tbody></table><div class="bottom">Di Fiore Performance — Malvinas 2084, Mar del Plata 7600</div><script>window.onload=()=>{window.print()}<\/script></body></html>`
    abrirVentana(html)
  }

  function imprimirInforme(){const{ingresados,salidos,marcaTop,marcasCount,nombreMes}=generarInforme();const html=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Informe Mensual</title><style>*{box-sizing:border-box;margin:0;padding:0;}body{font-family:Arial,sans-serif;font-size:12px;color:#000;padding:30px;max-width:750px;margin:0 auto;}.header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;border-bottom:3px solid #1a56db;padding-bottom:16px;}.header-logo img{width:180px;}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px;}.stat-box{border:2px solid #1a56db;border-radius:10px;padding:16px;text-align:center;}.stat-box .num{font-size:36px;font-weight:900;color:#1a56db;}.stat-box .lbl{font-size:10px;color:#555;text-transform:uppercase;letter-spacing:.5px;margin-top:4px;}.section{margin-bottom:20px;}.section-title{background:#222;color:#fff;font-weight:bold;font-size:11px;padding:6px 12px;margin-bottom:8px;letter-spacing:1px;}table{width:100%;border-collapse:collapse;}thead th{background:#f0f0f0;padding:8px 10px;text-align:left;font-size:10px;font-weight:700;border-bottom:2px solid #ccc;}tbody td{padding:8px 10px;border-bottom:1px solid #eee;font-size:11px;}tbody tr:nth-child(even){background:#f9f9f9;}.marcas{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}.marca-item{border:1px solid #e0e0e0;border-radius:6px;padding:10px;display:flex;justify-content:space-between;align-items:center;}.bottom{margin-top:24px;border-top:2px solid #1a56db;padding-top:10px;text-align:center;font-size:10px;color:#1a56db;font-weight:600;}@media print{body{padding:15px;}@page{margin:0.5cm;}}</style></head><body><div class="header"><div class="header-logo"><img src="${LOGO_URL}" alt="DiFiore"/></div><div style="text-align:right"><h1 style="font-size:22px;font-weight:900;color:#1a56db;margin-bottom:4px">INFORME MENSUAL</h1><p style="font-size:14px;font-weight:700;color:#333;margin-bottom:4px">${nombreMes.toUpperCase()}</p><p style="font-size:11px;color:#555">Generado: ${new Date().toLocaleDateString('es-AR')}</p></div></div><div class="stats"><div class="stat-box"><div class="num">${ingresados.length}</div><div class="lbl">Vehículos ingresados</div></div><div class="stat-box"><div class="num">${salidos.length}</div><div class="lbl">Vehículos entregados</div></div><div class="stat-box" style="border-color:#16A34A"><div class="num" style="color:#16A34A;font-size:24px">${marcaTop?marcaTop[0]:'—'}</div><div class="lbl">Marca más frecuente${marcaTop?` (${marcaTop[1]})`:''}</div></div></div><div class="section"><div class="section-title">VEHÍCULOS INGRESADOS (${ingresados.length})</div><table><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Taller</th><th>Ingreso</th></tr></thead><tbody>${ingresados.map((t,i)=>`<tr><td>${i+1}</td><td>${t.vehiculos?.marca_modelo||'—'}</td><td>${t.vehiculos?.clientes?.nombre||'—'}</td><td>${t.vehiculos?.patente||'—'}</td><td>${t.taller||'—'}</td><td>${new Date(t.fecha_ingreso).toLocaleDateString('es-AR')}</td></tr>`).join('')}${ingresados.length===0?'<tr><td colspan="6" style="text-align:center;color:#999;padding:16px">Sin ingresos este mes</td></tr>':''}</tbody></table></div><div class="section"><div class="section-title">VEHÍCULOS ENTREGADOS (${salidos.length})</div><table><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Taller</th><th>Entrega</th></tr></thead><tbody>${salidos.map((t,i)=>`<tr><td>${i+1}</td><td>${t.vehiculos?.marca_modelo||'—'}</td><td>${t.vehiculos?.clientes?.nombre||'—'}</td><td>${t.vehiculos?.patente||'—'}</td><td>${t.taller||'—'}</td><td>${new Date(t.fecha_salida).toLocaleDateString('es-AR')}</td></tr>`).join('')}${salidos.length===0?'<tr><td colspan="6" style="text-align:center;color:#999;padding:16px">Sin entregas este mes</td></tr>':''}</tbody></table></div><div class="section"><div class="section-title">MARCAS ATENDIDAS</div><div class="marcas">${Object.entries(marcasCount).sort((a,b)=>b[1]-a[1]).map(([m,n])=>`<div class="marca-item"><span style="font-size:13px;color:#555">${m}</span><b style="font-size:18px;color:#1a56db">${n}</b></div>`).join('')}</div></div><div class="bottom">Di Fiore Performance — Malvinas 2084, Mar del Plata 7600</div><script>window.onload=()=>{window.print()}<\/script></body></html>`;abrirVentana(html)}

  const trabajosVivos=useMemo(()=>trabajos.filter(t=>!t.borrado),[trabajos])
  const trabajosBorrados=useMemo(()=>trabajos.filter(t=>t.borrado).sort((a,b)=>new Date(b.fecha_ingreso)-new Date(a.fecha_ingreso)),[trabajos])
  const trabajosActivos=useMemo(()=>trabajosVivos.filter(t=>t.estado!=='Salio'),[trabajosVivos])
  const trabajosEntregados=useMemo(()=>trabajosVivos.filter(t=>t.estado==='Salio').sort((a,b)=>new Date(b.fecha_salida||b.fecha_ingreso)-new Date(a.fecha_salida||a.fecha_ingreso)),[trabajosVivos])
  const conteoMarcas=useMemo(()=>trabajosActivos.reduce((acc,t)=>{const m=getMarca(t.vehiculos?.marca_modelo);acc[m]=(acc[m]||0)+1;return acc},{}),[trabajosActivos])
  const trabajosFiltrados=useMemo(()=>trabajosVivos.filter(t=>t.estado!=='Salio').filter(t=>{const q=busqueda.toLowerCase();return t.vehiculos?.clientes?.nombre?.toLowerCase().includes(q)||t.vehiculos?.patente?.toLowerCase().includes(q)||t.vehiculos?.marca_modelo?.toLowerCase().includes(q)}).sort((a,b)=>new Date(b.fecha_ingreso)-new Date(a.fecha_ingreso)),[trabajosVivos,busqueda])
  const trabajosEntregadosFiltrados=useMemo(()=>trabajosEntregados.filter(t=>{const q=busquedaEntregados.toLowerCase();return t.vehiculos?.clientes?.nombre?.toLowerCase().includes(q)||t.vehiculos?.patente?.toLowerCase().includes(q)||t.vehiculos?.marca_modelo?.toLowerCase().includes(q)}),[trabajosEntregados,busquedaEntregados])
  const entregadosAgrupados=useMemo(()=>agruparPorClave(trabajosEntregadosFiltrados, t=>t.vehiculos?.id||t.vehiculos?.patente||t.id),[trabajosEntregadosFiltrados])
  function bloquesOrdenados(bloques){return [...(bloques||[])].sort((a,b)=>(b.desde||'').localeCompare(a.desde||''))}
  const apuntesOrdenados=useMemo(()=>{
    const horaInicio=a=>bloquesOrdenados(a.bloques)[0]?.desde||''
    return [...apuntesMecanico].sort((a,b)=>a.fecha!==b.fecha?(a.fecha<b.fecha?1:-1):horaInicio(b).localeCompare(horaInicio(a)))
  },[apuntesMecanico])
  function filaEntregado(t,i,dim){
    return (
      <tr key={t.id} style={dim?{opacity:.75,background:'#171B25'}:undefined}>
        <td style={{color:'#6B7488'}}>{dim?'':i+1}</td>
        <td onClick={()=>verDetalle(t)} style={{cursor:'pointer'}}><b>{t.vehiculos?.marca_modelo}</b></td>
        <td onClick={()=>verDetalle(t)} style={{cursor:'pointer'}}>{t.vehiculos?.clientes?.nombre}</td>
        <td onClick={()=>verDetalle(t)} style={{cursor:'pointer'}}>{t.vehiculos?.patente}</td>
        <td onClick={()=>verDetalle(t)} style={{cursor:'pointer'}}>{t.taller}</td>
        <td onClick={()=>verDetalle(t)} style={{fontSize:'12px',color:'#9AA3B8',cursor:'pointer'}}>{t.fecha_salida?new Date(t.fecha_salida).toLocaleDateString('es-AR'):'—'}</td>
        <td style={{display:'flex',gap:'5px',cursor:'default'}}>
          <button className={styles.btnPrimary} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>{setModalReingreso(t);setFormReingreso({motivo:'',mecanico:t.mecanico||'',taller:t.taller||'Malvinas 2084',estado:'Diagnóstico',llego_en_grua:false,fecha_ingreso_manual:''})}}>Reingreso</button>
          <button style={{fontSize:'11px',padding:'4px 8px',background:'rgba(46,204,113,.12)',color:'#2ECC71',border:'1px solid rgba(46,204,113,.4)',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>abrirWsp(t)}>WSP</button>
          <button className={styles.btnEdit} onClick={()=>abrirEditar(t)}>Editar</button>
          <button className={styles.btnDelete} onClick={()=>borrarCliente(t)}><TrashIcon/></button>
        </td>
      </tr>
    )
  }
  const totalFiltrados=trabajosFiltrados.length
  const stats={total:clientes.length,enTaller:trabajosActivos.length,listos:trabajosVivos.filter(t=>t.estado==='Listo').length,salidos:trabajosEntregados.length}
  const listaVistaStats={enTaller:trabajosVivos.filter(t=>t.estado!=='Salio').sort((a,b)=>new Date(b.fecha_ingreso)-new Date(a.fecha_ingreso)),listos:trabajosVivos.filter(t=>t.estado==='Listo').sort((a,b)=>new Date(b.fecha_ingreso)-new Date(a.fecha_ingreso)),salidos:trabajosEntregados}
  const titulosVistaStats={enTaller:'Autos en taller',listos:'Listos para entregar',salidos:'Vehículos entregados'}
  const tipoHistorial={ingreso:'🟢',salida:'🔴',movimiento:'🔵',reingreso:'🟡',estado:'⚪',prueba:'🟠',motor:'🔧',terceros:'⏳',repuestos:'📦',aprobacion:'✍️',elevador:'🅿️',diagnostico:'🔍',reparacion:'🛠️',diagnostico_fin:'✅',cliente_aprobo:'👍',cliente_pago:'💵',oficina_salio:'🚗',repuestos_llegaron:'📦',repuesto_no_pactado:'⚠️',mecanico_pide_repuestos:'🔧',trabajo_iniciado:'▶️',service:'🛢️',esperando_retiro:'🔑'}
  const trabajosTaller=tallerVista?trabajosVivos.filter(t=>t.taller===tallerVista&&t.estado!=='Salio').sort((a,b)=>new Date(b.fecha_ingreso)-new Date(a.fecha_ingreso)):[]
  const trabajosDeMarca=vistaMarca?trabajosActivos.filter(t=>getMarca(t.vehiculos?.marca_modelo)===vistaMarca).sort((a,b)=>new Date(b.fecha_ingreso)-new Date(a.fecha_ingreso)):[]
  const resultadosGlobales=useMemo(()=>{
    const q=busquedaGlobal.trim().toLowerCase()
    if(q.length<2)return{clientes:[],presupuestos:[],checklists:[]}
    const clientesRes=trabajosVivos.filter(t=>t.vehiculos?.clientes?.nombre?.toLowerCase().includes(q)||t.vehiculos?.patente?.toLowerCase().includes(q)||t.vehiculos?.marca_modelo?.toLowerCase().includes(q)).slice(0,6)
    const presupuestosRes=presupuestos.filter(p=>p.cliente?.toLowerCase().includes(q)||p.vehiculo?.toLowerCase().includes(q)||p.numero?.toLowerCase().includes(q)).slice(0,5)
    const checklistsRes=checklists.filter(c=>c.vehiculo?.toLowerCase().includes(q)||c.patente?.toLowerCase().includes(q)||c.mecanico?.toLowerCase().includes(q)).slice(0,5)
    return{clientes:clientesRes,presupuestos:presupuestosRes,checklists:checklistsRes}
  },[busquedaGlobal,trabajosVivos,presupuestos,checklists])
  const hayResultadosGlobales=resultadosGlobales.clientes.length>0||resultadosGlobales.presupuestos.length>0||resultadosGlobales.checklists.length>0
  const planPorMecanico=useMemo(()=>{
    const mapa={}
    planDiario.forEach(p=>{
      const m=p.mecanico||'Sin asignar'
      if(!mapa[m])mapa[m]=[]
      mapa[m].push(p)
    })
    return Object.entries(mapa).sort((a,b)=>a[0]==='Sin asignar'?1:b[0]==='Sin asignar'?-1:a[0].localeCompare(b[0]))
  },[planDiario])
  const reingresosPorVehiculo=useMemo(()=>{
    if(seccion!=='dashboard')return[]
    const mapa={}
    reingresosRaw.forEach(h=>{
      const t=trabajos.find(tr=>tr.id===h.trabajo_id)
      const vehId=t?.vehiculos?.id
      if(!vehId)return
      if(!mapa[vehId])mapa[vehId]={vehiculo:t.vehiculos,cantidad:0}
      mapa[vehId].cantidad++
    })
    return Object.values(mapa).sort((a,b)=>b.cantidad-a.cantidad)
  },[seccion,reingresosRaw,trabajos])

  const{totalEfectivo,totalTransferencia,totalManoObraUSD}=calcularTotalesPresupuesto()
  const mecanicos=empleados.filter(e=>e.rol==='mecanico')
  const hoy=new Date().toISOString().split('T')[0]
  const navLinks=[{color:'#E1306C',icon:<IgIcon/>,href:'https://www.instagram.com/di_fiore_mecanica/',label:'@di_fiore_mecanica'},{color:'#1877F2',icon:<FbIcon/>,href:'https://www.facebook.com/share/19VHZRovXq/?mibextid=wwXIfr',label:'di_fiore_mecanica'},{color:'#25D366',icon:<WaIcon/>,href:'tel:+542235299700',label:'223 529-9700'},{color:'#EA4335',icon:<MapIcon/>,href:'https://maps.google.com/maps?ftid=0x9584d9005992c969:0x872bb0a9e0f1a2f1',label:'Malvinas 2084, MdP'}]
  const usandoUSD=presupuesto.moneda_mano_obra==='USD'

  function renderCalendario() {
    const{primerDia,diasEnMes,anio,mes}=getDiasDelMes(mesCalendario)
    const celdas=[]
    for(let i=0;i<primerDia;i++) celdas.push(null)
    for(let d=1;d<=diasEnMes;d++) celdas.push(d)
    return(
      <div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'16px'}}>
          <button className={styles.btn} style={{padding:'8px 16px',fontSize:'16px'}} onClick={()=>setMesCalendario(new Date(anio,mes-1,1))}>‹</button>
          <span style={{fontWeight:'700',fontSize:'18px',color:'#EEF1F7'}}>{MESES[mes]} {anio}</span>
          <button className={styles.btn} style={{padding:'8px 16px',fontSize:'16px'}} onClick={()=>setMesCalendario(new Date(anio,mes+1,1))}>›</button>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'6px',marginBottom:'10px'}}>
          {DIAS_SEMANA.map(d=><div key={d} style={{textAlign:'center',fontSize:'12px',fontWeight:'700',color:'#9AA3B8',padding:'6px 0'}}>{d}</div>)}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'6px'}}>
          {celdas.map((dia,i)=>{
            if(!dia) return <div key={i}/>
            const f=fechaStr(anio,mes,dia)
            const tDia=turnosPorDia(f)
            const esHoy=f===hoy
            const completo=tDia.length>=MAX_TURNOS_POR_DIA
            const seleccionado=diaSeleccionado===f
            return(
              <div key={i} onClick={()=>abrirDia(f)} style={{minHeight:'72px',borderRadius:'10px',padding:'6px',cursor:'pointer',border:`2px solid ${seleccionado?'#2FA8FF':esHoy?'#F5B700':'#343B4B'}`,background:seleccionado?'rgba(47,168,255,.12)':esHoy?'rgba(245,183,0,.12)':completo?'rgba(255,77,79,.1)':'#1C2130',transition:'all .15s'}}>
                <div style={{textAlign:'center',fontSize:'14px',fontWeight:esHoy?'700':'600',color:esHoy?'#F5B700':completo?'#FF4D4F':'#EEF1F7',marginBottom:'4px'}}>{dia}</div>
                {tDia.length>0&&<div style={{display:'flex',flexDirection:'column',gap:'2px'}}>
                  {tDia.slice(0,3).map((t,j)=><div key={j} style={{fontSize:'10px',background:completo?'rgba(255,77,79,.18)':'rgba(47,168,255,.18)',color:completo?'#FF4D4F':'#2FA8FF',borderRadius:'4px',padding:'2px 4px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{t.nombre}</div>)}
                  {tDia.length>3&&<div style={{fontSize:'10px',color:'#9AA3B8',textAlign:'center'}}>+{tDia.length-3} más</div>}
                </div>}
                {tDia.length===0&&<div style={{fontSize:'10px',color:'#6B7488',textAlign:'center',marginTop:'6px'}}>libre</div>}
              </div>
            )
          })}
        </div>
      </div>
    )
  }
return (
    <div className={styles.app}>
      <button className={styles.menuBtn} onClick={()=>setSidebarOpen(!sidebarOpen)}>☰</button>
      {sidebarOpen&&<div className={styles.sidebarOverlay} onClick={()=>setSidebarOpen(false)}/>}
      {toast&&<div style={{position:'fixed',bottom:'24px',left:'50%',transform:'translateX(-50%)',background:toast.tipo==='error'?'#FF4D4F':toast.tipo==='exito'?'#2ECC71':'#171B25',color:toast.tipo==='exito'?'#0B0D12':'#fff',padding:'12px 22px',borderRadius:'8px',fontSize:'13px',fontWeight:'600',zIndex:9999,boxShadow:'0 4px 16px rgba(0,0,0,.25)'}}>{toast.mensaje}</div>}

      {modalWsp&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Enviar WhatsApp</div><div className={styles.modalSub}>{modalWsp.trabajo?.vehiculos?.clientes?.nombre} · {modalWsp.trabajo?.vehiculos?.clientes?.telefono}</div><div className={styles.formGroup} style={{marginTop:'1rem'}}><label>Mensaje</label><textarea value={msgWsp} onChange={e=>setMsgWsp(e.target.value)} style={{minHeight:'100px'}}/></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>{setModalWsp(null);setSeccion('clientes')}}>Cancelar</button><button className={styles.btnSuccess} onClick={enviarWsp}>Enviar WhatsApp</button></div></div></div>}

      {modalReingreso&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Registrar reingreso</div><div className={styles.modalSub}><b>{modalReingreso.vehiculos?.marca_modelo}</b> — {modalReingreso.vehiculos?.clientes?.nombre}</div><div style={{fontSize:'11px',color:'#2FA8FF',background:'rgba(47,168,255,.12)',padding:'8px 12px',borderRadius:'6px',marginTop:'8px'}}>El historial anterior del vehículo se conserva.</div><div style={{marginTop:'1rem',display:'flex',flexDirection:'column',gap:'10px'}}><div className={styles.formGroup}><label>Motivo</label><textarea value={formReingreso.motivo} onChange={e=>setFormReingreso({...formReingreso,motivo:e.target.value})} placeholder="Describí el problema..."/></div><div className={styles.formGrid}><div className={styles.formGroup}><label>Mecánico</label><input value={formReingreso.mecanico} onChange={e=>setFormReingreso({...formReingreso,mecanico:e.target.value})}/></div><div className={styles.formGroup}><label>Estado</label><select value={formReingreso.estado} onChange={e=>setFormReingreso({...formReingreso,estado:e.target.value})}><option>Diagnóstico</option><option>En proceso</option><option>En espera</option><option>Desarmando</option><option>Listo</option></select></div><div className={styles.formGroup}><label>Taller</label><select value={formReingreso.taller} onChange={e=>setFormReingreso({...formReingreso,taller:e.target.value})}><option>Malvinas 2084</option><option>Malvinas 3906</option></select></div><div className={styles.formGroup}><label>Llegó en</label><select value={formReingreso.llego_en_grua?'grua':'andando'} onChange={e=>setFormReingreso({...formReingreso,llego_en_grua:e.target.value==='grua'})}><option value="andando">Andando</option><option value="grua">En grúa</option></select></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Fecha de ingreso</label><input type="datetime-local" value={formReingreso.fecha_ingreso_manual} onChange={e=>setFormReingreso({...formReingreso,fecha_ingreso_manual:e.target.value})}/></div></div></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalReingreso(null)} disabled={guardandoReingreso}>Cancelar</button><button className={styles.btnPrimary} onClick={registrarReingreso} disabled={guardandoReingreso}>{guardandoReingreso?'Guardando...':'Registrar reingreso'}</button></div></div></div>}

      {modalSalida&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Registrar salida</div><div className={styles.modalSub}><b>{modalSalida.vehiculos?.marca_modelo}</b> — {modalSalida.vehiculos?.clientes?.nombre}</div><div className={styles.formGroup} style={{marginTop:'1rem'}}><label>Observación final</label><textarea value={observacionFinal} onChange={e=>setObservacionFinal(e.target.value)} placeholder="Trabajo realizado, recomendaciones, etc..."/></div><div className={styles.formGroup} style={{marginTop:'10px'}}><label>Fecha y hora de salida</label><input type="datetime-local" value={fechaSalidaManual} onChange={e=>setFechaSalidaManual(e.target.value)}/><div style={{fontSize:'11px',color:'#6B7488',marginTop:'4px'}}>Dejalo vacío para usar la hora actual ({formatFechaAR(new Date().toISOString(),true)}).</div></div><div style={{marginTop:'10px',padding:'10px 12px',background:'#1C2130',borderRadius:'8px',border:'1px solid #343B4B',fontSize:'13px',color:'#EEF1F7'}}>Total en el taller: <b>{formatHoras(horasEnTallerModal())}h</b></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>{setModalSalida(null);setFechaSalidaManual('')}}>Cancelar</button><button className={styles.btnDangerSolid} onClick={registrarSalida} disabled={guardandoSalida}>{guardandoSalida?'Guardando...':'Confirmar salida'}</button></div></div></div>}

      {modalEditar&&admin&&<div className={styles.modalOverlay}><div className={styles.modal} style={{width:'100%',maxWidth:'520px',maxHeight:'80vh',overflowY:'auto'}}><div className={styles.modalTitle}>Editar cliente</div><div style={{marginTop:'1rem'}}><div className={styles.cardTitle}>Datos del cliente</div><div className={styles.formGrid} style={{marginBottom:'1rem'}}><div className={styles.formGroup}><label>Nombre</label><input value={formEditar.nombre||''} onChange={e=>setFormEditar({...formEditar,nombre:e.target.value})}/></div><div className={styles.formGroup}><label>Teléfono</label><input value={formEditar.telefono||''} onChange={e=>setFormEditar({...formEditar,telefono:e.target.value})}/></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Email</label><input type="email" value={formEditar.email||''} onChange={e=>setFormEditar({...formEditar,email:e.target.value})}/></div></div><div className={styles.cardTitle}>Datos del vehículo</div><div className={styles.formGrid} style={{marginBottom:'1rem'}}><div className={styles.formGroup}><label>Modelo</label><input value={formEditar.marca_modelo||''} onChange={e=>setFormEditar({...formEditar,marca_modelo:e.target.value})}/></div><div className={styles.formGroup}><label>Patente</label><input value={formEditar.patente||''} {...patenteHandlers(formEditar.patente,v=>setFormEditar({...formEditar,patente:v}))} placeholder="AB 123 CD"/><div style={{fontSize:'11px',color:'#6B7488',marginTop:'4px'}}>No hace falta poner el espacio, se agrega solo</div></div><div className={styles.formGroup}><label>Año</label><input value={formEditar.anio||''} onChange={e=>setFormEditar({...formEditar,anio:e.target.value})}/></div><div className={styles.formGroup}><label>Km</label><input value={formEditar.kilometraje||''} onChange={e=>setFormEditar({...formEditar,kilometraje:e.target.value})}/></div><div className={styles.formGroup}><label>Color</label><input value={formEditar.color||''} onChange={e=>setFormEditar({...formEditar,color:e.target.value})}/></div><div className={styles.formGroup}><label>Llegó en grúa</label><select value={formEditar.llego_en_grua?'si':'no'} onChange={e=>setFormEditar({...formEditar,llego_en_grua:e.target.value==='si'})}><option value="no">No — Andando</option><option value="si">Sí — En grúa</option></select></div><div className={styles.formGroup}><label>Tiene seguro</label><select value={formEditar.tiene_seguro?'si':'no'} onChange={e=>setFormEditar({...formEditar,tiene_seguro:e.target.value==='si'})}><option value="no">No</option><option value="si">Sí</option></select></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Motivo</label><textarea value={formEditar.motivo||''} onChange={e=>setFormEditar({...formEditar,motivo:e.target.value})}/></div><div className={styles.formGroup}><label>Fecha de ingreso</label><input type="datetime-local" value={formEditar.fecha_ingreso||''} onChange={e=>setFormEditar({...formEditar,fecha_ingreso:e.target.value})}/></div><div className={styles.formGroup}><label>Mecánico</label><input value={formEditar.mecanico||''} onChange={e=>setFormEditar({...formEditar,mecanico:e.target.value})}/></div><div className={styles.formGroup}><label>Estado</label><select value={formEditar.estado||''} onChange={e=>setFormEditar({...formEditar,estado:e.target.value})}><option>Diagnóstico</option><option>En proceso</option><option>En espera</option><option>Desarmando</option><option>Listo</option><option>Salio</option></select></div><div className={styles.formGroup}><label>Taller</label><select value={formEditar.taller||''} onChange={e=>setFormEditar({...formEditar,taller:e.target.value})}><option>Malvinas 2084</option><option>Malvinas 3906</option></select></div></div></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalEditar(null)}>Cancelar</button><button className={styles.btnPrimary} onClick={guardarEdicion} disabled={guardandoEdicion}>{guardandoEdicion?'Guardando...':'Guardar cambios'}</button></div></div></div>}

      {modalActualizar&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Registrar actualización</div><div className={styles.modalSub}><b>{modalActualizar.vehiculos?.marca_modelo}</b> — {modalActualizar.vehiculos?.clientes?.nombre}</div><div style={{marginTop:'1rem',display:'flex',flexDirection:'column',gap:'10px'}}><div className={styles.formGroup}><label>Categoría</label><select value={formActualizar.tipo} onChange={e=>setFormActualizar({...formActualizar,tipo:e.target.value})}><option value="estado">Actualización de estado</option><option value="diagnostico">Diagnóstico iniciado</option><option value="service">Service iniciado</option><option value="diagnostico_fin">Diagnóstico finalizado</option><option value="mecanico_pide_repuestos">Mecánico pide repuestos</option><option value="cliente_aprobo">Cliente aprobó presupuesto</option><option value="cliente_pago">Cliente pagó los repuestos</option><option value="oficina_salio">Salieron a comprar repuestos</option><option value="repuestos_llegaron">Repuestos en el taller</option><option value="reparacion">Reparación iniciada</option><option value="esperando_retiro">Esperando que el cliente retire el vehículo</option><option value="repuesto_no_pactado">Repuesto no pactado necesario</option><option value="trabajo_iniciado">Trabajo reiniciado</option><option value="prueba">En prueba</option><option value="motor">Arreglo de motor</option><option value="terceros">Esperando a terceros</option><option value="repuestos">Esperando repuestos (genérico)</option><option value="aprobacion">Esperando aprobación del cliente (manual)</option><option value="elevador">Esperando mecánico/elevador</option><option value="taller">Cambio de taller</option></select></div><div className={styles.formGroup}><label>Mecánico (opcional)</label><select value={formActualizar.mecanico} onChange={e=>setFormActualizar({...formActualizar,mecanico:e.target.value})}><option value="">— Sin asignar —</option><option value="Oficina">Oficina</option>{mecanicos.map(m=><option key={m.id} value={m.nombre}>{m.nombre}</option>)}</select></div>{formActualizar.tipo==='taller'&&<div className={styles.formGroup}><label>Mover a</label><select value={formActualizar.taller_nuevo} onChange={e=>setFormActualizar({...formActualizar,taller_nuevo:e.target.value})}><option>Malvinas 2084</option><option>Malvinas 3906</option></select></div>}<div className={styles.formGroup}><label>Fecha y hora (opcional, si pasó antes)</label><input type="datetime-local" value={formActualizar.fecha_manual} onChange={e=>setFormActualizar({...formActualizar,fecha_manual:e.target.value})}/><div style={{fontSize:'11px',color:'#6B7488',marginTop:'4px'}}>Dejalo vacío para usar la hora actual.</div></div><div className={styles.formGroup}><label>Descripción</label><textarea value={formActualizar.descripcion} onChange={e=>setFormActualizar({...formActualizar,descripcion:e.target.value})} placeholder="Detallá la actualización..."/></div></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalActualizar(null)}>Cancelar</button><button className={styles.btnSuccess} onClick={guardarActualizacion} disabled={guardandoActualizacion}>{guardandoActualizacion?'Guardando...':'Guardar'}</button></div></div></div>}

      {modalEditarFecha&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Editar actualización</div><div className={styles.modalSub}>{modalEditarFecha.descripcion}</div><div className={styles.formGroup} style={{marginTop:'1rem'}}><label>Fecha y hora correcta</label><input type="datetime-local" value={nuevaFechaHistorial} onChange={e=>setNuevaFechaHistorial(e.target.value)}/></div><div className={styles.formGroup} style={{marginTop:'10px'}}><label>Mecánico</label><select value={nuevoMecanicoHistorial} onChange={e=>setNuevoMecanicoHistorial(e.target.value)}><option value="">— Sin asignar —</option><option value="Oficina">Oficina</option>{mecanicos.map(m=><option key={m.id} value={m.nombre}>{m.nombre}</option>)}</select></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalEditarFecha(null)}>Cancelar</button><button className={styles.btnPrimary} onClick={guardarFechaHistorial} disabled={guardandoFechaHistorial}>{guardandoFechaHistorial?'Guardando...':'Guardar'}</button></div></div></div>}

      {modalRepuesto&&admin&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Agregar repuesto</div><div className={styles.modalSub}><b>{modalRepuesto.vehiculos?.marca_modelo}</b> — {modalRepuesto.vehiculos?.clientes?.nombre}</div><div style={{marginTop:'1rem',display:'flex',flexDirection:'column',gap:'10px'}}><div className={styles.formGroup}><label>Repuesto *</label><input value={formRepuesto.nombre} onChange={e=>setFormRepuesto({...formRepuesto,nombre:e.target.value})} placeholder="Ej: Filtro de aceite..."/></div><div className={styles.formGrid}><div className={styles.formGroup}><label>Valor ($)</label><input value={formRepuesto.valor} onChange={e=>setFormRepuesto({...formRepuesto,valor:formatNum(e.target.value)})} placeholder="0"/></div><div className={styles.formGroup}><label>Fecha</label><input type="date" value={formRepuesto.fecha} onChange={e=>setFormRepuesto({...formRepuesto,fecha:e.target.value})}/></div></div><div className={styles.formGroup}><label>Lugar</label><input value={formRepuesto.lugar} onChange={e=>setFormRepuesto({...formRepuesto,lugar:e.target.value})} placeholder="Ej: Casa del repuesto..."/></div></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalRepuesto(null)}>Cancelar</button><button className={styles.btnPrimary} onClick={guardarRepuesto} disabled={guardandoRepuesto}>{guardandoRepuesto?'Guardando...':'Agregar'}</button></div></div></div>}

      {modalEditarRepuesto&&admin&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Editar repuesto</div><div style={{marginTop:'1rem',display:'flex',flexDirection:'column',gap:'10px'}}><div className={styles.formGroup}><label>Repuesto</label><input value={formEditarRepuesto.nombre} onChange={e=>setFormEditarRepuesto({...formEditarRepuesto,nombre:e.target.value})}/></div><div className={styles.formGrid}><div className={styles.formGroup}><label>Valor ($)</label><input value={formEditarRepuesto.valor} onChange={e=>setFormEditarRepuesto({...formEditarRepuesto,valor:formatNum(e.target.value)})}/></div><div className={styles.formGroup}><label>Fecha</label><input type="date" value={formEditarRepuesto.fecha} onChange={e=>setFormEditarRepuesto({...formEditarRepuesto,fecha:e.target.value})}/></div></div><div className={styles.formGroup}><label>Lugar</label><input value={formEditarRepuesto.lugar||''} onChange={e=>setFormEditarRepuesto({...formEditarRepuesto,lugar:e.target.value})}/></div></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalEditarRepuesto(null)}>Cancelar</button><button className={styles.btnPrimary} onClick={guardarEdicionRepuesto} disabled={guardandoEdicionRepuesto}>{guardandoEdicionRepuesto?'Guardando...':'Guardar'}</button></div></div></div>}

      {modalFotos&&<div className={styles.modalOverlay}><div className={styles.modal} style={{width:'100%',maxWidth:'560px',maxHeight:'85vh',overflowY:'auto'}}><div className={styles.modalTitle}>Fotos del vehículo</div><div className={styles.modalSub}><b>{modalFotos.vehiculos?.marca_modelo}</b> — {modalFotos.vehiculos?.clientes?.nombre}</div><input type="file" accept="image/*" multiple ref={fileFotosRef} style={{display:'none'}} onChange={subirFotosModal}/>{admin&&<button className={styles.btnPrimary} style={{marginTop:'1rem',marginBottom:'1rem'}} onClick={()=>fileFotosRef.current.click()}>{subiendo?'Subiendo...':'+ Agregar fotos'}</button>}<div className={styles.fotoGrid}>{modalFotosData.map(f=><div key={f.id} className={styles.fotoItem}><img src={f.url} alt="foto" className={styles.fotoImg} onClick={()=>setFotoZoom(f.url)} style={{cursor:'zoom-in'}}/><button style={{position:'absolute',bottom:'4px',left:'4px',fontSize:'11px',padding:'3px 7px',background:'rgba(46,204,113,.12)',color:'#2ECC71',border:'1px solid rgba(46,204,113,.4)',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>enviarFotoWsp(modalFotos,f.url)}>WSP</button>{admin&&<button className={styles.fotoBorrar} onClick={()=>borrarFotoModal(f)}>✕</button>}</div>)}{modalFotosData.length===0&&<div className={styles.fotoVacio}>No hay fotos todavía</div>}</div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>{setModalFotos(null);setModalFotosData([])}}>Cerrar</button></div></div></div>}

      {modalFotosAnteriores&&<div className={styles.modalOverlay}><div className={styles.modal} style={{width:'100%',maxWidth:'560px',maxHeight:'85vh',overflowY:'auto'}}><div className={styles.modalTitle}>Fotos de ingresos anteriores</div><div className={styles.modalSub}><b>{clienteDetalle?.vehiculos?.marca_modelo}</b> — {clienteDetalle?.vehiculos?.clientes?.nombre}</div><div className={styles.fotoGrid} style={{marginTop:'1rem'}}>{fotosAnteriores.map(f=><div key={f.id} className={styles.fotoItem}><img src={f.url} alt="foto" className={styles.fotoImg} onClick={()=>setFotoZoom(f.url)} style={{cursor:'zoom-in'}}/></div>)}{fotosAnteriores.length===0&&<div className={styles.fotoVacio}>No hay fotos de ingresos anteriores</div>}</div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalFotosAnteriores(false)}>Cerrar</button></div></div></div>}

      {modalAgregarPlan==='elegir'&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>¿Qué querés agregar al plan?</div><div style={{display:'flex',flexDirection:'column',gap:'10px',marginTop:'1rem'}}><button className={styles.btnPrimary} onClick={()=>setModalAgregarPlan('vehiculo')}>Tarea sobre un vehículo en el taller</button><button className={styles.btnPrimary} onClick={()=>setModalAgregarPlan('suelta')}>Tarea suelta (sin vehículo)</button></div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalAgregarPlan(null)}>Cancelar</button></div></div></div>}

      {modalAgregarPlan==='vehiculo'&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Agregar vehículo al plan</div><div style={{display:'flex',flexDirection:'column',gap:'10px',marginTop:'1rem'}}>
        <div className={styles.formGroup}><label>Vehículo (elegí uno de los que están en el taller)</label><select value={formTareaVehiculo.trabajo_id} onChange={e=>{const t=trabajosActivos.find(x=>x.id===e.target.value);setFormTareaVehiculo({...formTareaVehiculo,trabajo_id:e.target.value,vehiculo:t?.vehiculos?.marca_modelo||''})}}><option value="">— Seleccioná —</option>{trabajosActivos.map(t=><option key={t.id} value={t.id}>{t.vehiculos?.marca_modelo} · {t.vehiculos?.clientes?.nombre}</option>)}</select></div>
        <div className={styles.formGroup}><label>Tarea de hoy (opcional)</label><textarea value={formTareaVehiculo.descripcion} onChange={e=>setFormTareaVehiculo({...formTareaVehiculo,descripcion:e.target.value})} placeholder="Ej: terminar cambio de inyectores, probar en motor..."/></div>
        <div className={styles.formGroup}><label>Asignar a</label><select value={formTareaVehiculo.mecanico} onChange={e=>setFormTareaVehiculo({...formTareaVehiculo,mecanico:e.target.value})}><option value="">— Sin asignar —</option>{mecanicos.map(m=><option key={m.id} value={m.nombre}>{m.nombre}</option>)}</select></div>
      </div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalAgregarPlan(null)}>Cancelar</button><button className={styles.btnPrimary} onClick={agregarTareaVehiculoPlan} disabled={guardandoTareaPlan}>{guardandoTareaPlan?'Guardando...':'Agregar'}</button></div></div></div>}

      {modalAgregarPlan==='suelta'&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Agregar tarea suelta</div><div style={{display:'flex',flexDirection:'column',gap:'10px',marginTop:'1rem'}}>
        <div className={styles.formGroup}><label>Tarea</label><textarea value={formTareaSuelta.descripcion} onChange={e=>setFormTareaSuelta({...formTareaSuelta,descripcion:e.target.value})} placeholder="Ej: limpiar depósito, llamar al proveedor..."/></div>
        <div className={styles.formGroup}><label>Asignar a</label><select value={formTareaSuelta.mecanico} onChange={e=>setFormTareaSuelta({...formTareaSuelta,mecanico:e.target.value})}><option value="">— Sin asignar —</option>{mecanicos.map(m=><option key={m.id} value={m.nombre}>{m.nombre}</option>)}</select></div>
      </div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setModalAgregarPlan(null)}>Cancelar</button><button className={styles.btnPrimary} onClick={agregarTareaSueltaPlan} disabled={guardandoTareaPlan}>{guardandoTareaPlan?'Guardando...':'Agregar'}</button></div></div></div>}

{checklistActivo&&!editandoChecklist&&<div className={styles.modalOverlay}><div className={styles.modal} style={{width:'100%',maxWidth:'600px',maxHeight:'85vh',overflowY:'auto'}}><div className={styles.modalTitle}>{CHECKLIST_TITULO_POR_TIPO[checklistActivo.tipo||'entrega']}</div><div className={styles.modalSub}>{checklistActivo.vehiculo} · {checklistActivo.patente} · {checklistActivo.fecha_entrega?new Date(checklistActivo.fecha_entrega+'T12:00:00').toLocaleDateString('es-AR'):''}</div><div style={{marginTop:'1rem'}}><div style={{fontSize:'13px',marginBottom:'12px'}}><span style={{color:'#9AA3B8'}}>Mecánico:</span> <b>{checklistActivo.mecanico||'—'}</b></div>{checklistActivo.fotos&&checklistActivo.fotos.length>0&&<div style={{marginBottom:'12px'}}><div style={{fontSize:'11px',fontWeight:'700',color:'#9AA3B8',textTransform:'uppercase',marginBottom:'6px'}}>Fotos</div><div style={{display:'flex',gap:'6px',flexWrap:'wrap'}}>{checklistActivo.fotos.map((f,i)=><img key={f.id||i} src={f.url} alt="foto" onClick={()=>setFotoZoom(f.url)} style={{width:'56px',height:'56px',objectFit:'cover',borderRadius:'8px',border:'1px solid #343B4B',cursor:'zoom-in'}}/>)}</div></div>}<table className={styles.table}><thead><tr><th>Ítem</th><th style={{textAlign:'center'}}>Sí</th><th style={{textAlign:'center'}}>No</th><th>Observaciones</th></tr></thead><tbody>{CHECKLIST_ITEMS_POR_TIPO[checklistActivo.tipo||'entrega'].map(item=>{const v=(checklistActivo.items||{})[item]||{};return<tr key={item}><td style={{fontSize:'12px',fontWeight:'500'}}>{item}</td><td style={{textAlign:'center',fontSize:'16px',color:'#2ECC71'}}>{v.valor==='si'?'✓':''}</td><td style={{textAlign:'center',fontSize:'16px',color:'#FF4D4F'}}>{v.valor==='no'?'✓':''}</td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{v.obs||'—'}</td></tr>})}</tbody></table>{checklistActivo.observacion_general&&<div style={{marginTop:'8px',padding:'10px',background:'#1C2130',borderRadius:'6px',fontSize:'13px'}}><b>Obs. general:</b> {checklistActivo.observacion_general}</div>}</div><div className={styles.modalActions}>{admin&&<button className={styles.btnDanger} onClick={()=>borrarChecklist(checklistActivo.id)}><TrashIcon/></button>}<button className={styles.btnPrimary} onClick={()=>abrirEditarChecklist(checklistActivo)}>Editar</button><button className={styles.btn} onClick={()=>imprimirChecklist(checklistActivo)}>Imprimir</button><button className={styles.btn} onClick={()=>setChecklistActivo(null)}>Cerrar</button></div></div></div>}

      {confirmDialog&&<div className={styles.modalOverlay}><div className={styles.modal}><div className={styles.modalTitle}>Confirmar</div><div style={{marginTop:'1rem',fontSize:'14px',color:'#EEF1F7',lineHeight:1.5}}>{confirmDialog.mensaje}</div><div className={styles.modalActions}><button className={styles.btn} onClick={()=>setConfirmDialog(null)}>Cancelar</button><button className={styles.btnDangerSolid} onClick={()=>{confirmDialog.onConfirm();setConfirmDialog(null)}}>Confirmar</button></div></div></div>}

      {fotoZoom&&<FotoZoomViewer url={fotoZoom} onClose={()=>setFotoZoom(null)} styles={styles}/>}

      {/* SIDEBAR */}
      <div className={`${styles.sidebar} ${sidebarOpen?styles.sidebarOpen:''}`}>
        <div className={styles.logoArea}><img src={LOGO_URL} alt="DiFiore Performance" style={{width:'100%',maxWidth:'180px',marginBottom:'8px'}}/></div>
        <div style={{padding:'0 12px 10px',position:'relative'}}>
          <input
            value={busquedaGlobal}
            onChange={e=>setBusquedaGlobal(e.target.value)}
            placeholder="Buscar en toda la app..."
            style={{width:'100%',padding:'8px 10px',borderRadius:'6px',border:'1px solid #2D3748',background:'#0F1117',color:'#EEF1F7',fontSize:'12.5px',fontFamily:'inherit',outline:'none',boxSizing:'border-box'}}
          />
          {busquedaGlobal.trim().length>=2&&(
            <div style={{position:'absolute',top:'100%',left:'12px',right:'12px',background:'#1A1A2E',border:'1px solid #2D3748',borderRadius:'8px',zIndex:200,maxHeight:'340px',overflowY:'auto',boxShadow:'0 8px 24px rgba(0,0,0,.4)'}}>
              {!hayResultadosGlobales&&<div style={{padding:'12px',fontSize:'12px',color:'#9AA3B8'}}>Sin resultados</div>}
              {resultadosGlobales.clientes.length>0&&<div style={{padding:'8px 10px 4px',fontSize:'10px',color:'#9AA3B8',textTransform:'uppercase',letterSpacing:'.05em'}}>Clientes</div>}
              {resultadosGlobales.clientes.map(t=>(
                <div key={t.id} onClick={()=>{verDetalle(t);setBusquedaGlobal('');setSidebarOpen(false)}} style={{padding:'8px 10px',fontSize:'12.5px',color:'#EEF1F7',cursor:'pointer',borderTop:'1px solid #24283a'}} onMouseOver={e=>e.currentTarget.style.background='#24283a'} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
                  <b>{t.vehiculos?.clientes?.nombre}</b> · {t.vehiculos?.marca_modelo}
                </div>
              ))}
              {resultadosGlobales.presupuestos.length>0&&<div style={{padding:'8px 10px 4px',fontSize:'10px',color:'#9AA3B8',textTransform:'uppercase',letterSpacing:'.05em'}}>Presupuestos</div>}
              {resultadosGlobales.presupuestos.map(p=>(
                <div key={p.id} onClick={()=>{abrirPresupuesto(p);setSeccion('presupuesto');setBusquedaGlobal('');setSidebarOpen(false)}} style={{padding:'8px 10px',fontSize:'12.5px',color:'#EEF1F7',cursor:'pointer',borderTop:'1px solid #24283a'}} onMouseOver={e=>e.currentTarget.style.background='#24283a'} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
                  <span style={{fontFamily:'monospace',color:'#94A3B8'}}>{p.numero}</span> · {p.cliente||'—'}
                </div>
              ))}
              {resultadosGlobales.checklists.length>0&&<div style={{padding:'8px 10px 4px',fontSize:'10px',color:'#9AA3B8',textTransform:'uppercase',letterSpacing:'.05em'}}>Checklists</div>}
              {resultadosGlobales.checklists.map(c=>(
                <div key={c.id} onClick={()=>{setChecklistActivo(c);setBusquedaGlobal('');setSidebarOpen(false)}} style={{padding:'8px 10px',fontSize:'12.5px',color:'#EEF1F7',cursor:'pointer',borderTop:'1px solid #24283a'}} onMouseOver={e=>e.currentTarget.style.background='#24283a'} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
                  {CHECKLIST_TITULO_POR_TIPO[c.tipo||'entrega'].replace('Checklist de ','')} · {c.vehiculo||'—'}
                </div>
              ))}
            </div>
          )}
        </div>
        {[
          {id:'dashboard',label:'Dashboard'},
          {id:'clientes',label:'Clientes'},
          ...(admin?[{id:'turnos',label:'Turnos'}]:[]),
          ...(admin?[{id:'nuevo',label:'Nuevo cliente'}]:[]),
          ...(admin?[{id:'presupuesto',label:'Presupuesto'}]:[]),
          ...(admin?[{id:'recibo',label:'Recibo'}]:[]),
          {id:'checklist',label:'Checklist entrega'},
          ...(puedeVerApuntes?[{id:'apuntes',label:'Apuntes diarios'}]:[]),
          ...(admin?[{id:'informe',label:'Informe mensual'},{id:'informe-taller',label:'Vehículos en el taller'},{id:'empleados',label:'Empleados'}]:[])
        ].map(item=>(
          <button key={item.id} className={`${styles.navItem} ${seccion===item.id?styles.navActive:''}`} onClick={()=>{setSeccion(item.id);setTallerVista(null);setVistaStats(null);setVistaMarca(null);setVerEntregados(false);setVerPapelera(false);setSidebarOpen(false)}}>{item.label}</button>
        ))}
        <a href="/cargar-service" className={styles.navItem} style={{textDecoration:'none'}}>Cargar service</a>
        <div className={styles.navBottom}>
          <div className={styles.sidebarContact}>
            {navLinks.map((l,i)=><a key={i} href={l.href} target="_blank" rel="noreferrer" className={styles.contactItem}><span className={styles.contactIcon} style={{color:l.color,background:l.color+'1F'}}>{l.icon}</span>{l.label}</a>)}
          </div>
          <div style={{padding:'10px 0 0',borderTop:'1px solid #262B38',marginTop:'10px'}}>
            <div className={styles.sidebarRole}>{admin?'Admin':rol==='valentin'?'Valentín':'Empleado'}</div>
            <button onClick={cerrarSesion} className={styles.btnDangerSolid} style={{width:'100%'}}>Cerrar sesión</button>
          </div>
        </div>
      </div>

      <div className={styles.main}>

        {seccion==='plandia'&&(
          <div>
            <div className={styles.topBar}>
              <h1 className={styles.pageTitle}>Plan del día</h1>
              <div style={{display:'flex',gap:'8px',alignItems:'center',flexWrap:'wrap'}}>
                <button className={styles.btn} onClick={()=>cambiarDiaPlan(-1)}>‹</button>
                <span style={{fontSize:'13px',fontWeight:'600',color:'#EEF1F7',minWidth:'150px',textAlign:'center'}}>{new Date(fechaPlan+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})}</span>
                <button className={styles.btn} onClick={()=>cambiarDiaPlan(1)}>›</button>
                <button className={styles.btn} onClick={()=>{const hoy=new Date().toISOString().split('T')[0];setFechaPlan(hoy);cargarPlanDiario(hoy)}}>Hoy</button>
                <button className={styles.btnSuccess} onClick={compartirPlanDiario}>Compartir</button>
                <button className={styles.btn} onClick={imprimirPlanDiario}>Imprimir</button>
                {admin&&<button className={styles.btnPrimary} onClick={()=>setModalAgregarPlan('elegir')}>+ Agregar</button>}
              </div>
            </div>
            <div className={styles.divider}></div>

            {planDiario.length===0&&<div style={{color:'#6B7488',fontSize:'14px',textAlign:'center',padding:'3rem'}}>Sin tareas planificadas para este día</div>}

            {planPorMecanico.map(([mecanico,tareas])=>(
              <div key={mecanico} className={styles.card}>
                <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'12px'}}>
                  <div style={{width:'26px',height:'26px',borderRadius:'50%',background:'rgba(47,168,255,.12)',color:'#2FA8FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:'700'}}>{mecanico==='Sin asignar'?'?':mecanico.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase()}</div>
                  <div className={styles.cardTitle} style={{margin:0}}>{mecanico} — {tareas.length} {tareas.length===1?'tarea':'tareas'}</div>
                </div>
                {tareas.map(p=>{
                  const trabajoRef=p.tipo==='vehiculo'?trabajos.find(t=>t.id===p.trabajo_id):null
                  return (
                    <div key={p.id} style={{display:'flex',gap:'10px',alignItems:'flex-start',padding:'8px 0',borderBottom:'1px solid #262B38'}}>
                      <input type="checkbox" checked={p.completado} onChange={()=>toggleCompletadoPlan(p)} style={{marginTop:'3px'}}/>
                      <div style={{flex:1,opacity:p.completado?0.5:1}}>
                        {p.tipo==='vehiculo'?(
                          <>
                            <div style={{fontSize:'13.5px',textDecoration:p.completado?'line-through':'none'}}><b>{trabajoRef?.vehiculos?.marca_modelo||'Vehículo'}</b> · {trabajoRef?.vehiculos?.clientes?.nombre||'—'}</div>
                            {p.descripcion&&<div style={{fontSize:'12.5px',color:'#9AA3B8',marginTop:'2px',textDecoration:p.completado?'line-through':'none'}}>{p.descripcion}</div>}
                          </>
                        ):(
                          <div style={{fontSize:'13.5px',textDecoration:p.completado?'line-through':'none'}}>{p.descripcion}</div>
                        )}
                      </div>
                      {admin&&<button className={styles.btnDelete} style={{fontSize:'10px',padding:'3px 7px'}} onClick={()=>borrarTareaPlan(p)}><TrashIcon/></button>}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        )}

        {seccion==='apuntes'&&puedeVerApuntes&&!mecanicoSeleccionadoApuntes&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Apuntes diarios de mecánicos</h1></div>
            <div className={styles.divider}></div>
            <div className={styles.card}>
              <div className={styles.cardTitle}>Elegí un mecánico</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:'10px',marginTop:'10px'}}>
                {mecanicos.map(mec=>(
                  <button key={mec.id} className={styles.btnPrimary} style={{fontSize:'13px',padding:'10px 18px'}} onClick={()=>seleccionarMecanicoApuntes(mec.nombre)}>{mec.nombre}</button>
                ))}
                {mecanicos.length===0&&<div style={{color:'#6B7488',fontSize:'13px'}}>No hay mecánicos registrados en Empleados.</div>}
              </div>
            </div>
          </div>
        )}

        {seccion==='apuntes'&&puedeVerApuntes&&mecanicoSeleccionadoApuntes&&(
          <div>
            <div className={styles.topBar}>
              <button className={styles.btn} onClick={()=>setMecanicoSeleccionadoApuntes('')}>← Volver</button>
              <h1 className={styles.pageTitle}>{mecanicoSeleccionadoApuntes}</h1>
            </div>
            <div className={styles.divider}></div>

            <div className={styles.card} style={{marginBottom:'1rem'}}>
              <div className={styles.cardTitle}>{formApunteVehiculo.id?'Editando apunte':formApunteVehiculo.vehiculo_label?(formApunteVehiculo.es_tarea?'Tarea general':'Apunte sobre un vehículo'):'Nuevo apunte'}</div>
              <div style={{marginTop:'8px'}}>
                <label style={{display:'block',fontSize:'11px',color:'#9AA3B8',marginBottom:'4px'}}>Fecha</label>
                <input type="date" value={formApunteVehiculo.fecha} max={new Date().toISOString().split('T')[0]} onChange={e=>cambiarFechaApunte(e.target.value)} style={{padding:'8px 10px',borderRadius:'8px',border:'1px solid #343B4B',background:'#171B25',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/>
              </div>
              {formApunteVehiculo.id?(
                <div style={{display:'flex',alignItems:'center',gap:'8px',margin:'8px 0'}}>
                  {formApunteVehiculo.es_tarea&&<span style={{background:'#F2A900',color:'#1A1200',fontSize:'10px',fontWeight:'700',padding:'2px 8px',borderRadius:'10px',textTransform:'uppercase',letterSpacing:'.04em'}}>Tarea</span>}
                  <span style={{fontSize:'13px',color:'#9AA3B8'}}>{formApunteVehiculo.vehiculo_label}{!formApunteVehiculo.trabajo_id&&!formApunteVehiculo.es_tarea&&<span style={{marginLeft:'8px',fontSize:'10.5px',color:'#6B7488',textTransform:'uppercase',letterSpacing:'.04em'}}>(cargado a mano)</span>}</span>
                </div>
              ):formApunteVehiculo.vehiculo_label?(
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'8px',background:formApunteVehiculo.es_tarea?'rgba(242,169,0,.1)':'#171B25',border:'1px solid '+(formApunteVehiculo.es_tarea?'#F2A900':'#343B4B'),borderRadius:'8px',padding:'10px 12px'}}>
                  <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                    {formApunteVehiculo.es_tarea&&<span style={{background:'#F2A900',color:'#1A1200',fontSize:'10px',fontWeight:'700',padding:'2px 8px',borderRadius:'10px',textTransform:'uppercase',letterSpacing:'.04em'}}>Tarea</span>}
                    <span style={{fontSize:'13px',color:'#EEF1F7'}}>{formApunteVehiculo.vehiculo_label}{!formApunteVehiculo.trabajo_id&&!formApunteVehiculo.es_tarea&&<span style={{marginLeft:'8px',fontSize:'10.5px',color:'#9AA3B8',textTransform:'uppercase',letterSpacing:'.04em'}}>(cargado a mano)</span>}</span>
                  </div>
                  <button className={styles.btn} style={{fontSize:'11px',padding:'4px 8px'}} onClick={cancelarApunteVehiculo}>Cambiar</button>
                </div>
              ):modoManualApunte?(
                <div style={{marginTop:'8px'}}>
                  <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
                    <input type="text" value={textoVehiculoManual} onChange={e=>setTextoVehiculoManual(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();elegirVehiculoManual(textoVehiculoManual)}}} placeholder="Ej: Renault Clio gris, sin patente todavía" style={{flex:1,minWidth:'200px',padding:'10px',borderRadius:'8px',border:'1px solid #343B4B',background:'#171B25',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/>
                    <button className={styles.btnPrimary} style={{fontSize:'12px',padding:'8px 14px'}} onClick={()=>elegirVehiculoManual(textoVehiculoManual)}>Usar este vehículo</button>
                    <button className={styles.btn} style={{fontSize:'12px',padding:'8px 14px'}} onClick={()=>{setModoManualApunte(false);setTextoVehiculoManual('')}}>Volver a buscar</button>
                  </div>
                </div>
              ):modoTareaApunte?(
                <div style={{marginTop:'8px'}}>
                  <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
                    <input type="text" value={textoTareaApunte} onChange={e=>setTextoTareaApunte(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();elegirTareaGeneral(textoTareaApunte)}}} placeholder="Ej: Traslado de un vehículo de Malvinas 2084 a Malvinas 3906" style={{flex:1,minWidth:'200px',padding:'10px',borderRadius:'8px',border:'1px solid #343B4B',background:'#171B25',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/>
                    <button className={styles.btnPrimary} style={{fontSize:'12px',padding:'8px 14px'}} onClick={()=>elegirTareaGeneral(textoTareaApunte)}>Usar esta tarea</button>
                    <button className={styles.btn} style={{fontSize:'12px',padding:'8px 14px'}} onClick={()=>{setModoTareaApunte(false);setTextoTareaApunte('')}}>Cancelar</button>
                  </div>
                </div>
              ):(
                <div style={{marginTop:'8px'}}>
                  <BuscadorCliente trabajos={trabajosVivos} onSeleccionar={elegirVehiculoApunte} placeholder="Buscar vehículo por patente, marca o cliente (incluye entregados)..."/>
                  <div style={{display:'flex',gap:'16px',flexWrap:'wrap',marginTop:'8px'}}>
                    <button type="button" onClick={()=>setModoManualApunte(true)} style={{background:'none',border:'none',color:'#2FA8FF',fontSize:'12px',cursor:'pointer',padding:0,textDecoration:'underline'}}>¿No está en el sistema? Cargarlo a mano</button>
                    <button type="button" onClick={()=>setModoTareaApunte(true)} style={{background:'none',border:'none',color:'#2FA8FF',fontSize:'12px',cursor:'pointer',padding:0,textDecoration:'underline'}}>+ Tarea general (sin vehículo)</button>
                  </div>
                </div>
              )}
              {(formApunteVehiculo.vehiculo_label||formApunteVehiculo.id)&&(
                <>
                  <div style={{marginTop:'10px',display:'flex',flexDirection:'column',gap:'8px'}}>
                    {formApunteVehiculo.bloques.map((b,idx)=>(
                      <div key={idx} style={{background:'#171B25',border:'1px solid #343B4B',borderRadius:'8px',padding:'10px'}}>
                        <div style={{display:'flex',gap:'8px',alignItems:'center',marginBottom:'8px',flexWrap:'wrap'}}>
                          <label style={{fontSize:'11px',color:'#9AA3B8'}}>De</label>
                          <input type="time" value={b.desde} onChange={e=>actualizarBloqueApunte(idx,'desde',e.target.value)} style={{padding:'6px 8px',borderRadius:'6px',border:'1px solid #343B4B',background:'#0E1118',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/>
                          <label style={{fontSize:'11px',color:'#9AA3B8'}}>a</label>
                          <input type="time" value={b.hasta} onChange={e=>actualizarBloqueApunte(idx,'hasta',e.target.value)} style={{padding:'6px 8px',borderRadius:'6px',border:'1px solid #343B4B',background:'#0E1118',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/>
                          {formApunteVehiculo.bloques.length>1&&<button className={styles.btnDelete} style={{fontSize:'10px',padding:'3px 7px',marginLeft:'auto'}} onClick={()=>quitarBloqueApunte(idx)}><TrashIcon/></button>}
                        </div>
                        <textarea rows={2} placeholder="¿Qué se hizo en este horario?" value={b.texto} onChange={e=>actualizarBloqueApunte(idx,'texto',e.target.value)} style={{width:'100%',padding:'10px',borderRadius:'8px',border:'1px solid #343B4B',background:'#0E1118',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit',resize:'vertical'}}/>
                      </div>
                    ))}
                  </div>
                  <button className={styles.btn} style={{fontSize:'12px',padding:'6px 12px',marginTop:'8px'}} onClick={agregarBloqueApunte}>+ Agregar otro horario</button>
                  <div style={{display:'flex',justifyContent:'flex-end',gap:'8px',marginTop:'10px'}}>
                    <button className={styles.btn} style={{fontSize:'12px',padding:'6px 14px'}} onClick={cancelarApunteVehiculo}>Cancelar</button>
                    <button className={styles.btnPrimary} style={{fontSize:'12px',padding:'6px 14px'}} disabled={guardandoApunte} onClick={guardarApunteVehiculo}>{guardandoApunte?'Guardando...':'Guardar y elegir otro'}</button>
                  </div>
                </>
              )}
            </div>

            <div className={styles.cardTitle} style={{marginBottom:'10px'}}>Historial de apuntes</div>
            {apuntesMecanico.length===0?<div style={{color:'#6B7488',fontSize:'14px',textAlign:'center',padding:'2rem'}}>Todavía no hay apuntes cargados para {mecanicoSeleccionadoApuntes}.</div>:
              apuntesOrdenados.map(a=>(
                <div key={a.id} className={styles.card} style={{marginBottom:'10px',cursor:'pointer',...(a.es_tarea?{borderLeft:'4px solid #F2A900',background:'rgba(242,169,0,.07)'}:{})}} onClick={()=>editarApunteExistente(a)}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:'12px',color:'#9AA3B8',marginBottom:'4px'}}>
                    <span>{new Date(a.fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'short'})}</span>
                    <span style={{display:'flex',alignItems:'center',gap:'7px'}}>
                      {a.es_tarea&&<span style={{background:'#F2A900',color:'#1A1200',fontSize:'10px',fontWeight:'700',padding:'2px 8px',borderRadius:'10px',textTransform:'uppercase',letterSpacing:'.04em'}}>Tarea</span>}
                      <span>{a.vehiculo_label||'—'}</span>
                      <button className={styles.btnDelete} style={{fontSize:'10px',padding:'3px 7px'}} onClick={e=>{e.stopPropagation();borrarApunteDiario(a)}}><TrashIcon/></button>
                    </span>
                  </div>
                  {(a.bloques&&a.bloques.length>0)?(
                    <div style={{display:'flex',flexDirection:'column',gap:'4px'}}>
                      {bloquesOrdenados(a.bloques).map((b,i)=>(
                        <div key={i} style={{fontSize:'13.5px',color:'#EEF1F7'}}>{b.desde&&b.hasta?<b style={{color:'#2FA8FF'}}>{b.desde}–{b.hasta}: </b>:null}{b.texto}</div>
                      ))}
                    </div>
                  ):(
                    <div style={{fontSize:'13.5px',color:'#EEF1F7'}}>{a.texto}</div>
                  )}
                </div>
              ))
            }
          </div>
        )}

        {seccion==='dashboard'&&!tallerVista&&!vistaStats&&!vistaMarca&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Dashboard</h1><div style={{display:'flex',gap:'8px',alignItems:'center',flexWrap:'wrap'}}><button className={styles.btnPrimary} onClick={actualizarTodo}>↻ Actualizar</button></div></div>
            <div className={styles.divider}></div>
            <div className={styles.stats}><div className={styles.stat} style={{cursor:'default'}}><div className={styles.statN}>{stats.total}</div><div className={styles.statL}>Clientes totales</div></div><div className={styles.stat} style={{cursor:'pointer'}} onClick={()=>setVistaStats('enTaller')}><div className={styles.statN}>{stats.enTaller}</div><div className={styles.statL}>En taller →</div></div><div className={styles.stat} style={{cursor:'pointer'}} onClick={()=>setVistaStats('listos')}><div className={styles.statN}>{stats.listos}</div><div className={styles.statL}>Listos →</div></div><div className={styles.stat} style={{cursor:'pointer'}} onClick={()=>setVistaStats('salidos')}><div className={styles.statN}>{stats.salidos}</div><div className={styles.statL}>Entregados →</div></div><div className={styles.stat} style={{cursor:'pointer'}} onClick={()=>setVistaStats('reingresos')}><div className={styles.statN}>{reingresosRaw.length}</div><div className={styles.statL}>Reingresos →</div></div></div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem',marginBottom:'1rem'}}>{['Malvinas 2084','Malvinas 3906'].map(taller=>{const t=trabajos.filter(x=>x.taller===taller&&x.estado!=='Salio');return<div key={taller} className={styles.tallerCard} onClick={()=>setTallerVista(taller)}><div className={styles.tallerNombre}>{taller}</div><div className={styles.tallerN}>{t.length} <span>autos</span></div><div style={{marginTop:'10px'}}>{['Diagnóstico','En proceso','En espera','Desarmando','Listo'].map(estado=>{const n=t.filter(x=>x.estado===estado).length;return n>0?<div key={estado} style={{display:'flex',justifyContent:'space-between',fontSize:'12px',padding:'4px 0',borderBottom:'1px solid #262B38'}}><span style={{color:'#9AA3B8'}}>{estado}</span><span style={{color:'#EEF1F7',fontWeight:'600'}}>{n}</span></div>:null})}</div><div className={styles.tallerBtn}>Ver detalle →</div></div>})}</div>
            <div className={styles.card}><div className={styles.cardTitle}>Marcas en taller</div><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))',gap:'8px'}}>{Object.entries(conteoMarcas).sort((a,b)=>b[1]-a[1]).map(([marca,n])=>(<div key={marca} onClick={()=>setVistaMarca(marca)} style={{background:'#1C2130',borderRadius:'8px',padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center',border:'1px solid #343B4B',cursor:'pointer'}} onMouseOver={e=>{e.currentTarget.style.borderColor='#2FA8FF';e.currentTarget.style.background='#20263A'}} onMouseOut={e=>{e.currentTarget.style.borderColor='#343B4B';e.currentTarget.style.background='#1C2130'}}><span style={{fontSize:'13px',color:'#9AA3B8',fontWeight:'500'}}>{marca}</span><span style={{fontSize:'20px',fontWeight:'700',color:'#2FA8FF'}}>{n}</span></div>))}{Object.keys(conteoMarcas).length===0&&<div style={{color:'#6B7488',fontSize:'13px'}}>Sin autos en taller</div>}</div></div>
          </div>
        )}

        {seccion==='dashboard'&&!tallerVista&&!vistaStats&&vistaMarca&&(<div><div className={styles.topBar}><button className={styles.btn} onClick={()=>setVistaMarca(null)}>← Volver</button><h1 className={styles.pageTitle}>{vistaMarca} en taller</h1></div><div className={styles.divider}></div><div className={styles.tblWrap}><table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Estado</th><th>Taller</th><th>Ingreso</th></tr></thead><tbody>{trabajosDeMarca.map((t,i)=><tr key={t.id} onClick={()=>verDetalle(t)}><td style={{color:'#6B7488'}}>{i+1}</td><td><b>{t.vehiculos?.marca_modelo}</b></td><td>{t.vehiculos?.clientes?.nombre}</td><td>{t.vehiculos?.patente}</td><td><span className={badgeClass(t.estado)}>{t.estado}</span></td><td>{t.taller}</td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{new Date(t.fecha_ingreso).toLocaleDateString('es-AR')}</td></tr>)}{trabajosDeMarca.length===0&&<tr><td colSpan="7" style={{textAlign:'center',color:'#6B7488',padding:'2rem'}}>Sin resultados</td></tr>}</tbody></table></div></div>)}

        {seccion==='dashboard'&&!tallerVista&&vistaStats&&vistaStats!=='reingresos'&&(<div><div className={styles.topBar}><button className={styles.btn} onClick={()=>setVistaStats(null)}>← Volver</button><h1 className={styles.pageTitle}>{titulosVistaStats[vistaStats]}</h1></div><div className={styles.divider}></div><div className={styles.tblWrap}><table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Estado</th><th>Taller</th><th>Ingreso</th></tr></thead><tbody>{listaVistaStats[vistaStats].map((t,i)=><tr key={t.id} onClick={()=>verDetalle(t)}><td style={{color:'#6B7488'}}>{i+1}</td><td><b>{t.vehiculos?.marca_modelo}</b></td><td>{t.vehiculos?.clientes?.nombre}</td><td>{t.vehiculos?.patente}</td><td><span className={badgeClass(t.estado)}>{t.estado}</span></td><td>{t.taller}</td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{new Date(t.fecha_ingreso).toLocaleDateString('es-AR')}</td></tr>)}{listaVistaStats[vistaStats].length===0&&<tr><td colSpan="7" style={{textAlign:'center',color:'#6B7488',padding:'2rem'}}>Sin resultados</td></tr>}</tbody></table></div></div>)}

        {seccion==='dashboard'&&!tallerVista&&vistaStats==='reingresos'&&(<div><div className={styles.topBar}><button className={styles.btn} onClick={()=>setVistaStats(null)}>← Volver</button><h1 className={styles.pageTitle}>Reingresos</h1></div><div className={styles.divider}></div><div className={styles.tblWrap}><table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Veces que reingresó</th></tr></thead><tbody>{reingresosPorVehiculo.map((r,i)=><tr key={r.vehiculo?.id||i} onClick={()=>{const t=trabajos.find(tr=>tr.vehiculos?.id===r.vehiculo?.id);if(t)verDetalle(t)}}><td style={{color:'#6B7488'}}>{i+1}</td><td><b>{r.vehiculo?.marca_modelo}</b></td><td>{r.vehiculo?.clientes?.nombre}</td><td>{r.vehiculo?.patente}</td><td style={{fontWeight:'700',color:'#2FA8FF'}}>{r.cantidad} {r.cantidad===1?'vez':'veces'}</td></tr>)}{reingresosPorVehiculo.length===0&&<tr><td colSpan="5" style={{textAlign:'center',color:'#6B7488',padding:'2rem'}}>Sin reingresos registrados</td></tr>}</tbody></table></div></div>)}

        {seccion==='dashboard'&&tallerVista&&(<div><div className={styles.topBar}><button className={styles.btn} onClick={()=>setTallerVista(null)}>← Volver</button><h1 className={styles.pageTitle}>{tallerVista}</h1></div><div className={styles.divider}></div><div className={styles.tblWrap}><table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Estado</th><th>Mecánico</th><th>Ingreso</th>{admin&&<th>Acciones</th>}</tr></thead><tbody>{trabajosTaller.map((t,i)=>(<tr key={t.id}><td style={{color:'#6B7488'}}>{i+1}</td><td onClick={()=>verDetalle(t)}><b>{t.vehiculos?.marca_modelo}</b></td><td onClick={()=>verDetalle(t)}>{t.vehiculos?.clientes?.nombre}</td><td onClick={()=>verDetalle(t)}>{t.vehiculos?.patente}</td><td onClick={()=>verDetalle(t)}><span className={badgeClass(t.estado)}>{t.estado}</span></td><td onClick={()=>verDetalle(t)}>{t.mecanico||'—'}</td><td onClick={()=>verDetalle(t)} style={{fontSize:'12px',color:'#9AA3B8'}}>{new Date(t.fecha_ingreso).toLocaleDateString('es-AR')}</td>{admin&&<td style={{display:'flex',gap:'5px',cursor:'default'}}><button className={styles.btnSuccess} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>{setModalActualizar(t);setFormActualizar({tipo:'estado',descripcion:'',taller_nuevo:'Malvinas 3906',mecanico:'',fecha_manual:''})}}>Actualizar</button>{t.estado!=='Salio'&&<button className={styles.btnDangerSolid} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>setModalSalida(t)}>Salida</button>}<button className={styles.btnEdit} onClick={()=>abrirEditar(t)}>Editar</button></td>}</tr>))}</tbody></table></div></div>)}

        {seccion==='clientes'&&!verEntregados&&!verPapelera&&(<div><div className={styles.topBar}><h1 className={styles.pageTitle}>Clientes</h1><div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}><button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button>{admin&&trabajosBorrados.length>0&&<button className={styles.btn} onClick={()=>setVerPapelera(true)}>Papelera ({trabajosBorrados.length})</button>}{admin&&<button className={styles.btnDangerSolid} onClick={()=>setVerEntregados(true)}>Vehículos entregados ({trabajosEntregados.length})</button>}{admin&&<button className={styles.btnPrimary} onClick={()=>setSeccion('nuevo')}>+ Nuevo cliente</button>}</div></div><div className={styles.divider}></div><div className={styles.searchBar}><input type="text" placeholder="Buscar por nombre, patente o vehículo..." value={busqueda} onChange={e=>{setBusqueda(e.target.value);setLimiteClientes(40)}}/></div><div className={styles.tblWrap}>{loading?<p className={styles.loading}>Cargando...</p>:(<table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Estado</th><th>Taller</th><th>Ingreso</th>{admin&&<th>Acciones</th>}</tr></thead><tbody>{trabajosFiltrados.slice(0,limiteClientes).map((t,i)=>(<tr key={t.id}><td style={{color:'#6B7488',width:'40px'}}>{totalFiltrados-i}</td><td onClick={()=>verDetalle(t)}><b>{t.vehiculos?.marca_modelo}</b></td><td onClick={()=>verDetalle(t)}>{t.vehiculos?.clientes?.nombre}</td><td onClick={()=>verDetalle(t)}>{t.vehiculos?.patente}</td><td onClick={()=>verDetalle(t)}><span className={badgeClass(t.estado)}>{t.estado}</span></td><td onClick={()=>verDetalle(t)}>{t.taller}</td><td onClick={()=>verDetalle(t)} style={{fontSize:'12px',color:'#9AA3B8'}}>{new Date(t.fecha_ingreso).toLocaleDateString('es-AR')}</td>{admin&&<td style={{display:'flex',gap:'5px',cursor:'default',flexWrap:'wrap'}}><button className={styles.btnSuccess} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>{setModalActualizar(t);setFormActualizar({tipo:'estado',descripcion:'',taller_nuevo:'Malvinas 3906',mecanico:'',fecha_manual:''})}}>Actualizar</button>{t.estado!=='Salio'&&<button className={styles.btnDangerSolid} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>setModalSalida(t)}>Salida</button>}<button className={styles.btnEdit} onClick={()=>abrirEditar(t)}>Editar</button><button className={styles.btnDelete} onClick={()=>borrarCliente(t)}><TrashIcon/></button></td>}</tr>))}</tbody></table>)}{trabajosFiltrados.length>limiteClientes&&<button className={styles.btn} style={{width:'100%',marginTop:'10px'}} onClick={()=>setLimiteClientes(l=>l+40)}>Ver más ({trabajosFiltrados.length-limiteClientes} restantes)</button>}</div></div>)}

        {seccion==='clientes'&&verPapelera&&admin&&(<div><div className={styles.topBar}><button className={styles.btn} onClick={()=>setVerPapelera(false)}>← Volver</button><h1 className={styles.pageTitle}>Papelera ({trabajosBorrados.length})</h1></div><div className={styles.divider}></div><div className={styles.tblWrap}><table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Taller</th><th>Acciones</th></tr></thead><tbody>{trabajosBorrados.map((t,i)=>(<tr key={t.id}><td style={{color:'#6B7488'}}>{i+1}</td><td><b>{t.vehiculos?.marca_modelo}</b></td><td>{t.vehiculos?.clientes?.nombre}</td><td>{t.vehiculos?.patente}</td><td>{t.taller}</td><td style={{display:'flex',gap:'5px',cursor:'default'}}><button className={styles.btnSuccess} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>restaurarCliente(t)}>Restaurar</button><button className={styles.btnDelete} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>borrarClienteDefinitivo(t)}><TrashIcon/> Definitivo</button></td></tr>))}{trabajosBorrados.length===0&&<tr><td colSpan="6" style={{textAlign:'center',color:'#6B7488',padding:'2rem'}}>La papelera está vacía</td></tr>}</tbody></table></div></div>)}

        {seccion==='clientes'&&verEntregados&&admin&&(<div><div className={styles.topBar}><button className={styles.btn} onClick={()=>setVerEntregados(false)}>← Volver</button><h1 className={styles.pageTitle}>Vehículos entregados ({trabajosEntregados.length})</h1></div><div className={styles.divider}></div><div className={styles.searchBar} style={{marginBottom:'12px'}}><input type="text" placeholder="Buscar por nombre, patente o vehículo..." value={busquedaEntregados} onChange={e=>setBusquedaEntregados(e.target.value)}/></div><div className={styles.tblWrap}><table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Taller</th><th>Entregado</th><th>Acciones</th></tr></thead><tbody>{entregadosAgrupados.map((g,i)=>{const abierto=!!gruposEntregadosAbiertos[g.key];return(<Fragment key={g.key}>
          <tr>
            <td style={{color:'#6B7488'}}>{i+1}</td>
            <td onClick={()=>verDetalle(g.principal)} style={{cursor:'pointer'}}><b>{g.principal.vehiculos?.marca_modelo}</b>{g.count>1&&<span onClick={e=>{e.stopPropagation();setGruposEntregadosAbiertos(s=>({...s,[g.key]:!s[g.key]}))}} style={{marginLeft:'8px',fontSize:'11px',fontWeight:'700',color:'#2FA8FF',background:'rgba(47,168,255,.12)',border:'1px solid rgba(47,168,255,.35)',borderRadius:'10px',padding:'2px 8px',cursor:'pointer'}}>{abierto?'▲':'▼'} {g.count} visitas</span>}</td>
            <td onClick={()=>verDetalle(g.principal)} style={{cursor:'pointer'}}>{g.principal.vehiculos?.clientes?.nombre}</td>
            <td onClick={()=>verDetalle(g.principal)} style={{cursor:'pointer'}}>{g.principal.vehiculos?.patente}</td>
            <td onClick={()=>verDetalle(g.principal)} style={{cursor:'pointer'}}>{g.principal.taller}</td>
            <td onClick={()=>verDetalle(g.principal)} style={{fontSize:'12px',color:'#9AA3B8',cursor:'pointer'}}>{g.principal.fecha_salida?new Date(g.principal.fecha_salida).toLocaleDateString('es-AR'):'—'}</td>
            <td style={{display:'flex',gap:'5px',cursor:'default'}}>
              <button className={styles.btnPrimary} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>{setModalReingreso(g.principal);setFormReingreso({motivo:'',mecanico:g.principal.mecanico||'',taller:g.principal.taller||'Malvinas 2084',estado:'Diagnóstico',llego_en_grua:false,fecha_ingreso_manual:''})}}>Reingreso</button>
              <button style={{fontSize:'11px',padding:'4px 8px',background:'rgba(46,204,113,.12)',color:'#2ECC71',border:'1px solid rgba(46,204,113,.4)',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>abrirWsp(g.principal)}>WSP</button>
              <button className={styles.btnEdit} onClick={()=>abrirEditar(g.principal)}>Editar</button>
              <button className={styles.btnDelete} onClick={()=>borrarCliente(g.principal)}><TrashIcon/></button>
            </td>
          </tr>
          {abierto&&g.historial.map(t=>filaEntregado(t,null,true))}
        </Fragment>)})}{entregadosAgrupados.length===0&&<tr><td colSpan="7" style={{textAlign:'center',color:'#6B7488',padding:'2rem'}}>{busquedaEntregados?'Sin resultados':'Sin vehículos entregados todavía'}</td></tr>}</tbody></table></div></div>)}

        {seccion==='turnos'&&admin&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Turnos</h1><div style={{display:'flex',gap:'8px'}}><button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button><button className={`${styles.btn} ${verRecordatorios?styles.navActive:''}`} onClick={()=>setVerRecordatorios(v=>!v)}>Recordatorios de mañana {turnosManiana.length>0?`(${turnosManiana.length})`:''}</button><button className={styles.btnPrimary} onClick={()=>{const fecha=diaSeleccionado||new Date().toISOString().split('T')[0];setDiaSeleccionado(fecha);setMostrarFormTurno(true);setEditandoTurno(null);setFormTurno({nombre:'',telefono:'',vehiculo:'',fecha,motivo:''})}}>+ Nuevo turno</button></div></div>
            {verRecordatorios&&(<div className={styles.card} style={{marginBottom:'1rem'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'12px'}}>
                <div className={styles.cardTitle} style={{margin:0}}>Turnos de mañana ({turnosManiana.length})</div>
                {turnosManiana.filter(t=>t.telefono).length>0&&<button className={styles.btnPrimary} style={{fontSize:'12px',padding:'6px 12px'}} onClick={()=>{turnosManiana.filter(t=>t.telefono).forEach((t,i)=>setTimeout(()=>enviarRecordatorioTurno(t),i*800))}}>Enviar todos</button>}
              </div>
              {turnosManiana.length===0&&<div style={{color:'#6B7488',fontSize:'13px',textAlign:'center',padding:'1rem'}}>No hay turnos para mañana</div>}
              {turnosManiana.map(t=>(
                <div key={t.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 12px',background:'#1C2130',borderRadius:'8px',border:'1px solid #343B4B',marginBottom:'8px'}}>
                  <div><div style={{fontSize:'13px',fontWeight:'600',color:'#EEF1F7'}}>{t.nombre}</div><div style={{fontSize:'12px',color:'#9AA3B8'}}>{t.vehiculo||'Sin vehículo'} · 8:30 hs</div></div>
                  {t.telefono?<button style={{fontSize:'12px',padding:'6px 12px',background:'rgba(46,204,113,.12)',color:'#2ECC71',border:'1px solid rgba(46,204,113,.4)',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>enviarRecordatorioTurno(t)}>Enviar</button>:<span style={{fontSize:'11px',color:'#6B7488'}}>Sin teléfono</span>}
                </div>
              ))}
            </div>)}
            <div className={styles.divider}></div>
            <div style={{display:'grid',gridTemplateColumns:diaSeleccionado?'1fr 340px':'1fr',gap:'1.5rem'}}>
              <div className={styles.card} style={{padding:'20px'}}>{renderCalendario()}</div>
              {diaSeleccionado&&(
                <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
                  <div className={styles.card}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'12px'}}>
                      <div className={styles.cardTitle} style={{margin:0}}>{new Date(diaSeleccionado+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})}</div>
                      <div style={{fontSize:'11px',color:turnosPorDia(diaSeleccionado).length>=MAX_TURNOS_POR_DIA?'#FF4D4F':'#2ECC71',fontWeight:'600',background:turnosPorDia(diaSeleccionado).length>=MAX_TURNOS_POR_DIA?'rgba(255,77,79,.15)':'rgba(46,204,113,.15)',padding:'2px 8px',borderRadius:'20px'}}>{turnosPorDia(diaSeleccionado).length}/{MAX_TURNOS_POR_DIA}</div>
                    </div>
                    {turnosPorDia(diaSeleccionado).length===0&&<div style={{color:'#6B7488',fontSize:'13px',textAlign:'center',padding:'1rem'}}>Sin turnos este día</div>}
                    {turnosPorDia(diaSeleccionado).map(t=>{
                      const estadoTurno=t.estado||'pendiente'
                      const estadoInfo={
                        pendiente:{label:'Pendiente',bg:'#262B38',color:'#9AA3B8'},
                        presento:{label:'Se presentó',bg:'rgba(46,204,113,.15)',color:'#2ECC71'},
                        no_presento:{label:'No se presentó',bg:'rgba(255,77,79,.15)',color:'#FF4D4F'},
                        reprogramado:{label:'Reprogramado',bg:'rgba(245,183,0,.18)',color:'#8A6100'}
                      }[estadoTurno]
                      return(
                      <div key={t.id} style={{padding:'10px 12px',background:'#1C2130',borderRadius:'8px',border:'1px solid #343B4B',marginBottom:'8px'}}>
                        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                          <div><div style={{fontSize:'13px',fontWeight:'600',color:'#EEF1F7'}}>{t.nombre}</div><div style={{fontSize:'12px',color:'#9AA3B8'}}>{t.vehiculo||'Sin vehículo'}</div>{t.motivo&&<div style={{fontSize:'11px',color:'#6B7488',marginTop:'2px'}}>{t.motivo}</div>}</div>
                          <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:'4px'}}>
                            <div style={{fontSize:'11px',fontWeight:'700',color:'#2FA8FF'}}>8:30 hs</div>
                            <span style={{fontSize:'10px',fontWeight:'700',padding:'2px 8px',borderRadius:'20px',background:estadoInfo.bg,color:estadoInfo.color}}>{estadoInfo.label}</span>
                          </div>
                        </div>
                        <div style={{display:'flex',gap:'4px',marginTop:'8px',flexWrap:'wrap'}}>
                          {t.telefono&&<button style={{fontSize:'11px',padding:'3px 8px',background:'rgba(46,204,113,.12)',color:'#2ECC71',border:'1px solid rgba(46,204,113,.4)',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>{let tel=t.telefono.replace(/\D/g,'');if(!tel.startsWith('54'))tel='54'+tel;const fechaF=new Date(t.fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',year:'numeric',month:'long',day:'numeric'});const msg=`Hola ${t.nombre}! Te recordamos tu turno en DiFiore Performance.\n\n📅 Fecha: ${fechaF}\n🕘 Horario: 8:30 hs\n🚗 Vehículo: ${t.vehiculo||'—'}\n\nTe esperamos en Malvinas 2084, Mar del Plata.`;window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`,'_blank')}}>WSP</button>}
                          <button className={styles.btnEdit} style={{fontSize:'11px',padding:'3px 8px'}} onClick={()=>abrirEditarTurno(t)}>Editar</button>
                          <button className={styles.btnDelete} style={{fontSize:'11px',padding:'3px 8px'}} onClick={()=>borrarTurno(t.id)}><TrashIcon/></button>
                        </div>
                        <div style={{display:'flex',gap:'4px',marginTop:'6px',flexWrap:'wrap',borderTop:'1px solid #343B4B',paddingTop:'6px'}}>
                          <button style={{fontSize:'10px',padding:'3px 7px',background:estadoTurno==='presento'?'#2ECC71':'#262B38',color:estadoTurno==='presento'?'#0B0D12':'#9AA3B8',border:'1px solid #343B4B',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>usarTurnoComoNuevoCliente(t)}>Se presentó</button>
                          <button style={{fontSize:'10px',padding:'3px 7px',background:estadoTurno==='no_presento'?'#FF4D4F':'#262B38',color:estadoTurno==='no_presento'?'#fff':'#9AA3B8',border:'1px solid #343B4B',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>marcarEstadoTurno(t,'no_presento')}>No se presentó</button>
                          <button style={{fontSize:'10px',padding:'3px 7px',background:estadoTurno==='reprogramado'?'#F5B700':'#262B38',color:estadoTurno==='reprogramado'?'#0B0D12':'#9AA3B8',border:'1px solid #343B4B',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>{marcarEstadoTurno(t,'reprogramado');abrirEditarTurno(t)}}>Reprogramó</button>
                        </div>
                      </div>
                      )
                    })}
                    {!mostrarFormTurno&&turnosPorDia(diaSeleccionado).length<MAX_TURNOS_POR_DIA&&<button className={styles.btnPrimary} style={{width:'100%',marginTop:'8px',fontSize:'13px'}} onClick={()=>{setMostrarFormTurno(true);setEditandoTurno(null);setFormTurno({nombre:'',telefono:'',vehiculo:'',fecha:diaSeleccionado,motivo:''})}}>+ Agregar turno</button>}
                  </div>
                  {mostrarFormTurno&&(
                    <div className={styles.card}>
                      <div className={styles.cardTitle}>{editandoTurno?'Editar turno':'Nuevo turno'}</div>
                      <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                        <div className={styles.formGroup}><label>Nombre *</label><input value={formTurno.nombre} onChange={e=>setFormTurno({...formTurno,nombre:e.target.value})} placeholder="Juan García"/></div>
                        <div className={styles.formGroup}><label>Teléfono</label><input value={formTurno.telefono} onChange={e=>setFormTurno({...formTurno,telefono:e.target.value})} placeholder="223 000-0000"/></div>
                        <div className={styles.formGroup}><label>Vehículo</label><input value={formTurno.vehiculo} onChange={e=>setFormTurno({...formTurno,vehiculo:e.target.value})} placeholder="VW Amarok V6"/></div>
                        <div className={styles.formGroup}><label>Motivo</label><textarea value={formTurno.motivo} onChange={e=>setFormTurno({...formTurno,motivo:e.target.value})} placeholder="Service de aceite, revisión frenos..." style={{minHeight:'50px'}}/></div>
                      </div>
                      <div className={styles.formActions}>
                        <button className={styles.btn} onClick={()=>{setMostrarFormTurno(false);setEditandoTurno(null)}}>Cancelar</button>
                        <button className={styles.btnPrimary} onClick={guardarTurno} disabled={guardandoTurnoForm}>{guardandoTurnoForm?'Guardando...':(editandoTurno?'Guardar':'Agendar y WhatsApp')}</button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {seccion==='presupuesto'&&admin&&(
          <div>
            <div className={styles.topBar}>
              <h1 className={styles.pageTitle}>Presupuesto</h1>
              <div style={{display:'flex',gap:'8px',alignItems:'center',flexWrap:'wrap'}}>
                <button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button>
                <button className={`${styles.btn} ${vistaPresupuesto==='lista'?styles.navActive:''}`} onClick={()=>setVistaPresupuesto('lista')}>Ver historial</button>
                <button className={styles.btnPrimary} onClick={nuevoPresupuesto}>+ Nuevo</button>
              </div>
            </div>
            <div className={styles.divider}></div>

            {vistaPresupuesto==='lista'&&(
              <div>
                <div className={styles.searchBar} style={{marginBottom:'12px'}}><input type="text" placeholder="Buscar por cliente, vehículo o número..." value={busquedaPresupuestos} onChange={e=>setBusquedaPresupuestos(e.target.value)}/></div>
                <div className={styles.tblWrap}>
                  <table className={styles.table}>
                    <thead><tr><th>N°</th><th>Fecha</th><th>Cliente</th><th>Vehículo</th><th>Total aprox.</th><th>Acciones</th></tr></thead>
                    <tbody>
                      {presupuestosFiltrados.map(p=>(
                        <tr key={p.id}>
                          <td style={{fontFamily:'monospace',fontSize:'12px'}} onClick={()=>abrirPresupuesto(p)}>{p.numero}</td>
                          <td onClick={()=>abrirPresupuesto(p)} style={{fontSize:'12px',color:'#9AA3B8'}}>{p.fecha?new Date(p.fecha+'T12:00:00').toLocaleDateString('es-AR'):'—'}</td>
                          <td onClick={()=>abrirPresupuesto(p)}>{p.cliente||'—'}</td>
                          <td onClick={()=>abrirPresupuesto(p)}>{p.vehiculo||'—'}</td>
                          <td onClick={()=>abrirPresupuesto(p)}>${formatPeso(totalAproxPresupuesto(p))}</td>
                          <td style={{display:'flex',gap:'5px',cursor:'default'}}>
                            <button className={styles.btnEdit} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>abrirPresupuesto(p)}>Editar</button>
                            <button className={styles.btnDelete} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>borrarPresupuesto(p)}><TrashIcon/></button>
                          </td>
                        </tr>
                      ))}
                      {presupuestosFiltrados.length===0&&<tr><td colSpan="6" style={{textAlign:'center',color:'#6B7488',padding:'2rem'}}>Sin presupuestos guardados todavía</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {vistaPresupuesto==='nuevo'&&(<>
            <div className={styles.card}><div className={styles.cardTitle}>Datos generales</div><div className={styles.formGrid}><div className={styles.formGroup}><label>N° de presupuesto</label><input value={presupuesto.numero} onChange={e=>setPresupuesto({...presupuesto,numero:e.target.value})} placeholder="001-00001"/></div><div className={styles.formGroup}><label>Fecha</label><input type="date" value={presupuesto.fecha} onChange={e=>setPresupuesto({...presupuesto,fecha:e.target.value})}/></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Buscar cliente existente</label><BuscadorCliente trabajos={trabajos} onSeleccionar={seleccionarClientePresupuesto}/></div><div className={styles.formGroup}><label>Cliente</label><input value={presupuesto.cliente} onChange={e=>setPresupuesto({...presupuesto,cliente:e.target.value})} placeholder="Nombre del cliente"/></div><div className={styles.formGroup}><label>Vehículo</label><input value={presupuesto.vehiculo} onChange={e=>setPresupuesto({...presupuesto,vehiculo:e.target.value})} placeholder="Ej: Volkswagen Amarok V6"/></div></div></div>
            <div className={styles.card}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'14px'}}><div className={styles.cardTitle} style={{margin:0}}>Ítems del presupuesto</div><button className={styles.btnPrimary} style={{fontSize:'12px',padding:'6px 12px'}} onClick={()=>setPresupuesto({...presupuesto,items:[...presupuesto.items,{descripcion:'',precio_unitario:'',total:'',es_mano_obra:false}]})}>+ Agregar ítem</button></div>
              <div style={{marginBottom:'12px',padding:'10px 14px',background:'rgba(47,168,255,.12)',borderRadius:'8px',border:'1px solid rgba(47,168,255,.35)',display:'flex',alignItems:'center',gap:'20px'}}><span style={{fontSize:'12px',color:'#2FA8FF',fontWeight:'600'}}>Moneda mano de obra:</span><label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="radio" value="ARS" checked={presupuesto.moneda_mano_obra==='ARS'} onChange={e=>setPresupuesto({...presupuesto,moneda_mano_obra:e.target.value})}/> $ Pesos</label><label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="radio" value="USD" checked={presupuesto.moneda_mano_obra==='USD'} onChange={e=>setPresupuesto({...presupuesto,moneda_mano_obra:e.target.value})}/> USS Dólar</label>{presupuesto.moneda_mano_obra==='USD'&&<span style={{fontSize:'12px',color:'#FF4D4F',fontWeight:'600'}}>El total se mostrará en USS sin conversión a pesos</span>}</div>
              {presupuesto.items.map((item,idx)=>(<div key={idx} style={{background:'#1C2130',border:'1px solid #343B4B',borderRadius:'8px',padding:'12px',marginBottom:'10px'}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'10px'}}><div style={{display:'flex',alignItems:'center',gap:'12px'}}><span style={{fontSize:'12px',fontWeight:'600',color:'#9AA3B8'}}>Ítem {idx+1}</span><label style={{display:'flex',alignItems:'center',gap:'5px',fontSize:'12px',cursor:'pointer',color:'#2FA8FF',fontWeight:'500'}}><input type="checkbox" checked={item.es_mano_obra} onChange={e=>{const items=[...presupuesto.items];items[idx]={...items[idx],es_mano_obra:e.target.checked};setPresupuesto({...presupuesto,items})}}/> Es mano de obra</label></div>{presupuesto.items.length>1&&<button style={{background:'none',border:'none',color:'#FF4D4F',cursor:'pointer',fontSize:'18px',lineHeight:1}} onClick={()=>setPresupuesto({...presupuesto,items:presupuesto.items.filter((_,i)=>i!==idx)})}>✕</button>}</div><div className={styles.formGrid}><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Descripción</label><input value={item.descripcion} onChange={e=>{const items=[...presupuesto.items];items[idx]={...items[idx],descripcion:e.target.value};setPresupuesto({...presupuesto,items})}} placeholder={item.es_mano_obra?'Ej: Reparación de motor...':'Ej: Kit de distribución Alemán'}/></div><div className={styles.formGroup}><label>Precio unitario {item.es_mano_obra?`(${presupuesto.moneda_mano_obra==='USD'?'USS':'$'})`:'(opcional)'}</label><input value={item.precio_unitario} onChange={e=>{const items=[...presupuesto.items];items[idx]={...items[idx],precio_unitario:formatNum(e.target.value)};setPresupuesto({...presupuesto,items})}} placeholder="0"/></div><div className={styles.formGroup}><label>Total {item.es_mano_obra?`(${presupuesto.moneda_mano_obra==='USD'?'USS':'$'})`:'($)'}</label><input value={item.total} onChange={e=>{const items=[...presupuesto.items];items[idx]={...items[idx],total:formatNum(e.target.value)};setPresupuesto({...presupuesto,items})}} placeholder="0"/></div></div></div>))}
              {!usandoUSD&&<>
                <div style={{background:'rgba(46,204,113,.1)',border:'1px solid rgba(46,204,113,.4)',borderRadius:'8px',padding:'12px 16px',marginTop:'4px',marginBottom:'8px'}}><label style={{display:'flex',alignItems:'center',gap:'8px',fontSize:'13px',cursor:'pointer',fontWeight:'600',color:'#2ECC71',marginBottom:'10px'}}><input type="checkbox" checked={presupuesto.aplicar_descuento} onChange={e=>setPresupuesto({...presupuesto,aplicar_descuento:e.target.checked})}/>Aplicar descuento</label>{presupuesto.aplicar_descuento&&<div className={styles.formGrid}><div className={styles.formGroup}><label>Concepto del descuento</label><input value={presupuesto.descuento_concepto} onChange={e=>setPresupuesto({...presupuesto,descuento_concepto:e.target.value})} placeholder="Ej: Descuento por diagnóstico"/></div><div className={styles.formGroup}><label>Monto a descontar ($)</label><input value={presupuesto.descuento_monto} onChange={e=>setPresupuesto({...presupuesto,descuento_monto:formatNum(e.target.value)})} placeholder="100.000"/></div></div>}</div>
                <div style={{background:'rgba(47,168,255,.12)',border:'1px solid rgba(47,168,255,.35)',borderRadius:'8px',padding:'12px 16px',marginBottom:'8px'}}><label style={{display:'flex',alignItems:'center',gap:'8px',fontSize:'13px',cursor:'pointer',fontWeight:'600',color:'#2FA8FF',marginBottom:'10px'}}><input type="checkbox" checked={presupuesto.mostrar_transferencia} onChange={e=>setPresupuesto({...presupuesto,mostrar_transferencia:e.target.checked})}/>Mostrar precio transferencia / efectivo (descuento)</label>{presupuesto.mostrar_transferencia&&<div><div style={{fontSize:'12px',color:'#9AA3B8',marginBottom:'8px'}}>Aplicar recargo del 20% sobre:</div><div style={{display:'flex',gap:'16px',flexWrap:'wrap'}}><label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="checkbox" checked={presupuesto.transferencia_repuestos} onChange={e=>setPresupuesto({...presupuesto,transferencia_repuestos:e.target.checked})}/> Repuestos</label><label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="checkbox" checked={presupuesto.transferencia_mano_obra} onChange={e=>setPresupuesto({...presupuesto,transferencia_mano_obra:e.target.checked})}/> Mano de obra</label></div><div style={{marginTop:'12px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px'}}><div style={{background:'#1B4CFF',color:'#fff',borderRadius:'8px',padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontSize:'12px',fontWeight:'600'}}>Transferencia</span><span style={{fontSize:'16px',fontWeight:'900'}}>${formatPeso(Math.round(totalTransferencia))}</span></div><div style={{background:'#2ECC71',color:'#0B0D12',borderRadius:'8px',padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontSize:'12px',fontWeight:'600'}}>Efectivo (descuento)</span><span style={{fontSize:'16px',fontWeight:'900'}}>${formatPeso(Math.round(totalEfectivo))}</span></div></div></div>}{!presupuesto.mostrar_transferencia&&<div style={{background:'#1B4CFF',color:'#fff',borderRadius:'8px',padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'4px'}}><span style={{fontSize:'12px',fontWeight:'600'}}>TOTAL</span><span style={{fontSize:'16px',fontWeight:'900'}}>${formatPeso(Math.round(totalEfectivo))}</span></div>}</div>
              </>}
              {usandoUSD&&<div style={{background:'#1B4CFF',color:'#fff',borderRadius:'8px',padding:'12px 16px',marginTop:'4px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontSize:'13px',fontWeight:'600'}}>TOTAL MANO DE OBRA</span><span style={{fontSize:'18px',fontWeight:'900'}}>USS {formatPeso(totalManoObraUSD)}</span></div>}
            </div>
            <div className={styles.card}><div className={styles.cardTitle}>Notas / Observaciones</div><div className={styles.formGroup}><label>Una por línea</label><textarea value={presupuesto.notas} onChange={e=>setPresupuesto({...presupuesto,notas:e.target.value})} placeholder={'Kit de distribución de origen Alemán.\nRepuestos originales. Trabajo garantizado.'} style={{minHeight:'80px'}}/></div></div>
            <div className={styles.formActions}><button className={styles.btn} onClick={nuevoPresupuesto}>Limpiar</button><button className={styles.btn} onClick={guardarPresupuesto} disabled={guardandoPresupuesto}>{guardandoPresupuesto?'Guardando...':'Guardar'}</button><button className={styles.btnPrimary} onClick={imprimirPresupuesto}>Imprimir presupuesto</button></div>
            </>)}
          </div>
        )}
{seccion==='recibo'&&admin&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Nuevo recibo</h1><div style={{display:'flex',gap:'8px',alignItems:'center',flexWrap:'wrap'}}><button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button><button className={styles.btnPrimary} onClick={imprimirRecibo}>Imprimir</button></div></div>
            <div className={styles.divider}></div>
            <div className={styles.card}><div className={styles.cardTitle}>Datos del recibo</div><div className={styles.formGrid}><div className={styles.formGroup}><label>N° de recibo</label><input value={recibo.numero} onChange={e=>setRecibo({...recibo,numero:e.target.value})} placeholder="001-00001"/></div><div className={styles.formGroup}><label>Fecha</label><input type="date" value={recibo.fecha} onChange={e=>setRecibo({...recibo,fecha:e.target.value})}/></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Buscar cliente existente</label><BuscadorCliente trabajos={trabajos} onSeleccionar={seleccionarClienteRecibo}/></div><div className={styles.formGroup}><label>Cliente</label><input value={recibo.cliente} onChange={e=>setRecibo({...recibo,cliente:e.target.value})} placeholder="Nombre del cliente"/></div><div className={styles.formGroup}><label>Vehículo</label><input value={recibo.vehiculo} onChange={e=>setRecibo({...recibo,vehiculo:e.target.value})} placeholder="Ej: VW Amarok V6"/></div><div className={styles.formGroup}><label>Patente</label><input value={recibo.patente} {...patenteHandlers(recibo.patente,v=>setRecibo({...recibo,patente:v}))} placeholder="AB 123 CD"/><div style={{fontSize:'11px',color:'#6B7488',marginTop:'4px'}}>No hace falta poner el espacio, se agrega solo</div></div><div className={styles.formGroup}><label>Forma de pago</label><select value={recibo.forma_pago} onChange={e=>setRecibo({...recibo,forma_pago:e.target.value})}><option>Efectivo</option><option>Transferencia</option><option>Tarjeta de débito</option><option>Tarjeta de crédito</option><option>Cheque</option></select></div></div></div>
            <div className={styles.card}><div className={styles.cardTitle}>Monto</div><div style={{marginBottom:'12px',padding:'10px 14px',background:'rgba(47,168,255,.12)',borderRadius:'8px',border:'1px solid rgba(47,168,255,.35)',display:'flex',alignItems:'center',gap:'20px'}}><span style={{fontSize:'12px',color:'#2FA8FF',fontWeight:'600'}}>Moneda:</span><label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="radio" value="ARS" checked={recibo.moneda==='ARS'} onChange={e=>setRecibo({...recibo,moneda:e.target.value})}/> $ Pesos</label><label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="radio" value="USD" checked={recibo.moneda==='USD'} onChange={e=>setRecibo({...recibo,moneda:e.target.value})}/> USS Dólar</label></div><div className={styles.formGrid}><div className={styles.formGroup}><label>Monto ({recibo.moneda==='USD'?'USS':'$'})</label><input value={recibo.monto} onChange={e=>setRecibo({...recibo,monto:formatNum(e.target.value)})} placeholder="0"/></div></div><div className={styles.formGroup} style={{marginTop:'10px'}}><label>Concepto</label><textarea value={recibo.concepto} onChange={e=>setRecibo({...recibo,concepto:e.target.value})} placeholder="Ej: Pago total por reparación de motor..." style={{minHeight:'70px'}}/></div><div className={styles.formGroup} style={{marginTop:'10px'}}><label>Observaciones (opcional)</label><textarea value={recibo.observaciones} onChange={e=>setRecibo({...recibo,observaciones:e.target.value})} placeholder="Notas adicionales..." style={{minHeight:'50px'}}/></div></div>
            <div className={styles.formActions}><button className={styles.btn} onClick={()=>setRecibo({numero:formatNumeroDoc(numeracion.recibo),fecha:new Date().toISOString().split('T')[0],cliente:'',vehiculo:'',patente:'',trabajo_id:'',concepto:'',monto:'',moneda:'ARS',forma_pago:'Efectivo',observaciones:''})}>Limpiar</button><button className={styles.btnPrimary} onClick={imprimirRecibo}>Imprimir recibo</button></div>
          </div>
        )}

        {seccion==='checklist'&&(
          <div>
            <div className={styles.topBar}>
              <h1 className={styles.pageTitle}>{CHECKLIST_TITULO_POR_TIPO[tipoChecklist]}</h1>
              <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
                <button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button>
                <button className={`${styles.btn} ${tipoChecklist==='entrega'?styles.navActive:''}`} onClick={()=>{setTipoChecklist('entrega');setVistaChecklist('lista');setEditandoChecklist(false);setChecklistActivo(null)}}>Entrega</button>
                <button className={`${styles.btn} ${tipoChecklist==='inyectores'?styles.navActive:''}`} onClick={()=>{setTipoChecklist('inyectores');setVistaChecklist('lista');setEditandoChecklist(false);setChecklistActivo(null)}}>Inyectores</button>
              </div>
            </div>
            <div className={styles.divider}></div>
            <div style={{display:'flex',gap:'8px',flexWrap:'wrap',marginBottom:'14px'}}>
              <button className={`${styles.btn} ${vistaChecklist==='lista'?styles.navActive:''}`} onClick={()=>{setVistaChecklist('lista');setEditandoChecklist(false);setChecklistActivo(null)}}>Ver registros</button>
              {tipoChecklist==='inyectores'&&<button className={`${styles.btn} ${vistaChecklist==='procedimiento'?styles.navActive:''}`} onClick={()=>setVistaChecklist('procedimiento')}>Ver procedimiento</button>}
              <button className={styles.btnPrimary} onClick={()=>{setVistaChecklist('nuevo');setEditandoChecklist(false);setFormChecklist({trabajo_id:'',vehiculo:'',patente:'',color:'',tipo:tipoChecklist,fecha_entrega:new Date().toISOString().split('T')[0],mecanico:'',observacion_general:'',items:itemsVacios(tipoChecklist)});setFotosChecklistSubidas([]);setCargarServiceChecklist(false);setFormServiceChecklist({km:'',aceite:'',filtro_aceite:'',filtro_aire:'',aditivo:'',filtro_combustible:'',engrase:false,caja:false,diferencial:false,proximo_km:'',correa_km:'',correa_proximo_km:'',observaciones:''})}}>+ Nuevo checklist</button>
            </div>
            {!admin&&!empleadoActual&&vistaChecklist==='lista'&&<div className={styles.card} style={{marginBottom:'1rem'}}><div className={styles.cardTitle}>¿Quién sos?</div><div style={{display:'flex',gap:'8px',flexWrap:'wrap',marginTop:'8px'}}>{mecanicos.map(e=><button key={e.id} className={styles.btnPrimary} style={{fontSize:'13px',padding:'8px 16px'}} onClick={()=>setEmpleadoActual(e.nombre)}>{e.nombre}</button>)}</div></div>}
            {!admin&&empleadoActual&&<div style={{background:'rgba(47,168,255,.12)',border:'1px solid rgba(47,168,255,.35)',borderRadius:'8px',padding:'8px 14px',marginBottom:'12px',fontSize:'13px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><span>Mostrando registros de <b>{empleadoActual}</b></span><button className={styles.btn} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>setEmpleadoActual('')}>Cambiar</button></div>}
            {vistaChecklist==='procedimiento'&&(
              <div className={styles.card}>
                <div className={styles.cardTitle}>Procedimiento de reparación de inyectores</div>
                <div style={{background:'rgba(245,183,0,.12)',border:'1px solid rgba(245,183,0,.4)',borderRadius:'8px',padding:'12px 14px',marginBottom:'14px',fontSize:'13px',color:'#F5B700',fontWeight:'600'}}>Cuando hay trabajos de inyectores, los hace una sola persona por completo.</div>
                <div style={{display:'flex',flexDirection:'column',gap:'0'}}>
                  {PROCEDIMIENTO_INYECTORES.map((paso,idx)=>(
                    <div key={idx} style={{display:'flex',gap:'14px',padding:'14px 0',borderBottom:idx<PROCEDIMIENTO_INYECTORES.length-1?'1px solid #262B38':'none'}}>
                      <div style={{width:'28px',height:'28px',borderRadius:'50%',background:'rgba(47,168,255,.12)',color:'#2FA8FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'13px',fontWeight:'700',flexShrink:0}}>{idx+1}</div>
                      <div>
                        <div style={{fontSize:'14px',fontWeight:'600',color:'#EEF1F7',marginBottom:'2px'}}>{paso.titulo}</div>
                        <div style={{fontSize:'13px',color:'#9AA3B8',lineHeight:1.5}}>{paso.descripcion}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {vistaChecklist==='nuevo'&&(
              <div>
                {(formChecklist.tipo||tipoChecklist)==='entrega'&&(
                  <div style={{marginBottom:'1rem',padding:'12px 16px',background:'rgba(245,183,0,.12)',border:'1px solid rgba(245,183,0,.4)',borderRadius:'8px',display:'flex',alignItems:'center',gap:'10px'}}>
                    <span style={{fontSize:'13px',color:'#F5B700',fontWeight:'700'}}>Recordá pegarle el sticker del taller al vehículo antes de entregarlo.</span>
                  </div>
                )}
                <div className={styles.card}>
                  <div className={styles.cardTitle}>{editandoChecklist?'Editar checklist':'Datos del vehículo'}</div>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Buscar cliente</label><BuscadorCliente trabajos={trabajos} onSeleccionar={seleccionarClienteChecklist}/></div>
                    <div className={styles.formGroup}><label>Vehículo</label><input value={formChecklist.vehiculo} onChange={e=>setFormChecklist({...formChecklist,vehiculo:e.target.value})} placeholder="VW Amarok V6"/></div>
                    <div className={styles.formGroup}><label>Patente{cargarServiceChecklist?' *':''}</label><input value={formChecklist.patente} {...patenteHandlers(formChecklist.patente,v=>setFormChecklist({...formChecklist,patente:v}))} placeholder="AB 123 CD"/><div style={{fontSize:'11px',color:'#6B7488',marginTop:'4px'}}>No hace falta poner el espacio, se agrega solo{cargarServiceChecklist?' · Hace falta para cargar el service':''}</div></div>
                    <div className={styles.formGroup}><label>Color</label><input value={formChecklist.color} onChange={e=>setFormChecklist({...formChecklist,color:e.target.value})} placeholder="Blanco"/></div>
                    <div className={styles.formGroup}><label>Fecha de entrega</label><input type="date" value={formChecklist.fecha_entrega} onChange={e=>setFormChecklist({...formChecklist,fecha_entrega:e.target.value})}/></div>
                  </div>
                </div>
                <div className={styles.card}>
                  <div className={styles.cardTitle}>Mecánico</div>
                  <div className={styles.formGroup}><select value={formChecklist.mecanico} onChange={e=>setFormChecklist({...formChecklist,mecanico:e.target.value})}><option value="">— Seleccioná tu nombre —</option>{mecanicos.map(m=><option key={m.id} value={m.nombre}>{m.nombre}</option>)}</select></div>
                </div>
                <div className={styles.card}>
                  <div className={styles.cardTitle}>Checklist</div>
                  <div style={{display:'flex',flexDirection:'column',gap:'0'}}>
                    {CHECKLIST_ITEMS_POR_TIPO[formChecklist.tipo||tipoChecklist].map((item,idx)=>(
                      <Fragment key={item}>
                      <div style={{display:'grid',gridTemplateColumns:'1fr auto auto 1fr',gap:'8px',alignItems:'center',padding:'10px 0',borderBottom:'1px solid #262B38'}}>
                        <span style={{fontSize:'13px',fontWeight:'500',color:'#EEF1F7'}}>{item}</span>
                        <label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer',padding:'6px 12px',borderRadius:'6px',background:formChecklist.items[item]?.valor==='si'?'rgba(46,204,113,.12)':'#1C2130',border:'1px solid',borderColor:formChecklist.items[item]?.valor==='si'?'rgba(46,204,113,.4)':'#343B4B',whiteSpace:'nowrap'}}>
                          <input type="radio" name={`item-${idx}`} value="si" checked={formChecklist.items[item]?.valor==='si'} onChange={()=>setFormChecklist({...formChecklist,items:{...formChecklist.items,[item]:{...formChecklist.items[item],valor:'si'}}})}/>
                          <span style={{color:formChecklist.items[item]?.valor==='si'?'#2ECC71':'#9AA3B8'}}>✓ Sí</span>
                        </label>
                        <label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer',padding:'6px 12px',borderRadius:'6px',background:formChecklist.items[item]?.valor==='no'?'rgba(255,77,79,.1)':'#1C2130',border:'1px solid',borderColor:formChecklist.items[item]?.valor==='no'?'rgba(255,77,79,.4)':'#343B4B',whiteSpace:'nowrap'}}>
                          <input type="radio" name={`item-${idx}`} value="no" checked={formChecklist.items[item]?.valor==='no'} onChange={()=>setFormChecklist({...formChecklist,items:{...formChecklist.items,[item]:{...formChecklist.items[item],valor:'no'}}})}/>
                          <span style={{color:formChecklist.items[item]?.valor==='no'?'#FF4D4F':'#9AA3B8'}}>✗ No</span>
                        </label>
                        <input value={formChecklist.items[item]?.obs||''} onChange={e=>setFormChecklist({...formChecklist,items:{...formChecklist.items,[item]:{...formChecklist.items[item],obs:e.target.value}}})} placeholder="Observación..." style={{fontSize:'12px'}}/>
                      </div>
                      {tipoChecklist==='inyectores'&&item==='FOTO DE CÓDIGO DE INYECTORES CARGADA EN LA PÁGINA'&&(
                        <div style={{padding:'8px 0 14px',borderBottom:'1px solid #262B38',display:'flex',flexDirection:'column',gap:'8px'}}>
                          <input type="file" accept="image/*" multiple ref={fileChecklistFotoRef} style={{display:'none'}} onChange={subirFotosChecklist}/>
                          <button type="button" className={styles.btnPrimary} style={{width:'fit-content',fontSize:'12.5px',padding:'6px 12px'}} onClick={()=>fileChecklistFotoRef.current.click()}>{subiendoFotoChecklist?'Subiendo...':'Subir foto'}</button>
                          {!formChecklist.trabajo_id&&<span style={{fontSize:'11.5px',color:'#6B7488'}}>Elegí primero el cliente/vehículo arriba para poder subir fotos.</span>}
                          {fotosChecklistSubidas.length>0&&<div style={{display:'flex',gap:'6px',flexWrap:'wrap'}}>{fotosChecklistSubidas.map(f=><img key={f.id} src={f.url} alt="foto" style={{width:'52px',height:'52px',objectFit:'cover',borderRadius:'6px',border:'1px solid #343B4B'}}/>)}</div>}
                        </div>
                      )}
                      </Fragment>
                    ))}
                  </div>
                  <div className={styles.formGroup} style={{marginTop:'16px'}}><label>Observaciones generales (interno, no se imprime)</label><textarea value={formChecklist.observacion_general} onChange={e=>setFormChecklist({...formChecklist,observacion_general:e.target.value})} placeholder="Notas adicionales..." style={{minHeight:'60px'}}/></div>
                </div>
                {(formChecklist.tipo||tipoChecklist)==='entrega'&&(
                  <div className={styles.card}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:cargarServiceChecklist?'14px':'0'}}>
                      <div className={styles.cardTitle} style={{margin:0}}>Service</div>
                      <label style={{display:'flex',alignItems:'center',gap:'8px',fontSize:'13px',cursor:'pointer',fontWeight:'600',color:'#2FA8FF'}}>
                        <input type="checkbox" checked={cargarServiceChecklist} onChange={e=>setCargarServiceChecklist(e.target.checked)}/>
                        Cargar datos del service
                      </label>
                    </div>
                    {cargarServiceChecklist&&<>
                      <div style={{fontSize:'12px',color:'#6B7488',marginBottom:'14px'}}>Se guarda junto con el checklist y queda disponible para que el cliente lo consulte en /service.</div>
                      <div className={styles.formGrid}>
                        <div className={styles.formGroup}><label>Km actual *</label><input inputMode="numeric" value={formServiceChecklist.km} onChange={e=>setFormServiceChecklist({...formServiceChecklist,km:formatNum(e.target.value)})} placeholder="85.000"/></div>
                        <div className={styles.formGroup}><label>Próximo cambio (km)</label><input inputMode="numeric" value={formServiceChecklist.proximo_km} onChange={e=>setFormServiceChecklist({...formServiceChecklist,proximo_km:formatNum(e.target.value)})} placeholder="90.000"/></div>
                        <div className={styles.formGroup}><label>Aceite</label><input value={formServiceChecklist.aceite} onChange={e=>setFormServiceChecklist({...formServiceChecklist,aceite:e.target.value})} placeholder="10W40 SINTÉTICO"/></div>
                        <div className={styles.formGroup}><label>Filtro de aceite</label><input value={formServiceChecklist.filtro_aceite} onChange={e=>setFormServiceChecklist({...formServiceChecklist,filtro_aceite:e.target.value})} placeholder="ORIGINAL"/></div>
                        <div className={styles.formGroup}><label>Filtro de aire</label><input value={formServiceChecklist.filtro_aire} onChange={e=>setFormServiceChecklist({...formServiceChecklist,filtro_aire:e.target.value})} placeholder="ORIGINAL"/></div>
                        <div className={styles.formGroup}><label>Filtro de combustible</label><input value={formServiceChecklist.filtro_combustible} onChange={e=>setFormServiceChecklist({...formServiceChecklist,filtro_combustible:e.target.value})} placeholder="ORIGINAL"/></div>
                        <div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Aditivo</label><input value={formServiceChecklist.aditivo} onChange={e=>setFormServiceChecklist({...formServiceChecklist,aditivo:e.target.value})} placeholder="SÍ / NO / MARCA"/></div>
                      </div>
                      <div style={{display:'flex',gap:'16px',flexWrap:'wrap',margin:'4px 0 14px'}}>
                        <label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="checkbox" checked={formServiceChecklist.engrase} onChange={e=>setFormServiceChecklist({...formServiceChecklist,engrase:e.target.checked})}/> Engrase</label>
                        <label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="checkbox" checked={formServiceChecklist.caja} onChange={e=>setFormServiceChecklist({...formServiceChecklist,caja:e.target.checked})}/> Caja</label>
                        <label style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'13px',cursor:'pointer'}}><input type="checkbox" checked={formServiceChecklist.diferencial} onChange={e=>setFormServiceChecklist({...formServiceChecklist,diferencial:e.target.checked})}/> Diferencial</label>
                      </div>
                      <div className={styles.formGrid}>
                        <div className={styles.formGroup}><label>Correa hecha a los km</label><input inputMode="numeric" value={formServiceChecklist.correa_km} onChange={e=>setFormServiceChecklist({...formServiceChecklist,correa_km:formatNum(e.target.value)})} placeholder="60.000"/></div>
                        <div className={styles.formGroup}><label>Correa próximo cambio (km)</label><input inputMode="numeric" value={formServiceChecklist.correa_proximo_km} onChange={e=>setFormServiceChecklist({...formServiceChecklist,correa_proximo_km:formatNum(e.target.value)})} placeholder="160.000"/></div>
                        <div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Observaciones del service</label><textarea value={formServiceChecklist.observaciones} onChange={e=>setFormServiceChecklist({...formServiceChecklist,observaciones:e.target.value})} placeholder="Ej: no aplica correa a este motor"/></div>
                      </div>
                    </>}
                  </div>
                )}
                <div className={styles.formActions}>
                  <button className={styles.btn} onClick={()=>{setVistaChecklist('lista');setEditandoChecklist(false);setChecklistActivo(null);setCargarServiceChecklist(false)}}>Cancelar</button>
                  <button className={styles.btnPrimary} onClick={guardarChecklist} disabled={guardandoChecklist}>{guardandoChecklist?'Guardando...':(editandoChecklist?'Actualizar checklist':'Guardar checklist')}</button>
                </div>
              </div>
            )}
            {vistaChecklist==='lista'&&(
              <div>
                <div className={styles.searchBar} style={{marginBottom:'12px'}}><input type="text" placeholder="Buscar por vehículo, patente o mecánico..." value={busquedaChecklist} onChange={e=>setBusquedaChecklist(e.target.value)}/></div>
                {checklistsFiltrados.length===0?<div style={{color:'#6B7488',fontSize:'14px',textAlign:'center',padding:'3rem'}}>{!admin&&!empleadoActual?'Seleccioná tu nombre arriba para ver tus registros':'No hay checklists registrados todavía'}</div>:(
                  <div className={styles.tblWrap}><table className={styles.table}><thead><tr><th>Fecha</th><th>Vehículo</th><th>Patente</th><th>Mecánico</th><th>Acciones</th></tr></thead><tbody>{checklistsAgrupados.slice(0,limiteChecklists).map(g=>{const abierto=!!gruposChecklistAbiertos[g.key];return(<Fragment key={g.key}>
                    <tr>
                      <td style={{fontSize:'12px',color:'#9AA3B8'}}>{g.principal.fecha_entrega?new Date(g.principal.fecha_entrega+'T12:00:00').toLocaleDateString('es-AR'):'—'}</td>
                      <td onClick={()=>setChecklistActivo(g.principal)} style={{cursor:'pointer'}}><b>{g.principal.vehiculo||'—'}</b>{g.count>1&&<span onClick={e=>{e.stopPropagation();setGruposChecklistAbiertos(s=>({...s,[g.key]:!s[g.key]}))}} style={{marginLeft:'8px',fontSize:'11px',fontWeight:'700',color:'#2FA8FF',background:'rgba(47,168,255,.12)',border:'1px solid rgba(47,168,255,.35)',borderRadius:'10px',padding:'2px 8px',cursor:'pointer'}}>{abierto?'▲':'▼'} {g.count} checklists</span>}</td>
                      <td onClick={()=>setChecklistActivo(g.principal)} style={{cursor:'pointer'}}>{g.principal.patente||'—'}</td>
                      <td>{g.principal.mecanico||'—'}</td>
                      <td style={{display:'flex',gap:'5px'}}>
                        <button className={styles.btn} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>setChecklistActivo(g.principal)}>Ver</button>
                        <button className={styles.btnPrimary} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>abrirEditarChecklist(g.principal)}>Editar</button>
                        <button className={styles.btn} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>imprimirChecklist(g.principal)}>Imprimir</button>
                        {admin&&<button className={styles.btnDelete} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>borrarChecklist(g.principal.id)}><TrashIcon/></button>}
                      </td>
                    </tr>
                    {abierto&&g.historial.map(ch=>(<tr key={ch.id} style={{opacity:.75,background:'#171B25'}}>
                      <td style={{fontSize:'12px',color:'#9AA3B8'}}>{ch.fecha_entrega?new Date(ch.fecha_entrega+'T12:00:00').toLocaleDateString('es-AR'):'—'}</td>
                      <td onClick={()=>setChecklistActivo(ch)} style={{cursor:'pointer'}}>{ch.vehiculo||'—'}</td>
                      <td onClick={()=>setChecklistActivo(ch)} style={{cursor:'pointer'}}>{ch.patente||'—'}</td>
                      <td>{ch.mecanico||'—'}</td>
                      <td style={{display:'flex',gap:'5px'}}>
                        <button className={styles.btn} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>setChecklistActivo(ch)}>Ver</button>
                        <button className={styles.btnPrimary} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>abrirEditarChecklist(ch)}>Editar</button>
                        <button className={styles.btn} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>imprimirChecklist(ch)}>Imprimir</button>
                        {admin&&<button className={styles.btnDelete} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>borrarChecklist(ch.id)}><TrashIcon/></button>}
                      </td>
                    </tr>))}
                  </Fragment>)})}</tbody></table>{checklistsAgrupados.length>limiteChecklists&&<button className={styles.btn} style={{width:'100%',marginTop:'10px'}} onClick={()=>setLimiteChecklists(l=>l+40)}>Ver más ({checklistsAgrupados.length-limiteChecklists} restantes)</button>}</div>
                )}
              </div>
            )}
          </div>
        )}

        {seccion==='empleados'&&admin&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Empleados</h1><button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button></div>
            <div className={styles.divider}></div>
            <div className={styles.card}><div className={styles.cardTitle}>Agregar empleado</div><div className={styles.formGrid}><div className={styles.formGroup}><label>Nombre</label><input value={nuevoEmpleado.nombre} onChange={e=>setNuevoEmpleado({...nuevoEmpleado,nombre:e.target.value})} placeholder="NOMBRE APELLIDO"/></div><div className={styles.formGroup}><label>Rol</label><select value={nuevoEmpleado.rol} onChange={e=>setNuevoEmpleado({...nuevoEmpleado,rol:e.target.value})}><option value="mecanico">Mecánico</option><option value="encargado">Encargado</option></select></div></div><button className={styles.btnPrimary} style={{marginTop:'8px'}} onClick={agregarEmpleado} disabled={guardandoEmpleado}>{guardandoEmpleado?'Agregando...':'+ Agregar'}</button></div>
            <div className={styles.card}><div className={styles.cardTitle}>Mecánicos</div>{mecanicos.length===0?<div style={{color:'#6B7488',fontSize:'13px'}}>Sin mecánicos</div>:<div style={{display:'flex',flexDirection:'column',gap:'6px'}}>{mecanicos.map(e=><div key={e.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 12px',background:'#1C2130',borderRadius:'6px',border:'1px solid #343B4B'}}><span style={{fontSize:'13px',fontWeight:'500'}}>{e.nombre}</span><button className={styles.btnDelete} style={{fontSize:'11px',padding:'4px 8px'}} onClick={()=>borrarEmpleado(e.id)}><TrashIcon/></button></div>)}</div>}</div>
          </div>
        )}

        {seccion==='nuevo'&&admin&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Nuevo cliente</h1><button className={styles.btn} onClick={()=>setSeccion('clientes')}>Cancelar</button></div>
            <div className={styles.divider}></div>
            {mensaje&&<div className={styles.mensaje}>{mensaje}</div>}
            <form onSubmit={guardarCliente}>
              <div className={styles.card}><div className={styles.cardTitle}>Datos del cliente</div><div className={styles.formGrid}><div className={styles.formGroup}><label>Nombre y apellido *</label><input required value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} placeholder="Juan García"/></div><div className={styles.formGroup}><label>Teléfono</label><input value={form.telefono} onChange={e=>setForm({...form,telefono:e.target.value})} placeholder="223 000-0000"/></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Email</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="juan@email.com"/></div></div></div>
              <div className={styles.card}><div className={styles.cardTitle}>Datos del vehículo</div><div className={styles.formGrid}><div className={styles.formGroup}><label>Marca y modelo *</label><input required value={form.marca_modelo} onChange={e=>setForm({...form,marca_modelo:e.target.value})} placeholder="VW Amarok V6"/></div><div className={styles.formGroup}><label>Patente</label><input value={form.patente} {...patenteHandlers(form.patente,v=>setForm({...form,patente:v}))} placeholder="AB 123 CD"/><div style={{fontSize:'11px',color:'#6B7488',marginTop:'4px'}}>No hace falta poner el espacio, se agrega solo</div></div><div className={styles.formGroup}><label>Año</label><input value={form.anio} onChange={e=>setForm({...form,anio:e.target.value})} placeholder="2022"/></div><div className={styles.formGroup}><label>Kilometraje</label><input value={form.kilometraje} onChange={e=>setForm({...form,kilometraje:e.target.value})} placeholder="85.000 km"/></div><div className={styles.formGroup}><label>Color</label><input value={form.color} onChange={e=>setForm({...form,color:e.target.value})} placeholder="Ej: Blanco, Negro..."/></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Motivo de ingreso</label><textarea value={form.motivo} onChange={e=>setForm({...form,motivo:e.target.value})} placeholder="Reparación de motor. Cambio de distribución. Service completo."/></div><div className={styles.formGroup}><label>Fecha de ingreso</label><input type="datetime-local" value={form.fecha_ingreso_manual} onChange={e=>setForm({...form,fecha_ingreso_manual:e.target.value})}/></div><div className={styles.formGroup}><label>Llegó en</label><select value={form.llego_en_grua?'grua':'andando'} onChange={e=>setForm({...form,llego_en_grua:e.target.value==='grua'})}><option value="andando">Andando</option><option value="grua">En grúa</option></select></div><div className={styles.formGroup}><label>Tiene seguro</label><select value={form.tiene_seguro?'si':'no'} onChange={e=>setForm({...form,tiene_seguro:e.target.value==='si'})}><option value="no">No</option><option value="si">Sí</option></select></div><div className={styles.formGroup}><label>Mecánico</label><input value={form.mecanico} onChange={e=>setForm({...form,mecanico:e.target.value})} placeholder="Agus D."/></div><div className={styles.formGroup}><label>Estado</label><select value={form.estado} onChange={e=>setForm({...form,estado:e.target.value})}><option>Diagnóstico</option><option>En proceso</option><option>En espera</option><option>Desarmando</option><option>Listo</option></select></div><div className={styles.formGroup} style={{gridColumn:'1/-1'}}><label>Taller</label><select value={form.taller} onChange={e=>setForm({...form,taller:e.target.value})}><option>Malvinas 2084</option><option>Malvinas 3906</option></select></div></div></div>
              <div className={styles.card}><div className={styles.cardTitle}>Fotos del vehículo</div><input type="file" accept="image/*" multiple ref={fileNuevoRef} style={{display:'none'}} onChange={e=>{setFotoNuevo(prev=>[...prev,...Array.from(e.target.files)]);e.target.value=''}}/><button type="button" className={styles.btnPrimary} onClick={()=>fileNuevoRef.current.click()}>{fotoNuevo.length>0?`✓ ${fotoNuevo.length} foto(s)`:'+ Seleccionar fotos'}</button>{fotoNuevo.length>0&&<div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'8px',marginTop:'12px'}}>{fotoNuevo.map((f,i)=><div key={i} style={{position:'relative'}}><img src={URL.createObjectURL(f)} alt="preview" style={{width:'100%',aspectRatio:'4/3',objectFit:'cover',borderRadius:'8px'}}/><button type="button" className={styles.fotoBorrar} onClick={()=>setFotoNuevo(fotoNuevo.filter((_,j)=>j!==i))}>✕</button></div>)}</div>}</div>
              <div className={styles.formActions}><button type="button" className={styles.btn} onClick={()=>setSeccion('clientes')}>Cancelar</button><button type="submit" className={styles.btnPrimary} disabled={guardandoCliente}>{guardandoCliente?'Guardando...':'Registrar cliente'}</button></div>
            </form>
          </div>
        )}

        {seccion==='informe'&&admin&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Informe mensual</h1><div style={{display:'flex',gap:'8px',alignItems:'center'}}><button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button><input type="month" value={mesInforme} onChange={e=>setMesInforme(e.target.value)} style={{padding:'8px 12px',borderRadius:'6px',border:'1px solid #343B4B',background:'#171B25',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/><button className={styles.btnSuccess} onClick={exportarInformeExcel}>Exportar a Excel</button><button className={styles.btnPrimary} onClick={imprimirInforme}>Imprimir informe</button></div></div>
            <div className={styles.divider}></div>
            {(()=>{const{ingresados,salidos,marcaTop,marcasCount,nombreMes}=generarInforme();return<div><div style={{marginBottom:'12px',fontSize:'14px',fontWeight:'600',color:'#9AA3B8',textTransform:'capitalize'}}>{nombreMes}</div><div className={styles.stats} style={{marginBottom:'1.5rem'}}><div className={styles.stat} style={{cursor:'default'}}><div className={styles.statN}>{ingresados.length}</div><div className={styles.statL}>Ingresados</div></div><div className={styles.stat} style={{cursor:'default'}}><div className={styles.statN}>{salidos.length}</div><div className={styles.statL}>Entregados</div></div><div className={styles.stat} style={{cursor:'default'}}><div className={styles.statN} style={{fontSize:'18px',color:'#2ECC71'}}>{marcaTop?marcaTop[0]:'—'}</div><div className={styles.statL}>Marca frecuente{marcaTop?` (${marcaTop[1]})`:''}</div></div><div className={styles.stat} style={{cursor:'default'}}><div className={styles.statN} style={{fontSize:'16px'}}>{Object.keys(marcasCount).length}</div><div className={styles.statL}>Marcas distintas</div></div></div><div className={styles.card}><div className={styles.cardTitle}>Vehículos ingresados ({ingresados.length})</div>{ingresados.length===0?<div style={{color:'#6B7488',fontSize:'13px'}}>Sin ingresos este mes</div>:<table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Taller</th><th>Ingreso</th></tr></thead><tbody>{ingresados.map((t,i)=><tr key={t.id} onClick={()=>verDetalle(t)}><td style={{color:'#6B7488'}}>{i+1}</td><td><b>{t.vehiculos?.marca_modelo}</b></td><td>{t.vehiculos?.clientes?.nombre}</td><td>{t.vehiculos?.patente}</td><td>{t.taller}</td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{new Date(t.fecha_ingreso).toLocaleDateString('es-AR')}</td></tr>)}</tbody></table>}</div><div className={styles.card}><div className={styles.cardTitle}>Vehículos entregados ({salidos.length})</div>{salidos.length===0?<div style={{color:'#6B7488',fontSize:'13px'}}>Sin entregas este mes</div>:<table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Taller</th><th>Entrega</th></tr></thead><tbody>{salidos.map((t,i)=><tr key={t.id} onClick={()=>verDetalle(t)}><td style={{color:'#6B7488'}}>{i+1}</td><td><b>{t.vehiculos?.marca_modelo}</b></td><td>{t.vehiculos?.clientes?.nombre}</td><td>{t.vehiculos?.patente}</td><td>{t.taller}</td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{new Date(t.fecha_salida).toLocaleDateString('es-AR')}</td></tr>)}</tbody></table>}</div><div className={styles.card}><div className={styles.cardTitle}>Marcas atendidas</div><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))',gap:'8px'}}>{Object.entries(marcasCount).sort((a,b)=>b[1]-a[1]).map(([marca,n])=><div key={marca} style={{background:'#1C2130',borderRadius:'8px',padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center',border:'1px solid #343B4B'}}><span style={{fontSize:'13px',color:'#9AA3B8',fontWeight:'500'}}>{marca}</span><span style={{fontSize:'20px',fontWeight:'700',color:'#2FA8FF'}}>{n}</span></div>)}{Object.keys(marcasCount).length===0&&<div style={{color:'#6B7488',fontSize:'13px'}}>Sin datos este mes</div>}</div></div></div>})()}
          </div>
        )}

        {seccion==='informe-taller'&&admin&&(
          <div>
            <div className={styles.topBar}><h1 className={styles.pageTitle}>Vehículos en el taller</h1><div style={{display:'flex',gap:'8px',alignItems:'center'}}><button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button><button className={styles.btnSuccess} onClick={exportarInformeTallerExcel}>Exportar a Excel</button><button className={styles.btnPrimary} onClick={imprimirInformeTaller}>Imprimir</button></div></div>
            <div className={styles.divider}></div>
            <div className={styles.card}>
              <div className={styles.cardTitle}>En el taller ahora ({trabajosActivos.length})</div>
              <div style={{color:'#6B7488',fontSize:'12px',marginBottom:'10px'}}>Las columnas Observaciones y Prioridad se pueden completar acá mismo — se imprimen y se exportan tal cual queden.</div>
              {trabajosActivos.length===0?<div style={{color:'#6B7488',fontSize:'13px'}}>No hay vehículos en el taller.</div>:
              <table className={styles.table}><thead><tr><th>#</th><th>Vehículo</th><th>Cliente</th><th>Patente</th><th>Estado</th><th>Taller</th><th>Observaciones</th><th>Prioridad</th></tr></thead><tbody>
                {trabajosActivos.map((t,i)=><tr key={t.id}>
                  <td style={{color:'#6B7488',cursor:'pointer'}} onClick={()=>verDetalle(t)}>{i+1}</td>
                  <td style={{cursor:'pointer'}} onClick={()=>verDetalle(t)}><b>{t.vehiculos?.marca_modelo}</b></td>
                  <td style={{cursor:'pointer'}} onClick={()=>verDetalle(t)}>{t.vehiculos?.clientes?.nombre}</td>
                  <td style={{cursor:'pointer'}} onClick={()=>verDetalle(t)}>{t.vehiculos?.patente}</td>
                  <td style={{cursor:'pointer'}} onClick={()=>verDetalle(t)}><span className={badgeClass(t.estado)}>{t.estado}</span></td>
                  <td style={{cursor:'pointer'}} onClick={()=>verDetalle(t)}>{t.taller}</td>
                  <td onClick={e=>e.stopPropagation()}><input value={notasInformeTaller[t.id]?.obs||''} onChange={e=>setNotasInformeTaller(n=>({...n,[t.id]:{...n[t.id],obs:e.target.value}}))} placeholder="—" style={{width:'160px',padding:'6px 8px',borderRadius:'6px',border:'1px solid #343B4B',background:'#171B25',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/></td>
                  <td onClick={e=>e.stopPropagation()}><input value={notasInformeTaller[t.id]?.prioridad||''} onChange={e=>setNotasInformeTaller(n=>({...n,[t.id]:{...n[t.id],prioridad:e.target.value}}))} placeholder="—" style={{width:'100px',padding:'6px 8px',borderRadius:'6px',border:'1px solid #343B4B',background:'#171B25',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit'}}/></td>
                </tr>)}
              </tbody></table>}
            </div>
          </div>
        )}

        {seccion==='detalle'&&clienteDetalle&&(
          <div>
            <div className={styles.topBar}><div style={{display:'flex',gap:'8px'}}><button className={styles.btn} onClick={()=>setSeccion('clientes')}>← Volver</button><button className={styles.btn} onClick={actualizarTodo}>↻ Actualizar</button></div><div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>{admin&&<button className={styles.btn} onClick={()=>imprimirOrden(clienteDetalle)}>Imprimir</button>}{admin&&<button className={styles.btn} onClick={()=>imprimirComprobanteEntrega(clienteDetalle)}>Imprimir entrega</button>}{admin&&<button className={styles.btnSuccess} onClick={()=>{setModalActualizar(clienteDetalle);setFormActualizar({tipo:'estado',descripcion:'',taller_nuevo:'Malvinas 3906',mecanico:'',fecha_manual:''})}}>Actualización</button>}{admin&&<button className={styles.btnRepuesto} onClick={()=>setModalRepuesto(clienteDetalle)}>Repuesto</button>}{admin&&<button className={styles.btnSuccess} onClick={()=>abrirWsp(clienteDetalle)}>WhatsApp</button>}{admin&&<button className={styles.btnPrimary} onClick={()=>abrirEditar(clienteDetalle)}>Editar</button>}{admin&&clienteDetalle.estado!=='Salio'&&<button className={styles.btnDangerSolid} onClick={()=>setModalSalida(clienteDetalle)}>Registrar salida</button>}{admin&&clienteDetalle.estado==='Salio'&&<button className={styles.btnPrimary} onClick={()=>{setModalReingreso(clienteDetalle);setFormReingreso({motivo:'',mecanico:clienteDetalle.mecanico||'',taller:clienteDetalle.taller||'Malvinas 2084',estado:'Diagnóstico',llego_en_grua:false,fecha_ingreso_manual:''})}}>Reingreso</button>}{admin&&<button className={styles.btnDanger} onClick={()=>borrarCliente(clienteDetalle)}><TrashIcon/></button>}</div></div>
            <div className={styles.divider}></div>
            <div className={styles.detailHeader}><div className={styles.detailAvatar}>{clienteDetalle.vehiculos?.clientes?.nombre?.charAt(0)}</div><div style={{flex:1}}><div className={styles.detailNombre}>{clienteDetalle.vehiculos?.clientes?.nombre}</div><div className={styles.detailSub}>{clienteDetalle.vehiculos?.clientes?.telefono} · {clienteDetalle.llego_en_grua?'Llegó en grúa':'Llegó andando'} · {clienteDetalle.tiene_seguro?'Con seguro':'Sin seguro'} · N° {clienteDetalle.vehiculos?.clientes?.numero_ficha||'—'}</div></div><span className={badgeClass(clienteDetalle.estado)}>{clienteDetalle.estado}</span></div>
            <div className={styles.detGrid}>
              <div className={styles.card}><div className={styles.cardTitle}>Vehículo</div>{[['Modelo',clienteDetalle.vehiculos?.marca_modelo],['Patente',clienteDetalle.vehiculos?.patente],['Color',clienteDetalle.vehiculos?.color],['Año',clienteDetalle.vehiculos?.anio],['Km',clienteDetalle.vehiculos?.kilometraje],['Mecánico',clienteDetalle.mecanico],['Taller',clienteDetalle.taller],['Seguro',clienteDetalle.tiene_seguro?'Sí':'No']].map(([k,v])=><div key={k} className={styles.detRow}><span className={styles.detLabel}>{k}</span><span className={styles.detVal}>{v||'—'}</span></div>)}</div>
              <div className={styles.card}><div className={styles.cardTitle}>Trabajo</div><p className={styles.detText}>{clienteDetalle.motivo||'Sin descripción'}</p><div className={styles.detFecha}>Ingresó: {formatFechaAR(clienteDetalle.fecha_ingreso,true)}</div>{clienteDetalle.fecha_salida&&<div className={styles.detFecha}>Salió: {formatFechaAR(clienteDetalle.fecha_salida,true)}</div>}{clienteDetalle.observacion_final&&<div className={styles.detText} style={{marginTop:'8px'}}><b>Obs. final:</b> {clienteDetalle.observacion_final}</div>}</div>
            </div>
            <div className={styles.card}>
              <div className={styles.cardTitle}>Informe diario del vehículo</div>
              <div className={styles.formGrid}>
                <div className={styles.formGroup} style={{gridColumn:'1/-1'}}>
                  <label>Nota de hoy — {new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})}</label>
                  <textarea value={notaHoyTexto} onChange={e=>setNotaHoyTexto(e.target.value)} placeholder="Escribí acá la novedad del día para este vehículo..."/>
                </div>
                <div className={styles.formGroup}>
                  <label>Mecánico (opcional)</label>
                  <select value={notaHoyMecanico} onChange={e=>setNotaHoyMecanico(e.target.value)}>
                    <option value="">— Sin asignar —</option>
                    {mecanicos.map(m=><option key={m.id} value={m.nombre}>{m.nombre}</option>)}
                  </select>
                </div>
              </div>
              <div style={{display:'flex',justifyContent:'flex-end',marginTop:'10px'}}>
                <button className={styles.btnPrimary} onClick={guardarNotaDiaria} disabled={guardandoNota}>{guardandoNota?'Guardando...':'Guardar nota'}</button>
              </div>
              {notasDiarias.filter(n=>n.fecha!==new Date().toISOString().split('T')[0]).length>0&&<>
                <div className={styles.divider} style={{margin:'16px 0'}}></div>
                {notasDiarias.filter(n=>n.fecha!==new Date().toISOString().split('T')[0]).map(n=>(
                  <div key={n.id} style={{borderLeft:'3px solid #2FA8FF',padding:'8px 0 8px 14px',marginBottom:'12px'}}>
                    <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'11.5px',fontWeight:'700',letterSpacing:'.03em',textTransform:'uppercase',color:'#2FA8FF',marginBottom:'3px'}}>{new Date(n.fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})}</div>
                    <div style={{fontSize:'13.5px',color:'#EEF1F7',lineHeight:'1.5',whiteSpace:'pre-wrap'}}>{n.texto}</div>
                    <div style={{fontSize:'11px',color:'#6B7488',marginTop:'4px'}}>{n.mecanico||'—'}</div>
                  </div>
                ))}
              </>}
            </div>
            <div className={styles.card}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'14px'}}><div className={styles.cardTitle} style={{margin:0}}>Repuestos</div>{admin&&repuestos.length>0&&<button className={styles.btn} style={{fontSize:'12px',padding:'4px 10px'}} onClick={()=>imprimirRepuestos(clienteDetalle,repuestos)}>Imprimir</button>}</div>{repuestos.length===0&&<div style={{color:'#6B7488',fontSize:'13px'}}>Sin repuestos registrados</div>}{repuestos.length>0&&<table className={styles.table}><thead><tr><th>Repuesto</th><th>Valor</th><th>Lugar</th><th>Fecha</th>{admin&&<th></th>}</tr></thead><tbody>{repuestos.map(r=>(<tr key={r.id}><td>{r.nombre}</td><td>${formatPeso(r.valor)}</td><td>{r.lugar||'—'}</td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{new Date(r.fecha).toLocaleDateString('es-AR')}</td>{admin&&<td style={{display:'flex',gap:'4px',cursor:'default'}}><button className={styles.btnEdit} style={{fontSize:'11px',padding:'3px 7px'}} onClick={()=>{setFormEditarRepuesto({id:r.id,nombre:r.nombre,valor:formatNum(r.valor.toString()),lugar:r.lugar||'',fecha:r.fecha});setModalEditarRepuesto(true)}}>Editar</button><button className={styles.btnDelete} style={{fontSize:'11px',padding:'3px 7px'}} onClick={()=>borrarRepuesto(r)}><TrashIcon/></button></td>}</tr>))}<tr><td style={{fontWeight:'700',color:'#EEF1F7'}}>Total</td><td style={{fontWeight:'700',color:'#2ECC71'}}>${formatPeso(repuestos.reduce((a,r)=>a+Number(r.valor),0))}</td><td colSpan={admin?3:2}></td></tr></tbody></table>}</div>
            {admin&&<div className={styles.card}><div className={styles.cardTitle}>Presupuestos</div>{presupuestosDetalle.length===0&&<div style={{color:'#6B7488',fontSize:'13px'}}>Sin presupuestos guardados para este vehículo</div>}{presupuestosDetalle.length>0&&<table className={styles.table}><thead><tr><th>N°</th><th>Fecha</th><th>Total aprox.</th><th></th></tr></thead><tbody>{presupuestosDetalle.map(p=>(<tr key={p.id}><td style={{fontFamily:'monospace',fontSize:'12px'}}>{p.numero}</td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{p.fecha?new Date(p.fecha+'T12:00:00').toLocaleDateString('es-AR'):'—'}</td><td>${formatPeso(totalAproxPresupuesto(p))}</td><td><button className={styles.btnEdit} style={{fontSize:'11px',padding:'3px 7px'}} onClick={()=>{abrirPresupuesto(p);setSeccion('presupuesto')}}>Ver / Editar</button></td></tr>))}</tbody></table>}</div>}
            <div className={styles.card}><div className={styles.cardTitle}>Checklists</div>{checklistsDetalle.length===0&&<div style={{color:'#6B7488',fontSize:'13px'}}>Sin checklists hechos para este vehículo</div>}{checklistsDetalle.length>0&&<table className={styles.table}><thead><tr><th>Tipo</th><th>Fecha</th><th>Mecánico</th><th></th></tr></thead><tbody>{checklistsDetalle.map(ch=>(<tr key={ch.id}><td><span className={badgeClass()} style={{background:(ch.tipo||'entrega')==='inyectores'?'rgba(47,168,255,.12)':'#1C2130',color:(ch.tipo||'entrega')==='inyectores'?'#2FA8FF':'#9AA3B8'}}>{CHECKLIST_TITULO_POR_TIPO[ch.tipo||'entrega'].replace('Checklist de ','')}</span></td><td style={{fontSize:'12px',color:'#9AA3B8'}}>{ch.fecha_entrega?new Date(ch.fecha_entrega+'T12:00:00').toLocaleDateString('es-AR'):'—'}</td><td style={{fontWeight:'600'}}>{ch.mecanico||'—'}</td><td><button className={styles.btnEdit} style={{fontSize:'11px',padding:'3px 7px'}} onClick={()=>setChecklistActivo(ch)}>Ver</button></td></tr>))}</tbody></table>}</div>
            {(()=>{const mecs=[...new Set(historial.filter(h=>h.mecanico&&h.mecanico!=='Oficina').map(h=>h.mecanico))];return mecs.length>0&&<div className={styles.card}><div className={styles.cardTitle}>Mecánicos que intervinieron</div><div style={{display:'flex',gap:'6px',flexWrap:'wrap'}}>{mecs.map(m=><span key={m} style={{fontSize:'12px',padding:'4px 12px',borderRadius:'20px',background:'#1C2130',color:'#9AA3B8',fontWeight:'600'}}>{m}</span>)}</div></div>})()}
            <div className={styles.card}><div className={styles.cardTitle}>Historial</div>{historial.length===0&&<div style={{color:'#6B7488',fontSize:'13px'}}>Sin historial todavía</div>}{historial.map(h=>(<div key={h.id} className={styles.histItem}><span className={styles.histIcon}>{tipoHistorial[h.tipo]||'⚪'}</span><div style={{flex:1}}><div style={{fontSize:'13px',color:'#EEF1F7'}}>{h.descripcion}</div>{h.mecanico&&<div style={{fontSize:'11px',color:h.mecanico==='Oficina'?'#2FA8FF':'#2ECC71',fontWeight:'600',marginTop:'2px'}}>{h.mecanico}</div>}<div style={{fontSize:'11px',color:'#9AA3B8',marginTop:'2px'}}>{formatFechaAR(h.fecha,true)}</div></div>{admin&&h._origen==='actualizaciones'&&<button className={styles.btnEdit} style={{fontSize:'10px',padding:'3px 7px'}} onClick={()=>abrirEditarFechaHistorial(h)}>Editar</button>}{admin&&h._origen==='actualizaciones'&&<button className={styles.btnDelete} style={{fontSize:'10px',padding:'3px 7px',marginLeft:'4px'}} onClick={()=>borrarActualizacion(h)}><TrashIcon/></button>}</div>))}</div>
            <div className={styles.card}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><div className={styles.cardTitle} style={{margin:0}}>Fotos del vehículo</div>{fotosAnteriores.length>0&&<button className={styles.btn} style={{fontSize:'12px',padding:'6px 12px'}} onClick={()=>setModalFotosAnteriores(true)}>Ver fotos de ingresos anteriores ({fotosAnteriores.length})</button>}</div><input type="file" accept="image/*" multiple ref={fileRef} style={{display:'none'}} onChange={subirFoto}/>{admin&&<button className={styles.btnPrimary} onClick={()=>fileRef.current.click()} style={{marginTop:'1rem',marginBottom:'1rem'}}>{subiendo?'Subiendo...':'+ Agregar fotos'}</button>}<div className={styles.fotoGrid}>{fotos.map(f=><div key={f.id} className={styles.fotoItem}><img src={f.url} alt="foto" className={styles.fotoImg} onClick={()=>setFotoZoom(f.url)} style={{cursor:'zoom-in'}}/><button style={{position:'absolute',bottom:'4px',left:'4px',fontSize:'11px',padding:'3px 7px',background:'rgba(46,204,113,.12)',color:'#2ECC71',border:'1px solid rgba(46,204,113,.4)',borderRadius:'6px',cursor:'pointer',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:'700',textTransform:'uppercase',letterSpacing:'.03em'}} onClick={()=>enviarFotoWsp(clienteDetalle,f.url)}>WSP</button>{admin&&<button className={styles.fotoBorrar} onClick={()=>borrarFoto(f)}>✕</button>}</div>)}{fotos.length===0&&<div className={styles.fotoVacio}>No hay fotos todavía</div>}</div></div>
            <div className={styles.card}><div className={styles.cardTitle}>Diagnóstico (códigos de error)</div><input type="file" accept="application/pdf" ref={fileDiagnosticoRef} style={{display:'none'}} onChange={subirDiagnosticoPdf}/>{admin&&<button className={styles.btnPrimary} onClick={()=>fileDiagnosticoRef.current.click()} style={{marginBottom:'10px'}}>{subiendoDiagnostico?'Subiendo...':clienteDetalle.diagnostico_pdf_url?'Reemplazar PDF del escáner':'+ Subir PDF del escáner'}</button>}{clienteDetalle.diagnostico_pdf_url&&<div style={{marginBottom:'10px'}}><a href={clienteDetalle.diagnostico_pdf_url} target="_blank" rel="noreferrer" style={{color:'#2FA8FF',fontSize:'13px'}}>Ver PDF del escáner</a></div>}<label style={{fontSize:'11px',color:'#9AA3B8',textTransform:'uppercase',letterSpacing:'.04em',fontWeight:'700',display:'block',marginBottom:'6px'}}>Códigos de error (separados por coma o salto de línea)</label><textarea value={codigosInput} onChange={e=>setCodigosInput(e.target.value)} placeholder="Ej: P0171, P0300" style={{width:'100%',minHeight:'70px',padding:'8px 10px',borderRadius:'8px',border:'1.5px solid #343B4B',background:'#171B25',color:'#EEF1F7',fontSize:'13px',fontFamily:'inherit',boxSizing:'border-box'}}/>{admin&&<button className={styles.btnSuccess} onClick={guardarCodigosError} style={{marginTop:'10px'}}>Guardar códigos</button>}</div>
          </div>
        )}
      </div>
    </div>
  )
}
