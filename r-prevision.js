// GasolCitys · rediseño 2026 · Pantalla Previsión idéntica a la pizarra 03.
// Todo sale de lo que ya calcula la app (recomendación, 7 días, ranking de días, meses, por gasolinera);
// cada botón pulsa el original.
(function () {
  'use strict';
  var I = {
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    diana: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    calendario: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    compartir: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    sube: '<path d="M12 19V5M6 11l6-6 6 6"/>', baja: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>'
  };
  function ico(n, s, w) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>'; }
  var COMB = { g95: 'Gasolina 95', diesel: 'Diésel', g98: 'Gasolina 98', dieselp: 'Diésel+' };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function num(t) { var v = parseFloat(String(t || '').replace(/[^\d,.-]/g, '').replace(',', '.')); return isNaN(v) ? null : v; }
  function may(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }

  var app = document.getElementById('app'); if (!app) return;
  var capa = document.createElement('div'); capa.id = 'r-prev'; capa.hidden = true;
  app.appendChild(capa);
  var firma = '', tira = 0;

  capa.addEventListener('click', function (e) {
    var t = e.target.closest('[data-rk]'); if (!t) return;
    var q = t.getAttribute('data-rk');
    if (q.indexOf('tira:') === 0) { tira = +q.slice(5); firma = ''; pinta(); return; }
    var o = $('#main ' + q); if (o) o.click();
    setTimeout(pinta, 80);
  });
  function provincia() { var s = $('#psel'); return s && s.selectedOptions[0] ? s.selectedOptions[0].textContent.trim() : ''; }

  function icoAviso(av) {
    var e = txt($('.avi', av));
    var n = /🎯/.test(e) ? 'diana' : /⏳|⌛/.test(e) ? 'reloj' : /📅|🗓|🎉/.test(e) ? 'calendario' : 'campana';
    var c = n === 'calendario' ? ' y' : n === 'reloj' ? ' g' : '';
    return '<span class="r-pico' + c + '">' + ico(n, 22) + '</span>';
  }

  function recomendacion(av) {
    var k = txt($('.avk', av)), t = txt($('.avtt', av));
    var pct = (txt($('.avf', av)).match(/(\d+)\s*%/) || [])[1];
    var pill = $('.avpill', av), ah = pill ? txt($('b', pill)) : '', lit = pill ? (txt(pill).match(/en\s+(\d+)\s*litros/) || [])[1] : '';
    var btn = $('.avbtn', av);
    var h = '<div class="r-card r-reco"><div class="r-fl"><span class="r-ha">Recomendación de hoy</span>' + (pct ? '<span class="r-tag g">Fiable · ' + pct + ' %</span>' : '') + '</div>' +
      '<div class="r-gran">' + esc(t) + '</div>' +
      '<div class="r-ptxt">' + ($('p', av) ? $('p', av).innerHTML : '') + '</div>';
    if (ah || lit) h += '<div class="r-dosc"><div class="r-cv"><small>Esperando ahorras</small><b>' + esc(ah || '—') + '</b></div><div class="r-cg"><small>Llenando</small><b>' + esc((lit || '50') + ' l') + '</b></div></div>';
    if (pct) h += '<div class="r-acierto"><div class="r-fl"><span>' + esc(txt($('.avf', av)).replace(/\s*y acertó.*$/, '').replace(/,\s*su precio real quedó dentro de lo previsto el.*$/, ': dentro de lo previsto')) + '</span><b>' + pct + ' %</b></div><div class="r-barra"><i style="width:' + pct + '%"></i></div></div>';
    if (btn) h += '<button type="button" class="r-btn" data-a="open" data-v="' + esc(btn.getAttribute('data-v')) + '">' + esc(txt(btn).replace(/\s*›$/, '')) + '</button>';
    return h + '<span class="r-oculto">' + esc(k) + '</span></div>';
  }

  function pinta() {
    var A = window.__gcA || {};
    var pad = $('#main .dstrip') && $('#main .dstrip').parentNode;
    var activo = A.tab === 'prevision' && !!pad;
    capa.hidden = !activo; app.classList.toggle('r-con-prev', activo);
    if (!activo) return;
    var tb = document.getElementById('tabs');
    if (tb) capa.style.bottom = Math.max(0, app.getBoundingClientRect().bottom - tb.getBoundingClientRect().top) + 'px';
    var f = pad.innerHTML.length + '|' + $$('.on', pad).length + '|' + tira + '|' + provincia();
    if (f === firma) return; firma = f;
    var comb = COMB[(A.profile && A.profile.fuel) || A.fuel] || 'Gasolina 95';
    var prov = provincia();

    var h = '<div class="r-phdr"><div class="r-rt">Previsión</div><div class="r-rs">' + esc(prov + ' · ' + comb + ' · la más barata') + '</div></div><div class="r-pcuerpo">';

    // 1 · Recomendación y avisos
    var avs = $$('section.avisos .av', pad), score = null;
    avs.forEach(function (av, i) {
      if (av.classList.contains('av-score')) { score = av; return; }
      if (i === 0 || av.classList.contains('av-wait') || av.classList.contains('av-now')) h += recomendacion(av);
      else h += '<div class="r-card r-aviso">' + icoAviso(av) + '<div><b>' + esc(txt($('.avtt', av))) + '</b><p>' + esc(txt($('p', av))) + '</p></div></div>';
    });

    // 2 · Próximos 7 días
    var tiras = $$('.dstrip', pad), cabs = $$('.bar.top', pad).filter(function (b) { return b.nextElementSibling && b.nextElementSibling.classList.contains('dstrip'); });
    if (tira >= tiras.length) tira = 0;
    var ti = tiras[tira], cb = cabs[tira];
    if (ti) {
      var celdas = $$('.dcell', ti).map(function (c) { return { n: txt($('.dn', c)), d: txt($('.dd', c)), p: txt($('b', c)), v: num(txt($('b', c))), mejor: c.classList.contains('best') }; });
      var vs = celdas.map(function (c) { return c.v; }).filter(function (v) { return v != null; });
      var mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs);
      var mejor = cb ? (txt(cb).match(/Mejor:\s*(.+)$/) || [])[1] : '';
      var quien = cb ? txt(cb).replace(/^(Gasolina 95|Gasolina 98|Diésel\+?|GLP)\s*/, '').replace(/\s*›.*$/, '') : '';
      h += '<div class="r-sec">Próximos 7 días</div><div class="r-card r-siete"><div class="r-fl"><span class="r-tt">Precio previsto</span>' + (mejor ? '<span class="r-tag g">Mejor: ' + esc(mejor) + '</span>' : '') + '</div>' +
        (tiras.length > 1 ? '<div class="r-seg2">' + tiras.map(function (x, i) { var c = cabs[i] ? txt(cabs[i]).match(/^(Gasolina 95|Gasolina 98|Diésel\+?|GLP)/) : null; return '<button type="button" class="' + (i === tira ? 'on' : '') + '" data-rk="tira:' + i + '">' + esc(c ? c[1] : 'Combustible ' + (i + 1)) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="r-psub">' + esc(quien) + '</div><div class="r-barras">' + celdas.map(function (c) {
          var hh = mx > mn ? 40 + (c.v - mn) / (mx - mn) * 90 : 90;
          return '<div class="r-b' + (c.mejor ? ' mejor' : '') + '"><span class="r-bv">' + esc(c.p) + '</span><span class="r-bb" style="height:' + Math.round(hh) + 'px"></span><span class="r-bn">' + esc(c.n) + '</span><span class="r-bd">' + esc(c.d) + '</span></div>';
        }).join('') + '</div></div>';
    }

    // Ranking de días
    var rd = $$(':scope > .card', pad).filter(function (c) { return /Ranking de días/.test(txt(c)); })[0];
    if (rd) {
      h += '<div class="r-card r-dias"><div class="r-fl"><span class="r-tt">Ranking de días</span><span class="r-mini-seg">' + $$('[data-a="rankfuel"]', rd).map(function (b) { return '<button type="button" class="' + (b.classList.contains('on') ? 'on' : '') + '" data-rk="[data-a=&quot;rankfuel&quot;][data-v=&quot;' + b.getAttribute('data-v') + '&quot;]">' + esc(txt(b)) + '</button>'; }).join('') + '</span></div>' +
        '<div class="r-psub">' + esc(txt($(':scope > .small', rd))) + '</div>' + $$('.li', rd).map(function (li, i) {
          var a = li.children[0], b = li.children[1]; var med = txt($('.medal', a)); var dia = txt(a).replace(med, '').trim().replace(/ de [a-zé]+$/i, '');
          var sm = $('small', b); var pr = b ? txt(b).replace(txt(sm), '').trim() : '';
          return '<div class="r-drow"><span class="r-dl"><span class="r-tag ' + (i === 0 ? 'g' : 'gr') + ' r-med">' + esc(med) + '</span><b>' + esc(may(dia)) + '</b></span><span><b>' + esc(pr) + '</b> <small style="color:' + (sm ? sm.style.color || '#067647' : '#067647') + '">' + esc(txt(sm)) + '</small></span></div>';
        }).join('') + '</div>';
    }
    if (score) h += '<div class="r-card r-aviso">' + icoAviso(score) + '<div><b>' + esc(txt($('.avtt', score))) + '</b><p>' + esc(txt($('p', score))) + '</p></div></div>';

    // 3 · Previsión mensual
    var sv = $$(':scope > svg', pad)[0], mres = $('.mres', pad);
    if (sv) {
      var vals = $$('text.mcv', sv), meses = $$('text.mcm', sv);
      var ms = meses.map(function (m, i) { var v = vals[i]; return { m: txt(m), p: v ? txt(v) : '', v: v ? num(txt(v)) : null, hoy: /hoy/.test(m.getAttribute('class')), fc: /fc/.test(m.getAttribute('class')) }; });
      var nv = ms.map(function (x) { return x.v; }).filter(function (v) { return v != null; });
      var a = Math.min.apply(null, nv), b = Math.max.apply(null, nv);
      var mf = $$('.sec', pad).filter(function (s) { return /MENSUAL/i.test(txt(s)); })[0];
      var r2 = mres && $('.mr2', mres), cambio = r2 ? $('i', r2) : null, sube = cambio ? /^\+/.test(txt(cambio)) : false;
      var mesSig = r2 ? txt($('small', r2)) : '';
      var valSig = r2 ? txt($('b', r2)).replace(txt(cambio), '').trim() : '';
      h += '<div class="r-sec">Previsión mensual</div><div class="r-card r-mes">' +
        (mf ? '<div class="r-seg2">' + $$('[data-a="mfuel"]', mf).map(function (x) { return '<button type="button" class="' + (x.classList.contains('on') ? 'on' : '') + '" data-rk="[data-a=&quot;mfuel&quot;][data-v=&quot;' + x.getAttribute('data-v') + '&quot;]">' + esc(txt(x)) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="r-fl" style="margin-top:12px"><div><div class="r-h">' + esc(mesSig) + '</div><div class="r-mval">' + esc(valSig.replace(/€?$/, '')) + ' €</div></div>' + (cambio ? '<span class="r-tag ' + (sube ? 'r' : 'g') + '">' + ico(sube ? 'sube' : 'baja', 13, 2.6) + esc((sube ? 'Sube en ' : 'Baja en ') + mesSig + ' · ' + txt(cambio)) + '</span>' : '') + '</div>' +
        '<div class="r-mbarras">' + ms.map(function (x) { var hh = b > a ? 50 + (x.v - a) / (b - a) * 90 : 90; return '<div class="r-mb' + (x.hoy ? ' hoy' : '') + (x.fc ? ' fc' : '') + '" title="' + esc(x.p) + '"><span class="r-mv">' + esc(x.p) + '</span><span class="r-mbar" style="height:' + Math.round(hh) + 'px"></span><span class="r-mm">' + esc(x.m.charAt(0).toUpperCase()) + '</span></div>'; }).join('') + '</div>' +
        '<div class="r-leg"><span><i class="a"></i>Real</span><span><i class="b"></i>Este mes</span><span><i class="c"></i>Previsión</span></div>' +
        (r2 ? '<div class="r-psub" style="margin-top:8px">' + esc(txt($$('small', r2)[1])) + '</div>' : '') +
        ($('[data-a="mtable"]', pad) ? '<button type="button" class="r-link" data-rk="[data-a=&quot;mtable&quot;]">' + esc(txt($('[data-a="mtable"]', pad)).replace(/^[▸▾]\s*/, '')) + '</button>' : '') + '</div>';
      var tg = $('[data-a="mtable"]', pad), tabla = tg && tg.nextElementSibling;
      if (tabla && $('.mrow', tabla)) h += '<div class="r-card r-tabla">' + $$('.mrow', tabla).map(function (r) { return '<div class="r-trow' + (r.classList.contains('th') ? ' th' : '') + '">' + $$(':scope > span', r).map(function (c) { var sm = $('small', c); return '<span>' + esc(txt(c).replace(txt(sm), '').trim()) + (sm ? '<small>' + esc(txt(sm)) + '</small>' : '') + '</span>'; }).join('') + '</div>'; }).join('') + '</div>';
    }

    // Por gasolinera
    var filas = $$('button.fcrow2[data-a="open"]', pad);
    if (filas.length) {
      h += '<div class="r-card r-porg"><div class="r-fl"><span class="r-tt">Por gasolinera</span><span class="r-psub" style="margin:0">Hoy · Mañana · Mejor día</span></div>' + filas.map(function (r) {
        var c = r.children, nm = c[0]; var sm = txt($('small', nm)); var nombre = txt(nm).replace(/^\d+\.\s*/, '').replace(txt($('.bb', nm)), '').replace(sm, '').trim();
        var hoy = txt(c[1]), man = txt(c[2]).replace(/^[=↓↑▼▲]\s*/, ''), sig = (txt(c[2]).match(/^[=↓↑▼▲]/) || ['='])[0];
        var bd = c[3], bdp = txt($('small', bd)), bdd = txt(bd).replace(bdp, '').trim();
        var col = /[↓▼]/.test(sig) ? '#067647' : /[↑▲]/.test(sig) ? '#B42318' : '#8A919E';
        var verde = num(bdp) != null && num(hoy) != null && num(bdp) < num(hoy);
        return '<div class="r-grow" data-a="open" data-v="' + esc(r.getAttribute('data-v')) + '"><span class="r-gn"><b>' + esc(nombre) + '</b><small>' + esc(sm) + '</small></span><b class="r-gh">' + esc(hoy) + '</b><span class="r-gm" style="color:' + col + '">' + esc(man) + '</span><span class="r-tag ' + (verde ? 'g' : '') + '" title="' + esc(bdp) + '">' + esc(bdd) + '</span></div>';
      }).join('') + ($('[data-a="fcmore"]', pad) ? '<button type="button" class="r-link" data-rk="[data-a=&quot;fcmore&quot;]">' + esc(txt($('[data-a="fcmore"]', pad))) + '</button>' : '') + '</div>';
    }
    if ($('[data-a="sharefcp"]', pad)) h += '<button type="button" class="r-card r-tile2" data-rk="[data-a=&quot;sharefcp&quot;]"><span class="r-pico">' + ico('compartir', 22) + '</span><span><b>Compartir la previsión</b><small>La semana y los próximos meses</small></span>' + ico('chev', 18, 2) + '</button>';
    var nota = $$('p.small', pad).map(txt).filter(Boolean)[0];
    if (nota) h += '<p class="r-pnota">' + esc(nota) + '</p>';
    h += '</div>';
    var y = capa.scrollTop; capa.innerHTML = h; capa.scrollTop = y;
  }

  setInterval(pinta, 700);
  new MutationObserver((function (fn) { var n = 0, t = 0, c = 0; return function () { var a = Date.now(); if (a - t > 200) { t = a; n = 0; } if (++n > 8) { if (!c) c = setTimeout(function () { c = 0; fn(); }, 40); return; } fn(); }; })(pinta)).observe(document.getElementById('main') || app, { childList: true, subtree: true });
  pinta();
})();
