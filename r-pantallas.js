// GasolCitys · rediseño 2026 · Pantallas calcadas de las láminas 04, 05 y 06
// (Cuenta, Vehículos y descuentos, Repostajes, Alertas, Favoritas, Ajustes y Ficha de gasolinera).
// Mismo HTML y CSS que app-completa/codigo, rellenado con los datos reales de la app.
// Los botones llevan los mismos data-a / data-f que los de la app, así que los atiende la propia app.
(function () {
  'use strict';
  var I = {
    atras: '<path d="M15 6l-6 6 6 6"/>', chev: '<path d="M9 6l6 6-6 6"/>', abajo: '<path d="M6 9l6 6 6-6"/>',
    estrella: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    compartir: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    desvio: '<path d="M6 20V10a4 4 0 0 1 4-4h8"/><path d="M15 3l3 3-3 3"/><path d="M6 14l-3 3"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0"/>',
    surtidor: '<path d="M5 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M4 20h12M8 7h4M15 9l3 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
    campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    coche: '<path d="M4 17v-4l2-5h12l2 5v4z"/><circle cx="8" cy="17" r="1.7"/><circle cx="16" cy="17" r="1.7"/><path d="M4 13h16"/>',
    ticket: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    etiqueta: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    informe: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 13v4M12 10v7M15 14v3"/>',
    ok: '<path d="M5 12l5 5L20 7"/>', mas: '<path d="M12 5v14M5 12h14"/>',
    salir: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
    camion: '<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7z"/><circle cx="6" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/>',
    ubic: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
    descarga: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    ruta: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
    waze: '<path d="M5 15a7 7 0 1 1 14-2c0 3-2 5-5 5H9a4 4 0 0 1-4-3z"/><circle cx="10" cy="11" r=".8"/><circle cx="15" cy="11" r=".8"/>',
    usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17" cy="9" r="2.8"/><path d="M17 14.5c2.4 0 4 1.3 4.8 4"/>',
    prevision: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    gota: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>', correo: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    lavado: '<path d="M5 17v-4l2-4h10l2 4v4z"/><circle cx="8" cy="17" r="1.5"/><circle cx="16" cy="17" r="1.5"/><path d="M9 3v2M12 3v2M15 3v2"/>',
    tienda: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    bar: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M9 3v3M12 3v3"/>',
    restaurante: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M16 21V3c2.5 1 4 3.5 4 7h-4"/>',
    aseos: '<circle cx="7" cy="5" r="1.8"/><circle cx="17" cy="5" r="1.8"/><path d="M5 21v-6H4l1-6h4l1 6H9v6M15 21v-7h-1V9h6v5h-1v7M12 3v18"/>',
    aire: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l3-4"/>',
    adblue: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
    parking: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
    hotel: '<path d="M3 19V7M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
    cajero: '<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/>'
  };
  function ico(n, s, w) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (I[n] || '') + '</svg>'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function f3(v) { return v == null || isNaN(v) ? '—' : (+v).toFixed(3).replace('.', ','); }
  function f2(v) { return v == null || isNaN(v) ? '—' : (+v).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function f1(v) { return v == null || isNaN(v) ? '—' : (+v).toFixed(1).replace('.', ','); }
  function num(t) { var v = parseFloat(String(t || '').replace(/[^\d,.-]/g, '').replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')); return isNaN(v) ? null : v; }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function quitaEmoji(t) { return String(t || '').replace(/^[\s‍️]*(?:[←-⇿⌀-⏿①-➿⤀-⥿⬀-⯿]|\ud83c[\udc00-\udfff]|\ud83d[\udc00-\udfff]|\ud83e[\udc00-\udfff])[️‍]*\s*/, ''); }
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var MES3 = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var IDX = { g95: 0, diesel: 1, g98: 2, dieselp: 3 };
  var IMG = (function () { var s = document.querySelector('script[src*="r-pantallas"]'); return s ? s.getAttribute('src').replace(/r-pantallas\.js.*$/, '') + 'r-img/' : 'r-img/'; })();

  var app = document.getElementById('app'); if (!app) return;
  var capa = document.createElement('div'); capa.id = 'r-pant'; capa.hidden = true; app.appendChild(capa);

  // ---------- Datos ----------
  function A() { return window.__gcA || {}; }
  function P() { return A().profile || {}; }
  function nombreComb(f) {
    var o = document.querySelector('#favsel option[value="' + f + '"]');
    if (o) return o.textContent.trim();
    return { g95: 'Gasolina 95', diesel: 'Diésel', g98: 'Gasolina 98', dieselp: 'Diésel Premium', glp: 'GLP' }[f] || f || '';
  }
  function provincia() {
    var s = $('#psel'), t = s && s.selectedOptions[0] ? s.selectedOptions[0].textContent.trim() : '';
    if (!t) { var m = txt($('#hdr')).match(/Provincia de ([^·]+?)\s*·/i); t = m ? m[1].trim() : ''; }
    if (!t && /toda|espa/i.test(txt($('#hdr')))) t = 'España';
    return /Toda/.test(t) ? 'España' : t;
  }
  function fuelFav() { return P().fuel || A().fuel || 'g95'; }
  function estaciones() { return ls('gc-estaciones-v1', {}); }
  function precios(fuel) {
    var a = A(); var F = a.fc7 && a.fc7.fuels && a.fc7.fuels[IDX[fuel]]; return F && F.estaciones ? F.estaciones : {};
  }
  function puesto(id, fuel) {
    var E = estaciones(), Pr = precios(fuel), st = E[id]; if (!st) return null;
    var L = Object.keys(Pr).filter(function (k) { var s = E[k]; return s && s.p === st.p && Pr[k].p && Pr[k].p[0] > 0; }).map(function (k) { return [k, Pr[k].p[0]]; });
    L.sort(function (a, b) { return a[1] - b[1]; });
    var i = L.map(function (x) { return x[0]; }).indexOf(String(id));
    return i < 0 ? null : { n: i + 1, de: L.length, min: L.length ? L[0][1] : null, media: L.length ? L.reduce(function (s, x) { return s + x[1]; }, 0) / L.length : null };
  }
  var COL = { repsol: '#E35205', alcampo: '#E4002B', ballenoil: '#1A4A8A', repostar: '#12A150', cepsa: '#D71920', moeve: '#00A19A', bp: '#007F00', shell: '#E8B100', galp: '#F26522', petroprix: '#D7282F', plenergy: '#6B2C91', carrefour: '#1E5BC6', avia: '#E30613', petronor: '#0066B3', eroski: '#E2001A', esclatoil: '#0F7DC2', valcarce: '#1D6FB8', gaslowcost: '#3D9A3A', dst: '#3B3F8F' };
  function normal(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, ''); }
  function colorMarca(n) {
    var k = normal(n); for (var c in COL) if (k.indexOf(c) >= 0) return COL[c];
    var h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 360; return 'hsl(' + h + ',55%,38%)';
  }
  function iniciales(n) { var w = String(n || '').replace(/\(.*?\)/g, '').replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ ]/g, ' ').trim(); return (w.replace(/\s/g, '').slice(0, 2) || '·').toUpperCase(); }
  function logo(n, extra) { return '<span class="d-logo-g" style="background:' + colorMarca(n) + (extra || '') + '">' + esc(iniciales(n)) + '</span>'; }
  function nombreEst(st) { var n = st.b || st.n || ''; var m = n.match(/\(([^)]+)\)\s*$/); return m ? m[1] : n; }
  function imgVeh(v) { return IMG + (/furgo|van|camion|camión|reparto/i.test(v.n || '') ? 'shvan_92.png' : 'urban_10.png'); }
  function fechaCorta(d) { var p = String(d || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + MES3[+p[1] - 1] : d; }
  function hoyISO() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function diasDesde(iso) { return Math.round((Date.parse(hoyISO()) - Date.parse(iso)) / 864e5); }

  // ---------- Estado de la navegación ----------
  var pant = '', abrirForm = '', firma = '', antes = '';
  function ir(p) { pant = p; abrirForm = ''; firma = ''; pinta(); capa.scrollTop = 0; }

  // Botón original de la app por su texto (dentro de la Cuenta)
  function original(sel, re) { return $$(sel).filter(function (b) { return re.test(b.textContent); })[0]; }

  // ---------- Foto de perfil (se guarda solo en este móvil) ----------
  var FOTO = 'r-foto-v1';
  function fotoPerfil() { try { return localStorage.getItem(FOTO) || ''; } catch (e) { return ''; } }
  function avatar(ini) {
    var f = fotoPerfil();
    return '<button class="r-bt r-av" data-p="foto" aria-label="' + (f ? 'Cambiar foto de perfil' : 'Añadir foto de perfil') + '">' +
      (f ? '<img src="' + f + '" alt="">' : '<span>' + esc(ini) + '</span>') +
      '<i><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></i></button>';
  }
  var entrada = document.createElement('input'); entrada.type = 'file'; entrada.accept = 'image/*'; entrada.hidden = true; document.body.appendChild(entrada);
  entrada.addEventListener('change', function () {
    var f = entrada.files && entrada.files[0]; entrada.value = ''; if (!f) return;
    var u = URL.createObjectURL(f), im = new Image();
    im.onload = function () {
      var L = 320, c = document.createElement('canvas'); c.width = c.height = L;
      var lado = Math.min(im.naturalWidth, im.naturalHeight), sx = (im.naturalWidth - lado) / 2, sy = (im.naturalHeight - lado) / 2;
      c.getContext('2d').drawImage(im, sx, sy, lado, lado, 0, 0, L, L); URL.revokeObjectURL(u);
      try { localStorage.setItem(FOTO, c.toDataURL('image/jpeg', 0.86)); } catch (e) {}
      firma = ''; pinta();
    };
    im.onerror = function () { URL.revokeObjectURL(u); };
    im.src = u;
  });
  function menuFoto() {
    var v = document.getElementById('r-fotomenu'); if (v) v.remove();
    v = document.createElement('div'); v.id = 'r-fotomenu';
    v.innerHTML = '<div class="r-fm-caja"><button data-fm="cambiar">Cambiar foto</button><button data-fm="quitar" class="d-rj">Quitar foto</button><button data-fm="no">Cancelar</button></div>';
    v.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fm]'); var a = b ? b.getAttribute('data-fm') : 'no';
      v.remove();
      if (a === 'cambiar') entrada.click();
      if (a === 'quitar') { try { localStorage.removeItem(FOTO); } catch (er) {} firma = ''; pinta(); }
    });
    document.body.appendChild(v);
  }
  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-p="foto"]'); if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (fotoPerfil()) menuFoto(); else entrada.click();
  });

  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-p]'); if (!t) return;
    var q = t.getAttribute('data-p'); e.preventDefault();
    if (q === 'cmpir') { var ob = $('#modal [data-a="open"][data-v="' + t.getAttribute('data-v') + '"]'); if (ob) ob.click(); setTimeout(function () { var mc2 = $('#modal .mclose'); if (mc2) mc2.click(); }, 60); return; }
    if (q === 'atras' && (pant === 'cmp' || pant === 'svc' || pant === 'plan')) { var mc = $('#modal .mclose'); if (mc) mc.click(); return; }
    if (q === 'atras') { if (pant === 'fprev' || pant === 'fcomp') ir('ficha'); else if (pant === 'fres') ir('fcomp'); else if (pant === 'ficha') { var x = $$('#sheet .bar.top .acts .round').pop(); if (x) x.click(); } else ir('cuenta'); return; }
    if (q.indexOf('ir:') === 0) { ir(q.slice(3)); return; }
    if (q.indexOf('form:') === 0) { abrirForm = abrirForm === q.slice(5) ? '' : q.slice(5); firma = ''; pinta(); return; }
    if (q.indexOf('orig:') === 0) { var o = original('#view button, #view a, #sheet button, #sheet a', new RegExp(q.slice(5), 'i')); if (o) o.click(); return; }
    if (q === 'pro') { var pb = $('#view .procta .btn'); if (pb) pb.click(); else { var tb = $$('#tabs button').filter(function (b) { return /^\s*Pro\s*$/.test(b.textContent); })[0]; if (tb) tb.click(); } return; }
    if (q === 'fstar') { var s = $('#sheet .bar.top .acts .round'); if (s) s.click(); return; }
    if (q === 'fsel') { var c = $$('#sheet .rads .chip')[+t.getAttribute('data-i')]; if (c) c.click(); return; }
  });
  // Combustible favorito: el mismo selector de la app
  capa.addEventListener('change', function (e) {
    if (e.target.id === 'r-favsel') { var s = $('#favsel'); if (s) { s.value = e.target.value; s.dispatchEvent(new Event('change', { bubbles: true })); } }
  });
  // Al cambiar de pestaña la Cuenta vuelve a su inicio
  var tabs = document.getElementById('tabs');
  if (tabs) tabs.addEventListener('click', function () { if (pant !== 'ficha') { pant = ''; abrirForm = ''; } }, true);
  window.__rAbreCuenta = function (clave) {
    var b = $$('#tabs button').filter(function (x) { return /Cuenta/.test(x.textContent); })[0]; if (b) b.click();
    setTimeout(function () { ir({ rep: 'rep', veh: 'veh', alert: 'alert' }[clave] || 'cuenta'); }, 80);
  };

  // ---------- Piezas ----------
  function hdr(t, s, extra, dcha) {
    return '<div class="d-hdr" style="padding-bottom:22px"><div class="d-fl"><button class="d-btnc" data-p="atras" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button>' + (dcha || '') + '</div><div class="d-t" style="margin-top:14px">' + esc(t) + '</div>' + (s ? '<div class="d-s">' + esc(s) + '</div>' : '') + (extra || '') + '</div>';
  }
  function cuerpo(h, gap) { return '<div style="padding:14px 12px 28px;display:flex;flex-direction:column;gap:' + (gap || 10) + 'px">' + h + '</div>'; }
  function sel(name, orig, extra) { return '<span class="d-input r-sel" ' + (extra || '') + '><select name="' + name + '">' + (orig ? orig.innerHTML : '') + '</select><span class="d-mut">' + ico('abajo', 16) + '</span></span>'; }
  function campo(name, ph, extra, suf) { return '<label class="d-input r-campo"><input name="' + name + '" placeholder="' + esc(ph) + '" ' + (extra || '') + '>' + (suf ? '<span class="d-mut">' + suf + '</span>' : '') + '</label>'; }
  function sw(on, attrs) { return '<span class="d-sw' + (on ? ' d-on' : '') + '" ' + (attrs || '') + '></span>'; }

  // ---------- 05 · 1: Mi cuenta ----------
  function resumen30() {
    var R = (P().refuels || []).filter(function (r) { var d = diasDesde(r.d); return d >= 0 && d < 30; });
    var g = 0, a = 0, l = 0; R.forEach(function (r) { var imp = r.t || r.l * r.p; g += imp; l += r.l || 0; if (r.m && r.p) a += (r.m - r.p) * r.l; });
    return { n: R.length, gastado: g, ahorro: a, media: l ? g / l : null };
  }
  function pCuenta() {
    var p = P(), u = (window.__gcA && window.__gcA.user) || {}, nom = (p.name || u.name || '').trim(), mail = (u.email || '').split('@')[0].replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]+/g, ' ').trim(), ini = nom ? nom.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase() : mail ? mail.slice(0, 2).toUpperCase() : 'TÚ';
    var r = resumen30(), veh = p.vehicles || [], desc = p.discounts || [], al = p.alerts || [], favs = p.favs || [];
    var h = '<div class="d-hdr d-tall" style="padding-bottom:84px"><div class="d-fl"><div style="display:flex;align-items:center;gap:12px">' + avatar(ini) + '<div><div class="d-t" style="font-size:22px">Mi cuenta</div><div class="d-s">' + esc(provincia()) + ' · ' + esc(nombreComb(fuelFav())) + '</div></div></div><button class="d-btnc" data-p="ir:ajustes" aria-label="Ajustes">' + ico('lapiz', 18, 2) + '</button></div></div>';
    h += '<div style="position:relative;margin:-66px 12px 0;display:flex;flex-direction:column;gap:10px;padding-bottom:24px">';
    if (r.n) {
      var tot = r.gastado + Math.max(0, r.ahorro), az = tot ? Math.round(r.gastado / tot * 74) : 74, vd = tot ? Math.max(2, Math.round(Math.max(0, r.ahorro) / tot * 74 * 6)) : 0;
      h += '<button class="d-card r-bt" data-p="ir:rep" style="padding:16px 18px"><div class="d-fl"><span class="d-ha">Últimos 30 días</span><span class="d-tag d-g">' + r.n + (r.n === 1 ? ' repostaje' : ' repostajes') + '</span></div>' +
        '<div style="display:flex;align-items:flex-end;gap:10px;margin-top:8px"><span style="font-size:32px;font-weight:800;letter-spacing:-.03em" class="' + (r.ahorro >= 0 ? 'd-vd' : 'd-rj') + '">' + f2(Math.abs(r.ahorro)) + ' €</span><span class="d-mut" style="font-size:14px;margin-bottom:5px">' + (r.ahorro >= 0 ? 'ahorrados este mes' : 'por encima de la media') + '</span></div>' +
        '<div style="height:8px;border-radius:4px;background:#EAECF0;margin-top:10px;display:flex;overflow:hidden"><span style="width:' + az + '%;background:#1F4FD8"></span><span style="width:' + Math.min(vd, 100 - az) + '%;background:#12A150"></span></div>' +
        '<div class="d-fl d-mut" style="font-size:12px;font-weight:600;margin-top:6px"><span>Gastado ' + f2(r.gastado) + ' €</span><span>Media ' + f3(r.media) + ' €/l</span></div></button>';
    } else {
      h += '<button class="d-card r-bt" data-p="ir:rep" style="padding:16px 18px"><div class="d-fl"><span class="d-ha">Últimos 30 días</span><span class="d-tag d-gr">Sin repostajes</span></div>' +
        '<div style="font-size:16px;font-weight:700;margin-top:10px">Apunta tu próximo repostaje</div><div class="d-mut" style="font-size:13px;margin-top:4px">Y verás aquí lo que gastas y lo que ahorras cada mes.</div></button>';
    }
    var vehImg = veh.length ? '<img src="' + imgVeh(veh[0]) + '" style="height:34px;margin:-2px 0 0 -4px" alt="">' : '<span class="d-ico">' + ico('coche') + '</span>';
    h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
      '<button class="d-card r-bt" data-p="ir:veh" style="padding:14px">' + vehImg + '<div style="font-size:14px;font-weight:700;margin-top:' + (veh.length ? 8 : 10) + 'px">Mis vehículos</div><div class="d-mut" style="font-size:12px;margin-top:2px">' + (veh.length ? veh.length + (veh.length === 1 ? ' guardado' : ' guardados') : 'Añade el tuyo') + '</div></button>' +
      '<button class="d-card r-bt" data-p="ir:veh" style="padding:14px"><span class="d-ico d-g">' + ico('etiqueta') + '</span><div style="font-size:14px;font-weight:700;margin-top:10px">Mis descuentos</div><div class="d-mut" style="font-size:12px;margin-top:2px">' + (desc.length ? desc.length + (desc.length === 1 ? ' tarjeta' : ' tarjetas') : 'Ninguno todavía') + '</div></button>' +
      '<button class="d-card r-bt" data-p="ir:rep" style="padding:14px"><span class="d-ico d-y">' + ico('ticket') + '</span><div style="font-size:14px;font-weight:700;margin-top:10px">Mis repostajes</div><div class="d-mut" style="font-size:12px;margin-top:2px">Gasto y consumo real</div></button>' +
      '<button class="d-card r-bt" data-p="ir:alert" style="padding:14px"><span class="d-ico d-r">' + ico('campana') + '</span><div style="font-size:14px;font-weight:700;margin-top:10px">Alertas de precio</div><div class="d-mut" style="font-size:12px;margin-top:2px">' + (al.length ? al.length + (al.length === 1 ? ' activa' : ' activas') : 'Ninguna activa') + '</div></button></div>';
    var esPro = !$('#view .procta .btn');
    h += '<button class="d-card r-bt" data-p="pro" style="padding:14px 16px;display:flex;align-items:center;gap:12px;background:#0B1220;color:#fff"><span class="d-ico" style="background:rgba(255,255,255,.12);color:#FFC531">' + ico('camion') + '</span><div style="flex:1"><div style="font-weight:700;font-size:14px">Modo profesional</div><div style="font-size:12px;color:#A0A6B1">' + (esPro ? 'Activado · ver la pestaña Pro' : 'Para autónomos, transportistas y flotas') + '</div></div><span style="color:#A0A6B1">' + ico('chev', 18, 2.2) + '</span></button>';
    // Opina sobre nosotros: bien a la vista, con las estrellas (abre la ventana de valoración de la app)
    if (original('#view .mrow2', /Opina/)) {
      var plat = window.Capacitor && Capacitor.getPlatform ? Capacitor.getPlatform() : 'web';
      var tienda = plat === 'ios' ? 'el App Store' : plat === 'android' ? 'Google Play' : 'Google Play o el App Store';
      var est = ''; for (var ie = 0; ie < 5; ie++) est += '<svg width="26" height="26" viewBox="0 0 24 24" fill="#FFC531" stroke="#F2A900" stroke-width="1" stroke-linejoin="round"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>';
      h += '<button class="d-card r-bt r-opina" data-p="orig:Opina" style="padding:16px 18px;display:flex;align-items:center;gap:14px"><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:15px">Opina sobre nosotros</div><div class="d-mut" style="font-size:12.5px;margin-top:2px">Valóranos en ' + tienda + '</div><div style="display:flex;gap:4px;margin-top:8px">' + est + '</div></div><span class="d-chev">' + ico('chev', 18) + '</span></button>';
    }
    // Lo demás de la cuenta, con las mismas filas del diseño
    var inf = original('#view .c-inf .mrow2', /informe/i);
    h += '<div class="d-card" style="padding:0 16px">' +
      '<button class="d-row r-bt" data-p="ir:favs"><span style="display:flex;align-items:center;gap:12px"><span class="d-ico">' + ico('estrella') + '</span><span><b>Favoritas</b><br><span class="d-mut" style="font-size:12px">' + (favs.length ? favs.length + (favs.length === 1 ? ' gasolinera' : ' gasolineras') : 'Toca la estrella de una gasolinera') + '</span></span></span><span class="d-chev">' + ico('chev', 18) + '</span></button>' +
      (inf ? '<button class="d-row r-bt" data-p="orig:informe"><span style="display:flex;align-items:center;gap:12px"><span class="d-ico d-g">' + ico('informe') + '</span><span><b>' + esc(quitaEmoji(txt($('b', inf)) || 'Mi informe')) + '</b><br><span class="d-mut" style="font-size:12px">Cuánto has ahorrado este mes</span></span></span><span class="d-chev">' + ico('chev', 18) + '</span></button>' : '') +
      '<button class="d-row r-bt" data-p="orig:resumen de esta semana"><span style="display:flex;align-items:center;gap:12px"><span class="d-ico d-y">' + ico('prevision') + '</span><span><b>Tu semana</b><br><span class="d-mut" style="font-size:12px">Cuánto ha subido o bajado</span></span></span><span class="d-chev">' + ico('chev', 18) + '</span></button>' +
      '<button class="d-row r-bt" data-p="ir:ajustes"><span style="display:flex;align-items:center;gap:12px"><span class="d-ico d-gr">' + ico('lapiz') + '</span><span><b>Ajustes</b><br><span class="d-mut" style="font-size:12px">Tu cuenta y tus avisos</span></span></span><span class="d-chev">' + ico('chev', 18) + '</span></button></div>';
    h += '</div>';
    return h;
  }

  // ---------- 05 · 2: Vehículos y descuentos ----------
  function pVeh() {
    var p = P(), veh = p.vehicles || [], fav = p.vehFav || (veh[0] && veh[0].id), desc = p.discounts || [];
    var fF = $('#view form[data-f="vehadd"] select[name="f"]'), dU = $('#view form[data-f="discadd"] select[name="u"]'), dF = $('#view form[data-f="discadd"] select[name="f"]');
    var h = hdr('Mis vehículos', veh.length ? veh.length + (veh.length === 1 ? ' vehículo' : ' vehículos') + ' · toca uno para verlo en 3D' : 'Añade el tuyo y verás lo que te cuesta llenar');
    var c = '';
    veh.forEach(function (v) {
      var pri = v.id === fav, m = modeloDe(v), tp = tipo(m);
      c += '<div class="d-card r-gar' + (pri ? ' r-pri' : '') + '"><button class="r-bt r-gar-img" data-p="v3d:' + esc(v.id) + '" aria-label="Ver en 3D">' + (pri ? '<span class="r-gar-pri">Principal</span>' : '') + '<span class="r-gar-3d">3D ↻</span><img src="' + imgVeh(v) + '" alt=""></button>' +
        '<div class="r-gar-pie"><button class="r-bt" data-a="vehedit" data-v="' + esc(v.id) + '" style="flex:1;min-width:0;text-align:left"><div style="font-weight:700;font-size:17px">' + esc(v.n) + '</div><div class="d-mut" style="font-size:13.5px;margin-top:2px">' + esc([nombreComb(v.f), v.c ? f1(v.c) + ' l/100 km' : '', v.t ? v.t + ' l' : ''].filter(Boolean).join(' · ')) + '</div></button>' +
        '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><span class="d-mut" style="font-size:13px">' + esc(tp[1]) + '</span><span style="display:flex;gap:4px">' + (pri ? '' : '<button class="d-tag d-gr r-bt" data-a="vehfav" data-v="' + esc(v.id) + '" style="height:26px">Principal</button>') + '<button class="r-bt d-chev" data-a="vehdel" data-v="' + esc(v.id) + '" aria-label="Borrar">' + ico('x', 16) + '</button></span></div></div></div>';
    });
    c += '<button class="r-bt r-dash" data-p="bienv">' + ico('mas', 18, 2.4) + 'Añadir vehículo</button>';
    if (abrirForm === 'veh') c += '<form data-f="vehadd" class="d-card r-form" style="padding:16px 18px"><div class="d-tt">Nuevo vehículo</div><div class="d-lab" style="margin-top:12px">Nombre</div>' + campo('n', 'p. ej. Mi coche', 'maxlength="24" required') +
      '<div class="d-lab" style="margin-top:12px">Combustible</div>' + sel('f', fF) +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div><div class="d-lab">Consumo</div>' + campo('c', '6,5', 'inputmode="decimal"', 'l/100') + '</div><div><div class="d-lab">Depósito</div>' + campo('t', '50', 'inputmode="decimal"', 'l') + '</div></div>' +
      '<button class="d-btn r-bt" style="margin-top:14px;width:100%">' + ico('mas', 18, 2.4) + 'Añadir vehículo</button></form>';
    c += '<div class="d-h" style="padding:8px 6px 0">Mis descuentos</div>';
    if (desc.length) {
      c += '<div class="d-card" style="padding:4px 16px">' + desc.map(function (d, i) {
        return '<div class="d-row"><span style="display:flex;align-items:center;gap:12px">' + logo(d.b, ';width:32px;height:32px;font-size:11px') + '<span><b>' + esc(d.b) + '</b><br><span class="d-mut" style="font-size:12px">' + esc(d.f ? nombreComb(d.f) : 'Todos los combustibles') + '</span></span></span><span style="display:flex;align-items:center;gap:8px"><span class="d-tag d-g">−' + esc(String(d.v).replace('.', ',')) + (d.u === '%' || d.u === 'p' ? ' %' : ' c/l') + '</span><button class="r-bt d-chev" data-a="discdel" data-v="' + i + '" aria-label="Borrar">' + ico('x', 16) + '</button></span></div>';
      }).join('') + '</div>';
    }
    c += '<button class="r-bt r-dash" data-p="form:desc">' + ico('mas', 18, 2.4) + 'Añadir descuento</button>';
    if (abrirForm === 'desc') c += '<form data-f="discadd" class="d-card r-form" style="padding:16px 18px"><div class="d-tt">Nuevo descuento</div><div class="d-lab" style="margin-top:12px">Marca</div>' + campo('b', 'p. ej. Repsol', 'list="brandlist" maxlength="30" autocomplete="off" required') +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div><div class="d-lab">Descuento</div>' + campo('v', '5', 'inputmode="decimal" required') + '</div><div><div class="d-lab">En</div>' + sel('u', dU) + '</div></div>' +
      '<div class="d-lab" style="margin-top:12px">Combustible</div>' + sel('f', dF) +
      '<button class="d-btn r-bt" style="margin-top:14px;width:100%">' + ico('mas', 18, 2.4) + 'Añadir descuento</button></form>';
    var tg = $('#view [data-a="disctoggle"]');
    if (tg && desc.length) c += '<div class="d-card" style="padding:0 16px"><label class="d-row" style="cursor:pointer"><span>Aplicar mis descuentos en el mapa y el ranking</span><input type="checkbox" class="r-swi" data-a="disctoggle"' + (tg.checked ? ' checked' : '') + '>' + sw(tg.checked) + '</label></div>';
    return h + cuerpo(c);
  }

  // ---------- 05 · 3: Mis repostajes ----------
  function consumoReal(R) {
    var porV = {}; R.forEach(function (r) { if (r.km) (porV[r.v || '_'] = porV[r.v || '_'] || []).push(r); });
    var l = 0, k = 0;
    Object.keys(porV).forEach(function (v) { var L = porV[v].sort(function (a, b) { return a.km - b.km; }); for (var i = 1; i < L.length; i++) { var d = L[i].km - L[i - 1].km; if (d > 0 && d < 3000) { l += L[i].l; k += d; } } });
    return k ? l / k * 100 : null;
  }
  function pRep() {
    var p = P(), R0 = p.refuels || [], R = R0.slice().sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : R0.indexOf(a) - R0.indexOf(b); }), veh = p.vehicles || [], EST = estaciones();
    var nomV = function (id) { var v = veh.filter(function (x) { return x.id === id; })[0]; return v ? v.n : ''; };
    var g30 = 0, gAnt = 0; R.forEach(function (r) { var d = diasDesde(r.d), imp = r.t || r.l * r.p; if (d < 30) g30 += imp; else if (d < 60) gAnt += imp; });
    var dif = gAnt ? Math.round((g30 - gAnt) / gAnt * 100) : null, cons = consumoReal(R);
    var vf = veh.filter(function (v) { return v.id === p.vehFav; })[0] || veh[0];
    var h = hdr('Mis repostajes', (vf ? vf.n + ' · ' : '') + 'últimos 30 días');
    var c = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
      '<div class="d-card d-pad"><div class="d-h">Gastado</div><div style="font-size:24px;font-weight:700;letter-spacing:-.02em;margin-top:4px">' + f2(g30) + ' €</div><div class="' + (dif == null ? 'd-mut' : dif <= 0 ? 'd-vd' : 'd-rj') + '" style="font-size:12px;font-weight:600;margin-top:2px">' + (dif == null ? 'últimos 30 días' : (dif > 0 ? '+' : '−') + Math.abs(dif) + ' % que el mes anterior') + '</div></div>' +
      '<div class="d-card d-pad"><div class="d-h">Consumo real</div><div style="font-size:24px;font-weight:700;letter-spacing:-.02em;margin-top:4px">' + (cons ? f1(cons) + ' l' : '—') + '</div><div class="d-mut" style="font-size:12px;font-weight:600;margin-top:2px">' + (cons ? 'cada 100 km' : 'apunta los km de 2 repostajes') + '</div></div></div>';
    if (R.length) {
      c += '<div class="d-card" style="padding:4px 16px">' + R.slice(0, 30).map(function (r) {
        var imp = r.t || r.l * r.p, bien = r.m ? r.p <= r.m : true;
        var del = [r.d, r.l, r.p, r.km || ''].join('|');
        var bo = $$('#view [data-a="refueldel"]').filter(function (b) { return b.getAttribute('data-v').indexOf(r.d + '|' + r.l + '|' + r.p) === 0; })[0];
        if (bo) del = bo.getAttribute('data-v');
        return '<div class="d-row" style="min-height:62px"><span style="display:flex;align-items:center;gap:12px;min-width:0"><span class="d-ico ' + (bien ? 'd-g' : 'd-y') + '">' + ico('surtidor') + '</span><span style="min-width:0"><b>' + esc((r.s && EST[r.s] ? nombreEst(EST[r.s]) : '') || nomV(r.v) || 'Repostaje') + (r.km ? ' · ' + esc(String(r.km).replace(/\B(?=(\d{3})+(?!\d))/g, '.')) + ' km' : '') + '</b>' + (TK && TK.r === r && Date.now() - TK.at < 6e5 ? ' <span class="r-nuevo">Nuevo</span>' : '') + '<br><span class="d-mut" style="font-size:12px">' + esc(fechaCorta(r.d)) + ' · ' + f1(r.l) + ' l a ' + f3(r.p) + (r.m ? ' · media ' + f3(r.m) : '') + '</span></span></span><span style="display:flex;align-items:center;gap:6px"><b>' + f2(imp) + ' €</b><button class="r-bt d-chev" data-a="refueldel" data-v="' + esc(del) + '" aria-label="Borrar">' + ico('x', 15) + '</button></span></div>';
      }).join('') + '</div>';
    } else c += '<div class="d-card d-pad d-mut" style="font-size:14px;text-align:center">Aún no has apuntado ningún repostaje.</div>';
    var esc_ = original('#view .c-rep button, #view .c-rep a', /escanea/i);
    c += '<div style="display:flex;gap:10px"><button class="d-btn r-bt" data-p="form:rep" style="flex:1">' + ico('mas', 18, 2.4) + 'Apuntar</button>' + '<button class="d-btn2 r-bt" data-a="scanticket" style="flex:1">' + ico('ticket', 18, 2) + 'Escanear ticket</button>' + '</div>';
    if (abrirForm === 'rep') {
      var vS = $('#view form[data-f="refueladd"] select[name="v"]'), sS = $('#view form[data-f="refueladd"] select[name="s"]');
      c += '<form data-f="refueladd" class="d-card r-form" style="padding:16px 18px"><div class="d-tt">Apuntar repostaje</div><div class="d-mut" style="font-size:12.5px;margin-top:4px">Rellena dos de estos tres datos (litros, precio o importe) y el tercero se calcula solo.</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div><div class="d-lab">Fecha</div>' + campo('d', '', 'type="date" value="' + hoyISO() + '" max="' + hoyISO() + '" required') + '</div><div><div class="d-lab">Litros</div>' + campo('l', '42,5', 'inputmode="decimal"', 'l') + '</div>' +
        '<div><div class="d-lab">Precio</div>' + campo('p', '1,459', 'inputmode="decimal"', '€/l') + '</div><div><div class="d-lab">Importe</div>' + campo('t', '62,00', 'inputmode="decimal"', '€') + '</div></div>' +
        '<div class="d-lab" style="margin-top:12px">Kilómetros del coche (opcional)</div>' + campo('km', '85.300', 'inputmode="numeric"', 'km') +
        (vS ? '<div class="d-lab" style="margin-top:12px">Vehículo</div>' + sel('v', vS) : '') + (sS ? '<div class="d-lab" style="margin-top:12px">Gasolinera</div>' + sel('s', sS) : '') +
        '<button class="d-btn r-bt" style="margin-top:14px;width:100%">' + ico('ok', 18, 2.4) + 'Apuntar repostaje</button></form>';
    }
    return h + cuerpo(c);
  }

  // ---------- 06 · 1: Alertas ----------
  function pAlert() {
    var p = P(), al = p.alerts || [], E = estaciones();
    var sI = $('#view form[data-f="alertadd"] select[name="id"]'), sF = $('#view form[data-f="alertadd"] select[name="fuel"]');
    var h = hdr('Alertas de precio', 'Te llega un aviso cuando se cumpla');
    var c = '<form data-f="alertadd" class="d-card r-form" style="padding:16px 18px"><div class="d-tt">Nueva alerta</div>' +
      '<div class="d-lab" style="margin-top:14px">Dónde</div><span class="d-input r-sel"><span class="d-az">' + ico('ubic', 18) + '</span><select name="id">' + (sI ? sI.innerHTML : '') + '</select><span class="d-mut">' + ico('abajo', 16) + '</span></span>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div><div class="d-lab">Combustible</div>' + sel('fuel', sF) + '</div><div><div class="d-lab">Avísame bajo</div>' + campo('target', '1,370', 'inputmode="decimal" required', '€/l') + '</div></div>' +
      '<button class="d-btn r-bt" style="margin-top:14px;width:100%">' + ico('campana', 18, 2) + 'Crear alerta</button></form>';
    if (al.length) {
      c += '<div class="d-h" style="padding:6px 6px 0">Activas</div>';
      al.forEach(function (a, i) {
        var Pr = precios(a.fuel), mejor = null, donde = 'Cualquier gasolinera de ' + provincia();
        if (a.id && E[a.id]) { donde = nombreEst(E[a.id]); mejor = Pr[a.id] && Pr[a.id].p && Pr[a.id].p[0]; }
        else Object.keys(Pr).forEach(function (k) { var s = E[k], v = Pr[k].p && Pr[k].p[0]; if (s && s.p === (A().prov || p.prov) && v > 0 && (mejor == null || v < mejor)) mejor = v; });
        var falta = mejor != null ? Math.round((mejor - a.target) * 1000) / 10 : null;
        var sub = mejor == null ? 'Activa' : falta <= 0 ? '¡Cumplida! Ahora está a ' + f3(mejor) : 'Ahora la mejor está a ' + f3(mejor) + ' · faltan ' + f1(falta) + ' c';
        c += '<div class="d-card" style="padding:14px 16px;display:flex;align-items:center;gap:12px"><span class="d-ico d-g">' + ico('campana') + '</span><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:14px">' + esc(donde.replace(/^Cualquier gasolinera de /, '')) + ' · ' + esc(nombreComb(a.fuel)) + ' bajo ' + f3(a.target) + '</div><div class="d-mut" style="font-size:12px;margin-top:2px">' + esc(sub) + '</div></div><button class="r-bt" data-a="alertdel" data-v="' + i + '" aria-label="Quitar la alerta" style="width:44px;min-width:44px;height:26px;display:flex">' + sw(true) + '</button></div>';
      });
    }
    return h + cuerpo(c);
  }

  // ---------- 06 · 2: Favoritas ----------
  function pFavs() {
    var p = P(), favs = p.favs || [], E = estaciones(), fuel = fuelFav(), Pr = precios(fuel);
    var h = hdr('Favoritas', nombreComb(fuel) + ' · hoy y mañana');
    var c = '';
    favs.forEach(function (id) {
      var st = E[id]; if (!st) return;
      var pp = Pr[id] && Pr[id].p, hoy = pp && pp[0], man = pp && pp[1], ps = puesto(id, fuel), n = nombreEst(st);
      var d = hoy && man ? Math.round((man - hoy) * 1000) : 0;
      var lin = man ? (d < 0 ? '<div style="font-size:11px;font-weight:600;color:#067647">mañana ' + f3(man) + ' ↓</div>' : d > 0 ? '<div style="font-size:11px;font-weight:600;color:#B42318">mañana ' + f3(man) + ' ↑</div>' : '<div style="font-size:11px;font-weight:600;color:#8A919E">mañana igual</div>') : '';
      c += '<button class="d-card r-bt" data-a="open" data-v="' + esc(id) + '" style="padding:14px 16px;display:block;width:100%"><div style="display:flex;align-items:center;gap:12px">' + logo(n) + '<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(n) + '</div><div class="d-mut" style="font-size:12px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc([String(st.a || '').split(' · ')[0], st.m].filter(Boolean).join(' · ')) + '</div></div><div style="text-align:right"><div style="font-size:20px;font-weight:700;letter-spacing:-.02em">' + f3(hoy) + '</div>' + lin + '</div></div>' +
        (ps ? '<div style="display:flex;gap:6px;margin-top:12px"><span class="d-tag' + (ps.n === 1 ? ' d-g' : '') + '">Nº ' + ps.n + ' de ' + ps.de + '</span></div>' : '') + '</button>';
    });
    if (!c) c = '<div class="d-card d-pad" style="text-align:center"><div class="d-tt">Aún no tienes favoritas</div><div class="d-mut" style="font-size:13px;margin-top:6px">Toca la estrella en el ranking o en la ficha de una gasolinera y aparecerá aquí.</div></div>';
    else if ($('#view [data-a="exportpick"][data-v="fav"]')) c += '<button class="d-btn2 r-bt" data-a="exportpick" data-v="fav">' + ico('descarga', 18, 2) + 'Llevar mis favoritas al navegador</button>';
    return h + cuerpo(c);
  }

  // ---------- 06 · 3: Ajustes ----------
  function pAjustes() {
    var fila = function (re, etiqueta, extra) { var o = original('#view .mrow2', re); return o ? '<button class="d-row r-bt" data-p="orig:' + re.source + '"' + (extra || '') + '><span>' + etiqueta + '</span><span class="d-chev">' + ico('chev', 18) + '</span></button>' : ''; };
    var filaSw = function (re, etiqueta) { var o = original('#view .mrow2', re); if (!o) return ''; var on = !!o.querySelector('.pill.ok, .pill.si, .pill.on, .pill.yes'); return '<button class="d-row r-bt" data-p="orig:' + re.source + '"><span>' + etiqueta + '</span>' + sw(on) + '</button>'; };
    var notif = $('#view [data-a="notif"]'), perm = window.Notification ? Notification.permission : 'denied';
    var h = hdr('Ajustes', 'Tu cuenta y tus avisos');
    var c = '<div class="d-h" style="padding:0 6px">Avisos</div><div class="d-card" style="padding:0 16px">' +
      (notif ? '<button class="d-row r-bt" data-a="notif"><span>Notificaciones en el móvil</span>' + sw(perm === 'granted') + '</button>' : '') +
      filaSw(/ahorro mensual/, 'Mi ahorro del mes por correo') + filaSw(/novedades/, 'Novedades por correo') + '</div>';
    var fs = $('#favsel');
    if (fs) c += '<div class="d-h" style="padding:6px 6px 0">Tu combustible</div><div class="d-card" style="padding:0 16px"><label class="d-row" style="position:relative;cursor:pointer"><span>Combustible favorito</span><span style="display:flex;align-items:center;gap:6px;font-weight:600;color:#1F4FD8">' + esc(nombreComb(fs.value)) + ico('abajo', 16) + '</span><select id="r-favsel" style="position:absolute;inset:0;opacity:0;width:100%">' + fs.innerHTML + '</select></label></div>';
    c += '<div class="d-h" style="padding:6px 6px 0">Cuenta</div><div class="d-card" style="padding:0 16px">' +
      fila(/Cambiar nombre/, 'Cambiar nombre') + fila(/Cambiar contraseña/, 'Cambiar contraseña') + fila(/Política de privacidad/, 'Privacidad') + fila(/Términos/, 'Condiciones de uso') + fila(/Aviso legal/, 'Aviso legal') + fila(/Borrar precios/, 'Borrar datos guardados en este móvil') + '</div>';
    if ($('#view form[data-f="fljoin"]')) c += '<div class="d-h" style="padding:6px 6px 0">Tu empresa</div><form data-f="fljoin" class="d-card r-form" style="padding:16px 18px"><div class="d-tt">¿Conduces para una empresa?</div><div class="d-mut" style="font-size:13px;margin-top:4px">Únete a su flota con el código que te den y envía desde aquí la foto de cada ticket.</div><div style="margin-top:12px">' + campo('code', 'Código de la empresa', 'maxlength="9" autocapitalize="characters" autocomplete="off" required') + '</div><label class="r-chk"><input type="checkbox" name="ok" required><span>Acepto que la empresa vea mi nombre, mi correo y los tickets y fotos que le envíe.</span></label><button class="d-btn2 r-bt" style="margin-top:12px;width:100%">' + ico('usuarios', 18, 2) + 'Unirme a la flota</button></form>';
    var op = original('#view .mrow2', /Opina/);
    c += '<div class="d-card" style="padding:0 16px">' + (op ? '<button class="d-row r-bt" data-p="orig:Opina"><span style="display:flex;gap:10px;align-items:center;font-weight:600">' + ico('estrella', 18) + 'Opina sobre nosotros</span><span class="d-chev">' + ico('chev', 18) + '</span></button>' : '') +
      (original('#view .mrow2', /Cerrar sesión/) ? '<button class="d-row r-bt" data-p="orig:Cerrar sesión"><span style="display:flex;gap:10px;align-items:center;font-weight:600">' + ico('salir', 18) + 'Cerrar sesión</span></button>' : '') +
      ($('#view .mrow2.danger') ? '<button class="d-row r-bt" data-p="orig:Eliminar|Borrar mi cuenta|Darme de baja"><span class="d-rj" style="font-weight:600">' + esc(quitaEmoji(txt($('#view .mrow2.danger'))).replace(/›$/, '').trim() || 'Eliminar mi cuenta') + '</span></button>' : '') + '</div>';
    var info = $('#view .card.info'), copy = $('#view p.copy');
    c += '<p class="d-mut" style="font-size:12px;text-align:center;margin:6px 10px 0;line-height:1.5">' + (info ? esc(txt($$('b', info)[1] ? $$('b', info)[1] : null)) + '<br>' : '') + esc(txt(copy)) + '<br>Modelos 3D de los vehículos: Daniel Zhabotinsky (CC BY 4.0).</p>';
    return h + cuerpo(c, 8);
  }

  // ---------- 04 · Ficha de gasolinera ----------
  function datosFicha(s) {
    var top = $('.bar.top', s), sn = $('.sname', top), bb = sn && $('.bb', sn);
    var nombre = sn ? Array.prototype.filter.call(sn.childNodes, function (n) { return n !== bb; }).map(function (n) { return n.textContent; }).join('').trim() : '';
    var dir = txt($('.col2 > .small', top));
    var tags = $$('.tags .tag', s).map(txt), ab = tags.filter(function (t) { return /abierta|cerrad|24 h/i.test(t); })[0] || '';
    var pcs = $$('.pgrid .pc', s).map(function (pc) { var sm = $$('.small', pc); return { f: txt(sm[0]), p: txt($('.big', pc)).replace(/\s*€\/l/, ''), pu: txt(sm.filter(function (x) { return /puesto/i.test(x.textContent); })[0]).replace(/puesto/i, 'Nº'), na: pc.classList.contains('na') }; });
    return { nombre: nombre, dir: dir, abierta: ab.split('·')[0].trim(), cerrada: /cerrad/i.test(ab), pcs: pcs, bb: bb };
  }
  function logoFicha(d, extra) {
    var img = d.bb && d.bb.querySelector('img');
    if (img) return '<span class="d-logo-g" style="background:#fff;padding:4px' + (extra || '') + '"><img src="' + esc(img.getAttribute('src')) + '" style="max-width:100%;max-height:100%" alt=""></span>';
    var col = d.bb ? (d.bb.getAttribute('style') || '').replace(/.*--bb:\s*([^;]+);?.*/, '$1') : colorMarca(d.nombre);
    return '<span class="d-logo-g" style="background:' + esc(col) + (extra || '') + '">' + esc((txt(d.bb) || iniciales(d.nombre)).slice(0, 2)) + '</span>';
  }
  function pFicha(s) {
    var d = datosFicha(s), fav = fuelFav();
    var estrellaOn = (function () { var b = $('.bar.top .acts .round', s), sv = b && b.querySelector('svg'); return !!(sv && /ffd23f|#f|gold|currentColor/i.test(sv.getAttribute('fill') || '') && (sv.getAttribute('fill') || 'none') !== 'none'); })();
    var h = '<div class="d-hdr d-tall"><div class="d-fl"><button class="d-btnc" data-p="atras" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div style="display:flex;gap:8px">' +
      '<button class="d-btnc" data-p="orig:Compartir precio" aria-label="Compartir">' + ico('compartir', 18, 2) + '</button><button class="d-btnc" data-p="fstar" aria-label="Favorita" style="' + (estrellaOn ? 'color:#FFC531' : '') + '">' + '<svg width="18" height="18" viewBox="0 0 24 24" fill="' + (estrellaOn ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + I.estrella + '</svg></button></div></div>' +
      '<div class="d-t" style="margin-top:18px">' + esc(d.nombre) + '</div><div class="d-s">' + esc(d.dir) + '</div>' +
      (d.abierta ? '<div style="margin-top:10px"><span class="d-pill"><span class="d-dot" style="background:' + (d.cerrada ? '#FF8A8D' : '#4ADE80') + '"></span>' + esc(d.abierta) + '</span></div>' : '') + '</div>';
    var c = '';
    // Precios: el combustible de la tarjeta + el segundo
    var P2 = d.pcs.slice(); var i0 = -1; P2.forEach(function (x, i) { if (i0 < 0 && normal(x.f) === normal(nombreComb(fav))) i0 = i; }); if (i0 > 0) P2.unshift(P2.splice(i0, 1)[0]);
    var dos = P2.slice(0, 2), resto = P2.slice(2);
    c += '<div class="d-card" style="margin-top:-52px;position:relative;display:grid;grid-template-columns:1fr 1fr">' + dos.map(function (x, i) {
      return '<div style="padding:16px 18px' + (i ? ';border-left:1px solid #EAECF0' : '') + '"><div class="' + (i ? 'd-h' : 'd-ha') + '">' + esc(x.f) + '</div><div style="margin-top:6px;font-size:30px;font-weight:700;letter-spacing:-.03em">' + esc(x.p) + '<small style="font-size:14px;font-weight:600;color:#6A7282"> €/l</small></div>' + (x.pu ? '<span class="d-tag' + (/^Nº 1 /.test(x.pu) ? ' d-g' : '') + '" style="margin-top:10px">' + esc(x.pu) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
    // Llenar
    var cg = $('.cost .cgrid > div', s), veh = $('.cost .h3', s);
    if (cg) {
      var lit = (txt($('small', cg)).match(/([\d.,]+)\s*l/) || [])[1] || '';
      var pr = num(txt($('.big', cg))), pfav = num(dos[0] && dos[0].p), idb = $('[data-a="star"][data-v], [data-a="open"][data-v], [data-v]', s), pu = puesto(idb ? idb.getAttribute('data-v') : '', fav);
      var vsMedia = pu && pu.media && lit ? (pu.media - pfav) * num(lit) : null;
      c += '<div class="d-card" style="padding:14px 16px;display:flex;align-items:center;gap:12px"><span class="d-ico d-g">' + ico('surtidor') + '</span><div style="flex:1"><div class="d-mut" style="font-size:13px">' + esc(veh ? 'Llenar ' + txt(veh).replace(/^Tu vehículo:\s*/i, '') : 'Llenar el depósito') + (lit ? ' (' + esc(lit) + ' l)' : '') + '</div><div style="font-size:22px;font-weight:700;letter-spacing:-.02em">' + f2(pr) + ' €</div></div>' + (vsMedia != null && Math.abs(vsMedia) >= 0.01 ? '<span class="d-tag ' + (vsMedia > 0 ? 'd-g' : 'd-r') + '">' + (vsMedia > 0 ? '−' : '+') + f2(Math.abs(vsMedia)) + ' € vs. media</span>' : '') + '</div>';
    } else if ($('.cost', s)) {
      c += '<button class="d-card r-bt" data-p="cuentaveh" style="padding:14px 16px;display:flex;align-items:center;gap:12px;width:100%"><span class="d-ico d-g">' + ico('surtidor') + '</span><div style="flex:1;text-align:left"><div style="font-weight:700;font-size:14px">¿Cuánto te cuesta llenar?</div><div class="d-mut" style="font-size:12px;margin-top:2px">Añade tu vehículo con su consumo y su depósito</div></div><span class="d-chev">' + ico('chev', 18) + '</span></button>';
    }
    // Tres accesos
    c += '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">' +
      '<button class="d-card r-bt r-acc" data-p="orig:Comparar"><span class="d-ico">' + ico('calc') + '</span>Comparar</button>' +
      '<button class="d-card r-bt r-acc" data-p="ir:fcomp"><span class="d-ico">' + ico('desvio') + '</span>¿Compensa?</button>' +
      '<button class="d-card r-bt r-acc" data-p="orig:Crear alerta"><span class="d-ico">' + ico('campana') + '</span>Crear alerta</button></div>';
    // Previsión de esta gasolinera
    var rec = $('.rec', s);
    if (rec) c += '<button class="d-card r-bt" data-p="ir:fprev" style="padding:14px 16px;display:flex;align-items:center;gap:12px;width:100%"><span class="d-ico d-g">' + ico('prevision') + '</span><div style="flex:1;text-align:left;min-width:0"><div class="d-ha">Previsión de esta gasolinera</div><div style="font-weight:700;font-size:15px;margin-top:3px">' + esc(txt($('.rect', rec))) + '</div></div><span class="d-chev">' + ico('chev', 18) + '</span></button>';
    // Otros combustibles
    if (resto.length) c += '<div class="d-card" style="padding:4px 18px"><div class="d-h" style="padding:12px 0 4px">Otros combustibles</div>' + resto.map(function (x) { return '<div class="d-row"><span class="d-mut" style="color:#475467">' + esc(x.f) + '</span><b>' + esc(x.p) + ' <small class="d-mut" style="font-weight:600">€/l</small></b></div>'; }).join('') + '</div>';
    // Servicios
    var sv = $$('.svcs > span', s).map(txt);
    if (sv.length) {
      var tiene = {}, extra = []; sv.forEach(function (t) { var k = clave(t); if (k) tiene[k] = 1; else extra.push(quitaEmoji(t)); });
      var lista = SVC.filter(function (x) { return x[0] !== 'cajero' || tiene.cajero; });
      lista.sort(function (a, b) { return (tiene[b[0]] ? 1 : 0) - (tiene[a[0]] ? 1 : 0); });
      var nT = lista.filter(function (x) { return tiene[x[0]]; }).length;
      c += '<div class="d-card" style="padding:18px 18px 20px"><div class="d-fl"><span style="font-size:17px;font-weight:700">Servicios</span><span style="font-size:14px;font-weight:600;color:#067647">' + nT + ' de ' + lista.length + '</span></div><div class="r-svcg">' + lista.map(function (x) { var on = tiene[x[0]]; return '<div class="' + (on ? '' : 'r-no') + '"><i>' + ico(x[0], 24) + (on ? '<b>' + ico('ok', 12, 3) + '</b>' : '') + '</i>' + esc(x[1]) + '</div>'; }).join('') + '</div></div>';
      if (extra.length) c += '<div style="border-radius:16px;background:#EAF0FF;color:#1F4FD8;padding:14px 18px;font-size:14px;font-weight:500">' + esc(extra.join(' · ')) + '</div>';
    }
    // Cómo llegar + Waze
    var go = $('a.btn.go', s), wz = $$('.shr a', s).filter(function (a) { return /waze/i.test(a.textContent); })[0];
    c += '<div style="display:flex;gap:10px">' + (go ? '<a class="d-btn r-bt" style="flex:1" href="' + esc(go.getAttribute('href')) + '"' + (go.getAttribute('target') ? ' target="' + esc(go.getAttribute('target')) + '"' : '') + ' rel="noopener">' + ico('ruta', 18, 2) + 'Cómo llegar</a>' : '') +
      (wz ? '<a class="d-btn3 r-bt" style="width:120px" href="' + esc(wz.getAttribute('href')) + '"' + (wz.getAttribute('target') ? ' target="' + esc(wz.getAttribute('target')) + '"' : '') + ' rel="noopener">Waze</a>' : '') + '</div>';
    var nav = $$('.shr .btn', s).filter(function (b) { return /navegador/i.test(b.textContent); })[0];
    if (nav) c += '<button class="d-btn2 r-bt" data-p="orig:Llevar al navegador">' + ico('descarga', 18, 2) + 'Llevar al navegador del coche</button>';
    c += '<p class="d-mut" style="font-size:12px;text-align:center;margin:4px 0 0">' + esc(txt($('.sheet > span.small.muted', s.parentNode) || $(':scope > span.small.muted', s))) + '</p>';
    return h + cuerpo(c);
  }
  // Histórico oficial guardado por la app (IndexedDB «gasolcity», clave hist-<provincia>)
  var HIST = { prov: '', days: null, cargando: false };
  function historico() {
    var pv = A().prov || P().prov; if (!pv) return null;
    if (HIST.prov === pv && HIST.days) return HIST.days;
    if (HIST.cargando || !window.indexedDB) return null;
    HIST.cargando = true;
    try {
      var q = indexedDB.open('gasolcity');
      q.onsuccess = function () {
        try {
          var g = q.result.transaction('kv').objectStore('kv').get('hist-' + pv);
          g.onsuccess = function () { HIST = { prov: pv, days: (g.result && g.result.days) || {}, cargando: false }; firma = ''; pinta(); };
          g.onerror = function () { HIST.cargando = false; };
        } catch (e) { HIST.cargando = false; }
      };
      q.onerror = function () { HIST.cargando = false; };
    } catch (e) { HIST.cargando = false; }
    return null;
  }
  var LETRA = { LUN: 'L', MAR: 'M', 'MIÉ': 'X', MIE: 'X', JUE: 'J', VIE: 'V', 'SÁB': 'S', SAB: 'S', DOM: 'D' };
  function pFichaPrev(s) {
    var d = datosFicha(s), rec = $('.rec', s), cells = $$('.dstrip .dcell', s).slice(0, 7);
    var comb = txt($('.rads .chip.on', s)) || nombreComb(fuelFav());
    var fi = rec ? $$('.fiab b', rec).map(txt) : [];
    var h = '<div class="d-hdr d-tall"><div class="d-fl"><button class="d-btnc" data-p="atras" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button></div><div class="d-t" style="margin-top:18px">' + esc(d.nombre) + '</div><div class="d-s">Previsión de esta gasolinera · ' + esc(comb) + '</div></div>';
    // Barras de la semana
    var vals = cells.map(function (c) { return num(txt($('b', c))); }), ok = vals.filter(function (v) { return v != null; });
    var mn = Math.min.apply(null, ok), mx = Math.max.apply(null, ok);
    var hoyL = ['D', 'L', 'M', 'X', 'J', 'V', 'S'][new Date().getDay()];
    var bars = cells.map(function (c, i) {
      var v = vals[i], best = c.classList.contains('best'), alto = mx > mn ? Math.round(30 + (v - mn) / (mx - mn) * 82) : 70;
      var dn = txt($('.dn', c)).toUpperCase(), l = dn === 'HOY' ? hoyL : (LETRA[dn.slice(0, 3)] || dn.charAt(0));
      return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:10px" title="' + esc(txt($('.dn', c)) + ' · ' + f3(v)) + ' €/l"><span style="width:100%;height:' + alto + 'px;border-radius:8px;background:' + (best ? '#12A150' : '#C7D5FA') + '"></span><span style="font-size:12px;font-weight:' + (best ? 700 : 600) + ';color:' + (best ? '#067647' : '#8A919E') + '">' + esc(l) + '</span></div>';
    }).join('');
    // Frase con el precio en negrita
    var frase = esc(txt($$('span', rec || s).filter(function (x) { return !x.className; })[0])).replace(/(\d,\d{3}\s*€\/l)/, '<b style="color:#0B1220">$1</b>');
    var c = '<div class="d-card" style="margin-top:-52px;position:relative;padding:18px 18px 16px"><div class="d-fl"><span class="d-ha">Esta semana</span>' + (fi[0] ? '<span class="d-tag d-g">Fiable · ' + esc(fi[0]) + '</span>' : '') + '</div>' +
      '<div style="font-size:28px;font-weight:800;letter-spacing:-.03em;margin-top:12px;line-height:1.15">' + esc(txt($('.rect', rec))) + '</div>' +
      '<div style="font-size:14px;margin-top:8px;line-height:1.5;color:#475467">' + frase + '</div>' +
      '<div style="display:flex;align-items:flex-end;gap:10px;margin-top:22px;height:140px">' + bars + '</div></div>';
    // Últimos 30 días con el histórico oficial
    var H = historico(), idb = $('[data-a="star"][data-v]', s), id = idb ? idb.getAttribute('data-v') : '';
    var fk = { 'Gasolina 95': 0, 'Diésel': 1, 'Gasóleo A': 1, 'Gasolina 98': 2, 'Diésel Premium': 3, 'Diésel+': 3 }[comb]; if (fk == null) fk = IDX[fuelFav()] || 0;
    if (H && id) {
      var dias = Object.keys(H).sort().slice(-30), yo = [], med = [];
      dias.forEach(function (k) { var dd = H[k] || {}, v = dd[id] && dd[id][fk]; var t = 0, n = 0; for (var e in dd) { var x = dd[e] && dd[e][fk]; if (x > 0) { t += x; n++; } } yo.push(v > 0 ? v : null); med.push(n ? t / n : null); });
      var vv = yo.filter(function (v) { return v != null; });
      if (vv.length > 2) {
        var todos = vv.concat(med.filter(function (v) { return v != null; })), lo = Math.min.apply(null, todos), hi = Math.max.apply(null, todos), W = 320, Hh = 90, pad = 6;
        var X = function (i) { return (i / (dias.length - 1)) * W; }, Y = function (v) { return pad + (hi === lo ? Hh / 2 : (hi - v) / (hi - lo) * (Hh - pad * 2)); };
        var linea = function (a) { var p = ''; a.forEach(function (v, i) { if (v != null) p += (p ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }); return p; };
        var ultMed = med[med.length - 1];
        c += '<div class="d-card" style="padding:18px 18px 14px"><div class="d-fl"><span style="font-size:17px;font-weight:700">Últimos 30 días</span><span class="d-mut" style="font-size:12.5px;font-weight:600">mín. ' + f3(Math.min.apply(null, vv)) + ' · máx. ' + f3(Math.max.apply(null, vv)) + '</span></div>' +
          '<svg viewBox="0 0 ' + W + ' ' + (Hh + 4) + '" style="width:100%;height:auto;margin-top:16px;overflow:visible" aria-label="Precio de esta gasolinera y media de la provincia, últimos 30 días">' +
          '<path d="' + linea(med) + '" fill="none" stroke="#C4C9D2" stroke-width="1.5" stroke-dasharray="4 4"/>' +
          (ultMed != null ? '<text x="' + W + '" y="' + (Y(ultMed) - 7).toFixed(1) + '" text-anchor="end" style="font:500 10px Inter,sans-serif;fill:#8A919E">media provincia</text>' : '') +
          '<path d="' + linea(yo) + '" fill="none" stroke="#1F4FD8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></div>';
      }
    }
    c += '<button class="d-btn r-bt" data-p="orig:Crear alerta" style="width:100%">' + ico('campana', 18, 2) + 'Avisarme cuando baje</button>';
    return h + cuerpo(c);
  }

  // ---------- 04 · 3: Comparar (ventana m-cmp de la app) ----------
  function pComparar(m) {
    var cols = $$('.ccol', m).map(function (c) {
      var bb = $('.chead .bb', c), filas = {};
      $$('.crow', c).forEach(function (r) { filas[txt($('span', r))] = { v: txt($('b', r)), ok: !!$('b.okc', r) }; });
      var ab = $('[data-a="open"]', c);
      return { n: txt($('.chead b', c)), z: txt($('.chead small', c)), bb: bb ? txt(bb) : '', col: bb ? (bb.getAttribute('style') || '').replace(/.*--bb:\s*([^;]+);?.*/, '$1') : '#1F4FD8', f: filas, id: ab ? ab.getAttribute('data-v') : '' };
    });
    if (cols.length < 2) return '';
    var fuel = fuelFav(), et = { g95: '95', diesel: 'Diésel', g98: '98', dieselp: 'Diésel+' }[fuel] || '95';
    if (!cols[0].f[et] || cols[0].f[et].v === '—') et = '95';
    var veh = (P().vehicles || []).filter(function (v) { return v.id === P().vehFav; })[0] || (P().vehicles || [])[0];
    var L = veh && veh.t ? +veh.t : 50;
    var pr = cols.map(function (c) { return num(c.f[et] && c.f[et].v); });
    var llen = pr.map(function (v) { return v ? v * L : null; });
    var gana = pr[0] != null && pr[1] != null ? (pr[0] <= pr[1] ? 0 : 1) : 0, otro = 1 - gana;
    var dif = llen[gana] != null && llen[otro] != null ? llen[otro] - llen[gana] : null;
    var h = hdr('Comparar', nombreComb({ '95': 'g95', 'Diésel': 'diesel', '98': 'g98', 'Diésel+': 'dieselp' }[et]) + ' · llenando ' + L + ' l');
    var tarj = cols.map(function (c, i) {
      return '<div class="d-card" style="padding:16px;' + (i === gana ? 'border:2px solid #12A150' : '') + '"><span class="d-logo-g" style="background:' + esc(c.col) + '">' + esc(c.bb || iniciales(c.n)) + '</span><div style="font-weight:700;font-size:16px;margin-top:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(c.n) + '</div><div class="d-mut" style="font-size:12px;margin-top:2px">' + esc(c.z) + '</div><div style="font-size:28px;font-weight:700;letter-spacing:-.03em;margin-top:10px">' + esc(c.f[et] ? c.f[et].v : '—') + '</div></div>';
    });
    var c = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;position:relative">' + tarj.join('') + '<span style="position:absolute;left:50%;top:62px;transform:translateX(-50%);width:34px;height:34px;border-radius:50%;background:#0B1220;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;border:3px solid #F6F7F9">VS</span></div>';
    var fila = function (lab, a, b, ca, cb) { return '<div class="d-row" style="min-height:60px"><span class="d-mut" style="color:#475467;font-size:15px">' + esc(lab) + '</span><span style="display:flex;gap:10px;font-weight:600;font-size:15px"><span style="min-width:72px;text-align:right;' + (ca || '') + '">' + esc(a) + '</span><span style="min-width:72px;text-align:right;' + (cb || '') + '">' + esc(b) + '</span></span></div>'; };
    var fi = fila('Llenar ' + L + ' l', f2(llen[0]) + ' €', f2(llen[1]) + ' €', gana === 0 ? 'color:#067647' : '', gana === 1 ? 'color:#067647' : '');
    var dA = cols[0].f.Distancia, dB = cols[1].f.Distancia;
    if (dA && dA.v !== '—') fi += fila('Distancia', dA.v, dB ? dB.v : '—');
    Object.keys(cols[0].f).forEach(function (k) { if (k !== et && /^(95|98|Diésel\+?|GLP)$/.test(k)) fi += fila(nombreComb({ '95': 'g95', 'Diésel': 'diesel', '98': 'g98', 'Diésel+': 'dieselp' }[k] || k), cols[0].f[k].v, cols[1].f[k] ? cols[1].f[k].v : '—', cols[0].f[k].ok ? 'color:#067647' : '', cols[1].f[k] && cols[1].f[k].ok ? 'color:#067647' : ''); });
    fi += fila('Ahora', cols[0].f.Ahora ? cols[0].f.Ahora.v : '—', cols[1].f.Ahora ? cols[1].f.Ahora.v : '—');
    c += '<div class="d-card" style="padding:0 18px">' + fi + '</div>';
    if (dif != null) c += '<div style="border-radius:18px;background:#E7F6EC;padding:18px;text-align:center"><div style="font-size:13px;font-weight:700;letter-spacing:.06em;color:#067647;text-transform:uppercase">' + (dif < 0.005 ? 'Empate' : 'Gana ' + esc(cols[gana].n)) + '</div><div style="font-size:36px;font-weight:800;letter-spacing:-.03em;color:#067647;margin-top:4px">' + f2(dif) + ' €</div><div style="font-size:14px;color:#067647;margin-top:2px">por depósito de ' + L + ' l</div></div>';
    c += '<div style="display:flex;gap:10px"><button class="d-btn r-bt" data-p="cmpir" data-v="' + esc(cols[gana].id) + '" style="flex:1.5">Ir a ' + esc(cols[gana].n) + '</button><button class="d-btn2 r-bt" data-a="cmppick" data-v="' + esc(cols[0].id) + '" style="flex:1">Cambiar</button></div>';
    var nota = $('p.cmp', m); if (nota) c += '<p class="d-mut" style="font-size:12.5px;text-align:center;margin:2px 8px 0;line-height:1.5">' + esc(txt(nota)) + ' Precios oficiales de hoy.</p>';
    return h + cuerpo(c);
  }

  // ---------- 08 · 1: Filtros por servicios (ventana m-svcpick) ----------
  var SVC = [['lavado', 'Lavado'], ['tienda', 'Tienda'], ['bar', 'Cafetería'], ['restaurante', 'Restaurante'], ['aseos', 'Aseos'], ['aire', 'Aire y agua'], ['adblue', 'AdBlue'], ['cajero', 'Cajero'], ['hotel', 'Hotel'], ['parking', 'Parking']];
  function clave(t) { t = normal(t); return /lavad/.test(t) ? 'lavado' : /tienda|super/.test(t) ? 'tienda' : /bar|cafe/.test(t) ? 'bar' : /restaur/.test(t) ? 'restaurante' : /aseo|bano|wc/.test(t) ? 'aseos' : /aire|agua|presion/.test(t) ? 'aire' : /adblue/.test(t) ? 'adblue' : /cajero/.test(t) ? 'cajero' : /hotel|hostal/.test(t) ? 'hotel' : /parking|aparca/.test(t) ? 'parking' : ''; }
  function pServicios(m) {
    var tiles = $$('.brow input[data-a="svctoggle"]', m).map(function (i) {
      var k = i.getAttribute('data-v'), n = (SVC.filter(function (x) { return x[0] === k; })[0] || [k, quitaEmoji(txt(i.parentNode.querySelector('span')))])[1];
      var on = i.checked, cu = txt(i.parentNode.querySelector('small'));
      return '<button class="r-bt r-svc' + (on ? ' r-on' : '') + '" data-p="svc" data-v="' + esc(k) + '">' + ico(I[k] ? k : 'ok', 24, 1.9) + '<span>' + esc(n) + '</span><small>' + esc(cu) + '</small></button>';
    }).join('');
    var marc = $$('.brow input[data-a="svctoggle"]:checked', m), boton = txt(sv) || 'Ver gasolineras';
    if (marc.length === 1) { var nn = parseInt(txt(marc[0].parentNode.querySelector('small')), 10); if (nn) boton = 'Ver ' + nn + (nn === 1 ? ' gasolinera' : ' gasolineras'); }
    else if (!marc.length) boton = 'Ver todas';
    var ab = $('[data-a="openonly"]'), abOn = !!A().openOnly, sv = $('#sview', m);
    var h = '<button class="r-bt r-velo" data-p="atras" aria-label="Cerrar"></button><div class="r-hoja"><span class="r-asa"></span>' +
      '<div class="d-fl" style="padding:4px 4px 0"><span style="font-size:26px;font-weight:700;letter-spacing:-.02em">Filtros</span><button class="r-bt d-az" data-p="svcclear" style="font-size:16px;font-weight:600;color:#1F4FD8">Borrar todo</button></div>' +
      '<div class="d-h" style="margin:18px 4px 10px">Servicios</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">' + tiles + '</div>' +
      (ab ? '<div class="d-h" style="margin:20px 4px 10px">Horario</div><div style="display:flex;gap:8px"><button class="d-chip r-bt' + (abOn ? ' d-on' : '') + '" data-p="openonly" style="height:40px;padding:0 18px;font-size:15px">Abiertas ahora</button></div>' : '') +
      ($('[data-a="brandpick"]') ? '<div class="d-h" style="margin:20px 4px 10px">Marca</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="d-chip r-bt" data-p="brand" style="height:40px;padding:0 18px;font-size:15px">' + esc(A().brandF && A().brandF.length ? A().brandF.length + ' marcas elegidas' : 'Todas las marcas') + ' ' + ico('abajo', 14, 2) + '</button></div>' : '') +
      '<p class="d-mut" style="font-size:12.5px;line-height:1.5;margin:18px 4px 0">No todas las gasolineras tienen sus servicios registrados, así que el filtro puede dejar fuera alguna que sí los tenga.</p>' +
      '<button class="d-btn r-bt" data-p="atras" style="width:100%;margin-top:18px">' + esc(boton) + '</button></div>';
    return h;
  }
  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-p]'); if (!t || pant !== 'svc') return;
    var q = t.getAttribute('data-p'), m = $('#modal .mbox.m-svcpick');
    if (q === 'svc') { var i = m && $('input[data-a="svctoggle"][data-v="' + t.getAttribute('data-v') + '"]', m); if (i) i.click(); }
    if (q === 'svcclear') { var c = m && $('[data-a="svcclear"]', m); if (c) c.click(); }
    if (q === 'openonly') { var o = $('#view [data-a="openonly"], [data-a="openonly"]'); if (o) o.click(); }
    if (q === 'brand') { var b = $('[data-a="brandpick"]'); var mc = m && $('.mclose', m); if (mc) mc.click(); setTimeout(function () { if (b) b.click(); }, 80); }
    firma = ''; setTimeout(pinta, 60);
  });

  // ---------- 07 · 1: Panel Pro sin flota, oscuro y visual ----------
  function pProPanel() {
    var v = $('#view .pro'), hero = $('.phero', v), kpis = $$('.pgrid2 .pkpi', v), top = $$('.pcard', v).filter(function (c) { return $('.prow', c); })[0];
    var secs = $$('.flnav button', v).map(function (b) { return '<button class="r-bt r-pchip' + (b.classList.contains('on') ? ' r-on' : '') + '" data-a="flsec" data-v="' + esc(b.getAttribute('data-v')) + '">' + esc(txt(b)) + '</button>'; }).join('');
    var F = [['camion', 'Tus vehículos en segundos', 'Turismos, furgonetas y camiones'], ['usuarios', 'Conductores con un código', 'Cada ticket que fotografían te llega al momento'], ['informe', 'Gasto real de tu flota', 'Por vehículo, conductor y tipo, frente a la media'], ['campana', 'Avisos que te ahorran sustos', 'Presupuesto, precio máximo, ITV, seguro y revisión'], ['descarga', 'Excel para tu gestoría', 'Base e IVA por trimestre, con acceso de solo lectura']];
    var h = '<div class="r-pro-top"><span class="r-pro-pill">Profesional</span>' +
      '<div class="r-pro-tit">' + esc(txt($('h2', hero)) || 'Tu combustible, bajo control') + '</div>' +
      '<div class="r-pro-sub">' + esc(txt($('.psub', hero))) + '</div>' +
      '<div class="r-pro-chips">' + secs + '</div>';
    if (kpis.length) h += '<div class="r-pro-kpis">' + kpis.map(function (k) {
      return '<button class="r-bt r-pro-kpi" data-a="open" data-v="' + esc(k.getAttribute('data-v')) + '"><span class="r-pl">' + esc(txt($('.pl', k))) + '</span><b>' + esc(txt($('b', k))) + '</b><small>' + esc(txt($('small', k))) + '</small><i>' + esc(txt($('.pdel', k))) + '</i></button>';
    }).join('') + '</div>';
    h += '<div class="r-pro-feats">' + F.map(function (f) { return '<div class="r-pro-feat"><span class="r-pro-ico">' + ico(f[0], 22, 1.9) + '</span><div><b>' + esc(f[1]) + '</b><small>' + esc(f[2]) + '</small></div></div>'; }).join('') + '</div>' +
      '<button class="r-bt r-pro-cta" data-a="flcrear">Crear mi flota gratis</button><div class="r-pro-nota">Para autónomos, transporte, reparto, obras o cualquier negocio con vehículos</div>';
    if (top) h += '<div class="r-pro-card"><div class="r-pro-ct">' + esc(txt($('.pct', top))) + '</div>' + $$('.prow', top).map(function (r) {
      var bb = $('.bb', r);
      return '<button class="r-bt r-pro-row" data-a="open" data-v="' + esc(r.getAttribute('data-v')) + '"><span class="r-pro-n">' + esc(txt($('.pn', r))) + '</span><span class="r-pro-logo" style="background:' + esc(bb ? (bb.getAttribute('style') || '').replace(/.*--bb:\s*([^;]+);?.*/, '$1') : '#1F4FD8') + '">' + esc(txt(bb)) + '</span><span class="r-pro-nm">' + esc(txt($('.pnm', r).firstChild)) + '<small>' + esc(txt($('.pnm small', r))) + '</small></span><b>' + esc(txt($(':scope > b', r))) + '</b></button>';
    }).join('') + '</div>';
    var tut = $('[data-a="tutover"]', v), off = $('[data-a="proset"]', v);
    h += '<div class="r-pro-links">' + (tut ? '<button class="r-bt" data-a="tutover">Ver el tutorial</button>' : '') + (off ? '<button class="r-bt" data-a="proset" data-v="0">Volver al modo normal</button>' : '') + '</div></div>';
    return h;
  }

  // ---------- 09 · 1: Planear un viaje (ventana m-plan) ----------
  var PLAN = { from: null, to: null };
  function pPlan(m) {
    var f = $('form[data-f="plan"]', m); if (!f) return '';
    var vf = function (n) { var i = $('[name="' + n + '"]', f); return i ? i.value : ''; };
    if (PLAN.from == null) { PLAN.from = vf('from'); PLAN.to = vf('to'); }
    var chk = function (n) { var i = $('[name="' + n + '"]', f); return i && i.checked; };
    var veh = (P().vehicles || []).filter(function (v) { return v.id === P().vehFav; })[0] || (P().vehicles || [])[0];
    var h = '<div class="d-hdr" style="padding-bottom:86px"><div style="display:flex;align-items:center;gap:14px"><button class="d-btnc" data-p="atras" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div class="d-t">Planear un viaje</div></div></div>';
    var c = '<form data-f="plan" class="r-planf" autocomplete="off">' +
      '<div class="d-card" style="margin-top:-80px;position:relative;padding:4px 14px 4px 18px;display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0">' +
      '<label class="r-pl-row"><span class="r-pl-o"></span><span class="r-pl-l">Desde</span><input name="from" maxlength="100" value="' + esc(PLAN.from) + '" placeholder="Mi ubicación"></label>' +
      '<label class="r-pl-row" style="border-top:1px solid #EAECF0"><span class="r-pl-d"></span><span class="r-pl-l">Hasta</span><input name="to" maxlength="100" value="' + esc(PLAN.to) + '" placeholder="p. ej. Madrid" required></label></div>' +
      '<button type="button" class="r-bt r-pl-swap" data-p="planswap" aria-label="Intercambiar">' + '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"/></svg></button></div>';
    if (veh) c += '<div class="d-card d-pad"><div class="d-fl"><span class="d-h">Tu coche</span><button type="button" class="r-bt d-az" data-p="planveh" style="font-size:14px;font-weight:600;color:#1F4FD8">Cambiar</button></div>' +
      '<div style="display:flex;gap:8px;margin-top:12px"><span class="d-chip d-on" style="height:38px;padding:0 16px;font-size:14px">' + esc(nombreComb(veh.f)) + '</span><span class="d-chip" style="height:38px;padding:0 16px;font-size:14px">' + esc(veh.n) + '</span></div>' +
      '<div class="d-row" style="margin-top:6px"><span class="d-mut" style="color:#475467;font-size:15px">Consumo medio</span><b style="font-size:15px">' + (veh.c ? f1(veh.c) + ' l/100 km' : '—') + '</b></div>' +
      '<div class="d-row"><span class="d-mut" style="color:#475467;font-size:15px">Depósito</span><b style="font-size:15px">' + (veh.t ? veh.t + ' l' : '—') + '</b></div></div>';
    c += '<div class="d-card d-pad"><div class="d-h">Preferencias</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">' +
      [['tollways', 'Evitar peajes'], ['highways', 'Por nacionales'], ['ferries', 'Evitar ferris']].map(function (x) { var on = chk(x[0]); return '<label class="d-chip r-pl-chip' + (on ? ' d-on' : '') + '" style="height:40px;padding:0 16px;font-size:14px;cursor:pointer"><input type="checkbox" name="' + x[0] + '"' + (on ? ' checked' : '') + ' style="display:none">' + x[1] + '</label>'; }).join('') + '</div>' +
      '<p class="d-mut" style="font-size:12.5px;line-height:1.5;margin:14px 0 0">Verás todas las rutas posibles con su tiempo. Elige una y te enseñamos las gasolineras más baratas de ese camino.</p></div>' +
      '<button class="d-btn r-bt" style="width:100%">Calcular ruta</button></form>';
    return h + cuerpo(c);
  }
  capa.addEventListener('input', function (e) { if (pant === 'plan' && e.target.name) { if (e.target.name === 'from') PLAN.from = e.target.value; if (e.target.name === 'to') PLAN.to = e.target.value; } });
  capa.addEventListener('change', function (e) {
    if (pant !== 'plan' || e.target.type !== 'checkbox') return;
    var o = $('#modal form[data-f="plan"] [name="' + e.target.name + '"]'); if (o) o.checked = e.target.checked;
    e.target.closest('label').classList.toggle('d-on', e.target.checked);
  });
  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-p]'); if (!t || pant !== 'plan') return;
    var q = t.getAttribute('data-p');
    if (q === 'planswap') { var a = PLAN.from; PLAN.from = PLAN.to; PLAN.to = a; firma = ''; pinta(); }
    if (q === 'planveh') { var mc = $('#modal .mclose'); if (mc) mc.click(); setTimeout(function () { window.__rAbreCuenta('veh'); }, 80); }
  });
  capa.addEventListener('submit', function () { if (pant === 'plan') PLAN = { from: null, to: null }; }, true);

  // ---------- 09 · 2 y 3: la ruta en el mapa y el resumen del viaje ----------
  var rui = document.createElement('div'); rui.id = 'r-rui'; rui.hidden = true; app.appendChild(rui);
  var verResumen = false, firmaR = '';
  function datosRuta() {
    var mi = $('#mapInfo'), z = A().zone || {}; if (!mi || z.t !== 'ruta') return null;
    var opts = $$('.rbox .ropts button', mi).map(function (b) { return { on: b.classList.contains('on'), v: b.getAttribute('data-v'), t: txt($('.rt', b)), n: txt($('.rd b', b)), d: txt($('.rd > span', b)), tag: txt($('.rtag', b)) }; });
    var sel = opts.filter(function (o) { return o.on; })[0] || opts[0] || {};
    var km = (sel.d || '').match(/([\d.,]+)\s*km/), coste = (sel.d || '').match(/≈\s*([\d.,]+)\s*€/);
    var kp = $$('.kpis > *', mi), media = kp[1] ? num(txt($('.big', kp[1]))) : null, cara = kp[2] ? { p: num(txt($('.big', kp[2]))), n: txt($('.sub', kp[2])) } : null;
    var paradas = $$('.favbox.near:not(.best4) > button', mi).map(function (b) {
      var sm = txt($('small', b)), sp = $('span', b), nm = sp ? Array.prototype.filter.call(sp.childNodes, function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join('').trim() : '';
      var k = sm.match(/km\s*(\d+)/), lej = sm.match(/a\s*([\d.,]+)\s*km de la ruta/), mun = sm.split('·')[0].trim();
      return { id: b.getAttribute('data-v'), n: nm || txt(sp), mun: mun, km: k ? +k[1] : null, lejos: lej ? lej[1] : '', p: num(txt($(':scope > b', b))) };
    });
    var b4 = $('.favbox.best4', mi), ahorro = b4 ? (txt($('p', b4)).match(/([\d.,]+)\s*€/) || [])[1] : null;
    var ir = $('.favbox.near a.btn.go', mi) || $('.rnav a.nvb.on', mi);
    var aut = txt($('.rbox p.okc', mi)).replace(/^[^A-Za-zÁÉÍÓÚáéíóúÑñ]+/, '');
    return { from: z.from || 'Tu ubicación', to: z.to || '', opts: opts, sel: sel, km: km ? km[1] : '', coste: coste ? coste[1] : null, media: media, cara: cara, paradas: paradas, ahorro: ahorro, ir: ir ? { href: ir.getAttribute('href'), v: ir.getAttribute('data-v') } : null, aut: aut };
  }
  function puntoColor(p, R) { var ps = R.paradas.map(function (x) { return x.p; }).filter(Boolean), mn = Math.min.apply(null, ps); return p === mn ? '#12A150' : R.media && p <= R.media ? '#E0A800' : '#D92D20'; }
  function pintaRuta() {
    var R = datosRuta(), activo = !!R && !$('#sheet .sheet .pgrid') && !$('#modal .mbox') && A().tab === 'mapa';
    app.classList.toggle('r-ruta2', !!R && A().tab === 'mapa');
    rui.hidden = !activo || verResumen;
    if (!R) { verResumen = false; return; }
    if (!activo) return;
    var f = JSON.stringify(R) + verResumen; if (f === firmaR) return; firmaR = f;
    if (verResumen) return;
    var top = '<div class="r-rtop"><button class="r-bt" data-r="salir" aria-label="Quitar la ruta">' + ico('atras', 20, 2.2) + '</button><b>' + esc(R.from) + '</b><span class="d-mut">' + ico('chev', 16, 2) + '</span><b>' + esc(R.to) + '</b><span class="r-rtime">' + esc(R.sel.t || '') + '</span></div>';
    var ops = R.opts.length > 1 ? '<div class="r-ropts">' + R.opts.map(function (o) { return '<button class="r-bt' + (o.on ? ' r-on' : '') + '" data-a="rutaopt" data-v="' + esc(o.v) + '"><b>' + esc(o.t) + '</b> · ' + esc(o.n) + '</button>'; }).join('') + '</div>' : '';
    var mejor = R.paradas[0], orden = R.paradas.slice().sort(function (a, b) { return (a.km == null ? 1e9 : a.km) - (b.km == null ? 1e9 : b.km); });
    var lis = orden.map(function (s) {
      var i = s === mejor ? 0 : 1;
      return '<button class="r-bt r-rstop" data-a="open" data-v="' + esc(s.id) + '"><span class="r-rkm' + (i === 0 ? ' r-on' : '') + '">' + (s.km != null ? 'km ' + s.km : '—') + '</span><span class="r-rnm"><b>' + esc(s.n) + ' · ' + esc(s.mun) + '</b><small' + (i === 0 ? ' style="color:#067647"' : '') + '>' + (i === 0 ? 'La mejor · ' : '') + (s.lejos ? 'a ' + esc(s.lejos) + ' km de la ruta' : 'en la ruta') + '</small></span><span class="r-rpr"><i style="background:' + puntoColor(s.p, R) + '"></i>' + f3(s.p) + '</span></button>';
    }).join('');
    var sheet = '<div class="r-rsheet"><span class="r-asa"></span>' + ops + '<div class="r-rfl"><span style="font-size:18px;font-weight:700">Paradas en tu ruta</span><span style="font-size:14px;color:#6A7282">' + esc(R.km) + ' km</span></div>' + (lis || '<p style="font-size:14px;color:#6A7282">' + esc(R.aut || 'No hay gasolineras en esta ruta.') + '</p>') +
      '<button class="r-bt r-rbtn" data-r="resumen">Ver resumen del viaje</button></div>';
    rui.innerHTML = top + sheet; rui.style.setProperty('--r-tabs', abajo() + 'px');
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 60);
  }
  function pViaje() {
    var R = datosRuta(); if (!R) return '';
    var veh = (P().vehicles || []).filter(function (v) { return v.id === P().vehFav; })[0] || (P().vehicles || [])[0];
    var best = R.paradas[0];
    var h = '<div class="d-hdr" style="padding-bottom:70px"><div style="display:flex;align-items:center;gap:14px"><button class="d-btnc" data-p="viajeatras" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div class="d-t">Tu viaje</div></div>' +
      '<div class="d-s" style="margin-top:22px;font-size:15px">' + esc(R.from) + ' → ' + esc(R.to) + ' · ' + esc(R.km) + ' km · ' + esc(R.sel.t || '') + '</div>' +
      (R.coste ? '<div style="font-size:16px;font-weight:600;margin-top:14px;color:#C7D5FA">El viaje te cuesta</div><div style="font-size:48px;font-weight:800;letter-spacing:-.03em;line-height:1.05">' + esc(R.coste) + ' €</div>' : '') + '</div>';
    var c = '';
    if (best && R.cara && R.cara.p && best.p) {
      var L = veh && veh.t ? +veh.t : 50, ah = (R.cara.p - best.p) * L;
      c += '<div class="d-card" style="margin-top:-52px;position:relative;padding:16px 18px;display:flex;align-items:center;gap:14px"><span class="d-ico d-g" style="width:52px;height:52px">' + ico('prevision', 24) + '</span><div style="flex:1;min-width:0"><div class="d-mut" style="font-size:14px">Parando en ' + esc(best.mun) + ' ahorras</div><div style="font-size:28px;font-weight:800;letter-spacing:-.02em;color:#067647">' + f2(ah) + ' €</div></div><div class="d-mut" style="font-size:12.5px;text-align:right;max-width:110px">llenando ' + L + ' l, frente a la más cara</div></div>';
    }
    c += '<div class="d-card" style="padding:18px"><div style="font-size:17px;font-weight:700">Tu ruta</div><div class="r-tl">' +
      '<div class="r-tli"><span class="r-pl-o"></span><div><b>Sales de ' + esc(R.from) + '</b><small>' + esc(veh ? veh.n + ' · ' + nombreComb(veh.f) : '') + '</small></div></div>' +
      (best ? '<div class="r-tli"><span class="r-tlp">' + ico('surtidor', 16, 2) + '</span><div style="flex:1;min-width:0"><b>Para en ' + esc(best.n) + ' · ' + esc(best.mun) + '</b><small>' + (best.km != null ? 'km ' + best.km : '') + (veh && veh.t ? ' · llena con ' + veh.t + ' l · ' + f2(veh.t * best.p) + ' €' : '') + '</small></div><b>' + f3(best.p) + '</b></div>' : '') +
      '<div class="r-tli"><span class="r-pl-d"></span><div><b>Llegas a ' + esc(R.to) + '</b><small>' + esc(R.aut || '') + '</small></div></div></div></div>';
    if (R.ahorro) c += '<div style="border-radius:16px;background:#EAF0FF;color:#1F4FD8;padding:14px 18px;font-size:14px;font-weight:500;display:flex;gap:10px;align-items:center">' + ico('ok', 18, 2.2) + '<span>Contando el desvío hasta la gasolinera, ahorras ' + esc(R.ahorro) + ' € en el depósito.</span></div>';
    c += '<div style="display:flex;gap:10px">' + (R.ir ? '<a class="d-btn r-bt" style="flex:1.6" href="' + esc(R.ir.href) + '" target="_blank" rel="noopener" data-a="go" data-v="' + esc(R.ir.v || '') + '">' + ico('ruta', 18, 2) + 'Empezar ruta</a>' : '') + '<button class="d-btn2 r-bt" data-a="plan" style="flex:1">Cambiar</button></div>';
    return h + cuerpo(c);
  }
  rui.addEventListener('click', function (e) {
    var t = e.target.closest('[data-r]'); if (!t) return;
    var q = t.getAttribute('data-r');
    if (q === 'salir') { var x = $('#hdr .zchip .x'); if (x) x.click(); }
    if (q === 'resumen') { verResumen = true; firma = ''; pinta(); pintaRuta(); capa.scrollTop = 0; }
  });
  capa.addEventListener('click', function (e) { var t = e.target.closest('[data-p="viajeatras"]'); if (t) { verResumen = false; firmaR = ''; firma = ''; pinta(); pintaRuta(); } });

  // ---------- 10 · Calcular desvío (fcomp) y Resultado (fres) ----------
  var DES = { id: '', L: null };
  function kmRecta(a, b, c, d) { var R = 6371, r = Math.PI / 180, x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2); return 2 * R * Math.asin(Math.sqrt(x * x + Math.cos(a * r) * Math.cos(c * r) * y * y)); }
  function datosDesvio(s) {
    var idb = $('[data-a="star"][data-v], [data-a="open"][data-v], [data-v]', s), id = idb ? String(idb.getAttribute('data-v')) : '';
    var veh = (P().vehicles || []).filter(function (v) { return v.id === P().vehFav; })[0] || (P().vehicles || [])[0] || null;
    var fuel = (veh && veh.f) || fuelFav(), E = estaciones(), Pr = precios(fuel), st = E[id], me = A().me;
    var pr = function (k) { var x = Pr[k]; return x && x.p && x.p[0] > 0 ? x.p[0] : null; };
    var R = { id: id, veh: veh, fuel: fuel, st: st, p: pr(id), me: me };
    if (!st || !me || !st.la) return R;
    var near = null;
    Object.keys(Pr).forEach(function (k) { var e = E[k]; if (!e || !e.la || !pr(k)) return; var dk = kmRecta(me.lat, me.lon, e.la, e.lo); if (!near || dk < near.d) near = { id: k, st: e, d: dk, p: pr(k) }; });
    R.d = kmRecta(me.lat, me.lon, st.la, st.lo) * 1.3; R.near = near; if (near) near.d *= 1.3;
    return R;
  }
  function distTxt(k) { return k < 1 ? Math.round(k * 1000 / 50) * 50 + ' m' : (k < 10 ? f1(k) : Math.round(k)) + ' km'; }
  function cuentaDesvio(R) {
    var L = DES.L, c = R.veh && R.veh.c ? +R.veh.c : 6.5;
    var extraKm = Math.max(0, 2 * (R.d - R.near.d)), costeIr = extraKm * c / 100 * R.p, ahorroL = (R.near.p - R.p) * L;
    return { extraKm: extraKm, costeIr: costeIr, ahorroL: ahorroL, neto: ahorroL - costeIr, min: Math.round(extraKm * 60 / 50), umbral: R.near.p > R.p ? costeIr / (R.near.p - R.p) : null, c: c };
  }
  function filaEst(etq, nom, dist, p, col, azul) {
    return '<div style="display:flex;align-items:center;gap:12px;padding:14px 0"><span class="r-rkm' + (azul ? ' r-on' : '') + '" style="min-width:52px;height:40px;border-radius:12px">' + esc(dist) + '</span><div style="flex:1;min-width:0"><div class="d-mut" style="font-size:13px">' + etq + '</div><div style="font-size:17px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(nom) + '</div></div><span style="display:flex;align-items:center;gap:8px;font-size:20px;font-weight:700"><i style="width:9px;height:9px;border-radius:50%;background:' + col + '"></i>' + f3(p) + '</span></div>';
  }
  function pFichaComp(s) {
    var R = datosDesvio(s);
    if (DES.id !== R.id) { DES.id = R.id; DES.L = null; }
    var tank = R.veh && R.veh.t ? +R.veh.t : 50; if (DES.L == null) DES.L = Math.min(tank, 40);
    var h = '<div class="d-hdr" style="padding-bottom:96px"><div style="display:flex;align-items:center;gap:14px"><button class="d-btnc" data-p="atras" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div class="d-t">Calcular desvío</div></div></div>';
    var c = '';
    if (!R.veh) return h + cuerpo('<div class="d-card d-pad" style="margin-top:-80px;position:relative"><div class="d-tt">Añade tu vehículo</div><div class="d-mut" style="font-size:13.5px;margin-top:6px;line-height:1.5">Con su consumo calculamos lo que gastas en ir y si te compensa frente a la que tienes al lado.</div><button class="d-btn r-bt" data-p="cuentaveh" style="margin-top:14px;width:100%">' + ico('coche', 18, 2) + 'Añadir vehículo</button></div>');
    if (!R.me) return h + cuerpo('<div class="d-card d-pad" style="margin-top:-80px;position:relative;text-align:center"><span class="d-ico" style="width:56px;height:56px;margin:4px auto 10px">' + ico('ubic', 26) + '</span><div class="d-tt">¿Dónde estás?</div><div class="d-mut" style="font-size:13.5px;margin-top:6px;line-height:1.5">Para saber cuál tienes al lado y cuánto gastas en ir, necesitamos tu ubicación. Solo se usa en tu móvil.</div><button class="d-btn r-bt" data-p="desvloc" style="margin-top:16px;width:100%">' + ico('ubic', 18, 2) + 'Usar mi ubicación</button></div>');
    if (!R.near || !R.p) return h + cuerpo('<div class="d-card d-pad" style="margin-top:-80px;position:relative"><div class="d-tt">No hay datos para comparar</div><div class="d-mut" style="font-size:13.5px;margin-top:6px">Esta gasolinera no tiene precio de ' + esc(nombreComb(R.fuel)) + ' hoy.</div></div>');
    var mismo = R.near.id === R.id, nn = nombreEst(R.near.st), nt = nombreEst(R.st);
    c += '<div class="d-card" style="margin-top:-80px;position:relative;padding:2px 18px">' +
      (mismo ? filaEst('Es la que tienes al lado', nt, distTxt(R.d), R.p, '#12A150', true) :
        filaEst('La que tienes al lado', nn, distTxt(R.near.d), R.near.p, R.near.p > R.p ? '#E0A800' : '#12A150', false) + '<div style="height:1px;background:#EAECF0"></div>' +
        filaEst(R.p < R.near.p ? 'La más barata' : 'La que estás mirando', nt, distTxt(R.d), R.p, R.p < R.near.p ? '#12A150' : '#D92D20', true)) + '</div>';
    c += '<div class="d-card d-pad"><div class="d-fl"><span class="d-h">Litros que vas a echar</span><b style="font-size:26px;letter-spacing:-.02em">' + DES.L + ' l</b></div>' +
      '<input type="range" class="r-rango" data-p="desvL" min="5" max="' + tank + '" step="1" value="' + DES.L + '" style="--v:' + ((DES.L - 5) / Math.max(1, tank - 5) * 100) + '%">' +
      '<div class="d-fl d-mut" style="font-size:13px"><span>5 l</span><span>Lleno · ' + tank + ' l</span></div>' +
      '<div style="display:flex;gap:8px;margin-top:14px">' + [20, 40, tank].filter(function (v, i, a) { return v <= tank && a.indexOf(v) === i; }).map(function (v) { return '<button class="r-bt d-chip' + (DES.L === v ? ' d-on' : '') + '" data-p="desvL:' + v + '" style="height:40px;padding:0 18px;font-size:15px">' + (v === tank ? 'Lleno' : v + ' l') + '</button>'; }).join('') + '</div></div>';
    var ida = 2 * R.d;
    c += '<div class="d-card" style="padding:16px 18px 4px"><div class="d-h">Tu coche</div>' +
      '<div class="d-row"><span style="color:#475467;font-size:15px">Combustible</span><b style="font-size:15px">' + esc(nombreComb(R.fuel)) + '</b></div>' +
      '<div class="d-row"><span style="color:#475467;font-size:15px">Consumo medio</span><b style="font-size:15px">' + (R.veh.c ? f1(R.veh.c) + ' l/100 km' : '—') + '</b></div>' +
      '<div class="d-row"><span style="color:#475467;font-size:15px">Ida y vuelta</span><b style="font-size:15px">' + distTxt(ida) + ' · ' + Math.max(1, Math.round(ida * 60 / 50)) + ' min</b></div></div>';
    c += '<button class="d-btn r-bt" data-p="ir:fres" style="width:100%">Calcular</button>';
    return h + cuerpo(c);
  }
  function pFichaRes(s) {
    var R = datosDesvio(s); if (!R.near || !R.p || !R.veh) return pFichaComp(s);
    var nn = nombreEst(R.near.st), nt = nombreEst(R.st), mismo = R.near.id === R.id, k = cuentaDesvio(R), si = !mismo && k.neto > 0.005;
    var titulo = mismo ? 'Ya es la de al lado' : si ? 'Sí te compensa' : 'No te compensa', sub = mismo ? 'No hay desvío: repostas aquí' : si ? 'Ir a ' + nt + ' en vez de ' + nn : 'Mejor reposta en ' + nn;
    var h = '<div class="d-hdr" style="padding-bottom:84px;text-align:center"><div style="display:flex;align-items:center;gap:14px;text-align:left"><button class="d-btnc" data-p="ir:fcomp" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div class="d-t">Resultado</div></div>' +
      '<span class="r-veredicto' + (si || mismo ? '' : ' r-no') + '">' + ico(si || mismo ? 'ok' : 'x', 34, 3) + '</span>' +
      '<div style="font-size:30px;font-weight:800;letter-spacing:-.02em;margin-top:14px">' + esc(titulo) + '</div><div class="d-s" style="font-size:16px;margin-top:4px">' + esc(sub) + '</div></div>';
    var c = '';
    if (!mismo) {
      var verde = k.neto >= 0;
      c += '<div class="d-card" style="margin-top:-60px;position:relative;padding:20px 22px 6px"><div style="text-align:center"><div class="d-mut" style="font-size:15px">' + (verde ? 'Ahorras de verdad' : 'Perderías') + '</div><div style="font-size:52px;font-weight:800;letter-spacing:-.03em;line-height:1.1;color:' + (verde ? '#067647' : '#B42318') + '">' + f2(Math.abs(k.neto)) + ' €</div><div class="d-mut" style="font-size:14px">ya descontando lo que gastas en ir</div></div>' +
        '<div class="d-row" style="margin-top:14px"><span style="color:#475467;font-size:15px">Ahorro en ' + DES.L + ' l</span><b style="font-size:15px;color:' + (k.ahorroL >= 0 ? '#067647' : '#B42318') + '">' + (k.ahorroL >= 0 ? '+' : '−') + f2(Math.abs(k.ahorroL)) + ' €</b></div>' +
        '<div class="d-row"><span style="color:#475467;font-size:15px">' + esc(nombreComb(R.fuel)) + ' del desvío · ' + distTxt(k.extraKm) + '</span><b style="font-size:15px;color:#B42318">−' + f2(k.costeIr) + ' €</b></div>' +
        '<div class="d-row"><span style="color:#475467;font-size:15px">Tiempo extra</span><b style="font-size:15px">' + k.min + ' min</b></div></div>';
      if (k.umbral != null) {
        var tank = R.veh.t ? +R.veh.t : 50, u = Math.ceil(k.umbral), pc = Math.min(100, u / tank * 100), tu = Math.min(100, DES.L / tank * 100), cl = function (x) { return Math.max(7, Math.min(90, x)); };
        c += '<div class="d-card d-pad"><div class="d-h">¿Desde cuántos litros compensa?</div>' +
          (u <= tank ? '<div class="r-umbral" style="margin-top:16px"><span style="width:' + pc + '%;background:#E5484D"></span><span style="flex:1;background:#2EB667"></span></div><div style="position:relative;height:22px;margin-top:6px;font-size:14px;font-weight:700"><span style="position:absolute;left:' + cl(pc) + '%;transform:translateX(-50%)">' + u + ' l</span><span style="position:absolute;left:' + cl(tu) + '%;transform:translateX(-50%);color:#1F4FD8">Tú: ' + DES.L + ' l</span></div>' : '') +
          '<div style="font-size:14px;color:#475467;margin-top:8px;line-height:1.5">' + (u <= tank ? 'Si echas menos de ' + u + ' litros, mejor la de al lado.' : 'Ni llenando el depósito te compensa el viaje.') + '</div></div>';
      } else c += '<div class="d-card d-pad" style="font-size:14px;color:#475467;line-height:1.5">La que tienes al lado es igual o más barata: no merece la pena ir más lejos.</div>';
    }
    var gi = si || mismo ? R.id : R.near.id, go = $('a.btn.go', s), st2 = si || mismo ? R.st : R.near.st;
    var href = 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + st2.la + ',' + st2.lo;
    c += '<div style="display:flex;gap:10px"><a class="d-btn r-bt" style="flex:1.6" href="' + esc(href) + '" target="_blank" rel="noopener" data-a="go" data-v="' + esc(gi) + '">' + ico('ruta', 18, 2) + 'Ir a ' + esc(nombreEst(st2)) + '</a>' +
      (mismo ? '' : '<button class="d-btn2 r-bt" data-a="open" data-v="' + esc(si ? R.near.id : R.id) + '" style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(si ? nn : nt) + '</button>') + '</div>';
    return h + cuerpo(c);
  }
  capa.addEventListener('input', function (e) {
    if (e.target.getAttribute('data-p') !== 'desvL') return;
    DES.L = +e.target.value; var b = e.target.closest('.d-card').querySelector('b'); if (b) b.textContent = DES.L + ' l';
    e.target.style.setProperty('--v', ((DES.L - 5) / Math.max(1, e.target.max - 5) * 100) + '%');
  });
  capa.addEventListener('change', function (e) { if (e.target.getAttribute('data-p') === 'desvL') { firma = ''; pinta(); } });
  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-p]'); if (!t) return; var q = t.getAttribute('data-p');
    if (q.indexOf('desvL:') === 0) { DES.L = +q.slice(6); firma = ''; pinta(); }
    if (q === 'desvloc') {
      if (!navigator.geolocation) return;
      t.textContent = 'Buscando tu ubicación…';
      navigator.geolocation.getCurrentPosition(function (p) { A().me = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, at: Date.now() }; firma = ''; pinta(); },
        function () { t.textContent = 'No se pudo: revisa el permiso de ubicación'; }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
    }
  });

  // ---------- 11 · Ticket leído (tras escanear) ----------
  var TK = null;
  function buscaTicket(l, p) {
    var R = (P().refuels || []).filter(function (r) { return Math.abs(r.l - l) < 0.06 && Math.abs(r.p - p) < 0.0006; });
    return R.length ? R[R.length - 1] : null;
  }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      Array.prototype.forEach.call(m.addedNodes, function (n) {
        if (n.nodeType !== 1) return;
        var t = n.textContent || '', k = t.match(/Ticket leído:\s*([\d.,]+)\s*l a\s*([\d.,]+)\s*€\/l/);
        if (!k) return;
        setTimeout(function () { var r = buscaTicket(num(k[1]), num(k[2])); if (r) { TK = { r: r, at: Date.now() }; n.style.display = 'none'; if (A().tab === 'cuenta') ir('tk'); } }, 120);
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
  function pTicket() {
    if (!TK) return pRep();
    var r = TK.r, E = estaciones(), st = r.s ? E[r.s] : null, veh = (P().vehicles || []).filter(function (v) { return v.id === r.v; })[0];
    var imp = r.t || r.l * r.p, fuel = veh ? veh.f : fuelFav();
    var fecha = (function () { var p = String(r.d).split('-'); return p.length === 3 ? (+p[2]) + ' ' + MES3[+p[1] - 1] + ' ' + p[0] : r.d; })();
    var h = '<div class="d-hdr" style="padding-bottom:86px"><div class="d-fl"><button class="d-btnc" data-p="ir:rep" aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div style="font-size:18px;font-weight:600">Ticket leído</div><span style="width:40px"></span></div>' +
      '<div style="display:flex;align-items:center;gap:16px;margin-top:24px"><span style="width:60px;height:60px;border-radius:16px;background:#fff;color:#12A150;display:flex;align-items:center;justify-content:center;flex:none">' + ico('ok', 30, 3) + '</span><div><div style="font-size:30px;font-weight:800;letter-spacing:-.02em">' + f2(imp) + ' €</div><div class="d-s" style="font-size:15px">Guardado en tus repostajes</div></div></div></div>';
    var fila = function (a, b, big) { return '<div class="d-row" style="min-height:56px"><span style="color:#475467;font-size:15px">' + a + '</span><b style="font-size:' + (big ? 20 : 15) + 'px">' + b + '</b></div>'; };
    var c = '<div class="d-card" style="margin-top:-70px;position:relative;padding:4px 18px">' +
      (st ? fila('Gasolinera', esc(nombreEst(st)) + (st.m ? ' · ' + esc(st.m) : '')) : '') +
      fila('Fecha', esc(fecha)) + fila('Combustible', esc(nombreComb(fuel))) + fila('Litros', f2(r.l) + ' L') + fila('Precio', f3(r.p) + ' €/l') + fila('Total', f2(imp) + ' €', true) + '</div>';
    if (r.m && r.m > r.p) {
      var cent = (r.m - r.p) * 100, ah = (r.m - r.p) * r.l;
      c += '<div style="border-radius:18px;background:#E7F6EC;color:#067647;padding:16px 18px;font-size:14.5px;font-weight:500;line-height:1.45;display:flex;gap:12px;align-items:flex-start"><b style="font-size:22px;line-height:1">€</b><span>Repostaste ' + f1(cent) + ' c por debajo de la media de ' + esc(provincia() || 'tu provincia') + ': ' + f2(ah) + ' € menos que en una gasolinera media.</span></div>';
    } else if (r.m) {
      c += '<div style="border-radius:18px;background:#FFF3C4;color:#6B4A00;padding:16px 18px;font-size:14.5px;font-weight:500;line-height:1.45">Repostaste ' + f1((r.p - r.m) * 100) + ' c por encima de la media. Mira la previsión para pillar el mejor día la próxima vez.</div>';
    }
    c += '<button class="d-btn r-bt" data-p="ir:rep" style="width:100%">Ver mis gastos</button><button class="r-bt" data-p="tkfix" style="display:block;margin:4px auto 0;padding:10px;color:#1F4FD8;font-size:15px;font-weight:600">Corregir un dato</button>';
    return h + cuerpo(c);
  }

  capa.addEventListener('click', function (e) { var t = e.target.closest('[data-p="tkfix"]'); if (t) { pant = 'rep'; abrirForm = 'rep'; firma = ''; pinta(); capa.scrollTop = 99999; } });

  // ---------- 12 · Tu coche en 3D (bienvenida) y garaje ----------
  var TIPOS = [
    ['compact_07', 'Utilitario', 35, 4.9, 'g95', '#2F5FD0'], ['sigil_07', 'Compacto', 50, 5.6, 'g95', '#4FA3DD'], ['carter_98', 'Berlina', 60, 6.2, 'g95', '#1B1E24'], ['urban_10', 'Familiar', 50, 6.4, 'g95', '#E8892E'],
    ['shvan_92', 'Furgoneta', 80, 9.1, 'diesel', '#2A2D33'], ['lightbody_90_md_pickup', 'Pick-up', 75, 8.8, 'diesel', '#2E3F8F'], ['lct_3000_07', 'Camión', 100, 14.5, 'diesel', '#F2F3F5'], ['saba_v12_95', 'Deportivo', 90, 16.8, 'g95', '#F2D14B']];
  var COLORES = [[null, 'De serie'], ['#F4F6F9', 'Blanco Glaciar'], ['#1B1E24', 'Negro Noche'], ['#9AA3AE', 'Gris Plata'], ['#B3122B', 'Rojo Volcán'], ['#1F4FD8', 'Azul Océano']];
  function tipo(m) { return TIPOS.filter(function (t) { return t[0] === m; })[0] || TIPOS[3]; }
  function garaje() { return ls('r-garaje-v1', {}); }
  function guardaGaraje(g) { try { localStorage.setItem('r-garaje-v1', JSON.stringify(g)); } catch (e) { /* sin sitio: se queda sin foto */ } }
  function modeloDe(v) {
    var g = garaje()[v.id]; if (g && g.m) return g.m;
    var n = (v.n || '').toLowerCase();
    return /cami[oó]n|truck/.test(n) ? 'lct_3000_07' : /furgo|van|reparto/.test(n) ? 'shvan_92' : /pick|ranchera/.test(n) ? 'lightbody_90_md_pickup' : /moto|deport/.test(n) ? 'saba_v12_95' : 'urban_10';
  }
  imgVeh = function (v) { var g = garaje()[v.id]; return g && g.img ? g.img : IMG + modeloDe(v) + '.png'; };
  window.__rImgVeh = function (v) { return imgVeh(v); }; window.__rTipoVeh = function (v) { return tipo(modeloDe(v))[1]; };
  var V3D = null; function visor() { return V3D || (V3D = import('./r-3d/visor.js')); }

  var bv = document.createElement('div'); bv.id = 'r-bienv'; bv.hidden = true; app.appendChild(bv);
  var BV = null;
  window.__rBienvenida = function (desde) { BV = { paso: 1, m: 'urban_10', col: null, n: '', f: 'g95', desde: desde || '' }; pintaBV(); };
  function ver3D(id) { var v = (P().vehicles || []).filter(function (x) { return x.id === id; })[0]; if (!v) return; var g = garaje()[id] || {}; BV = { paso: 2, m: modeloDe(v), col: g.col || null, n: v.n, f: v.f, edit: id }; pintaBV(); }
  function barras(n, claro) { var s = ''; for (var i = 1; i <= 3; i++) s += '<span style="flex:1;height:4px;border-radius:2px;background:' + (i <= n ? (claro ? '#fff' : '#1F4FD8') : (claro ? 'rgba(255,255,255,.25)' : '#E4E7EC')) + '"></span>'; return '<div style="display:flex;gap:6px">' + s + '</div>'; }
  function cierraBV() { bv.hidden = true; bv.innerHTML = ''; BV = null; visor().then(function (V) { V.apagar(); }); try { localStorage.setItem('r-bienv-hecho', '1'); } catch (e) { } }
  // Todos los combustibles que admite la app para un vehículo (los mismos del formulario original)
  var COMBS = [['g95', 'Gasolina 95'], ['diesel', 'Diésel'], ['elec', 'Eléctrico'], ['g98', 'Gasolina 98'], ['dp', 'Diésel Premium'], ['g95e10', 'Gasolina 95 E10'], ['g95p', 'Gasolina 95 Premium'], ['g98e10', 'Gasolina 98 E10'], ['gren', 'Gasolina renovable'], ['dr', 'Diésel renovable (HVO)'], ['gb', 'Gasóleo B (agrícola)'], ['glp', 'GLP (autogás)'], ['gnc', 'Gas natural comprimido (GNC)'], ['gnl', 'Gas natural licuado (GNL)'], ['bgnc', 'Biogás comprimido'], ['bgnl', 'Biogás licuado'], ['h2', 'Hidrógeno'], ['bio', 'Biodiésel'], ['etanol', 'Bioetanol'], ['e85', 'Gasolina E85'], ['e25', 'Gasolina 95 E25']];
  function combOtro() {
    var otro = ['g95', 'diesel', 'elec'].indexOf(BV.f) < 0, n = '';
    COMBS.slice(3).forEach(function (c) { if (c[0] === BV.f) n = c[1]; });
    return '<label class="r-bv-f r-bv-otro' + (otro ? ' r-on' : '') + '"><span>' + (otro ? esc(n) : 'Otro') + '</span> ▾<select data-bvsel="f">' + (otro ? '' : '<option value="" selected disabled>Elige combustible</option>') +
      COMBS.slice(3).map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === BV.f ? ' selected' : '') + '>' + c[1] + '</option>'; }).join('') + '</select></label>';
  }
  function pintaBV() {
    if (!BV) return; bv.hidden = false; var t = tipo(BV.m), h = '';
    if (BV.paso === 1) {
      bv.className = 'r-bv1';
      h = '<div class="r-bv-in">' + barras(1) + '<div class="r-bv-t">¿Qué vehículo tienes?</div>' +
        '<label class="r-bv-input">' + ico('lapiz', 20, 2) + '<input data-bv="n" maxlength="24" placeholder="Ponle un nombre (p. ej. Coche de Bea)" value="' + esc(BV.n) + '"></label>' +
        '<div class="r-bv-h">Elige el tipo</div><div class="r-bv-grid">' + TIPOS.map(function (x) {
          var on = x[0] === BV.m; return '<button class="r-bt r-bv-tile' + (on ? ' r-on' : '') + '" data-bv="tipo:' + x[0] + '">' + (on ? '<span class="r-bv-ok"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' : '') + '<img src="' + IMG + x[0] + '.png" alt=""><span>' + x[1] + '</span></button>';
        }).join('') + '</div></div>' +
        '<div class="r-bv-pie">' + (BV.desde ? '<button class="r-bt r-bv-link" data-bv="mano">Prefiero escribir los datos a mano</button>' : '<button class="r-bt r-bv-link" data-bv="saltar">Ahora no</button>') + '<button class="r-bt d-btn" data-bv="paso:2" style="width:100%">Siguiente</button></div>';
      bv.innerHTML = h; return;
    }
    if (BV.paso === 2) {
      bv.className = BV.edit ? 'r-bv2' : 'r-bv2 r-bv-dat';
      var cn = COLORES.filter(function (c) { return c[0] === BV.col; })[0] || COLORES[0];
      h = '<div class="r-bv-in" style="color:#fff">' + barras(2, true) + '<div class="r-bv-k">Tu ' + esc(t[1].toLowerCase()) + '</div><div class="r-bv-t" style="color:#fff;margin-top:4px;font-size:30px">' + esc(BV.n || 'Mi ' + t[1].toLowerCase()) + '</div>' +
        (BV.edit ? '<div style="font-size:15px;color:rgba(255,255,255,.75);margin-top:2px">' + esc(nombreComb(BV.f)) + '</div>' : '<div style="display:flex;gap:8px;margin-top:10px">' + [['g95', 'Gasolina 95'], ['diesel', 'Diésel'], ['elec', 'Eléctrico']].map(function (f) { return '<button class="r-bt r-bv-f' + (BV.f === f[0] ? ' r-on' : '') + '" data-bv="f:' + f[0] + '">' + f[1] + '</button>'; }).join('') + combOtro() + '</div>' + (BV.f === 'elec' ? '<div style="font-size:13.5px;color:rgba(255,255,255,.75);margin-top:8px">Eléctrico · sin depósito de combustible</div>' : '<div class="r-bv-datos2"><label><span>Consumo medio</span><b><input data-bv="c" inputmode="decimal" value="' + esc(BV.c != null ? BV.c : f1(t[3])) + '" aria-label="Consumo medio en litros cada 100 km"> l/100 km</b></label><label><span>Depósito</span><b><input data-bv="t" inputmode="decimal" value="' + esc(BV.t != null ? BV.t : String(t[2])) + '" aria-label="Capacidad del depósito en litros"> litros</b></label></div><div class="r-bv-nota">Pon los de tu coche: con ellos calculamos lo que te cuesta llenar.</div>')) + '</div>' +
        '<div class="r-bv-halo"></div><div class="r-bv-aro"></div><div class="r-bv-3d" id="r-bv-3d"></div><div class="r-bv-carga">Cargando en 3D…</div>' +
        '<div class="r-bv-gira"><span>‹</span>Gíralo con el dedo<span>›</span></div>' +
        '<div class="r-bv-col"><div style="font-size:13px;font-weight:600;color:rgba(255,255,255,.75)">Color · <b style="color:#fff">' + esc(cn[1]) + '</b></div><div style="display:flex;gap:14px;margin-top:12px">' + COLORES.map(function (c) {
          var hex = c[0] || t[5], on = c[0] === BV.col; return '<button class="r-bt r-bv-sw" data-bv="col:' + (c[0] || '') + '" aria-label="' + esc(c[1]) + '" style="background:' + hex + (on ? ';box-shadow:0 0 0 3px #0E1F5C,0 0 0 5px #fff' : '') + (hex === '#1B1E24' ? ';border:1px solid rgba(255,255,255,.3)' : '') + '"></button>';
        }).join('') + '</div></div>' +
        '<div class="r-bv-pie">' + (BV.edit ? '<div style="display:flex;gap:10px"><button class="r-bt r-bv-blanco" data-bv="guardacol" style="flex:1.5">Guardar color</button><button class="r-bt r-bv-vidrio" data-bv="saltar" style="flex:1">Cerrar</button></div>' : '<button class="r-bt r-bv-blanco" data-bv="guardar">Este es mi coche</button>') + '</div>';
      bv.innerHTML = h;
      var cont = $('#r-bv-3d', bv);
      visor().then(function (V) { return V.mostrar(cont, BV.m, BV.col, { zoom: 0.7 }); }).then(function () { var c = $('.r-bv-carga', bv); if (c) c.remove(); }).catch(function () { var c = $('.r-bv-carga', bv); if (c) { c.textContent = 'No se pudo cargar el 3D'; } });
      return;
    }
    // Paso 3
    bv.className = 'r-bv3';
    if (BV.dep) { t = t.slice(); t[2] = BV.dep; t[3] = BV.con; }
    var fu = BV.f, pr = precios(fu), E = estaciones(), prov = provincia(), lista = [];
    var provId = (function () { var s = $('#psel'); return s ? s.value : A().prov; })();
    Object.keys(pr).forEach(function (k) { var e = E[k], x = pr[k]; if (e && x.p && x.p[0] > 0 && (!provId || e.p === provId)) lista.push([k, x.p[0], e]); });
    lista.sort(function (a, b) { return a[1] - b[1]; });
    var med = lista.length ? lista.reduce(function (s, x) { return s + x[1]; }, 0) / lista.length : null, best = lista[0];
    var aut = Math.round(t[2] / t[3] * 100 / 10) * 10;
    h = '<div class="d-hdr" style="height:330px;padding-top:calc(var(--r-arr,0px) + 54px)">' + barras(3, true) + '<div class="d-t" style="margin-top:22px">¡Listo!</div><div class="d-s">Ya tenemos los datos de ' + (/^mi /i.test(BV.n || '') || !BV.n ? 'tu ' + esc(t[1].toLowerCase()) : '«' + esc(BV.n) + '»') + '</div></div>' +
      (BV.img ? '<img src="' + BV.img + '" class="r-bv-foto" alt="">' : '') +
      '<div class="r-bv-datos">' + (fu === 'elec' ? '<div class="d-card" style="padding:16px 18px"><div class="d-fl"><span class="d-ha">Vehículo eléctrico</span><span class="d-tag d-g">Eléctrico</span></div><div style="font-size:15px;font-weight:700;margin-top:10px">Guardado en tus vehículos</div><div class="d-mut" style="font-size:13px;margin-top:4px;line-height:1.4">Para los eléctricos no hay precios públicos de recarga, así que no calculamos lo que cuesta cargarlo.</div></div><div style="display:none">' : '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">') +
      [['gota', t[2] + ' l', 'depósito'], ['surtidor', f1(t[3]) + ' l', 'cada 100 km'], ['ruta', aut + ' km', 'por depósito']].map(function (x) { return '<div class="d-card" style="padding:14px 12px"><span style="color:#1F4FD8">' + ico(x[0], 20, 2) + '</span><div style="font-size:22px;font-weight:800;letter-spacing:-.02em;margin-top:6px">' + x[1] + '</div><div class="d-mut" style="font-size:12px">' + x[2] + '</div></div>'; }).join('') + '</div>' +
      (best ? '<div class="d-card" style="padding:16px 18px"><div class="d-fl"><span class="d-ha">Llenar tu coche hoy</span><span class="d-tag">' + esc(nombreComb(fu)) + '</span></div><div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:8px"><span style="font-size:32px;font-weight:800;letter-spacing:-.03em">' + f2(t[2] * best[1]) + ' €</span>' + (med ? '<span class="d-tag d-g" style="margin-bottom:6px">−' + f2(t[2] * (med - best[1])) + ' € vs. media</span>' : '') + '</div><div class="d-mut" style="font-size:13px;margin-top:4px">En ' + esc(nombreEst(best[2])) + (best[2].m ? ' · ' + esc(best[2].m) : '') + ', la más barata de ' + esc(prov || 'tu provincia') + '</div></div>' : '') +
      (fu === 'elec' ? '' : '<div class="d-card" style="padding:14px 16px;display:flex;align-items:center;gap:12px"><span class="d-ico d-g">' + ico('ok') + '</span><div style="font-size:13.5px;line-height:1.35"><b>Calculadora, desvíos y previsión</b><br><span class="d-mut">ya usan los datos de tu coche</span></div></div>') +
      (fu === 'elec' ? '' : '<div class="d-mut" style="font-size:12px;text-align:center;padding:0 10px">Puedes cambiar estos datos cuando quieras en Mis vehículos.</div>') + '</div>' +
      '<div class="r-bv-pie"><button class="r-bt d-btn" data-bv="fin" style="width:100%">Empezar</button></div>';
    bv.innerHTML = h;
  }
  function guardaVeh() {
    var t = tipo(BV.m), n = (BV.n || '').trim() || 'Mi ' + t[1].toLowerCase(), antes = (P().vehicles || []).map(function (v) { return v.id; });
    var V = V3D; BV.img = '';
    var sigue = function (img) {
      BV.img = img || '';
      var f = document.createElement('form'); f.setAttribute('data-f', 'vehadd'); f.hidden = true;
      f.innerHTML = '<input name="n"><select name="f"><option value="' + BV.f + '" selected></option></select><input name="c"><input name="t">';
      f.querySelector('[name=n]').value = n; f.querySelector('[name=c]').value = String(BV.con || t[3]).replace('.', ','); f.querySelector('[name=t]').value = String(BV.dep || t[2]);
      document.body.appendChild(f);
      if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      setTimeout(function () {
        f.remove();
        var nuevo = (P().vehicles || []).filter(function (v) { return antes.indexOf(v.id) < 0; })[0];
        if (nuevo) {
          var g = garaje(); g[nuevo.id] = { m: BV.m, col: BV.col, img: BV.img }; guardaGaraje(g);
          if (!antes.length || BV.desde !== 'veh') { var b = document.createElement('button'); b.setAttribute('data-a', 'vehfav'); b.setAttribute('data-v', nuevo.id); b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); }
        }
        BV.paso = 3; BV.n = n; visor().then(function (V2) { V2.apagar(); }); pintaBV();
      }, 350);
    };
    (V ? V : visor()).then(function (Vm) { sigue(Vm.foto()); }).catch(function () { sigue(''); });
  }
  bv.addEventListener('input', function (e) { var k = BV && e.target.getAttribute('data-bv'); if (k === 'n') BV.n = e.target.value; if (k === 'c' || k === 't') { BV[k] = e.target.value; e.target.closest('label').classList.remove('r-mal'); } });
  bv.addEventListener('change', function (e) { var sl = e.target.closest('[data-bvsel="f"]'); if (sl && sl.value) { BV.f = sl.value; pintaBV(); } });
  bv.addEventListener('click', function (e) {
    var b = e.target.closest('[data-bv]'); if (!b || !BV) return; var q = b.getAttribute('data-bv');
    if (q.indexOf('tipo:') === 0) { BV.m = q.slice(5); BV.f = tipo(BV.m)[4]; BV.col = null; BV.c = null; BV.t = null; pintaBV(); }
    else if (q === 'paso:2') { BV.paso = 2; pintaBV(); }
    else if (q.indexOf('f:') === 0) { BV.f = q.slice(2); pintaBV(); }
    else if (q.indexOf('col:') === 0) { BV.col = q.slice(4) || null; visor().then(function (V) { V.pintar(BV.col); }); var cn = COLORES.filter(function (c) { return c[0] === BV.col; })[0]; $('.r-bv-col b', bv).textContent = cn[1]; $$('.r-bv-sw', bv).forEach(function (x) { x.style.boxShadow = x === b ? '0 0 0 3px #0E1F5C,0 0 0 5px #fff' : ''; }); }
    else if (q === 'guardacol') { var id = BV.edit; visor().then(function (V) { var g = garaje(); g[id] = { m: BV.m, col: BV.col, img: V.foto() }; guardaGaraje(g); bv.hidden = true; bv.innerHTML = ''; BV = null; V.apagar(); firma = ''; pinta(); }); }
    else if (q === 'guardar') {
      if (BV.f !== 'elec') {
        var tt = tipo(BV.m), cv = parseFloat(String(BV.c != null ? BV.c : tt[3]).replace(',', '.')), tv = parseFloat(String(BV.t != null ? BV.t : tt[2]).replace(',', '.')), mal = false;
        if (!(cv >= 1 && cv <= 80)) { mal = true; var ci = $('[data-bv="c"]', bv); if (ci) ci.closest('label').classList.add('r-mal'); }
        if (!(tv >= 5 && tv <= 2000)) { mal = true; var ti = $('[data-bv="t"]', bv); if (ti) ti.closest('label').classList.add('r-mal'); }
        if (mal) return;
        BV.con = cv; BV.dep = tv;
      }
      b.textContent = 'Guardando…'; guardaVeh();
    }
    else if (q === 'fin') { var d = BV.desde; cierraBV(); if (d === 'veh') { firma = ''; pinta(); } }
    else if (q === 'saltar') cierraBV();
    else if (q === 'mano') { cierraBV(); abrirForm = 'veh'; firma = ''; pinta(); }
  });
  // La primera vez, si tienes cuenta y aún no tienes vehículo
  setTimeout(function primera() {
    var a = A(); if (!a.profile) { if (!a.authReady) setTimeout(primera, 1500); return; }
    if ((a.profile.vehicles || []).length || ls('r-bienv-hecho', null)) return;
    window.__rBienvenida('');
  }, 2500);

  capa.addEventListener('click', function (e) { var b = e.target.closest('[data-p^="v3d:"]'); if (b) ver3D(b.getAttribute('data-p').slice(4)); var n = e.target.closest('[data-p="bienv"]'); if (n) window.__rBienvenida('veh'); });

  // 13 · 3: tu flota con los vehículos en 3D (foto) en vez de emojis
  var FOTO_FL = { '🚛': 'lct_3000_07', '🚐': 'shvan_92', '🚗': 'urban_10', '🔌': 'compact_07' };
  function fotosFlota() {
    $$('#view .flveh .fvi:not(.r-fvf), #view .fltip label > span:not(.r-fvf)').forEach(function (sp) {
      var m = FOTO_FL[sp.textContent.trim()]; if (!m) return;
      sp.classList.add('r-fvf'); sp.innerHTML = '<img src="' + IMG + m + '.png" alt="">';
    });
  }
  document.addEventListener('click', function (e) { var r = e.target.closest && e.target.closest('#view .flveh'); if (r && !e.target.closest('[data-a]')) { var b = r.querySelector('[data-a="flvehedit"]'); if (b) b.click(); } });
  new MutationObserver(function () { fotosFlota(); }).observe(document.getElementById('main') || app, { childList: true, subtree: true });

  // ---------- Pintar ----------
  function abajo() { var tb = document.getElementById('tabs'); return tb ? Math.max(0, app.getBoundingClientRect().bottom - tb.getBoundingClientRect().top) : 0; }
  function pinta() {
    $$('.banner.hit > b').forEach(function (b) { var t = quitaEmoji(b.textContent); if (t !== b.textContent) b.textContent = t; });
    var a = A(), sh = $('#sheet .sheet'), ficha = sh && $('.pgrid', sh);
    var mcmp = $('#modal .mbox.m-cmp'), msvc = $('#modal .mbox.m-svcpick'), mplan = $('#modal .mbox.m-plan'), mv = mcmp ? 'cmp' : msvc ? 'svc' : mplan ? 'plan' : '';
    app.classList.toggle('r-pant-cmp', !!mv);
    app.classList.toggle('r-pant-svc', mv === 'svc');
    if (mv) { if (pant !== mv) { if (pant !== 'cmp' && pant !== 'svc' && pant !== 'plan') antes = pant; pant = mv; firma = ''; } }
    else if (pant === 'cmp' || pant === 'svc' || pant === 'plan') { pant = antes || ''; antes = ''; firma = ''; }
    var cuenta = a.tab === 'cuenta' && $('#view form[data-f="vehadd"], #view .c-veh');
    if (pant === 'cmp' || pant === 'svc' || pant === 'plan') { /* ventana encima */ }
    else if (ficha) { if (pant !== 'ficha' && pant !== 'fprev' && pant !== 'fcomp' && pant !== 'fres') pant = 'ficha'; }
    else if (pant === 'ficha' || pant === 'fprev' || pant === 'fcomp' || pant === 'fres') pant = '';
    var proP = a.tab === 'pro' && $('#view .pro .pcard.flstart') && $('#view .pro .flnav button.on[data-v="panel"]');
    var viaje = verResumen && !mv && !ficha && datosRuta();
    if (viaje) pant = 'viaje';
    else if (pant === 'viaje') pant = '';
    if (!mv && !ficha && !viaje && proP) pant = 'pro';
    else if (pant === 'pro') pant = '';
    if (!mv && !ficha && cuenta && !pant) pant = 'cuenta';
    if (!mv && !ficha && !cuenta && !proP && !viaje) pant = '';
    var activo = !!pant;
    capa.hidden = !activo;
    app.classList.toggle('r-con-pant', activo);
    app.classList.toggle('r-pant-ficha', !!ficha && activo);
    app.classList.toggle('r-pant-pro', pant === 'pro');
    if (!activo) { firma = ''; return; }
    capa.style.bottom = ficha || mv ? '0px' : abajo() + 'px';
    var fuente = mv ? (mcmp || msvc || mplan).innerHTML.length + txt(mcmp || msvc || mplan) + $$('input:checked', msvc || mcmp || mplan).length + A().openOnly : ficha ? sh.innerHTML.length + '|' + txt($('.bar.top', sh)) + '|' + txt($('.cost', sh)) + '|' + txt($('.rads .chip.on', sh)) + '|' + ($('.bar.top .acts .round svg', sh) || { getAttribute: function () { return ''; } }).getAttribute('fill') : JSON.stringify(a.profile || {}) + ($('#view') ? $('#view').innerHTML.length : 0) + ($('#favsel') ? $('#favsel').value : '');
    var f = pant + '|' + abrirForm + '|' + fuente;
    if (f === firma) return; firma = f;
    // No repintar mientras se escribe en un formulario abierto
    var foco = document.activeElement; if (foco && capa.contains(foco) && /INPUT|SELECT|TEXTAREA/.test(foco.tagName) && pant !== 'ficha') { firma = ''; return; }
    var h = pant === 'cuenta' ? pCuenta() : pant === 'veh' ? pVeh() : pant === 'rep' ? pRep() : pant === 'tk' ? pTicket() : pant === 'alert' ? pAlert() : pant === 'favs' ? pFavs() : pant === 'ajustes' ? pAjustes() : pant === 'ficha' ? pFicha(sh) : pant === 'fprev' ? pFichaPrev(sh) : pant === 'fcomp' ? pFichaComp(sh) : pant === 'fres' ? pFichaRes(sh) : pant === 'cmp' ? pComparar(mcmp) : pant === 'svc' ? pServicios(msvc) : pant === 'pro' ? pProPanel() : pant === 'plan' ? pPlan(mplan) : pant === 'viaje' ? pViaje() : '';
    capa.innerHTML = h;
    // Los selects del formulario empiezan con el mismo valor que en la app
    $$('form[data-f] select[name]', capa).forEach(function (s) { var f0 = s.closest('form').getAttribute('data-f'), o = $('#view form[data-f="' + f0 + '"] select[name="' + s.name + '"]'); if (o) s.value = o.value; });
    var fs = $('#r-favsel', capa), ofs = $('#favsel'); if (fs && ofs) fs.value = ofs.value;
  }
  // «Añadir vehículo» desde la ficha
  capa.addEventListener('click', function (e) { if (e.target.closest('[data-p="cuentaveh"]')) { var x = $$('#sheet .bar.top .acts .round').pop(); if (x) x.click(); setTimeout(function () { window.__rAbreCuenta('veh'); setTimeout(function () { abrirForm = 'veh'; firma = ''; pinta(); }, 150); }, 80); } });
  // Tras enviar un formulario, se cierra
  capa.addEventListener('submit', function () { setTimeout(function () { abrirForm = ''; firma = ''; pinta(); }, 300); });
  // Se pinta en el mismo instante en que cambia la app (antes de que el móvil dibuje): sin ver la pantalla antigua
  var pronto = (function (fn) { var n = 0, t = 0, c = 0; return function () { var a = Date.now(); if (a - t > 200) { t = a; n = 0; } if (++n > 8) { if (!c) c = setTimeout(function () { c = 0; fn(); }, 40); return; } fn(); }; })(function () { pinta(); pintaRuta(); });
  ['main', 'sheet', 'modal'].forEach(function (id) { var el = document.getElementById(id); if (el) new MutationObserver(pronto).observe(el, id === 'sheet' ? { childList: true, subtree: true, attributes: true, attributeFilter: ['fill', 'class'] } : { childList: true, subtree: true }); });
  setInterval(function () { pinta(); pintaRuta(); }, 1500);
  pinta();
})();
