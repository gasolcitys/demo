window.GC = window.GC || {};
/*
 * GasolCitys — configuración.
 * © 2026 Beatriz Gil Moreno y Carlos Nieto Navas. Todos los derechos reservados.
 *
 * Este es el ÚNICO archivo que tenéis que tocar para pasar del modo demostración
 * (todo se guarda en el propio dispositivo) al modo real con Firebase.
 */
GC.config = {
  version: '2.2.0',

  // 1) Pegad aquí el bloque «firebaseConfig» de vuestra app web de Firebase
  //    (Consola de Firebase › Configuración del proyecto › Tus apps). No es secreto.
  //    Mientras sea null, la app funciona en MODO DEMOSTRACIÓN.
  firebase: null,
  firebaseVersion: '11.10.0',

  // 2) Cuentas de fundadores: solo estos correos, una vez verificados, ven la pestaña «Fundadores».
  //    Deben coincidir con los de firestore.rules.
  founders: ['c14nieton@gmail.com', 'beatrizgilmorenobrand@gmail.com', 'gasolcitys@gmail.com'],

  // 3) Horarios de actualización (hora de Madrid).
  preciosCadaMin: 30,                 // precios de las gasolineras
  franjasPrevision: ['08:20', '14:20'], // previsión de 7 días
  // La previsión mensual se recalcula cada lunes.

  // 4) Mapa: 'osm' (OpenStreetMap, como en la versión 1.2) o 'esri'.
  mapa: 'ign',

  // 5) Dominios donde la web es «oficial» (aviso de copia no autorizada en cualquier otro).
  // Fichas de las tiendas (para «Opina sobre nosotros»)
  playId: 'com.gasolcity.app',
  // Cuentas con modo profesional sin alta (además de las de fundadores): la cuenta de revisión de Google Play y del App Store
  proLibre: ['gasolcitysrevision@gmail.com'],
  appStoreId: '6823373113',
  allowedHosts: ['gasolcitys.netlify.app', 'gasolcityavila.netlify.app', 'localhost', '127.0.0.1'],

  // 6) Datos de los titulares para los textos legales. Completadlos antes de publicar (LSSI).
  owners: 'Beatriz Gil Moreno y Carlos Nieto Navas',
  ownersNif: '06312435Q , 70836256M',
  ownersAddress: 'Paseo del Zurron 30, 28042 Madrid',
  contactEmail: 'gasolcitys@gmail.com',
  legalVersion: '2026-12-05',

  // 6b) Rutas por carretera, desvíos exactos y planificador de viajes (OpenRouteService / HeiGIT, plan gratuito).
  //     La clave NO va aquí (este archivo es público): va en Netlify como variable ORS_KEY y la app llama al
  //     servidor intermedio de abajo. Si se deja vacío, las rutas se calculan en línea recta como en la 1.4.
  rutasUrl: 'https://gasolcitys.netlify.app/.netlify/functions/rutas',

  // 7) Solo en modo demostración: contraseña de las cuentas de fundadores de prueba.
  demoPass: 'Fundador2026'
};

GC.PREVIEW = true; // demostración pública: sin aviso de copia por dominio
