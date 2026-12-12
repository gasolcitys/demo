// GasolCitys · rediseño 2026 · Todo lo que no es Mapa, Ranking ni Previsión:
// la Cuenta (inicio en cuadrícula + subpantallas), la ficha de gasolinera y todas las ventanas.
// No calcula nada ni cambia datos: solo reordena y viste lo que ya pinta la app.
// Cada botón sigue siendo el botón original de la app.
(function () {
  'use strict';
  var I = {
    atras: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    coche: '<path d="M4 17v-4l2-5h12l2 5v4z"/><circle cx="8" cy="17" r="1.7"/><circle cx="16" cy="17" r="1.7"/><path d="M4 13h16"/>',
    etiqueta: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    tique: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    campana: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    estrella: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    camion: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    surtidor: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10"/><path d="M14 8h2l3 3v6a1.5 1.5 0 0 1-3 0v-3h-2"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    compartir: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    comparar: '<path d="M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
    bajar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    mapa: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    ruta: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h8"/>',
    nav: '<path d="M3 11l18-8-8 18-2-8z"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/>',
    desvio: '<path d="M6 20v-6a5 5 0 0 1 5-5h7"/><path d="M15 6l3 3-3 3"/>',
    camara: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    salir: '<path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10"/>',
    opina: '<path d="M4 5h16v11H8l-4 4z"/>',
    flota: '<path d="M3 21V8l9-5 9 5v13M8 21v-6h8v6"/>'
  };
  function ico(n, s, w) { return '<svg class="r-i" width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || '') + '</svg>'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  var app = document.getElementById('app'); if (!app) return;

  // ---------- 1. Emojis de botones y títulos → iconos de trazo ----------
  var EMO = /^[\s‍️]*(?:[←-⇿⌀-⏿①-➿⤀-⥿⬀-⯿〰〽]|\ud83c[\udc00-\udfff]|\ud83d[\udc00-\udfff]|\ud83e[\udc00-\udfff])[️‍]*\s*/;
  var MAPA_EMO = { '⚖': 'comparar', '↗': 'compartir', '⬇': 'bajar', '🔔': 'campana', '🚗': 'coche', '🧾': 'tique', '⭐': 'estrella', '🏷': 'etiqueta', '⛽': 'surtidor', '📊': 'grafico', '🚛': 'camion', '👷': 'persona', '📅': 'calendario', '🗺': 'mapa', '📷': 'camara', '📸': 'camara', '🧭': 'nav', '🛣': 'ruta', '🧮': 'calc', '↪': 'desvio', '🚚': 'camion', '🎓': 'persona', '📄': 'tique', '📈': 'grafico', '💶': 'etiqueta', '🔧': 'ajustes' };
  function limpia(raiz) {
    // Los iconos-emoji sueltos de las secciones (<i>⛽</i>) → icono de trazo en cuadrado azul
    $$('.sect > i, .avi', raiz).forEach(function (i) {
      if (i.querySelector('.r-i')) return;
      var e = txt(i), nombre = null;
      Object.keys(MAPA_EMO).forEach(function (k) { if (!nombre && e.indexOf(k) === 0) nombre = MAPA_EMO[k]; });
      i.innerHTML = ico(nombre || 'estrella', 18); i.classList.add('r-icuad');
    });
    $$('button, a.btn, .h3, h3, h4, .sect, .tag, .mrow2 > span:first-child, .procta b, .lab, .kick, .rtit, .pct', raiz).forEach(function (el) {
      if (el.closest('.svcs, .r-keep')) return;
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n = w.nextNode();
      while (n && !n.nodeValue.trim()) n = w.nextNode();
      if (!n) return;
      var m = n.nodeValue.match(EMO); if (!m) return;
      if (/^[\s✓✔✕✖✗✘←-↓️]+$/.test(m[0]) && el.matches('.round, .x, .mclose, .eye, [aria-label]')) return;
      if (/^[✕✖✗✘]/.test(m[0].trim())) return;
      var e = m[0].trim(), nombre = null;
      Object.keys(MAPA_EMO).forEach(function (k) { if (!nombre && e.indexOf(k) === 0) nombre = MAPA_EMO[k]; });
      n.nodeValue = n.nodeValue.slice(m[0].length);
      if (nombre && /^(BUTTON|A)$/.test(el.tagName) && !el.querySelector('.r-i')) el.insertAdjacentHTML('afterbegin', ico(nombre, 18));
    });
  }

  // ---------- 2. Cuenta: inicio en cuadrícula y subpantallas ----------
  var abierta = '';
  var SECC = [
    // clave, selector de la sección, icono, color del icono, título
    ['veh', '.c-veh', 'coche', 'az', 'Mis vehículos'],
    ['desc', '.c-desc', 'etiqueta', 've', 'Mis descuentos'],
    ['rep', '.c-rep', 'tique', 'am', 'Mis repostajes'],
    ['alert', '.c-alert', 'campana', 'ro', 'Alertas de precio'],
    ['favs', '.c-favs', 'estrella', 'az', 'Favoritas'],
    ['inf', '.c-inf', 'grafico', 've', 'Mi informe']
  ];
  var SUB = {
    veh: 'Con su consumo y su depósito sabrás lo que cuesta llenar',
    desc: 'Los precios de la app ya salen con tu descuento',
    rep: 'Lo que gastas de verdad y tu consumo real',
    alert: 'Te llega un aviso cuando se cumpla',
    favs: 'Tus gasolineras de siempre',
    inf: 'Lo que has gastado y ahorrado',
    emp: 'Únete a la flota de tu empresa',
    ajustes: 'Tu cuenta y tus avisos'
  };
  function resumen(clave, el) {
    if (!el) return '';
    var t = txt(el);
    var n = $$('.li', el).length;
    if (clave === 'veh') return n ? n + (n === 1 ? ' guardado' : ' guardados') : 'Añade tu vehículo';
    if (clave === 'desc') return n ? n + (n === 1 ? ' descuento' : ' descuentos') : 'Ninguno todavía';
    if (clave === 'alert') return n ? n + (n === 1 ? ' alerta' : ' alertas') : 'Ninguna activa';
    if (clave === 'rep') return 'Gasto y consumo real';
    if (clave === 'favs') { var f = n || $$('.prow, button.mrow2, .fav', el).length; return f ? f + (f === 1 ? ' guardada' : ' guardadas') : 'Toca la estrella'; }
    if (clave === 'inf') { var b = $('b', el); return b ? txt(b).replace(/^Mi informe de /i, 'Informe de ') : 'Del mes'; }
    return '';
  }
  function marcaCuenta(pad) {
    var hijos = Array.prototype.slice.call(pad.children);
    SECC.forEach(function (s) { var el = pad.querySelector(':scope > ' + s[1]); if (el) el.setAttribute('data-r-sec', s[0]); });
    hijos.forEach(function (h) {
      if (h.hasAttribute('data-r-sec') || h.classList.contains('r-hub') || h.classList.contains('r-subhdr')) return;
      var t = txt(h);
      if (h.classList.contains('emp')) h.setAttribute('data-r-sec', 'emp');
      else if (h.classList.contains('list') && /Cambiar nombre|Cerrar sesión/.test(t)) h.setAttribute('data-r-sec', 'ajustes');
      else if (h.classList.contains('quiet')) h.setAttribute('data-r-sec', 'ajustes');
      else if (h.classList.contains('procta')) h.setAttribute('data-r-hub', 'pro');
      else if (h.classList.contains('list') && /Opina/.test(t)) h.setAttribute('data-r-hub', 'opina');
      else h.setAttribute('data-r-hub', 'otro');
    });
  }
  function cuenta() {
    var A = window.__gcA || {}, pad = $('#view > .pad');
    var activo = A.tab === 'cuenta' && pad && pad.querySelector('.c-fuel, .c-veh');
    app.classList.toggle('r-cuenta', !!activo);
    if (!activo) { abierta = ''; app.classList.remove('r-sub'); return; }
    marcaCuenta(pad);
    if (abierta && !pad.querySelector('[data-r-sec="' + abierta + '"]')) abierta = '';
    pad.setAttribute('data-r-open', abierta);
    app.classList.toggle('r-sub', !!abierta);

    // Cabecera de subpantalla
    var sh = pad.querySelector(':scope > .r-subhdr');
    if (abierta) {
      var sec = pad.querySelector('[data-r-sec="' + abierta + '"]');
      var tit = abierta === 'ajustes' ? 'Ajustes' : abierta === 'emp' ? 'Conduces para una empresa' : (txt($('.sect', sec)) || (SECC.filter(function (s) { return s[0] === abierta; })[0] || [])[4] || '');
      if (abierta === 'inf') tit = 'Mi informe';
      tit = tit.replace(EMO, '').trim();
      var html = '<button class="r-atras" data-r-atras aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div class="r-st">' + esc(tit) + '</div><div class="r-ss">' + esc(SUB[abierta] || '') + '</div>';
      if (!sh) { sh = document.createElement('div'); sh.className = 'r-subhdr'; pad.insertBefore(sh, pad.firstChild); }
      if (sh.getAttribute('data-k') !== abierta) { sh.innerHTML = html; sh.setAttribute('data-k', abierta); }
    } else if (sh) sh.remove();

    // Inicio en cuadrícula
    var hub = pad.querySelector(':scope > .r-hub');
    var tiles = SECC.map(function (s) {
      var el = pad.querySelector('[data-r-sec="' + s[0] + '"]'); if (!el) return '';
      return '<button class="r-tile2" data-r-abre="' + s[0] + '"><span class="r-ti ' + s[3] + '">' + ico(s[2], 21) + '</span><b>' + esc(s[4]) + '</b><small>' + esc(resumen(s[0], el)) + '</small></button>';
    }).join('');
    var extra = '';
    if (pad.querySelector('[data-r-sec="emp"]')) extra += '<button class="r-fila" data-r-abre="emp"><span class="r-ti gr">' + ico('flota', 19) + '</span><span class="r-fm"><b>¿Conduces para una empresa?</b><small>Únete a su flota con un código</small></span>' + ico('chev', 18) + '</button>';
    extra += '<button class="r-fila" data-r-abre="ajustes"><span class="r-ti gr">' + ico('ajustes', 19) + '</span><span class="r-fm"><b>Ajustes</b><small>Nombre, contraseña, correos y privacidad</small></span>' + ico('chev', 18) + '</button>';
    // Resumen del ahorro (sale de «Mis repostajes»; si aún no hay repostajes, no se enseña)
    var rep = pad.querySelector('[data-r-sec="rep"]'), rt = rep ? rep.textContent.replace(/\s+/g, ' ') : '';
    var mA = rt.match(/ahorro en (\d{4})\s*(-?[\d.]*,\d{2}\s*€)/i), mG = rt.match(/gasto en ([a-záéíóú]+)\s*([\d.]*,\d{2}\s*€)\s*(\d+) repostaje/i), mP = rt.match(/precio medio\s*([\d],\d{3})/i);
    var res = '';
    if (mA) res = '<button class="r-card r-res" data-r-abre="rep"><div class="r-fl2"><span class="r-lab">Tu ahorro en ' + esc(mA[1]) + '</span>' + (mG ? '<span class="r-tagv">' + esc(mG[3]) + (mG[3] === '1' ? ' repostaje' : ' repostajes') + ' en ' + esc(mG[1].toLowerCase()) + '</span>' : '') + '</div>' +
      '<div class="r-resn"><b>' + esc(mA[2]) + '</b><span>ahorrados frente a la media</span></div>' +
      '<div class="r-fl2 r-resp"><span>' + (mG ? 'Gastado ' + esc(mG[2]) : '') + '</span><span>' + (mP ? 'Media ' + esc(mP[1]) + ' €/l' : '') + '</span></div></button>';
    var nuevo = res + '<div class="r-grid">' + tiles + '</div><div class="r-card r-filas">' + extra + '</div>';
    if (!hub) { hub = document.createElement('div'); hub.className = 'r-hub'; }
    var primero = pad.querySelector(':scope > :not(.r-subhdr)');
    if (hub.parentNode !== pad) pad.insertBefore(hub, primero);
    if (hub.getAttribute('data-h') !== nuevo) { hub.innerHTML = nuevo; hub.setAttribute('data-h', nuevo); }
    // Icono a la izquierda de cada fila de descuentos y alertas
    [['desc', 'etiqueta', 've'], ['alert', 'campana', 've']].forEach(function (q) {
      $$('[data-r-sec="' + q[0] + '"] .li', pad).forEach(function (li) { if (!li.querySelector('.r-lico')) li.insertAdjacentHTML('afterbegin', '<i class="r-lico ' + q[2] + '">' + ico(q[1], 19) + '</i>'); });
    });
    // Modo profesional: fila oscura (el botón original sigue dentro)
    var pro = pad.querySelector('[data-r-hub="pro"]');
    if (pro && !pro.querySelector('.r-proico')) pro.insertAdjacentHTML('afterbegin', '<span class="r-proico">' + ico('camion', 20) + '</span>');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-r-abre]');
    if (t) { e.preventDefault(); abierta = t.getAttribute('data-r-abre'); pinta(); var m = $('#main'); if (m) m.scrollTop = 0; return; }
    if (e.target.closest('[data-r-atras]')) { e.preventDefault(); abierta = ''; pinta(); var m2 = $('#main'); if (m2) m2.scrollTop = 0; return; }
    var mc = e.target.closest('[data-r-mcierra]');
    if (mc) { e.preventDefault(); var b = $('#modal .mclose'); if (b) b.click(); return; }
    var fc = e.target.closest('[data-r-fcierra]');
    if (fc) { e.preventDefault(); var x = $$('#sheet .bar.top .acts .round').pop(); if (x) x.click(); }
  }, true);
  // Abrir una parte de la Cuenta desde otra pantalla (p. ej. «Escanear ticket» del mapa)
  window.__rAbreCuenta = function (clave) {
    var b = Array.prototype.filter.call(document.querySelectorAll('#tabs button'), function (x) { return /Cuenta/.test(x.textContent); })[0]; if (b) b.click();
    setTimeout(function () { abierta = clave; pinta(); var m = $('#main'); if (m) m.scrollTop = 0; }, 60);
  };
  // Al cambiar de pestaña, la Cuenta vuelve a su inicio
  var tabs = document.getElementById('tabs');
  if (tabs) tabs.addEventListener('click', function (e) { if (e.isTrusted) abierta = ''; }, true);

  // ---------- 3. Ventanas: pantalla completa con cabecera azul y botón atrás ----------
  var CENTRADAS = /\bm-(opina|informe|semana|share|delete|borrarprecios|navpick|exportpick|metodo)\b/;
  function ventanas() {
    var box = $('#modal .mbox'); if (!box) return;
    limpia(box);
    if (CENTRADAS.test(box.className)) { box.classList.add('r-mcent'); return; }
    var h = $('.mtext > h3', box) || $('h3', box);
    if (!h) return;
    box.classList.add('r-mpage');
    var tit = txt(h), hd = box.querySelector(':scope > .r-mhd');
    if (!hd) { hd = document.createElement('div'); hd.className = 'r-mhd'; box.insertBefore(hd, box.firstChild); }
    if (hd.getAttribute('data-t') !== tit) {
      hd.innerHTML = '<button class="r-atras" data-r-mcierra aria-label="Volver">' + ico('atras', 20, 2.2) + '</button><div class="r-st">' + esc(tit) + '</div>';
      hd.setAttribute('data-t', tit);
    }
    h.classList.add('r-oculto');
  }

  // ---------- 4. Ficha de gasolinera ----------
  function ficha() {
    var s = $('#sheet .sheet'); if (!s) { app.classList.remove('r-con-ficha'); return; }
    var esFicha = !!$('.pgrid', s);
    s.classList.toggle('r-ficha', esFicha);
    app.classList.toggle('r-con-ficha', esFicha);
    if (!esFicha) return;
    limpia(s);
    var top = $('.bar.top', s);
    if (top && !$('.r-atras', top)) top.insertAdjacentHTML('afterbegin', '<button class="r-atras" data-r-fcierra aria-label="Volver">' + ico('atras', 20, 2.2) + '</button>');
    // «Cómo llegar»: icono de trazo
    var go = $('a.btn.go', s); if (go && !go.querySelector('.r-i')) { var sv = go.querySelector('svg'); if (sv) sv.remove(); go.insertAdjacentHTML('afterbegin', ico('nav', 18)); }
    // Botones sin emoji (Waze…): su icono
    $$('.shr .btn', s).forEach(function (b) { if (!b.querySelector('.r-i')) b.insertAdjacentHTML('afterbegin', ico(/waze|navegador|llegar/i.test(b.textContent) ? 'nav' : 'chev', 18)); });
    // Abierta / cerrada en la cabecera
    var tags = $$('.tags .tag', s), ab = tags.filter(function (t) { return /abierta|cerrada|24 h/i.test(t.textContent); })[0];
    var col2 = top && $('.col2', top);
    if (col2) {
      var pill = col2.querySelector('.r-abierta'), texto = ab ? txt(ab).split('·')[0].trim() : '';
      if (texto) {
        if (!pill) { pill = document.createElement('span'); pill.className = 'r-abierta'; col2.appendChild(pill); }
        if (pill.textContent !== texto) { pill.textContent = texto; pill.classList.toggle('no', /cerrad/i.test(texto)); }
      } else if (pill) pill.remove();
    }
    // Puesto como píldora
    $$('.pc', s).forEach(function (pc) { var sm = $$('.small', pc).filter(function (x) { return /puesto/i.test(x.textContent); })[0]; if (sm) { sm.classList.add('r-puesto'); if (/puesto 1 de/i.test(sm.textContent)) sm.classList.add('uno'); } });
  }

  function pinta() {
    try { cuenta(); } catch (e) { console.warn('r-comun cuenta', e); }
    try { ventanas(); } catch (e) { console.warn('r-comun ventanas', e); }
    try { ficha(); } catch (e) { console.warn('r-comun ficha', e); }
    try { var v = $('#view'); if (v && app.classList.contains('r-cuenta')) limpia(v); } catch (e) { }
    try { var rb = $('#mapInfo .rbox'); if (rb) limpia(rb); } catch (e) { }
    try { var pr = $('#view > .pro'); app.classList.toggle('r-pro', !!pr && (window.__gcA || {}).tab === 'pro'); if (pr) limpia(pr); } catch (e) { }
  }
  var pronto = (function (fn) { var n = 0, t = 0, c = 0; return function () { var a = Date.now(); if (a - t > 200) { t = a; n = 0; } if (++n > 8) { if (!c) c = setTimeout(function () { c = 0; fn(); }, 40); return; } fn(); }; })(pinta);
  ['main', 'modal', 'sheet'].forEach(function (id) { var el = document.getElementById(id); if (el) new MutationObserver(pronto).observe(el, { childList: true, subtree: true }); });
  pinta();
})();

