// GasolCitys — tarea en segundo plano (Android): comprueba las alertas de precio cada ~2 horas aunque la app esté cerrada
// y avisa con una notificación cuando una gasolinera baja de tu precio objetivo. No usa ningún servidor propio:
// consulta directamente los precios oficiales del Ministerio de las provincias de tus alertas.
// © 2026 Beatriz Gil Moreno y Carlos Nieto Navas. Todos los derechos reservados.
// Desde el 02/12/2026 el servicio está en energia.serviciosmin.gob.es; se prueba también la dirección antigua.
const APIS = ['https://energia.serviciosmin.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/', 'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/'];
async function provincia(cc) { let err = null; for (const a of APIS) { try { const r = await fetch(a + cc); if (r.ok) return await r.json(); err = new Error('HTTP ' + r.status); } catch (e) { err = e; } } throw err; }
const CAMPO = { g95: 'Precio Gasolina 95 E5', diesel: 'Precio Gasoleo A', g98: 'Precio Gasolina 98 E5', dp: 'Precio Gasoleo Premium', g95e10: 'Precio Gasolina 95 E10', glp: 'Precio Gases licuados del petróleo', gnc: 'Precio Gas Natural Comprimido' };
const NOMBRE = { g95: 'gasolina 95', diesel: 'diésel', g98: 'gasolina 98', dp: 'diésel premium', g95e10: 'gasolina 95 E10', glp: 'GLP', gnc: 'GNC' };
const num = s => s ? parseFloat(String(s).replace(',', '.')) : NaN;
const fmt = v => v.toFixed(3).replace('.', ',');
const hoy = () => new Date().toISOString().slice(0, 10);

// La app guarda aquí las alertas cada vez que se abre: [{ id, prov, fuel, target, name }]
addEventListener('guardarAlertas', (resolve, reject, args) => {
  try { CapacitorKV.set('alertas', JSON.stringify((args && args.alertas) || [])); resolve(); } catch (e) { reject(e); }
});

addEventListener('comprobarAlertas', async (resolve, reject) => {
  try {
    const raw = CapacitorKV.get('alertas'), L = raw && raw.value ? JSON.parse(raw.value) : [];
    if (!L.length) return resolve();
    const avisadasRaw = CapacitorKV.get('avisadas'), avisadas = avisadasRaw && avisadasRaw.value ? JSON.parse(avisadasRaw.value) : {};
    const provs = Array.from(new Set(L.map(a => a.prov).filter(Boolean))).slice(0, 6), precios = {};
    for (const cc of provs) {
      const j = await provincia(cc);
      (j.ListaEESSPrecio || []).forEach(e => { precios[+e.IDEESS] = e; });
    }
    const notas = []; let n = 0;
    L.forEach(a => {
      if (!CAMPO[a.fuel]) return;
      let e = a.id ? precios[a.id] : null;
      // «Cualquier gasolinera»: la más barata de la provincia de la alerta
      if (!a.id) Object.values(precios).forEach(x => { if (x.IDProvincia === a.prov && num(x[CAMPO[a.fuel]]) > 0 && (!e || num(x[CAMPO[a.fuel]]) < num(e[CAMPO[a.fuel]]))) e = x; });
      if (!e) return;
      const p = num(e[CAMPO[a.fuel]]); if (!(p > 0) || p > a.target) return;
      if (!a.name) a.name = (e['Rótulo'] || 'Gasolinera') + ' · ' + (e['Municipio'] || '');
      const k = a.id + '-' + a.fuel + '-' + a.target;
      if (avisadas[k] === hoy()) return; // como mucho un aviso al día por alerta
      avisadas[k] = hoy();
      notas.push({ id: 1000 + (n++), title: '⛽ ' + (a.name || 'Tu gasolinera') + ': ' + fmt(p) + ' €/l', body: 'La ' + (NOMBRE[a.fuel] || a.fuel) + ' ha bajado de tu objetivo de ' + fmt(a.target) + ' €/l. Toca para verla en GasolCitys.' });
    });
    if (notas.length) CapacitorNotifications.schedule(notas);
    CapacitorKV.set('avisadas', JSON.stringify(avisadas));
    resolve();
  } catch (e) { reject(e); }
});
