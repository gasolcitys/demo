// GasolCitys · rediseño 2026 · Pantalla Mapa idéntica a la pizarra 01.
// Dibuja encima del mapa de la app las piezas de la pizarra con los números de la propia app.
// Cada botón llama a la función de siempre de la app (mismos datos, mismas cuentas, nada se pierde).
(function () {
  'use strict';
  var I = {
    mapa: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    ranking: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    prevision: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    cuenta: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    pro: '<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7z"/><circle cx="6" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/>',
    buscar: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    filtro: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    abajo: '<path d="M6 9l6 6 6-6"/>',
    ruta: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
    compartir: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0"/>',
    ticket: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    euro: '<path d="M17.5 6.5A6.5 6.5 0 1 0 17.5 17.5M4 10.5h9M4 13.5h9"/>',
    ubic: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>'
  };
  function ico(n, s, w) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>'; }
  var COMB = { g95: 'Gasolina 95', diesel: 'Diésel', g98: 'Gasolina 98', dieselp: 'Diésel+', glp: 'GLP', adblue: 'AdBlue' };
  var IDX = { g95: 0, diesel: 1, g98: 2, dieselp: 3 };
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function f3(v) { return v == null || isNaN(v) ? '—' : v.toFixed(3).replace('.', ','); }
  function num(t) { var v = parseFloat(String(t || '').replace(',', '.')); return isNaN(v) ? null : v; }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function km(a, b, c, d) { var R = 6371, x = (c - a) * Math.PI / 180, y = (d - b) * Math.PI / 180, h = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * Math.PI / 180) * Math.cos(c * Math.PI / 180) * Math.sin(y / 2) * Math.sin(y / 2); return 2 * R * Math.asin(Math.sqrt(h)); }
  function pulsa(el) { if (el) el.click(); }

  var app = document.getElementById('app'); if (!app) return;
  var capa = document.createElement('div'); capa.id = 'r-mapa'; capa.hidden = true;
  capa.innerHTML =
    '<div class="r-velo-azul"></div>' +
    '<div class="r-arriba">' +
    ' <label class="r-busca"><span class="r-mut">' + ico('buscar', 18, 2) + '</span><input id="r-q" type="search" placeholder="Buscar municipio o gasolinera" autocomplete="off"><button type="button" class="r-filtro" data-r="filtros" aria-label="Filtros">' + ico('filtro', 18, 2.2) + '</button></label>' +
    ' <div id="r-sug"></div>' +
    ' <div class="r-chips"><button type="button" class="r-chip" data-r="comb"><span id="r-comb">Gasolina 95</span>' + ico('abajo', 14, 2.4) + '</button>' +
    '  <label class="r-chip"><span id="r-prov">Ávila</span>' + ico('abajo', 14, 2.4) + '<select id="r-psel" aria-label="Provincia"></select></label>' +
    '  <button type="button" class="r-chip" data-r="abiertas"><span class="r-dot"></span>Abiertas</button></div>' +
    '</div>' +
    '<button type="button" class="r-ubic" data-r="ubic" aria-label="Mi ubicación">' + ico('ubic', 22) + '</button>' +
    '<div class="r-desliza"><div class="r-hueco"></div><div class="r-hoja"><div class="r-asa"><div class="r-grab"></div></div><div id="r-cont"></div></div></div>';
  app.appendChild(capa);

  // Iconos de la barra de abajo como en la pizarra
  function iconosBarra() {
    document.querySelectorAll('#tabs button').forEach(function (b, i) {
      var v = b.getAttribute('data-v') || ['mapa', 'ranking', 'prevision', 'cuenta'][i];
      if (!I[v] || b.getAttribute('data-r-ico') === v) return;
      var s = b.querySelector('svg'); if (!s) return;
      s.outerHTML = ico(v, 24); b.setAttribute('data-r-ico', v);
    });
  }

  // Acciones: siempre la función original de la app
  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-r]'); if (!t) return;
    var r = t.getAttribute('data-r');
    if (r === 'comb') pulsa($('#hdr .fbadge:not(.vb)'));
    else if (r === 'abiertas') pulsa($('#mapTop .tgl'));
    else if (r === 'ubic') pulsa($('.leaflet-control a[title="Mi ubicación"], .leaflet-control [title="Mi ubicación"]'));
    else if (r === 'filtros') pulsa(document.querySelectorAll('#mapTop .dd')[1] || $('#mapTop .dd'));
    else if (r === 'marcas') pulsa($('#mapTop .dd'));
    else if (r === 'barata') pulsa($('#mapInfo .kpis > button'));
    else if (r === 'cara') pulsa(document.querySelectorAll('#mapInfo .kpis > button')[1]);
    else if (r === 'viaje') pulsa($('#mapInfo .hero'));
    else if (r === 'compartir') pulsa($('#mapInfo .sharecta'));
    else if (r === 'compensa') pulsa($('#mapInfo .kpis > button'));
    else if (r === 'ticket') { if (window.__rAbreCuenta) window.__rAbreCuenta('rep'); else pulsa(Array.prototype.filter.call(document.querySelectorAll('#tabs button'), function (x) { return /Cuenta/.test(x.textContent); })[0]); }
    else if (r === 'est') abreEstacion(t.getAttribute('data-id'));
    else if (r === 'sug') { var o = document.querySelectorAll('#msug > *')[+t.getAttribute('data-i')]; pulsa(o); $('#r-q').value = ''; $('#r-sug').innerHTML = ''; }
  });
  // Buscador: escribe en el buscador original y enseña sus sugerencias
  $('#r-q', capa).addEventListener('input', function () {
    var mq = $('#mq'); if (!mq) return;
    mq.value = this.value; mq.dispatchEvent(new Event('input', { bubbles: true }));
    setTimeout(copiaSug, 250);
  });
  function copiaSug() {
    var items = document.querySelectorAll('#msug > *'), h = '';
    items.forEach(function (x, i) { if (i < 6) h += '<button type="button" data-r="sug" data-i="' + i + '">' + esc(x.textContent.trim()) + '</button>'; });
    $('#r-sug').innerHTML = $('#r-q').value ? h : '';
  }
  // Provincia: el mismo selector de la app
  $('#r-psel', capa).addEventListener('change', function () {
    var p = $('#psel'); if (!p) return; p.value = this.value; p.dispatchEvent(new Event('change', { bubbles: true }));
  });
  function abreEstacion(id) {
    // Abre la ficha de siempre tocando su marcador; si no se ve, la más barata de los recuadros
    var A = window.__gcA, E = ls('gc-estaciones-v1', {}), st = E[id];
    var m = st && document.querySelector('.leaflet-marker-icon[title="' + (st.b || st.n).replace(/"/g, '') + '"]');
    if (m) { m.click(); setTimeout(function () { var v = Array.prototype.find.call(document.querySelectorAll('.leaflet-popup button, .leaflet-popup a'), function (x) { return /ficha/i.test(x.textContent); }); pulsa(v); }, 400); }
    else pulsa($('#mapInfo .kpis > button'));
  }

  function normal(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ''); }
  function conDescuento(p, st, fuel, A) {
    var L = A.useDisc === false ? [] : ((A.profile || {}).discounts || []);
    var marca = normal(st.b || st.n), mejor = p;
    L.forEach(function (d) {
      if (!d || !d.b || (d.f && d.f !== fuel)) return;
      var nb = normal(d.b); if (!nb || marca.indexOf(nb) < 0) return;
      var q = d.u === '%' || d.u === 'p' ? p * (1 - (+d.v || 0) / 100) : p - (+d.v || 0) / 100;
      if (q < mejor) mejor = q;
    });
    return Math.round(mejor * 1000) / 1000;
  }
  function datos() {
    var A = window.__gcA; if (!A || !A.fc7 || !A.fc7.fuels) return null;
    var fuel = A.fuel || (A.profile && A.profile.fuel) || ls('gc-fuel', 'g95') || 'g95';
    var fi = IDX[fuel]; var F = A.fc7.fuels[fi]; if (!F || !F.estaciones) return null;
    var E = ls('gc-estaciones-v1', {}), pos = ls('gc-pos', null), out = [];
    Object.keys(F.estaciones).forEach(function (id) {
      var p = F.estaciones[id].p && F.estaciones[id].p[0], st = E[id];
      if (!(p > 0) || !st || (A.prov && st.p && st.p !== A.prov)) return;
      p = conDescuento(p, st, fuel, A);
      out.push({ id: id, p: p, n: st.b || st.n, a: st.a, m: st.m, la: st.la, lo: st.lo, km: pos && st.la ? km(pos.lat, pos.lon, st.la, st.lo) : null });
    });
    out.sort(function (a, b) { return a.p - b.p; });
    return { fuel: fuel, lista: out, pos: pos };
  }
  function nombreProv() { var p = $('#psel'); return p && p.selectedIndex >= 0 ? p.options[p.selectedIndex].text.replace(/^\S*\s(?=Toda)/, '') : ''; }
  function minutos(k) { return k == null ? '' : 'a ' + Math.max(1, Math.round(k / 40 * 60)) + ' min'; }

  var firma = '', alejado = false;
  function pinta() {
    // Con una ruta calculada se ve la hoja de la ruta de la app (rutas, paradas y navegar)
    var activo = !!document.getElementById('mapWrap') && (window.__gcA || {}).tab === 'mapa' && !document.querySelector('#mapInfo .rbox');
    capa.hidden = !activo; app.classList.toggle('r-con-mapa', activo);
    app.classList.toggle('r-ruta', !!document.querySelector('#mapInfo .rbox') && (window.__gcA || {}).tab === 'mapa');
    iconosBarra();
    if (!activo) return;
    var tb = document.getElementById('tabs');
    if (tb) capa.style.bottom = Math.max(0, app.getBoundingClientRect().bottom - tb.getBoundingClientRect().top) + 'px';
    if (!alejado) { var zo = $('.leaflet-control-zoom-out'); if (zo && document.querySelector('.leaflet-marker-icon')) { alejado = true; zo.click(); } }
    var A = window.__gcA || {}, D = datos();
    var k = document.querySelectorAll('#mapInfo .kpis .big');
    var vMin = num(k[0] && k[0].textContent), vMed = num(k[1] && k[1].textContent), vMax = num(k[2] && k[2].textContent);
    var nG = (($('#mapInfo .kpis > div .sub') || {}).textContent || '').replace(/\D/g, '') || (D ? D.lista.length : '');
    var f = [A.prov, A.fuel, A.fecha, A.openOnly, vMin, vMed, vMax, D && D.lista.length, (A.profile || {}).fuel, JSON.stringify(A.svcF || []), JSON.stringify(A.brandF || []), A.useDisc, JSON.stringify((A.profile || {}).discounts || []), ($('#mapInfo .kpis > button') || { getAttribute: function () { return ''; } }).getAttribute('data-v')].join('|');
    // Pastillas
    var combTxt = (($('#hdr .fbadge:not(.vb) b') || {}).textContent || COMB[D && D.fuel] || 'Gasolina 95').trim();
    $('#r-comb').textContent = combTxt;
    $('#r-prov').textContent = nombreProv() || 'España';
    $('[data-r="abiertas"]', capa).classList.toggle('on', !!A.openOnly);
    var ps = $('#psel'), rs = $('#r-psel');
    if (ps && rs.options.length !== ps.options.length) rs.innerHTML = ps.innerHTML;
    if (ps) rs.value = ps.value;
    marcaMejor(vMin);
    if (f === firma) return; firma = f;
    var L = D ? D.lista : [], b = L[0], zona = nombreProv() || 'España';
    var kb = $('#mapInfo .kpis > button'), kId = kb && kb.getAttribute('data-v');
    var filtros = [];
    if (A.openOnly) filtros.push('Abiertas ahora');
    (A.brandF || []).forEach(function (x) { filtros.push(String(x)); });
    (A.svcF || []).forEach(function (x) { filtros.push(String(x).charAt(0).toUpperCase() + String(x).slice(1)); });
    if (kId && (filtros.length || !b || b.id !== kId)) {
      var se = kb.querySelector('.sub'), sub = (se ? Array.prototype.filter.call(se.childNodes, function (n) { return n.nodeType === 3; }).map(function (n) { return n.nodeValue; }).join('') : '').split('·');
      b = { id: kId, p: vMin, n: (sub[0] || '').trim(), m: (sub[1] || '').trim(), a: '' };
      L = filtros.length ? [b] : [b].concat(L.filter(function (x) { return x.id !== kId; }));
    }
    var cerca = null;
    if (D && D.pos && L.length && !filtros.length) { cerca = L.filter(function (x) { return x.km != null && x.km <= 10; })[0] || null; }
    var top = cerca || b, eti = cerca ? 'La más barata cerca' : 'La más barata de ' + zona;
    var bajo = top && vMed ? Math.round((vMed - top.p) * 1000) / 10 : null;
    var hora = String(A.fecha || '').split(' ')[1] || '';
    var h = '';
    // Parte 1 (pizarra 01, paso 1)
    if (filtros.length) h += '<button type="button" class="r-filtros" data-r="filtros">' + ico('filtro', 16) + '<span>Filtro: ' + esc(filtros.join(' · ')) + '</span><b>Cambiar</b></button>';
    var KP = '<div class="r-kpis">' +
      '<button type="button" data-r="barata" class="r-k g"><div>MÁS BARATA</div><b>' + f3(vMin) + '</b></button>' +
      '<div class="r-k"><div>MEDIA</div><b>' + f3(vMed) + '</b></div>' +
      '<button type="button" data-r="cara" class="r-k r"><div>MÁS CARA</div><b>' + f3(vMax) + '</b></button></div>';
    h += '<div class="r-p1">';
    if (top) h += '<button type="button" class="r-fl r-top" data-a="open" data-v="' + top.id + '"><div><div class="r-ha">' + esc(eti) + '</div><div class="r-nom">' + esc(top.n) + '</div><div class="r-mut r-s13">' + esc([top.m, minutos(top.km)].filter(Boolean).join(' · ')) + '</div></div>' +
      '<div class="r-der"><div class="r-big">' + f3(top.p) + '<small> €/l</small></div>' + (bajo > 0 ? '<div class="r-vd">' + String(bajo).replace('.', ',') + ' c bajo la media</div>' : '') + '</div></button>';
    h += KP + '</div>';
    // Parte 2 (pizarra 01, paso 2)
    h += '<div class="r-p2"><div class="r-fl r-tit"><div><div class="r-tt">' + esc(zona) + ' · ' + esc(combTxt) + '</div><div class="r-mut r-s13">' + nG + ' gasolineras · precios de hoy' + (hora ? ', ' + hora : '') + '</div></div><span class="r-tag">' + (A.hoy === false ? 'Ayer' : 'Hoy') + '</span></div>';
    if (b) {
      var ahorro = vMed ? (vMed - b.p) * 50 : null;
      h += '<button type="button" class="r-card r-pad" data-a="open" data-v="' + b.id + '"><div class="r-fl"><div class="r-ha">La más barata de la zona</div><span class="r-tag g">Nº 1 de ' + nG + '</span></div>' +
        '<div class="r-fl" style="margin-top:10px;align-items:flex-end"><div><div class="r-nom2">' + esc(b.n) + '</div><div class="r-mut r-s13">' + esc([String(b.a || '').split(' · ')[0], b.m].filter(Boolean).join(' · ')) + '</div></div><div class="r-big">' + f3(b.p) + '<small> €/l</small></div></div>' +
        (ahorro > 0 ? '<div class="r-ahorro">' + ico('euro', 18) + 'Llenar 50 l aquí: ' + ahorro.toFixed(2).replace('.', ',') + ' € menos que en la media</div>' : '') + '</button>';
      var col = function (p) { return vMed && p < vMed - 0.02 ? '#12A150' : vMed && p > vMed + 0.02 ? '#D92D20' : '#E0A800'; };
      h += '<div class="r-card r-lista">' + L.slice(1, 4).map(function (x) {
        return '<button type="button" class="r-row" data-a="open" data-v="' + x.id + '"><span class="r-izq"><span class="r-dot" style="background:' + col(x.p) + '"></span><span><b>' + esc(x.n) + '</b><br><span class="r-mut r-s12">' + esc([x.m, minutos(x.km)].filter(Boolean).join(' · ')) + '</span></span></span><b>' + f3(x.p) + '</b></button>';
      }).join('') + '</div>';
    }
    h += '<div class="r-tiles">' +
      '<button type="button" class="r-card r-tile" data-r="viaje"><span class="r-ico">' + ico('ruta') + '</span><div class="r-tt14">Planear un viaje</div><div class="r-mut r-s12">Dónde parar por el camino</div></button>' +
      '<button type="button" class="r-card r-tile" data-r="compensa"><span class="r-ico g">' + ico('calc') + '</span><div class="r-tt14">¿Me compensa ir?</div><div class="r-mut r-s12">Calcula el desvío</div></button>' +
      '<button type="button" class="r-card r-tile" data-r="compartir"><span class="r-ico y">' + ico('compartir') + '</span><div class="r-tt14">Compartir</div><div class="r-mut r-s12">Las más baratas hoy</div></button>' +
      '<button type="button" class="r-card r-tile" data-r="ticket"><span class="r-ico gr">' + ico('ticket') + '</span><div class="r-tt14">Escanear ticket</div><div class="r-mut r-s12">Tu gasto del mes</div></button></div>' +
      '<p class="r-fuente">Precios oficiales del Ministerio para la Transición Ecológica.</p></div>';
    $('#r-cont').innerHTML = h;
  }
  // La gasolinera más barata del mapa se dibuja como la burbuja azul «la mejor»
  function marcaMejor(vMin) {
    document.querySelectorAll('.leaflet-marker-icon').forEach(function (m) {
      var pin = m.querySelector('.ppin'); if (!pin) return;
      var v = num((pin.textContent.match(/\d,\d{3}/) || [])[0]);
      var es = vMin != null && v === vMin;
      m.classList.toggle('r-mejor', es);
      if (es && !pin.querySelector('.r-lm')) pin.insertAdjacentHTML('beforeend', '<span class="r-lm"> € · la mejor</span>');
      if (!es) { var x = pin.querySelector('.r-lm'); if (x) x.remove(); }
    });
  }
  // ---------- Hoja deslizante: abajo solo la más barata; se sube con el dedo para ver el desglose ----------
  var hoja = $('.r-hoja', capa), cont = $('#r-cont'), ABRE = false;
  function medidas() {
    var H = capa.getBoundingClientRect().height, t = $('.r-top', cont) || $('.r-p1', cont);
    var y0 = /translateY\((-?[\d.]+)px\)/.exec(hoja.style.transform), base = y0 ? +y0[1] : 0;
    var peek = t ? Math.round(t.getBoundingClientRect().bottom - (hoja.getBoundingClientRect().top - cont.scrollTop * 0) + 16) : 140;
    peek = Math.max(110, Math.min(peek, 220));
    var arr = parseFloat(getComputedStyle(capa).getPropertyValue('--r-arr')) || 0;
    var arriba = Math.round(Math.max(H * 0.22, arr + 150));
    return { H: H, cerrada: H - peek, abierta: arriba, peek: peek, y: base };
  }
  function coloca(y, anim) {
    var M = medidas(); if (y == null) y = ABRE ? M.abierta : M.cerrada;
    y = Math.max(M.abierta, Math.min(M.cerrada, y));
    hoja.style.transition = anim ? 'transform .28s cubic-bezier(.2,.8,.2,1)' : 'none';
    hoja.style.transform = 'translateY(' + y + 'px)'; hoja.style.height = (M.H - M.abierta) + 'px';
    capa.style.setProperty('--r-peek', Math.max(0, M.H - y) + 'px');
    hoja.classList.toggle('r-hoja-sube', ABRE);
    capa.classList.toggle('r-hoja-alta', M.H - y > M.peek + 60);
  }
  var toque = null;
  function enAsa(e) { return !!(e.target.closest && e.target.closest('.r-asa')); }
  function empieza(x, y, e) {
    if (ABRE && cont.scrollTop > 0 && !enAsa(e)) return;
    toque = { y0: y, x0: x, h0: medidas().y, mov: false, t: Date.now() };
  }
  function mueve(x, y, e) {
    if (!toque) return; var dy = y - toque.y0;
    if (!toque.mov) {
      if (Math.abs(dy) < 6 || Math.abs(dy) < Math.abs(x - toque.x0)) return;
      if (ABRE && dy < 0 && !enAsa(e)) { toque = null; return; } // abierta: hacia arriba se lee el contenido
      toque.mov = true;
    }
    if (e.cancelable) e.preventDefault(); coloca(toque.h0 + dy, false);
  }
  function suelta(y) {
    if (!toque) return; var t = toque; toque = null; if (!t.mov) return;
    var dy = y - t.y0, v = dy / Math.max(1, Date.now() - t.t), M = medidas();
    ABRE = v < -0.35 ? true : v > 0.35 ? false : (t.h0 + dy) < (M.cerrada + M.abierta) / 2;
    coloca(null, true); cont.scrollTop = 0; hoja.__sinClic = Date.now();
  }
  hoja.addEventListener('touchstart', function (e) { var p = e.touches[0]; empieza(p.clientX, p.clientY, e); }, { passive: true });
  hoja.addEventListener('touchmove', function (e) { var p = e.touches[0]; mueve(p.clientX, p.clientY, e); }, { passive: false });
  hoja.addEventListener('touchend', function (e) { var p = e.changedTouches[0]; suelta(p.clientY); });
  hoja.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return; empieza(e.clientX, e.clientY, e);
    var mm = function (ev) { mueve(ev.clientX, ev.clientY, ev); }, mu = function (ev) { suelta(ev.clientY); removeEventListener('mousemove', mm); removeEventListener('mouseup', mu); };
    addEventListener('mousemove', mm); addEventListener('mouseup', mu);
  });
  // Tras arrastrar no se abre la gasolinera sin querer
  hoja.addEventListener('click', function (e) { if (hoja.__sinClic && Date.now() - hoja.__sinClic < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
  // Tocar el asa: sube o baja
  hoja.addEventListener('click', function (e) { if (enAsa(e)) { ABRE = !ABRE; coloca(null, true); cont.scrollTop = 0; } });
  addEventListener('resize', function () { coloca(null, false); });
  var ultimaH = 0;
  setInterval(function () { if (capa.hidden || toque) return; var h = capa.getBoundingClientRect().height; if (h !== ultimaH || !hoja.style.transform) { ultimaH = h; coloca(null, false); } }, 400);
  window.__rHojaMapa = function (abrir) { ABRE = !!abrir; coloca(null, true); };

  setInterval(pinta, 800);
  var prontoM = (function (fn) { var n = 0, t = 0, c = 0; return function () { var a = Date.now(); if (a - t > 200) { t = a; n = 0; } if (++n > 8) { if (!c) c = setTimeout(function () { c = 0; fn(); }, 40); return; } fn(); }; })(pinta);
  new MutationObserver(prontoM).observe(document.getElementById('main') || app, { childList: true, subtree: true });
  var tabsM = document.getElementById('tabs'); if (tabsM) tabsM.addEventListener('click', function () { prontoM(); });
  pinta();
})();