// En el navegador del móvil, la franja de debajo de la barra de abajo (detrás de la barra de Safari)
// toma el mismo color que la barra de pestañas: así no se ve una banda blanca en el modo Pro oscuro.
(function () {
  var ultimo = '';
  setInterval(function () {
    var t = document.getElementById('tabs'); if (!t) return;
    var c = getComputedStyle(t).backgroundColor; if (!c || c === ultimo || c === 'rgba(0, 0, 0, 0)') return;
    ultimo = c; document.documentElement.style.setProperty('background', c, 'important'); document.body.style.setProperty('background', c, 'important');
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', c);
  }, 500);
})();

// Pantalla siempre fija, como una app: sin zoom de pellizco ni de doble toque en la página
// (el mapa usa su propio zoom con dos dedos, que sigue funcionando).
(function () {
  ['gesturestart', 'gesturechange'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (!(e.target.closest && e.target.closest('.leaflet-container'))) e.preventDefault(); }, { passive: false });
  });
  // El doble toque ya no agranda gracias a touch-action: manipulation (CSS), sin perder toques rápidos en botones.
})();

// «Opina sobre nosotros»: en el navegador de un iPhone las estrellas llevan al App Store (no a Google Play)
(function () {
  var plat = window.Capacitor && Capacitor.getPlatform ? Capacitor.getPlatform() : 'web';
  if (plat !== 'web' || !/iPhone|iPad|iPod/.test(navigator.userAgent)) return;
  var m = document.getElementById('modal'); if (!m) return;
  new MutationObserver(function () {
    var ios = m.querySelector('.opina a.revb[data-v="ios"]'); if (!ios) return;
    m.querySelectorAll('.opina .ostars a').forEach(function (a) { if (a.href !== ios.href) { a.href = ios.href; a.setAttribute('data-v', 'ios'); } });
    m.querySelectorAll('.opina p').forEach(function (p) { if (/Google Play/.test(p.innerHTML) && !/App Store/.test(p.innerHTML)) p.innerHTML = p.innerHTML.replace('Google Play', 'el App Store'); });
  }).observe(m, { childList: true, subtree: true });
})();
