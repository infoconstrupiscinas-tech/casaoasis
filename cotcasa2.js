/* Cotización de casas: formato aprobado COT-2026-001 (19 páginas), adaptado a las condiciones del simulador */
window.cotCasa = async function (S, X) {
  const { st, model, plan, cop, pf } = S;
  const m = model(), CASA = m[0], ZH = m[3], AREA = CASA + ZH, V = m[1], E100 = CASA === 100, SOLO = !ZH; // AREA = total construido; SOLO = solamente la casa, sin zonas húmedas
  const FP = pf(V), fi = V * FP, AP = V - fi, PCT = Math.round(FP * 100), APCT = 100 - PCT;
  const R = 0.001, EA = '1,21 %', RB = Math.pow(1.1266, 1 / 12) - 1, BANCO = '12,66 %';
  const N = E100 || st.n === 60 ? 60 : 120, PLZ = E100 ? [60] : [60, 120];
  const AM = 0, pag = m => AP / m; // el cliente escoge 3, 4 o 5 meses al contratar
  const c1 = st.tipo !== 'c2', NIVEL = c1 ? 'de un nivel' : 'de dos niveles';
  const MO = CASA <= 400 ? 12 : 14, OBRA_TXT = CASA <= 400 ? '8 a 12 meses' : '12 a 14 meses';
  const NUM = X.cotNum(), CLI = st.nombre || 'Cliente', CEL = st.tel ? '+57 ' + st.tel.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3') : '';
  const hoy = new Date(), FECHA = hoy.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
  const LUGAR = [st.mun, st.dep].filter(Boolean).join(', ');
  const cq = (p, n) => p * R / (1 - Math.pow(1 + R, -n));
  const cb = n => fi * RB / (1 - Math.pow(1 + RB, -n));
  const mill = x => { let v = (x / 1e6).toFixed(1).replace('.', ','); if (v.endsWith(',0')) v = v.slice(0, -2); return '$' + v.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' M'; };
  const anos = n => (n / 12) + ' años';
  const CT = V * .9;

  const CSS = `
@page{size:1152px 648px;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',Arial,sans-serif;color:#0f1830;background:#fff}
.pg{width:1152px;height:648px;position:relative;overflow:hidden;background:#fbf8f1}
.hdr{position:absolute;left:40px;top:28px;display:flex;align-items:center;gap:16px}
.brand{display:flex;align-items:center;gap:10px}.brand img{width:52px;height:52px}
.brand b{display:block;font-size:16.2px;letter-spacing:.06em;color:#0e1a36}.brand small{display:block;font-size:10.8px;letter-spacing:.18em;color:#45506c}
.sep{width:2px;height:48px;background:#c79a4b;margin:0 6px}
.ttl h1{font-size:27px;letter-spacing:.02em;color:#0e1a36;text-transform:uppercase;font-weight:800}
.ttl h2{font-size:16.2px;letter-spacing:.08em;color:#c79a4b;text-transform:uppercase;font-weight:700;margin-top:2px}
.corner{position:absolute;right:0;top:0;width:0;height:0;border-top:120px solid #0e1a36;border-left:220px solid transparent}
.cline{position:absolute;right:-8px;top:118px;width:262px;height:9px;background:#c79a4b;transform:rotate(28.6deg);transform-origin:right top}
.foot{position:absolute;left:0;right:0;bottom:0;height:56px;background:#0e1a36;display:flex;align-items:center;padding:0 40px;gap:46px}
.foot div{color:#fff;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;display:flex;align-items:center;gap:9px}
.foot div span{color:#c79a4b;font-weight:400;text-transform:none;letter-spacing:0;display:block;font-size:11.9px}
.foot i{width:10px;height:10px;background:#c79a4b;transform:rotate(45deg);display:inline-block;flex:none}
.ftri{position:absolute;right:0;bottom:0;width:0;height:0;border-bottom:56px solid #c79a4b;border-left:90px solid transparent}
.body{position:absolute;left:40px;right:40px;top:118px;bottom:72px}
table{width:100%;border-collapse:collapse;font-size:15.1px}
th{background:#0e1a36;color:#fff;font-weight:700;padding:8px 7px;text-align:right;font-size:12.4px;line-height:1.25}
th:first-child,td:first-child{text-align:left}
td{padding:10px 8px;text-align:right;border-bottom:1px solid #e6dfcf;background:#fff}
tr:nth-child(even) td{background:#f6f1e4}
tr.sel td{background:#fff1d2!important;font-weight:700}
table.fin{font-size:12.6px}table.fin td{padding:8px 6px;white-space:nowrap}table.fin th{padding:6px 6px;font-size:11.5px;white-space:nowrap;vertical-align:bottom}
td.hl{color:#b0812f;font-weight:800}
.note{font-size:12.1px;color:#33405e;line-height:1.45;margin-top:10px}
.card{background:#fff;border:1px solid #e6dfcf;border-radius:12px;padding:18px 20px}
.card h3{font-size:15.1px;color:#0e1a36;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px}
.card p,.card li{font-size:14px;line-height:1.5;color:#1b2440}
.dk{background:#0e1a36!important;border:none!important}.dk h3{color:#c79a4b}.dk p,.dk li{color:#fff}
h1,h2,h3,th,b,strong{font-family:'Poppins','Inter',sans-serif}
table.plain td{background:transparent!important;border:none!important;padding:5px 0!important;text-align:left}
`;
  const LOGO = 'logo-icon.png', IM = n => 'cot/' + n;
  const F = [['Financiamos', 'el 50 %'], ['0,10 %', 'mensual fijo'], ['5 o 10 años', 'cuota fija'], ['$0 en obra', 'sin cuotas mientras construimos']];
  const FC = [['Calidad', 'en cada detalle'], ['Acabados', 'de lujo'], ['Domótica', 'y paneles solares'], ['Diseño', 'a tu gusto']];
  const FR = [['Pólizas', 'anticipo y cumplimiento'], ['Garantía', 'hipoteca'], ['Compromiso', 'y confianza'], ['Obra', '8 a 14 meses']];
  const foot = it => '<div class="foot">' + it.map(([a, b]) => `<div><i></i><p>${a}<span>${b}</span></p></div>`).join('') + '<div class="ftri"></div></div>';
  const hdr = (t, s) => `<div class="hdr"><div class="brand"><img src="${LOGO}"><div><b>DISEÑO CONSTRUCTORA</b><small>IMPORTACIONES SAS</small></div></div><div class="sep"></div><div class="ttl"><h1>${t}</h1><h2>${s}</h2></div></div><div class="corner"></div><div class="cline"></div>`;
  const ul = (items, fs) => `<ul style="font-size:${(fs || 14) + 2}px;line-height:1.35;padding-left:18px">` + items.map(x => `<li style="margin:7px 0">${x}</li>`).join('') + '</ul>';
  const col = (t, items, fs) => `<div class="card" style="padding:12px 16px"><h3 style="margin-bottom:4px">${t}</h3>${ul(items, fs)}</div>`;
  const fig = (src, cap, w, h) => `<figure style="margin:0"><div style="width:${w}px;height:${h}px;border-radius:10px;background:url(${IM(src)}) center/cover"></div><figcaption style="font-size:12px;color:#33405e;margin-top:4px;font-weight:600">${cap}</figcaption></figure>`;
  const NOTA = '<b>Imágenes de referencia:</b> muestran la idea de tu proyecto. El diseño definitivo de tu casa lo hacemos con nuestro arquitecto después de firmar el contrato.';
  // Fotos: un set para casas de un piso y otro para casas de dos pisos
  const FT = c1 ? [['r_aerea.jpg', 'Vista aérea: casa, piscina con jacuzzi y pérgola para 2 carros'], ['r_fachada.jpg', 'Fachada principal y pérgola'], ['r_piscina.jpg', 'Piscina con jacuzzi y zona BBQ'], ['r_bbq.jpg', 'Zona BBQ cubierta junto a la piscina'], ['r_cocina.jpg', 'Cocina abierta con isla'], ['r_sala.jpg', 'Sala y comedor integrados'], ['r_alcoba.jpg', 'Habitación principal con vestier'], ['r_habitacion.jpg', 'Habitación con baño, vista a la piscina']]
    : [['c2_fachada.jpg', 'Fachada principal de dos niveles y pérgola para 2 carros'], ['c2_bbq.jpg', 'Zona BBQ y piscina'], ['c2_piscina.jpg', 'Piscina junto a la casa'], ['c2_cocina.jpg', 'Cocina abierta con isla'], ['c2_escalera.jpg', 'Escalera al segundo nivel'], ['c2_alcoba.jpg', 'Habitación principal'], ['c2_vestier.jpg', 'Vestier de la habitación principal'], ['c2_bano.jpg', 'Baño principal con bañera']];
  const FS = c1 ? [['s1_fachada.jpg', 'Fachada principal'], ['s1_cocina.jpg', 'Cocina abierta con isla'], ['c2_sala.jpg', 'Sala y comedor integrados'], ['s1_alcoba.jpg', 'Habitación principal'], ['s1_habitacion.jpg', 'Habitación con clóset'], ['c2_bano.jpg', 'Baño principal con bañera'], ['c2_vestier.jpg', 'Vestier de la habitación principal'], ['s1_entrada.jpg', 'Entrada principal']]
    : [['s2_fachada.jpg', 'Fachada principal de dos niveles'], ['c2_cocina.jpg', 'Cocina abierta con isla'], ['c2_sala.jpg', 'Sala y comedor integrados'], ['s2_entrada.jpg', 'Entrada principal'], ['c2_escalera.jpg', 'Escalera al segundo nivel'], ['c2_alcoba.jpg', 'Habitación principal'], ['c2_vestier.jpg', 'Vestier de la habitación principal'], ['c2_bano.jpg', 'Baño principal con bañera']];
  if (SOLO) FT.splice(0, 8, ...FS);
  const P = [];

  // 1. Portada
  P.push(`<div class="pg" style="background:#0e1a36">
<img src="${IM(SOLO ? (c1 ? 's1_portada.jpg' : 's2_portada.jpg') : c1 ? 'portada_nueva_g.jpg' : 'c2_portada.jpg')}" style="position:absolute;left:500px;top:0;width:652px;height:648px;object-fit:cover">
<div style="position:absolute;left:56px;top:48px;width:440px;color:#fff">
<div style="display:flex;align-items:center;gap:12px"><img src="${LOGO}" style="width:44px;height:44px;background:#fff;border-radius:10px;padding:3px"><div><b style="letter-spacing:.12em;font-size:15px">DISEÑO CONSTRUCTORA</b><br><span style="color:#d6a854;font-size:11px;letter-spacing:.2em">IMPORTACIONES SAS</span></div></div>
<p style="margin-top:62px;color:#d6a854;font-weight:700;letter-spacing:.2em;font-size:13px">COTIZACIÓN ${NUM}</p>
<h1 style="font-size:44px;line-height:1.05;margin:10px 0 14px;color:#fff">Tu casa ${NIVEL}<br><span style="color:#d6a854">${SOLO ? 'a tu gusto' : 'con piscina'}</span></h1>
<p style="font-size:17px;color:#eef0f7;line-height:1.45">${SOLO ? `Casa de ${CASA} m²<br>Solamente la casa, sin zonas húmedas` : `Casa de ${CASA} m² + ${ZH} m² de zonas húmedas<br>${AREA} m² construidos en total`}</p>
<div style="margin-top:30px;border-top:1px solid #c79a4b;padding-top:14px;font-size:14px;color:#c3c9da;line-height:1.7"><span style="color:#fff;font-size:16px">Para: <b>${CLI}</b></span><br>Celular: ${CEL}${LUGAR ? '<br>Lote en: ' + LUGAR : ''}<br>Fecha: ${FECHA} · Validez: 30 días<br>Ing. Diego Parra · WhatsApp 300 399 4556</div>
</div></div>`);

  // 2. Tu proyecto
  const specs = [[`Casa ${NIVEL} con espacios abiertos`, 'Distribución y diseño a tu gusto, dentro del área cotizada.'], ['Habitaciones con baño privado', 'La principal con vestier. El número de habitaciones se define en el diseño.'], ...(SOLO ? [] : [[`Zonas húmedas de ${ZH} m²`, 'Piscina con jacuzzi, zona BBQ, pérgola para 2 carros y andenes perimetrales.']]), ['Portón principal', ''], ['Paneles solares', 'Para pagar menos luz todos los meses.'], ['Acabados de lujo y domótica', 'Domótica para la iluminación, desde el celular.']];
  P.push(`<div class="pg">${hdr('Tu proyecto', 'Lo que incluye tu casa')}
<div class="body" style="display:grid;grid-template-columns:1.2fr 1fr;gap:24px">
<ul style="font-size:15.5px;line-height:1.35;padding-left:20px">${specs.map(([a, b]) => `<li style="margin:9px 0"><b>${a}</b>${b ? `<br><span style="color:#45506c;font-size:14px">${b}</span>` : ''}</li>`).join('')}</ul>
<div><div class="card dk"><h3>Valor de tu proyecto</h3>
<table class="plain" style="color:#fff;font-size:15px;margin-top:8px"><tr><td style="color:#c3c9da">Casa ${NIVEL}</td><td style="text-align:right!important"><b>${CASA} m²</b></td></tr>${SOLO ? '' : `<tr><td style="color:#c3c9da">Zonas húmedas</td><td style="text-align:right!important"><b>${ZH} m²</b></td></tr><tr><td style="color:#c3c9da">Total construido</td><td style="text-align:right!important"><b style="color:#d6a854">${AREA} m²</b></td></tr>`}<tr><td style="color:#c3c9da">${SOLO ? 'Portón principal' : 'Pérgola 2 carros y portón'}</td><td style="text-align:right!important">Incluido</td></tr><tr><td style="color:#c3c9da">Paneles solares, domótica e iluminación</td><td style="text-align:right!important">Incluido</td></tr><tr><td style="color:#c3c9da">Diseños, estudios y licencia (trámite)</td><td style="text-align:right!important">Incluido</td></tr></table>
<p style="color:#c3c9da;font-size:13px;margin-top:10px;border-top:1px solid #c79a4b;padding-top:8px">Valor total</p><p style="font-family:Poppins;font-size:34px;color:#c79a4b;font-weight:700">${cop(V)}</p>
<p style="color:#eef0f7;font-size:13px">Sin lote. Tú pones el lote.</p></div>
<div class="card" style="margin-top:12px;padding:12px 16px"><b>Pago de contado:</b> 10 % de descuento → <b style="color:#b0812f">${cop(CT)}</b></div></div>
</div>${foot(F)}</div>`);

  // 3-4. Renders
  P.push(`<div class="pg">${hdr('Así podría verse tu casa', 'Una idea de tu proyecto')}
<div class="body" style="display:flex;gap:18px">${fig(...FT[0], 720, 390)}
<div style="display:flex;flex-direction:column;gap:12px">${fig(...FT[1], 300, 166)}${fig(...FT[2], 300, 166)}</div></div>
<p class="note" style="position:absolute;left:40px;right:40px;bottom:84px">${NOTA}</p>${foot(F)}</div>`);
  P.push(`<div class="pg">${hdr('Espacios abiertos', SOLO ? 'Tu casa por dentro' : 'Interiores y zona húmeda')}
<div class="body" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px 16px">
${fig(...FT[3], 340, 176)}${fig(...FT[4], 340, 176)}${fig(...FT[5], 340, 176)}
${fig(...FT[6], 340, 176)}${fig(...FT[7], 340, 176)}
<div class="card dk" style="height:176px;padding:14px 16px"><h3>Diseño a tu gusto</h3><p style="font-size:13px">${NOTA}</p></div></div>${foot(F)}</div>`);

  // 5-8. Especificaciones
  P.push(`<div class="pg">${hdr('Especificaciones', '1. Diseños, licencia y estructura')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-content:start">
${col('Diseños y trámites incluidos', ['Estudio de suelos', 'Levantamiento y plano topográfico del lote', `Diseño arquitectónico personalizado con nuestro arquitecto (a tu gusto, dentro de los ${AREA} m²)`, 'Cálculo y planos estructurales', 'Planos eléctricos e hidráulicos', 'Organización de la documentación para la licencia de construcción'])}
${col('Estructura, cimentación y redes', ['Cimentación con pilas y zapatas, según el estudio de suelos', 'Placa de concreto como base estructural', 'Estructura metálica con luces de hasta 6 m (espacios abiertos)', 'Muros en bloque de farol, interiores y exteriores', 'Cubierta según diseño', 'Redes hidráulicas y sanitarias con tanque de 2.000 litros', 'Redes eléctricas completas', 'Pozo séptico, si el lote lo requiere'])}
</div>${foot(FC)}</div>`);
  P.push(`<div class="pg">${hdr('Especificaciones', '2. La casa por dentro · ' + NIVEL)}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;align-content:start">
${col('Habitaciones con baño', ['Cada habitación con su baño privado', 'Habitación principal con vestier y baño con bañera', 'Clóset en las demás habitaciones', 'Porcelanato en pisos', 'Baños con cabina de vidrio, gabinete y lavamanos', 'Ventanas y puertas vidrieras según diseño'], 13.5)}
${col('Zonas sociales abiertas', ['Sala y comedor integrados, en espacio abierto', 'Cocina americana abierta con isla', 'Mesón en sinterizado y muebles en madera RH', 'Electrodomésticos de cocina incluidos', c1 ? 'Sala de cine según diseño' : 'Escalera y estudio o sala de TV según diseño', 'Puerta principal de seguridad'], 13.5)}
${col('Acabados generales', ['Cielo raso con iluminación incorporada', 'Iluminación indirecta moderna en toda la casa', 'Estuco y pintura en muros', 'Porcelanato en habitaciones y exteriores', 'Domótica: luces y equipos controlados desde el celular', 'Madera fabricada en nuestro propio taller'], 13.5)}
</div><p class="note" style="position:absolute;left:40px;right:40px;bottom:84px">La distribución exacta de los espacios se define con el arquitecto después de firmar el contrato, a tu gusto y dentro del área cotizada.</p>${foot(FC)}</div>`);
  if (!SOLO) P.push(`<div class="pg">${hdr('Zona húmeda', '3. Piscina, jacuzzi, playa y BBQ')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;align-content:start">
${col('Piscina', ['Medidas según diseño y área del proyecto', 'Estructura en concreto reforzado e impermeabilizada', 'Enchape para piscina a escoger', 'Profundidad según diseño', 'Playa integrada: zona baja para asolearse y para los niños', 'Iluminación subacuática'], 13.5)}
${col('Jacuzzi y zona BBQ', ['Jacuzzi integrado a la piscina, con hidromasaje (blower)', 'Cascada de pared', 'Zona BBQ abierta, con techo', 'Asador, mesón y electrodomésticos de la zona BBQ', 'Piso exterior en porcelanato antideslizante', 'Todo en un solo espacio abierto junto a la casa'], 13.5)}
${col('Equipos incluidos', ['Motobomba de 1,5 HP', 'Blower de 1,5 HP para el jacuzzi', 'Filtro con válvula superior', 'Dosificador de cloro en línea', 'Iluminación de piscina y jacuzzi', 'Control remoto de los equipos', 'Kit de limpieza completo y prueba de pH'], 13.5)}
</div>${foot(FC)}</div>`);
  P.push(`<div class="pg">${hdr('Exteriores y tecnología', (SOLO ? 3 : 4) + '. Lo que rodea tu casa')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;align-content:start">
${col('Exteriores', SOLO ? ['Portón principal', 'Paisajismo con grama, jardines e iluminación', 'Iluminación exterior de fachada y caminos'] : ['Pérgola para 2 carros', 'Andenes perimetrales', 'Portón principal', 'Paisajismo con grama, jardines e iluminación', 'Iluminación exterior de fachada, caminos y zona húmeda'], 13.5)}
${col('Tecnología y ahorro', ['Paneles solares incluidos, para pagar menos luz', 'Domótica: control desde el celular', 'Iluminación LED en toda la casa', 'Cámaras en la obra para que veas el avance'], 13.5)}
<div class="card dk" style="padding:12px 16px"><h3 style="margin-bottom:4px">No incluye</h3>${ul([...(SOLO ? ['Piscina, jacuzzi, zona BBQ, pérgola y andenes perimetrales'] : []), 'El lote', 'Impuestos y expensas de la licencia de construcción', 'Conexión de servicios públicos', 'Muebles, decoración y cortinas'], 13.5)}</div>
</div>${foot(FC)}</div>`);

  // 9. Cronograma
  const k = MO / 14, mm = x => Math.max(1, Math.round(x * k));
  const fases = [['Diseño definitivo, estudio de suelos y licencia', 1, 2, '#8a93a8'], ['Preliminares y localización en el lote', 3, 3, '#c79a4b'], ['Cimentación: pilas, zapatas y placa', 3, 4, '#c79a4b'], ['Estructura metálica', 5, 6, '#0e1a36'], ['Muros, cubierta y redes', 6, 8, '#0e1a36'], ['Piscina y jacuzzi: excavación y obra gris', 6, 8, '#2f6fa8'], ['Acabados interiores', 9, 12, '#b0812f'], ['Zona BBQ, playa y equipos de piscina', 10, 12, '#2f6fa8'], ['Paneles solares, domótica e iluminación', 11, 12, '#b0812f'], [SOLO ? 'Portón y paisajismo' : 'Pérgola, portón y paisajismo', 12, 13, '#3c8a5a'], ['Pruebas, limpieza y entrega de la casa', 14, 14, '#3c8a5a']].filter(f => !SOLO || !/[Pp]iscina/.test(f[0])).map(([n, a, b, c]) => [n, mm(a), mm(b), c]);
  let gh = '<tr><th style="width:330px;text-align:left">Actividad</th>'; for (let i = 1; i <= MO; i++) gh += `<th style="padding:5px 0;text-align:center;font-size:12px">M${i}</th>`; gh += '</tr>';
  const gr = fases.map(([n, a, b, c]) => { let r = `<tr><td style="font-size:13px;padding:5px 8px">${n}</td>`; for (let i = 1; i <= MO; i++) r += `<td style="padding:4px 1px"><div style="height:15px;border-radius:3px;background:${a <= i && i <= b ? c : 'transparent'}"></div></td>`; return r + '</tr>'; }).join('');
  P.push(`<div class="pg">${hdr('Cronograma de obra', `Tiempo de entrega: ${MO} meses aprox.`)}
<div class="body"><table style="font-size:13px">${gh}${gr}</table>
<p class="note"><b>Tiempo de entrega:</b> unos ${MO} meses desde la firma del contrato (rango de ${OBRA_TXT} para este tamaño). El tiempo de la licencia depende de la curaduría. Seguimiento semana a semana y cámaras en la obra.</p></div>${foot(F)}</div>`);

  // 10. Financiación (modelo 50/50)
  const opA = [3, 4, 5].map(m => `<tr class="${m === AM ? 'sel' : ''}"><td><b>En ${m} meses</b>${m === AM ? ' (elegido)' : ''}</td><td>${m} pagos de</td><td class="hl">${cop(pag(m))}</td></tr>`).join('');
  P.push(`<div class="pg">${hdr('Tu financiación al 50 %', 'Sin bancos, directo con la constructora')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr;gap:22px">
<div><table><tr><th>Concepto</th><th>Valor</th></tr>
<tr><td>Valor del proyecto${SOLO ? '' : ' (casa + zona húmeda)'}</td><td><b>${cop(V)}</b></td></tr>
<tr><td>Tu aporte (50 %), sin intereses</td><td>${cop(AP)}</td></tr>
<tr><td>Te financiamos (50 %)</td><td><b>${cop(fi)}</b></td></tr></table>
<h3 style="margin:14px 0 6px">Tu aporte: tú escoges en cuántos meses</h3>
<table><tr><th>Opción</th><th>Pagos mensuales</th><th>Cada pago</th></tr>${opA}</table></div>
<div><div class="card dk" style="padding:14px 18px"><h3>Mientras construimos: $0 de cuota</h3><p style="font-size:14px">Durante los ${MO} meses de obra <b style="color:#c79a4b">no pagas cuotas ni intereses</b> sobre lo que te financiamos.</p></div>
<h3 style="margin:14px 0 6px">Desde la entrega (mes ${MO + 1}): tu cuota fija</h3>
<table><tr><th>Plazo</th><th>Cuotas</th><th>Cuota mensual</th></tr>${PLZ.map(n => `<tr class="${n === N ? 'sel' : ''}"><td><b>${anos(n)}</b>${n === N ? ' (elegido)' : ''}</td><td>${n} cuotas</td><td class="hl" style="font-size:17px">${cop(cq(fi, n))}</td></tr>`).join('')}</table>
<div class="card" style="margin-top:12px;padding:12px 16px"><p><b>Tasa fija del 0,10 % mensual</b> (≈ ${EA} efectivo anual), mucho más baja que la de los bancos para vivienda No VIS. La cuota no sube. Abonos a capital sin multa.</p></div></div>
</div>${foot(F)}</div>`);

  // 11. Tus pagos mes a mes
  const CUO = cq(fi, N);
  const mes = [1, 2, 3, 4, 5].map(i => `<tr><td><b>Mes ${i}</b></td>` + [3, 4, 5].map(m => i <= m ? `<td class="hl">${cop(pag(m))}</td>` : '<td>—</td>').join('') + '</tr>').join('');
  P.push(`<div class="pg">${hdr('Tus pagos paso a paso', `Financiando el 50 % · ${cop(fi)}`)}
<div class="body" style="display:grid;grid-template-columns:1fr 1.15fr;gap:22px">
<div><h3 style="margin-bottom:4px">Durante la construcción: solo tu aporte</h3><table style="font-size:13.5px"><tr><th>Mes</th><th>En 3 meses</th><th>En 4 meses</th><th>En 5 meses</th></tr>${mes}<tr><td><b>Total aporte</b></td><td><b>${cop(AP)}</b></td><td><b>${cop(AP)}</b></td><td><b>${cop(AP)}</b></td></tr><tr><td><b>Cuota del crédito en obra</b></td><td colspan="3" style="text-align:center"><b style="color:#3c8a5a">$0</b></td></tr></table></div>
<div><h3 style="margin-bottom:4px">Desde la entrega de tu casa (mes ${MO + 1})</h3>
<table><tr><th>Plazo</th><th>N.º de cuotas</th><th>Cuota fija mensual</th><th>Total que pagas*</th></tr>${PLZ.map(n => `<tr class="${n === N ? 'sel' : ''}"><td><b>${anos(n)}</b></td><td>${n}</td><td class="hl">${cop(cq(fi, n))}</td><td>${cop(AP + cq(fi, n) * n)}</td></tr>`).join('')}</table>
<div class="card dk" style="margin-top:10px;padding:10px 14px"><h3 style="margin-bottom:4px">Así de simple</h3><p style="font-size:13px;line-height:1.45">Pagas tu aporte del 50 % en 3, 4 o 5 meses, sin intereses. Mientras construimos tu casa <b style="color:#c79a4b">no pagas cuotas ni intereses</b> del crédito. Cuando te entregamos la casa empieza tu cuota fija de ${cop(CUO)} por ${anos(N)} (capital + interés al 0,10 % mensual), que no sube. Puedes abonar a capital o pagar todo cuando quieras, sin multa.</p></div>
<p class="note">* Total = tu aporte (${cop(AP)}) + todas las cuotas fijas. Valores aproximados en pesos colombianos.</p></div>
</div>${foot(F)}</div>`);

  // 12. Nosotros vs banco
  const ob_b = fi * RB * MO;
  let rk = `<tr><td><b>Durante la obra</b><br><span style="font-size:12px;color:#45506c">${MO} meses</span></td><td class="hl">$0</td><td>${cop(fi * RB)}</td><td class="hl">${cop(fi * RB)}</td><td><b>${cop(ob_b)}</b></td></tr>`;
  rk += PLZ.map(n => `<tr><td><b>Cuota fija a ${anos(n)}</b><br><span style="font-size:12px;color:#45506c">${n} cuotas</span></td><td class="hl">${cop(cq(fi, n))}</td><td>${cop(cb(n))}</td><td class="hl">${cop(cb(n) - cq(fi, n))}</td><td><b>${cop((cb(n) - cq(fi, n)) * n)}</b></td></tr>`).join('');
  const tot = PLZ.map(n => `<tr><td>${anos(n)}</td><td class="hl">${cop(cq(fi, n) * n)}</td><td>${cop(ob_b + cb(n) * n)}</td><td><b style="color:#3c8a5a">${cop(ob_b + cb(n) * n - cq(fi, n) * n)}</b></td></tr>`).join('');
  P.push(`<div class="pg">${hdr('Simulación: nosotros vs. el banco', 'El banco más barato de Colombia · financiando ' + cop(fi))}
<div class="body" style="display:grid;grid-template-columns:1.45fr 1fr;gap:18px">
<div><table style="font-size:14px"><tr><th>Cuota mensual</th><th>Con nosotros<br>0,10 % mes</th><th>Banco más barato<br>${BANCO} E.A.</th><th>Ahorras al mes</th><th>Ahorras en total</th></tr>${rk}</table>
<p class="note">Banco: tasa de vivienda No VIS más baja reportada a la Superfinanciera (FNA, ${BANCO} E.A., noviembre de 2026), con el mismo monto y el mismo plazo; en un crédito de construcción el banco cobra intereses durante la obra. Las tasas de los bancos cambian; valores aproximados.</p></div>
<div><h3 style="margin-bottom:6px">Total que pagas por la financiación</h3>
<table style="font-size:13.5px"><tr><th>Plazo</th><th>Nosotros</th><th>Banco</th><th>Ahorras</th></tr>${tot}</table>
<div class="card dk" style="margin-top:10px;padding:10px 14px"><h3 style="margin-bottom:4px">Somos mejores que el banco</h3><p style="font-size:13px;line-height:1.4">Tasa más baja y fija · $0 de cuota mientras construimos · Sin estudio de crédito bancario · Si estás reportado, igual te financiamos · Garantía con el lote u otras propiedades · Diseño, licencia, obra y crédito en un solo contrato.</p></div></div>
</div>${foot(F)}</div>`);

  // 13. Plan de pagos del aporte
  P.push(`<div class="pg">${hdr('Plan de pagos de tu aporte', 'Escoge en cuántos meses pagas tu 50 %')}
<div class="body"><table><tr><th>Opción</th><th>Tu aporte (50 %)</th><th>Pagos mensuales</th><th>Cada pago</th><th>Cuota en obra</th><th>Cuota fija desde la entrega · ${anos(N)}</th></tr>${[3, 4, 5].map(m => `<tr class="${m === AM ? 'sel' : ''}"><td><b>En ${m} meses</b></td><td>${cop(AP)}</td><td>${m}</td><td class="hl">${cop(pag(m))}</td><td>$0</td><td class="hl">${cop(CUO)}</td></tr>`).join('')}</table>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:22px">
<div class="card"><h3>Garantía</h3><p>Hipoteca sobre tu lote u otra propiedad que cubra lo financiado (${cop(fi)}). Estar reportado no te impide financiar.</p></div>
<div class="card"><h3>Tiempo de obra</h3><p>De ${OBRA_TXT}. Estructura metálica, acabados de lujo, domótica y paneles solares incluidos.</p></div>
<div class="card dk"><h3>Siguiente paso</h3><p>Agenda tu cita virtual:<br><b style="color:#c79a4b">infoconstrupiscinas-tech.github.io/casaoasis/agenda.html</b><br>WhatsApp: 300 399 4556</p></div></div>
<p class="note">Cotización ${NUM}, válida por 30 días. Valores aproximados en pesos colombianos; el valor final se confirma con los planos y el contrato.</p>
</div>${foot(F)}</div>`);

  // 14. Formas de pago
  P.push(`<div class="pg">${hdr('Formas de pago', 'Con financiación o de contado')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr;gap:22px">
<div><h3 style="margin-bottom:6px">Con financiación: tu aporte en 3, 4 o 5 meses</h3>
<table style="font-size:14px"><tr><th>Opción</th><th>Tu aporte</th><th>Cada pago</th></tr>${[3, 4, 5].map(m => `<tr class="${m === AM ? 'sel' : ''}"><td><b>En ${m} meses</b></td><td>${cop(AP)}</td><td class="hl">${cop(pag(m))}</td></tr>`).join('')}</table>
<div class="card" style="margin-top:12px;padding:12px 16px"><p>Los pagos van desde la firma del contrato, con las pólizas entregadas y la hipoteca registrada. Mientras construimos no pagas cuotas del crédito; tu cuota fija a 5 o 10 años empieza con la entrega.</p></div></div>
<div><h3 style="margin-bottom:6px">De contado: 10 % de descuento → ${cop(CT)}</h3>
<table><tr><th>Momento</th><th>%</th><th>Valor</th></tr>
<tr><td>Al iniciar la obra, con pólizas</td><td>30 %</td><td class="hl">${cop(CT * .3)}</td></tr>
<tr><td>Entrega del procedimiento estructural</td><td>30 %</td><td class="hl">${cop(CT * .3)}</td></tr>
<tr><td>Estructura terminada</td><td>35 %</td><td class="hl">${cop(CT * .35)}</td></tr>
<tr><td>Entrega a satisfacción</td><td>5 %</td><td class="hl">${cop(CT * .05)}</td></tr>
<tr><td><b>Total de contado</b></td><td>100 %</td><td><b>${cop(CT)}</b></td></tr></table></div>
</div>${foot(FR)}</div>`);

  // 15. Garantía: hipoteca
  const opc = [['El lote donde construimos', 'Queda hipotecado junto con la casa que construimos.'], ['Otro lote o terreno tuyo', 'En cualquier ciudad, a tu nombre.'], ['Otra casa o apartamento', 'Una propiedad tuya o de un familiar.'], ['Un local, oficina o finca', 'Cualquier inmueble libre de embargos.'], ['Varias propiedades sumadas', 'Si una sola no alcanza, sumamos dos o más hasta cubrir lo financiado.']];
  P.push(`<div class="pg">${hdr('Garantía: hipoteca', 'Primer grado sobre tu lote u otra propiedad')}
<div class="body" style="display:grid;grid-template-columns:1.6fr 1fr;gap:22px">
<div><p style="font-size:15px;line-height:1.45;margin-bottom:10px">La financiación se respalda con una <b>hipoteca abierta de primer grado</b>: el inmueble queda hipotecado a favor de la constructora como garantía del crédito. Tú sigues usándolo y <b>cuando terminas de pagar se cancela la hipoteca y queda libre</b>. Puede ser cualquiera de estas opciones, o varias juntas, siempre que el avalúo <b>sume el valor financiado</b>:</p>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">${opc.map(([a, b], i) => `<div class="card" style="padding:10px 14px"><p style="font-family:Poppins;color:#c79a4b;font-size:20px;line-height:1;font-weight:700">${i + 1}</p><h3 style="font-size:14.5px;margin:3px 0">${a}</h3><p style="font-size:13px;line-height:1.3">${b}</p></div>`).join('')}</div></div>
<div><h3 style="margin-bottom:6px">Valor que debe cubrir la garantía</h3>
<table><tr><th>Opción</th><th>Avalúo mínimo</th></tr><tr class="sel"><td><b>50 % financiado</b></td><td class="hl">${cop(fi)}</td></tr></table>
<div class="card dk" style="margin-top:12px;padding:12px 16px"><p style="font-size:14px;line-height:1.45"><b style="color:#c79a4b">¿Por qué hipoteca?</b> Queda registrada en la oficina de instrumentos públicos: nadie puede vender ni embargar el inmueble mientras dura el crédito, y al pagar se cancela y queda libre.</p></div>
<p class="note">Admite segundo grado si el valor libre alcanza, o varias propiedades sumadas (ver Tipos de garantía). Las propiedades deben estar libres de embargos y a paz y salvo. Además: pagaré con carta de instrucciones, seguro de vida del deudor y seguro de la vivienda.</p></div>
</div>${foot(FR)}</div>`);

  
// 15b. Más formas de pagar el aporte
  const fp6 = [['De contado', '10 % de descuento. Pagas por avance de obra: 30 % al iniciar, 30 %, 35 % y 5 % a la entrega.'], ['Financiado al 50 % a 5 o 10 años', 'Tu aporte sin intereses, en 3, 4 o 5 pagos mensuales. El crédito empieza con la entrega.'], ['Tu aporte con un banco o leasing', 'Si tu banco te presta para el aporte, desembolsa directo a la constructora por avance de obra.'], ['Cesantías y ahorros', 'Puedes usar tus cesantías, ahorros o subsidios para pagar tu aporte (según las reglas de tu fondo).'], ['Permuta parcial', 'Recibimos un vehículo, lote u otro inmueble como parte de tu aporte, previo avalúo y aprobación de la constructora.'], ['Abonos y pago anticipado', 'Abonos a capital o pago total cuando quieras, sin multa. Puedes bajar la cuota o el plazo.']];
  P.push(`<div class="pg">${hdr('Formas de pago y negociación', 'Todas las opciones para trabajar con nosotros')}
<div class="body" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-content:start">${fp6.map(([a, b], i) => `<div class="card${i === 1 ? ' dk' : ''}" style="padding:12px 16px"><p style="font-family:Poppins;color:#c79a4b;font-size:20px;line-height:1;font-weight:700">${i + 1}</p><h3 style="font-size:15px;margin:4px 0 4px">${a}</h3><p style="font-size:14px;line-height:1.4">${b}</p></div>`).join('')}</div>
<p class="note" style="position:absolute;left:40px;right:40px;bottom:84px">Puedes combinar opciones (por ejemplo: cesantías + permuta + financiación). Toda opción queda sujeta al estudio y aprobación de la constructora y se fija en el contrato.</p>${foot(FR)}</div>`);

  // 15c. Si el lote no está a tu nombre
  const lt = [['Lo estás comprando (promesa de compraventa)', 'Adelantamos el diseño y la licencia. La obra inicia cuando el lote esté escriturado a tu nombre, o antes si das otra propiedad en garantía.'], ['Es de un familiar (padres, pareja, hermanos)', 'El propietario firma como codeudor y constituye la hipoteca sobre su inmueble.'], ['Está en sucesión o tiene varios dueños', 'Todos los propietarios firman la hipoteca. Si la sucesión no ha terminado, adelantamos el diseño mientras se legaliza, o se usa otra garantía.'], ['Tiene una deuda o hipoteca con un banco', 'Se cancela esa deuda antes de iniciar, se acepta hipoteca de segundo grado si el valor libre alcanza, o se da otra propiedad en garantía.'], ['Está a nombre de una empresa', 'La empresa firma como deudora solidaria y constituye la hipoteca sobre el inmueble; su representante legal firma el pagaré.'], ['Es de posesión, sin escritura', 'No se puede hipotecar. Trabajamos con otra propiedad en garantía mientras legalizas el lote.']];
  P.push(`<div class="pg">${hdr('¿El lote no está a tu nombre?', 'Igual podemos trabajar contigo')}
<div class="body" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-content:start">${lt.map(([a, b]) => `<div class="card" style="padding:11px 15px"><h3 style="font-size:14.5px;margin-bottom:4px;text-transform:none;letter-spacing:0">${a}</h3><p style="font-size:13.5px;line-height:1.38">${b}</p></div>`).join('')}</div>
<p class="note" style="position:absolute;left:40px;right:40px;bottom:84px">En todos los casos hacemos <b>estudio de títulos</b> del inmueble que queda en garantía. Lo importante es que la garantía esté a nombre de quien firma y cubra lo financiado.</p>${foot(FR)}</div>`);

  // 15d. Tipos de garantía
  const gt = [['Hipoteca abierta de 1.er grado sobre el lote donde construimos', '⭐ La más recomendada', 'La casa que construimos también queda dentro de la hipoteca'], ['Hipoteca de 1.er grado sobre otra propiedad', 'Alternativa', 'Tuya o de un familiar; avalúo igual o mayor a lo financiado'], ['Hipoteca de 2.º grado', 'Si la propiedad ya tiene una hipoteca', 'Avalúo menos la deuda anterior ≥ 130 % de lo financiado'], ['Hipoteca de 3.er grado', 'Solo como garantía adicional', 'Nunca como única garantía'], ['Varias propiedades sumadas', 'Si una sola no alcanza', 'La suma de avalúos cubre lo financiado'], ['Codeudor o fiador solidario', 'Complemento', 'Con propiedades demostrables'], ['Prenda sobre vehículo o CDT', 'Complemento', 'Garantía mobiliaria registrada']];
  P.push(`<div class="pg">${hdr('Tipos de garantía', 'Hipoteca de primer, segundo y tercer grado')}
<div class="body"><table style="font-size:13.5px"><tr><th>Garantía</th><th style="text-align:left">Cuándo se usa</th><th style="text-align:left">Condición</th></tr>${gt.map(([a, b, c]) => `<tr><td><b>${a}</b></td><td style="text-align:left">${b}</td><td style="text-align:left">${c}</td></tr>`).join('')}</table>
<p class="note">Siempre, además de la garantía: pagaré con carta de instrucciones, seguro de vida del deudor y seguro de incendio y terremoto de la casa a favor de la constructora. Los avalúos y el estudio de títulos los hace un perito y abogado escogidos por la constructora.</p></div>${foot(FR)}</div>`);

  // 15e. Así quedamos protegidos los dos
  P.push(`<div class="pg">${hdr('Cómo se firma la negociación', 'Así quedamos protegidos los dos')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;align-content:start">
${col('Documentos que se firman', ['Contrato de obra y financiación, con planos, especificaciones y cronograma', 'Escritura de hipoteca, firmada y registrada antes de iniciar la obra', 'Pagaré con carta de instrucciones', 'Actas de avance de obra firmadas por las dos partes', 'Acta de entrega de la casa'], 13)}
${col('Tu protección como cliente', ['Pólizas de anticipo, cumplimiento y estabilidad de la obra', 'Pagas solo por avance real de obra', 'Cámaras y reporte semanal', 'Precio fijo en el contrato', 'Al terminar de pagar, cancelamos la hipoteca y el inmueble queda libre'], 13)}
<div class="card dk" style="padding:12px 16px"><h3 style="margin-bottom:4px">Protección de la financiación</h3>${ul(['Hipoteca constituida antes de empezar', 'Seguros de vida y de la casa a favor de la constructora', 'Si no se paga un pago del aporte, la obra se suspende hasta ponerse al día', 'Cláusula aceleratoria: con 3 cuotas vencidas se puede cobrar todo el saldo', 'Intereses de mora a la tasa máxima legal y reporte en centrales de riesgo'], 13)}</div>
</div><p class="note" style="position:absolute;left:40px;right:40px;bottom:84px">Las condiciones definitivas quedan en el contrato, revisado por los abogados de las dos partes.</p>${foot(FR)}</div>`);

  // 16. Cómo se contrata
  const pasos = [['Cita virtual', 'Revisamos tu proyecto y tus dudas. Agenda en infoconstrupiscinas-tech.github.io/casaoasis/agenda.html'], ['Estudio de tu caso', 'Revisamos los documentos del lote o de la garantía.'], ['Avalúo', 'De la propiedad que das en garantía (tu lote u otra).'], ['Firma del contrato', 'Contrato de obra con pólizas, pagaré, hipoteca y seguros.'], ['Diseño definitivo', 'Con nuestro arquitecto, a tu gusto: planos, suelos y topografía.'], ['Licencia', 'Radicamos y gestionamos la licencia de construcción.'], ['Obra', 'Pagas tu aporte en 3, 4 o 5 meses. Mientras construimos no pagas cuotas del crédito.'], ['Entrega', 'Recibes tu casa a satisfacción y empieza tu cuota fija.']];
  P.push(`<div class="pg">${hdr('Cómo se contrata', '8 pasos para tener tu casa')}
<div class="body" style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-content:start">${pasos.map(([a, b], i) => `<div class="card" style="padding:10px 14px"><p style="font-family:Poppins;color:#c79a4b;font-size:22px;line-height:1;font-weight:700">${String(i + 1).padStart(2, '0')}</p><h3 style="margin:4px 0 3px;font-size:15px">${a}</h3><p style="font-size:14px;line-height:1.35">${b}</p></div>`).join('')}</div>${foot(FR)}</div>`);

  // 17. Garantías y documentos
  P.push(`<div class="pg">${hdr('Garantías y documentos', 'Respaldo para ti y para nosotros')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;align-content:start">
${col('Te respaldamos', ['Póliza de anticipo', 'Póliza de cumplimiento', 'Póliza de estabilidad de la obra', 'Contrato de obra firmado', 'Cámaras y seguimiento semanal'], 13.5)}
${col('Garantía de la financiación', ['Hipoteca sobre el lote, otro lote, otra casa o cualquier propiedad tuya', 'Puedes sumar varias propiedades: su avalúo debe cubrir lo financiado', 'Pagaré con carta de instrucciones', 'Seguro de vida del deudor', 'Seguro de la vivienda mientras haya saldo', 'Estar reportado no te impide financiar'], 13.5)}
${col('Documentos que necesitas', ['Certificado de tradición (máx. 30 días), sin embargos', 'Escritura del lote', 'Paz y salvo de predial', 'Uso del suelo y disponibilidad de servicios', 'Cédula de los propietarios'], 13.5)}
</div>${foot(FR)}</div>`);

  // 18. Preguntas frecuentes
  const qa = [['¿El diseño de las fotos es el definitivo?', `No. Las imágenes son una idea. El diseño final lo hacemos contigo y nuestro arquitecto después de firmar, dentro de los ${AREA} m².`], ['¿Puedo cambiar la distribución?', 'Sí. Todos los diseños son a tu gusto, siempre que no se pasen del área cotizada.'], ['¿Cuándo empiezo a pagar?', 'Tu aporte del 50 %, en 3, 4 o 5 pagos mensuales desde la firma. La cuota del crédito empieza cuando te entregamos la casa; mientras construimos pagas $0.'], ['¿Puedo pagar antes?', 'Sí. Abonos a capital o pago total en cualquier momento, sin multa.'], ['¿Cómo veo el avance de mi obra?', 'Con cámaras en la obra y un reporte semana a semana.'], ['¿Qué pasa si mi lote no alcanza?', 'Puedes dar en garantía otra propiedad tuya (casa, apartamento, local o finca) cuyo avalúo cubra lo financiado.'], ['¿Quién hace los acabados en madera?', 'Nuestro propio taller: cocina, clósets y vestier en madera RH.'], ['¿Qué no incluye el precio?', (SOLO ? 'Piscina, jacuzzi, zona BBQ, pérgola ni andenes. Tampoco el' : 'El') + ' lote, impuestos y expensas de licencia, conexión de servicios públicos, muebles, decoración y cortinas.']];
  P.push(`<div class="pg">${hdr('Preguntas frecuentes', 'Lo que más nos preguntan')}
<div class="body" style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;align-content:start">${qa.map(([q, a]) => `<div class="card" style="padding:10px 14px"><h3 style="font-size:14.5px;margin-bottom:3px;text-transform:none;letter-spacing:0">${q}</h3><p style="font-size:13.5px;line-height:1.35">${a}</p></div>`).join('')}</div>${foot(FR)}</div>`);

  // 19. Aceptación
  P.push(`<div class="pg">${hdr('Aceptación de la cotización', NUM)}
<div class="body" style="display:grid;grid-template-columns:1.1fr 1fr;gap:26px">
<div><table class="plain" style="font-size:15px">
<tr><td style="color:#45506c;width:190px">Cliente</td><td><b>${CLI}</b></td></tr>
<tr><td style="color:#45506c">Celular</td><td>${CEL}</td></tr>
${LUGAR ? `<tr><td style="color:#45506c">Lote en</td><td>${LUGAR}</td></tr>` : ''}
<tr><td style="color:#45506c">Proyecto</td><td>Casa ${NIVEL} de ${CASA} m²${SOLO ? ', solamente la casa, sin zonas húmedas' : ` + ${ZH} m² de zonas húmedas (${AREA} m² en total)`}</td></tr>
<tr><td style="color:#45506c">Valor del proyecto</td><td><b>${cop(V)}</b></td></tr>
<tr><td style="color:#45506c">De contado (−10 %)</td><td>${cop(CT)}</td></tr>
<tr><td style="color:#45506c">Tu aporte (50 %)</td><td>${cop(AP)} · en 3, 4 o 5 pagos mensuales</td></tr>
<tr><td style="color:#45506c">Financiado (50 %)</td><td>${cop(fi)} · ${N} cuotas de ${cop(cq(fi, N))}</td></tr>
<tr><td style="color:#45506c">Garantía</td><td>${cop(fi)} · hipoteca</td></tr>
<tr><td style="color:#45506c">Tiempo de entrega</td><td>${MO} meses aprox. (${OBRA_TXT})</td></tr>
<tr><td style="color:#45506c">Validez</td><td>30 días desde el ${FECHA}</td></tr></table>
<p style="margin-top:14px;font-size:14px">Opción escogida: ☐ Contado &nbsp;☐ Financiado 50 % a 5 años &nbsp;☐ a 10 años<br>Aporte en: ☐ 3 meses &nbsp;☐ 4 meses &nbsp;☐ 5 meses</p></div>
<div style="display:flex;flex-direction:column;justify-content:flex-end;gap:46px;padding-bottom:20px">
<div style="border-top:1.5px solid #0e1a36;padding-top:6px;font-size:13.5px"><b>${CLI}</b><br>Cliente · C.C. ________________</div>
<div style="border-top:1.5px solid #0e1a36;padding-top:6px;font-size:13.5px"><b>Ing. Diego Alexander Parra Castañeda</b><br>Diseño Constructora Importaciones SAS · NIT 900.922.710-2<br>Av. Carrera 45 # 108A-50, piso 6, Edificio Bosch, Bogotá<br>WhatsApp 300 399 4556 · info@tucasadelujo.com</div></div>
</div>${foot(FR)}</div>`);

  // Casa de 100 m²: se financia el 50 % de la casa (sin zonas húmedas) y solo a 5 años
  if (E100) {
    const RP = SOLO ? [['Financiado al 50 % a 5 o 10 años', 'Financiado al 50 % a 5 años'], ['Financiado 50 % a 5 años &nbsp;☐ a 10 años', 'Financiado 50 % a 5 años'], ['a 5 o 10 años', 'a 5 años'], ['<p>5 o 10 años<span>', '<p>5 años<span>']] : [['Tu financiación al 50 %', 'Tu financiación a 5 años'], ['Tu aporte (50 %), sin intereses', 'Tu aporte, sin intereses'], ['Te financiamos (50 %)', 'Te financiamos (50 % de la casa, sin zonas húmedas)'], ['Financiando el 50 % ·', 'Financiando el 50 % de la casa ·'], ['aporte del 50 %', 'aporte'], ['pagas tu 50 %', 'pagas tu aporte'], ['<b>50 % financiado</b>', '<b>Valor financiado</b>'], ['Financiado al 50 % a 5 o 10 años', 'Financiado a 5 años'], ['Financiado 50 % a 5 años &nbsp;☐ a 10 años', 'Financiado a 5 años'], ['a 5 o 10 años', 'a 5 años'], ['Tu aporte (50 %)', 'Tu aporte'], ['Financiado (50 %)', 'Financiado'], ['<p>5 o 10 años<span>', '<p>5 años<span>'], ['<span>el 50 %</span>', '<span>50 % de la casa</span>']];
    P.forEach((h, i) => { RP.forEach(([a, b]) => { h = h.split(a).join(b); }); P[i] = h; });
  }

  // ===== Render: iframe aislado + html2canvas + jsPDF =====
  const ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#0e1a36;color:#fff;font:600 14px system-ui,sans-serif;text-align:center;padding:12px 14px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.25);pointer-events:none';
  ov.style.display = 'none';
  ov.innerHTML = '<div id="cotmsg">📲 Enviando tu cotización a tu WhatsApp…</div>';
  document.body.appendChild(ov);
  const msg = t => { const e = ov.querySelector('#cotmsg'); if (e) e.textContent = t; };
  const fr = document.createElement('iframe');
  fr.style.cssText = 'position:fixed;left:-20000px;top:0;width:1152px;height:648px;border:0';
  document.body.appendChild(fr);
  try {
    const H2C = window.H2C_URL || 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
    const base = location.href.replace(/[^/]*$/, '');
    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><base href="${base}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;700&display=swap">
<style>${CSS}</style><script src="${H2C}"><\/script></head><body>${P.join('')}</body></html>`;
    await new Promise((ok, ko) => { fr.onload = ok; fr.onerror = ko; fr.srcdoc = html; setTimeout(ok, 15000); });
    const w = fr.contentWindow, d = fr.contentDocument;
    for (let i = 0; i < 50 && !w.html2canvas; i++) await new Promise(r => setTimeout(r, 200));
    if (!w.html2canvas) throw new Error('html2canvas');
    try { await Promise.race([d.fonts.ready, new Promise(r => setTimeout(r, 4000))]); } catch (e) { }
    await Promise.all([...d.images].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 8000); })));
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'l', unit: 'px', format: [1152, 648], hotfixes: ['px_scaling'], compress: true });
    const pgs = [...d.querySelectorAll('.pg')];
    let POR = '';
    for (let i = 0; i < pgs.length; i++) {
      msg(`📲 Enviando tu cotización a tu WhatsApp… ${Math.round((i + 1) / pgs.length * 100)} %`);
      const cv = await w.html2canvas(pgs[i], { scale: 1.25, useCORS: true, backgroundColor: '#ffffff', logging: false, width: 1152, height: 648, windowWidth: 1152, windowHeight: 648, scrollX: 0, scrollY: 0 });
      if (i) doc.addPage([1152, 648], 'l');
      const jp = cv.toDataURL('image/jpeg', i ? .85 : .9); if (!i) POR = jp;
      doc.addImage(jp, 'JPEG', 0, 0, 1152, 648, undefined, 'FAST');
      cv.width = cv.height = 0;
    }
    const fn = 'Cotizacion ' + NUM + ' - ' + (CLI || 'cliente').replace(/[^\wÁÉÍÓÚáéíóúÑñ ]/g, '').trim() + '.pdf';
    return { doc, fn, num: NUM, area: AREA, val: V, fp: PCT, por: POR };
  } finally { fr.remove(); ov.remove(); }
};
