/* Genera la cotización de una casa (1 o 2 pisos) con el mismo formato del simulador.
   Uso, desde la carpeta del repositorio:
     npm i --prefix /tmp/cot playwright-core jspdf@2.5.1 html2canvas@1.4.1
     NODE_PATH=/tmp/cot/node_modules node herramientas/cotizar.js datos.json salida.pdf
   datos.json: {"num":"COT-2026-035","nombre":"...","tel":"3001234567","mun":"Rionegro","dep":"Antioquia",
                "pisos":2,"casa":150,"anios":10,"solo":false,"valor":null,"zonas":null}
   "solo": true = solamente la casa, sin zonas húmedas ($3.250.000 por m²; ese precio por m² no se le muestra al cliente).
   "valor" y "zonas" en null = precios y zonas húmedas del portafolio. */
const { chromium } = require('playwright-core'), fs = require('fs'), http = require('http'), path = require('path');
const d = JSON.parse(fs.readFileSync(process.argv[2])), OUT = process.argv[3], ROOT = path.join(__dirname, '..');
const casa = d.casa;
if (!d.valor && !(casa === 100 || casa >= 150)) throw new Error('El portafolio tiene la casa de 100 m² y de 150 m² en adelante. Para otra medida, dé "valor".');
const valor = d.valor || (d.solo ? casa * 3250000 : casa === 100 ? 550e6 : 685e6 + (casa - 150) * 3250000), zh = d.solo ? 0 : d.zonas || (casa >= 250 ? 120 : 100);
const mod = n => path.join(path.dirname(require.resolve(n + '/package.json')), 'dist');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; const p = u === '/h2c.js' ? mod('html2canvas') + '/html2canvas.min.js' : u === '/pdf.js' ? mod('jspdf') + '/jspdf.umd.min.js' : path.join(ROOT, u);
  if (u === '/') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<meta charset=utf-8><script src=/pdf.js></script><script>window.H2C_URL="/h2c.js"</script><script src=/cotcasa2.js></script>'); }
  fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(p)] || '' }); r.end(b); }); }).listen(0, async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage(); const base = 'http://localhost:' + srv.address().port + '/';
  await p.route('**/*', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
  await p.goto(base);
  const pdf = await p.evaluate(async ({ d, valor, zh }) => {
    const st = { nombre: d.nombre, tel: d.tel || '', mun: d.mun || '', dep: d.dep || '', tipo: d.pisos === 2 ? 'c2' : 'c1', n: d.anios === 5 ? 60 : 120 };
    const pf = v => d.casa === 100 && !d.solo ? 162500000 / v : .5, cop = n => '$' + Math.round(n).toLocaleString('es-CO');
    const r = await window.cotCasa({ st, model: () => [d.casa, valor, '', zh], cop, pf }, { cotNum: () => d.num });
    return r.doc.output('datauristring').split(',')[1];
  }, { d, valor, zh });
  fs.writeFileSync(OUT, Buffer.from(pdf, 'base64')); console.log('Listo:', OUT, d.solo ? 'SOLO CASA' : '', 'valor', valor, 'zonas húmedas', zh); await b.close(); srv.close();
});
