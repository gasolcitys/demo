// GasolCitys · rediseño 2026 · Pantalla Ranking idéntica a la pizarra 02.
// Lee la lista que ya calcula la app (mismo orden, mismos filtros, mismas favoritas)
// y la dibuja con las piezas de la pizarra. Cada botón pulsa el botón original de la app.
(function () {
  'use strict';
  var I = {
    filtro: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    estrella: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    coche: '<path d="M4 17v-4l2-5h12l2 5v4z"/><circle cx="8" cy="17" r="1.7"/><circle cx="16" cy="17" r="1.7"/><path d="M4 13h16"/>',
    euro: '<path d="M17.5 6.5A6.5 6.5 0 1 0 17.5 17.5M4 10.5h9M4 13.5h9"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    semana: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    compartir: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    bajar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    orden: '<path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/>'
  };
  function ico(n, s, w, relleno) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="' + (relleno ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>'; }
  var COMB = { g95: 'Gasolina 95', diesel: 'Diésel', g98: 'Gasolina 98', dieselp: 'Diésel+', glp: 'GLP', adblue: 'AdBlue' };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  var app = document.getElementById('app'); if (!app) return;
  var capa = document.createElement('div'); capa.id = 'r-rank'; capa.hidden = true;
  app.appendChild(capa);
  var verMas = false, firma = '', CON = false;

  // Pulsar el botón original de la app que corresponde
  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-rk]'); if (!t) return;
    var q = t.getAttribute('data-rk');
    if (q === 'mas') { verMas = !verMas; firma = ''; pinta(); return; }
    if (q.indexOf('veh:') === 0) { var b = document.createElement('button'); b.setAttribute('data-a', 'vehsel'); b.setAttribute('data-v', q.slice(4)); b.hidden = true; ($('#main') || document.body).appendChild(b); b.click(); b.remove(); firma = ''; setTimeout(pinta, 80); return; }
    var orig = $('#main ' + q); if (orig) orig.click();
    setTimeout(pinta, 60);
  });

  function hora() { var f = (window.__gcA || {}).fecha || ''; var m = f.match(/(\d{1,2}:\d{2})/); return m ? m[1] : ''; }
  function provincia() { var s = $('#psel'); return s && s.selectedOptions[0] ? s.selectedOptions[0].textContent.trim() : ''; }

  function logo(bb, nombre, cls) {
    var img = bb && bb.querySelector('img');
    if (img) return '<span class="r-lg r-img' + (cls || '') + '"><img src="' + esc(img.getAttribute('src')) + '" alt=""></span>';
    var col = bb ? (bb.getAttribute('style') || '').replace(/.*--bb:\s*([^;]+);?.*/, '$1') : '#475467';
    var ini = txt(bb); if (ini.length < 2) ini = (nombre.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '').slice(0, 2) || ini).toUpperCase();
    return '<span class="r-lg' + (cls || '') + '" style="background:' + esc(col || '#475467') + '">' + esc(ini.slice(0, 2)) + '</span>';
  }
  function fila(r, i) {
    var id = r.getAttribute('data-v');
    var bb = $('.bb', r), nombre = txt($('.rname span', r)) || txt($('.rname', r));
    var color = bb ? (bb.getAttribute('style') || '').replace(/.*--bb:\s*([^;]+);?.*/, '$1') : '#475467';
    var dir = txt($('.raddr', r)).split('·'); var muni = dir[dir.length - 1].trim();
    var etiqueta = txt($('.ctags', r));
    var precio = txt($('.rright .big', r));
    var peques = $$('.rright .small', r);
    var man = peques.filter(function (s) { return /mañana/i.test(s.textContent); })[0];
    var linea2 = '', c2 = '#8A919E';
    if (man) {
      var m = txt(man).match(/mañana\s*([=↓↑▼▲]?)\s*([\d.,]+)/i);
      if (m) {
        var signo = m[1] === '▼' ? '↓' : m[1] === '▲' ? '↑' : m[1] || '=';
        linea2 = 'mañana ' + m[2] + ' ' + signo;
        c2 = signo === '↓' ? '#067647' : signo === '↑' ? '#B42318' : '#8A919E';
      } else linea2 = txt(man);
    } else if (peques[0]) { linea2 = txt(peques[0]); c2 = peques[0].style.color || '#067647'; }
    var est = $('[data-a="star"]', r), svg = est && $('svg', est);
    var fav = !!(svg && (svg.getAttribute('fill') || 'none') !== 'none') || !!(svg && $('[fill]:not([fill="none"])', svg));
    var todo = txt(r), mt = todo.match(/depósito \+ viaje:\s*([\d.,]+)\s*€/), mk = todo.match(/· a ([\d.,]+ k?m)/);
    if (CON && mt) { precio = mt[1] + ' €'; linea2 = txt($('.rright .big', r)) + ' €/l'; c2 = '#8A919E'; muni = muni.replace(/ · depósito.*$/, '') ; }
    if (CON) muni = (dir.length > 1 ? dir[dir.length - 1].replace(/ · depósito.*$/, '').trim() : muni) ;
    var nc = i === 0 ? '#067647' : i < 3 ? '#1F4FD8' : '#475467';
    var n = txt($('.rk', r)) || String(i + 1);
    return '<div class="r-rf" data-a="open" data-v="' + esc(id) + '">' +
      '<span class="r-rn" style="color:' + nc + '">' + esc(n) + '</span>' +
      logo(bb, nombre) +
      '<div class="r-rm"><div class="r-rnom">' + esc(nombre) + '</div><div class="r-rsub">' + esc(muni + (etiqueta ? ' · ' + etiqueta : '')) + '</div></div>' +
      '<div class="r-rp"><div class="r-rpr">' + esc(precio) + '</div><div class="r-rp2" style="color:' + c2 + '">' + esc(linea2) + '</div></div>' +
      '<button type="button" class="r-est' + (fav ? ' on' : '') + '" data-a="star" data-v="' + esc(id) + '" aria-label="Favorita">' + ico('estrella', 18, 1.8, fav) + '</button></div>';
  }

  function pinta() {
    var A = window.__gcA || {};
    var pad = $('#main .rkhead') && $('#main .rkhead').parentNode;
    var activo = A.tab === 'ranking' && !!pad;
    capa.hidden = !activo; app.classList.toggle('r-con-rank', activo);
    if (!activo) return;
    var tb = document.getElementById('tabs');
    if (tb) capa.style.bottom = Math.max(0, app.getBoundingClientRect().bottom - tb.getBoundingClientRect().top) + 'px';
    var f = pad.innerHTML.length + '|' + txt(pad).length + '|' + $$('.on', pad).length + '|' + verMas + '|' + A.fecha + '|' + provincia();
    if (f === firma) return; firma = f;

    var rt = $$('.rtabs [data-a]', pad);
    var bPrecio = rt.filter(function (b) { return b.getAttribute('data-v') === 'precio'; })[0];
    var bCoche = rt.filter(function (b) { return b !== bPrecio; })[0];
    var conCoche = !!(bCoche && bCoche.classList.contains('on'));
    CON = conCoche;
    var selCoche = bCoche ? '.rtabs [data-a="' + bCoche.getAttribute('data-a') + '"][data-v="' + bCoche.getAttribute('data-v') + '"]' : '';
    function chip(sel, nombre) { var o = $(sel, pad); if (!o) return ''; return '<button type="button" class="r-rc' + (o.classList.contains('on') ? ' on' : '') + '" data-rk="' + esc(sel) + '">' + nombre + '</button>'; }
    var comb = COMB[(A.profile && A.profile.fuel) || A.fuel] || txt($('.rkhead', pad)).split('·')[0].trim();

    var h = '<div class="r-rhdr"><div class="r-rfl"><div><div class="r-rt">Ranking</div><div class="r-rs">' +
      esc(conCoche ? provincia() + ' · lo que te cuesta llenar' : provincia() + ' · ' + comb + (hora() ? ' · hoy ' + hora() : '')) + '</div></div>' +
      '<button type="button" class="r-btnc' + (verMas ? ' on' : '') + '" data-rk="mas" aria-label="Ordenar y filtrar">' + ico(conCoche ? 'coche' : 'filtro', 20, 2) + '</button></div>' +
      '<div class="r-seg"><button type="button" class="' + (conCoche ? '' : 'on') + '" data-rk=".rtabs [data-v=&quot;precio&quot;]">Por precio</button>' +
      '<button type="button" class="' + (conCoche ? 'on' : '') + '" data-rk="' + esc(selCoche) + '">Con tu coche</button></div></div>';

    if (verMas) {
      var orden = $('[data-a="sort"]', pad);
      h += '<div class="r-card r-mas">' +
        (orden ? '<button type="button" class="r-mrow" data-rk="[data-a=&quot;sort&quot;]"><span class="r-mi">' + ico('orden', 20) + '</span><span>' + esc(txt(orden).replace(/^⇅\s*/, '')) + '</span>' + ico('chev', 18, 2) + '</button>' : '') +
        '<div class="r-mchips">' + chip('[data-a="rflt"][data-v="rPub"]', 'Venta al público') + '</div>' +
        (bCoche && !conCoche ? '<p class="r-mnota">' + esc(txt($('small', bCoche))) + '</p>' : '') + '</div>';
    }

    if (conCoche) {
      var P = A.profile || {}, vs = P.vehicles || [], vid = A.veh || P.vehFav || (vs[0] && vs[0].id), va = vs.filter(function (v) { return v.id === vid; })[0] || vs[0];
      if (vs.length > 1) h += '<div class="r-vh">¿Con cuál vas a repostar?</div><div class="r-vpick">' + vs.map(function (v) {
        return '<button type="button" class="r-vc' + (va && v.id === va.id ? ' on' : '') + '" data-rk="veh:' + esc(v.id) + '"><img src="' + esc(window.__rImgVeh ? window.__rImgVeh(v) : '') + '" alt=""><b>' + esc(v.n) + '</b><small>' + esc(COMB[v.f] || '') + '</small></button>';
      }).join('') + '</div>';
      var f1 = $('#main .row[data-a="open"]'), ma = f1 && txt(f1).match(/ahorras\s*([\d.,]+)\s*€/);
      if (va && ma) h += '<div class="r-card r-ahorro"><span class="r-ae">€</span><div><div class="r-a1">Llenando tu ' + esc(va.n.replace(/^mi /i, '')) + (va.t ? ' (' + esc(String(va.t).replace('.', ',')) + ' l)' : '') + ' en la nº 1</div><div class="r-a2">Ahorras ' + esc(ma[1]) + ' €</div></div></div>';
    }
    h += '<div class="r-rchips">' + chip('[data-a="openonly"]', 'Abiertas') + chip('[data-a="rflt"][data-v="rBaja"]', 'Bajan mañana') + chip('[data-a="favonly"]', 'Favoritas') + '</div>';

    var filas = $$('.row[data-a="open"]', pad);
    if (filas.length) h += '<div class="r-card r-lista">' + filas.map(fila).join('') + '</div>';
    else h += '<div class="r-card r-vacio">' + esc(txt($('p', pad)) || 'No hay gasolineras con estos filtros.') + '</div>';
    var nota = $$('p.small', pad).map(txt).filter(Boolean)[0];
    if (nota && filas.length) h += '<p class="r-pie">' + esc(nota) + '</p>';

    // Lo que la app enseña debajo de la lista: nada se pierde
    var sem = $('[data-a="semana"]', pad);
    if (sem) h += '<button type="button" class="r-card r-tile" data-rk="[data-a=&quot;semana&quot;]"><span class="r-ico">' + ico('semana', 22) + '</span><span class="r-tm"><b>Tu semana</b><small>' + esc(txt($('small', sem)) || 'Cómo ha ido la semana en tu zona') + '</small></span>' + ico('chev', 18, 2) + '</button>';
    var caja = $('.favbox.drops', pad);
    if (caja) {
      h += '<div class="r-card r-bajan"><div class="r-tt">Las que más han bajado</div>' + $$('button[data-a="open"]', caja).map(function (b) {
        var bb = $('.bb', b), col = bb ? (bb.getAttribute('style') || '').replace(/.*--bb:\s*([^;]+);?.*/, '$1') : '#475467';
        var nom = b.querySelector('span'); var sub = txt($('small', b));
        var n = nom ? Array.prototype.filter.call(nom.childNodes, function (x) { return x.nodeType === 3; }).map(function (x) { return x.textContent; }).join('').trim() : '';
        return '<div class="r-brow" data-a="open" data-v="' + esc(b.getAttribute('data-v')) + '">' + logo(bb, n, ' sm') + '<span class="r-rm"><b>' + esc(n) + '</b><small>' + esc(sub.replace(/ €\/l$/, '')) + '</small></span><span class="r-tag g">' + esc(txt($('b', b))) + '</span></div>';
      }).join('') + '</div>';
    }
    var comp = $('.sharecta', pad), exp = $('.minis button, .minis a', pad);
    if (comp || exp) {
      h += '<div class="r-dos">';
      if (comp) h += '<button type="button" class="r-card r-mini" data-rk=".sharecta"><span class="r-ico">' + ico('compartir', 22) + '</span><b>Compartir</b><small>Las más baratas</small></button>';
      if (exp) h += '<button type="button" class="r-card r-mini" data-rk=".minis ' + exp.tagName.toLowerCase() + '"><span class="r-ico gr">' + ico('bajar', 22) + '</span><b>Exportar</b><small>Al navegador</small></button>';
      h += '</div>';
    }
    var y = capa.scrollTop; capa.innerHTML = h; capa.scrollTop = y;
  }

  setInterval(pinta, 700);
  new MutationObserver((function (fn) { var n = 0, t = 0, c = 0; return function () { var a = Date.now(); if (a - t > 200) { t = a; n = 0; } if (++n > 8) { if (!c) c = setTimeout(function () { c = 0; fn(); }, 40); return; } fn(); }; })(pinta)).observe(document.getElementById('main') || app, { childList: true, subtree: true });
  pinta();
})();
