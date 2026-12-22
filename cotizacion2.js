/* Píxel de Meta - Simulador Oasis */
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
try{fbq('init','1426426882650486');fbq('track','PageView');}catch(e){}
window.initCot=function(S){const {st,model,plan,cop,M2,OB,yrs,pf,save}=S;
/* ===== Cotización PDF ===== */
const IMG={};
const loadImg=(k,u)=>fetch(u).then(r=>r.blob()).then(b=>new Promise(ok=>{const f=new FileReader();f.onload=()=>{const i=new Image();i.onload=()=>{IMG[k]={d:f.result,w:i.width,h:i.height};ok()};i.src=f.result};f.readAsDataURL(b)})).catch(()=>{});
const IMGS=Promise.all([['c1','casa1piso.jpg'],['c2','casa.jpg'],['e','edificio.jpg'],['logo','logo-icon.png'],['pis','piscina.jpg']].map(a=>loadImg(a[0],a[1])));
const letras=n=>{n=Math.round(n);const U=['','UN','DOS','TRES','CUATRO','CINCO','SEIS','SIETE','OCHO','NUEVE','DIEZ','ONCE','DOCE','TRECE','CATORCE','QUINCE','DIECISÉIS','DIECISIETE','DIECIOCHO','DIECINUEVE','VEINTE','VEINTIÚN','VEINTIDÓS','VEINTITRÉS','VEINTICUATRO','VEINTICINCO','VEINTISÉIS','VEINTISIETE','VEINTIOCHO','VEINTINUEVE'],DD=['','','','TREINTA','CUARENTA','CINCUENTA','SESENTA','SETENTA','OCHENTA','NOVENTA'],C=['','CIENTO','DOSCIENTOS','TRESCIENTOS','CUATROCIENTOS','QUINIENTOS','SEISCIENTOS','SETECIENTOS','OCHOCIENTOS','NOVECIENTOS'];
 const t=x=>{if(!x)return'';if(x===100)return'CIEN';const c=Math.floor(x/100),r=x%100;let s=C[c];if(r)s+=(s?' ':'')+(r<30?U[r]:DD[Math.floor(r/10)]+(r%10?' Y '+U[r%10]:''));return s};
 const mil=x=>{const m=Math.floor(x/1000),r=x%1000;return(m?(m===1?'MIL':t(m)+' MIL'):'')+(r?(m?' ':'')+t(r):'')};
 const mm=Math.floor(n/1e6),r=n%1e6;let s='';if(mm)s=mm===1?'UN MILLÓN':mil(mm)+' MILLONES';if(r)s+=(s?' ':'')+mil(r);else if(mm)s+=' DE';return(s||'CERO')+' PESOS M/CTE'};
const cotNum=()=>{if(!st.cot){const d=new Date();st.cot='COT-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+String(Math.floor(Math.random()*9000)+1000);save()}return st.cot};
const isE=()=>st.tipo==='e',solo=()=>!isE()&&!model()[3];
const tipoLargo=()=>isE()?'Edificio de locales y apartamentos':(st.tipo==='c2'?'Casa de dos pisos':'Casa de un piso')+(solo()?', solamente la casa (sin zonas húmedas)':' con piscina, jacuzzi y BBQ');

/* Adelanta la cotización apenas los datos están completos; si algo cambia, se arma otra vez */
let pre=null;
const clave=()=>JSON.stringify([st.nombre,st.tel,st.dep,st.mun,st.tipo,st.zona,st.mi,st.n]);
const armar=()=>{const k=clave();if(!pre||pre.k!==k){const p=window.cotCasa(S,{cotNum,tipoLargo});p.catch(()=>{if(pre&&pre.p===p)pre=null});pre={k,p}}return pre.p};
window.cotAdelanta=()=>{try{if(!isE()&&window.cotCasa)armar()}catch(e){}};
async function cotPDF(){
  if(!isE()&&window.cotCasa){const r=await armar();return fin(r.doc,r.fn,r.num,r.area,r.val,r.fp,r.por)}
  await IMGS;
  const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});
  const NV=[14,26,54],GD=[199,154,75],GR=[95,104,122],LT=[246,242,232];
  const m=model(),area=m[0],val=m[1],p=plan(val,st.n),fp=Math.round(pf(val)*100),ap=100-fp;
  const num=cotNum(),hoy=new Date(),fecha=hoy.toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric'});
  const vence=new Date(hoy.getTime()+30*864e5).toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric'});
  const L=18,R=192,CW=174;let y=0,pg=1;
  const T=(s,x,yy,o)=>doc.text(Array.isArray(s)?s:String(s),x,yy,o||{});
  const font=(sz,st2,c)=>{doc.setFont('helvetica',st2||'normal');doc.setFontSize(sz);doc.setTextColor(...(c||[30,34,44]))};
  const foot=()=>{doc.setDrawColor(...GD);doc.setLineWidth(.3);doc.line(L,284,R,284);font(7.5,'normal',GR);T('Diseño Constructora Importaciones SAS · NIT 900.922.710-2 · Av. Cra. 45 # 108A-50, piso 6, Bogotá · WhatsApp 300 399 4556',105,289,{align:'center'});T('Pág. '+pg,R,289,{align:'right'})};
  const head=t=>{doc.setFillColor(...NV);doc.rect(0,0,210,24,'F');if(IMG.logo)doc.addImage(IMG.logo.d,'PNG',L,5,14,14);font(13,'bold',[255,255,255]);T(t,L+18,12);font(8,'normal',[214,190,140]);T('Cotización '+num+' · '+fecha,L+18,18);font(8,'bold',GD);T('PORTAFOLIO 2027',R,12,{align:'right'});y=36};
  const newPage=t=>{foot();doc.addPage();pg++;head(t)};
  const h2=t=>{font(12.5,'bold',NV);T(t,L,y);doc.setDrawColor(...GD);doc.setLineWidth(.8);doc.line(L,y+2,L+22,y+2);y+=9};
  const para=(t,sz)=>{font(sz||9.5,'normal',[45,50,62]);const ls=doc.splitTextToSize(t,CW);T(ls,L,y);y+=ls.length*(sz||9.5)*.42+2.5};
  const bul=(arr,sz)=>{arr.forEach(t=>{font(sz||9.3,'normal',[45,50,62]);const ls=doc.splitTextToSize(t,CW-6);doc.setFillColor(...GD);doc.circle(L+1.4,y-1.2,.9,'F');T(ls,L+5,y);y+=ls.length*(sz||9.3)*.42+1.6});y+=1.5};
  const rows=(arr,opt)=>{arr.forEach((r,i)=>{const h=7.4;if(r[2]==='hl'){doc.setFillColor(...NV);doc.rect(L,y-5,CW,h,'F');font(9.5,'bold',[255,255,255])}else{if(i%2===0){doc.setFillColor(...LT);doc.rect(L,y-5,CW,h,'F')}font(9.3,r[2]==='b'?'bold':'normal',[40,44,56])}T(r[0],L+3,y);if(r[2]!=='hl')font(9.3,'bold',NV);T(r[1],R-3,y,{align:'right'});y+=h});y+=3};

  /* 1. Portada */
  doc.setFillColor(...NV);doc.rect(0,0,210,297,'F');
  const im=IMG[st.tipo]||IMG.c1;if(im){const h=210*im.h/im.w;doc.addImage(im.d,'JPEG',0,0,210,h)}
  doc.setFillColor(...NV);doc.rect(0,150,210,147,'F');doc.setFillColor(...GD);doc.rect(0,150,210,1.6,'F');
  if(IMG.logo)doc.addImage(IMG.logo.d,'PNG',L,162,18,18);
  font(9,'bold',GD);T('DISEÑO CONSTRUCTORA IMPORTACIONES SAS',L+22,169);font(8,'normal',[200,205,215]);T('Construimos y financiamos tu proyecto en tu lote',L+22,175);
  font(30,'bold',[255,255,255]);T('Cotización',L,198);font(15,'normal',[241,217,163]);T(isE()?'Edificio de '+area.toLocaleString('es-CO')+' m2':(st.tipo==='c2'?'Casa de dos pisos':'Casa de un piso')+' de '+area+' m2',L,208);
  font(10,'normal',[220,224,232]);
  [['Preparada para',st.nombre],['Ubicación del lote',st.mun+', '+st.dep],['Cotización N°',num],['Fecha',fecha],['Válida hasta',vence]].forEach((r,i)=>{font(8,'normal',[170,178,195]);T(r[0].toUpperCase(),L,224+i*11);font(11,'bold',[255,255,255]);T(r[1],L+48,224+i*11)});
  font(8,'normal',[170,178,195]);T('NIT 900.922.710-2 · Bogotá, Colombia · WhatsApp 300 399 4556',105,287,{align:'center'});

  /* 2. Proyecto */
  doc.addPage();pg++;head('Tu proyecto');
  font(11,'normal',[45,50,62]);T('Estimado(a) '+st.nombre+':',L,y);y+=7;
  para('Gracias por tu interés. Esta es la cotización detallada de tu proyecto en '+st.mun+', '+st.dep+'. Nosotros diseñamos, construimos y financiamos la obra en tu lote, con una sola empresa responsable de principio a fin.');
  y+=2;h2('Datos del cliente');
  rows([['Nombre',st.nombre],['Celular / WhatsApp','+57 '+st.tel],['Ubicación del lote',st.mun+', '+st.dep],['Estado del lote',st.lote||'-'],['Tamaño del lote',st.area?st.area+' m2':'Por confirmar']]);
  h2('Descripción del proyecto');
  rows([['Tipo de proyecto',tipoLargo()],[isE()?'Área total construida (todos los pisos)':'Área de la casa',area.toLocaleString('es-CO')+' m2'],...(isE()||solo()?[]:[['Zonas húmedas',m[3]+' m2'],['Total construido',(area+m[3])+' m2']]),['Tiempo de obra',isE()?'Según diseño y número de pisos':OB],['VALOR TOTAL DEL PROYECTO',cop(val),'hl']]);
  doc.setFillColor(...LT);doc.setDrawColor(...GD);doc.roundedRect(L,y-4,CW,13,2,2,'FD');font(8,'bold',GD);T('VALOR EN LETRAS',L+3,y+.5);font(8.6,'bold',NV);T(doc.splitTextToSize(letras(val),CW-6),L+3,y+5);y+=16;
  h2('Qué incluye');
  bul(isE()?['Diseño arquitectónico a la medida, planos, estudio de suelos, cálculo estructural y licencia de construcción.','Estructura sismorresistente, redes eléctricas, hidrosanitarias y de gas.','Locales comerciales y apartamentos con buenos acabados: pisos, baños completos, cocinas y carpintería.','Ascensor, escaleras, fachada y zonas comunes.','Dirección de obra, interventoría y entrega llave en mano.']
   :['Diseño arquitectónico al gusto del cliente, planos, estudio de suelos, cálculo estructural y licencia.','Casa completa'+(st.tipo==='c2'?' en dos pisos':' en un piso')+' con acabados de lujo, domótica y paneles solares.','Cocina con electrodomésticos y baños completos.',...(solo()?[]:['Piscina con iluminación, jacuzzi, zona BBQ de 15 m2 y pérgola para 2 carros.']),'Portón principal, '+(solo()?'':'andenes, ')+'buena iluminación exterior y entrega llave en mano.']);
  font(8.3,'italic',GR);T(doc.splitTextToSize('No incluye: el valor del lote, impuestos y servicios públicos del predio, ni mobiliario suelto. '+(isE()?'El edificio no incluye piscina, BBQ, paneles solares ni domótica.':solo()?'Tampoco incluye piscina, jacuzzi, zona BBQ, pérgola ni andenes perimetrales.':''),CW),L,y);

  /* 3. Financiación */
  newPage('Así financias tu proyecto');
  const bx=(x,w,lab,v,dark)=>{doc.setFillColor(...(dark?NV:LT));doc.roundedRect(x,y,w,22,2.5,2.5,'F');font(7.6,'bold',dark?GD:GR);T(lab,x+4,y+7);font(13,'bold',dark?[255,255,255]:NV);T(v,x+4,y+16)};
  const w3=(CW-8)/3;bx(L,w3,'VALOR DEL PROYECTO',cop(val));bx(L+w3+4,w3,'TU APORTE ('+ap+' %)',cop(p.ap));bx(L+2*(w3+4),w3,'FINANCIAMOS ('+fp+' %)',cop(p.fin),1);y+=31;
  h2('1. Tu aporte del 50 %, sin intereses');
  para('Tu aporte no tiene intereses. Lo pagas en 3, 4 o 5 pagos mensuales iguales desde la firma del contrato (tú escoges).');
  rows([['En 3 meses: 3 pagos de',cop(p.ap/3)],['En 4 meses: 4 pagos de',cop(p.ap/4)],['En 5 meses: 5 pagos de',cop(p.ap/5)],['Total de tu aporte',cop(p.ap),'b']]);
  h2('2. Mientras construimos: $0 al mes');
  para('Durante la obra no pagas cuotas ni intereses sobre lo que financiamos. El crédito empieza cuando te entregamos las llaves.');
  h2('3. Desde la entrega: cuota fija a 5 o 10 años al 0,10 % mensual');
  const tY=y;doc.setFillColor(...NV);doc.rect(L,y-5,CW,8,'F');font(8.5,'bold',[255,255,255]);['Plazo','Cuotas','Cuota mensual','Total a pagar','Intereses'].forEach((h,i)=>T(h,L+3+i*34.8,y));y+=8;
  [60,120].forEach((n,i)=>{const q=plan(val,n),sel=n===st.n;if(sel){doc.setFillColor(255,244,216);doc.rect(L,y-5,CW,8,'F')}else if(i%2===0){doc.setFillColor(...LT);doc.rect(L,y-5,CW,8,'F')}font(9,sel?'bold':'normal',NV);[yrs(n)+(sel?'  (elegido)':''),String(n),cop(q.c),cop(q.c*n),cop(q.c*n-q.fin)].forEach((v,k)=>T(v,L+3+k*34.8,y));y+=8});
  y+=3;font(8.3,'normal',GR);T(doc.splitTextToSize('Tasa de 0,10 % mensual (aprox. 1,21 % efectivo anual), 60 o 120 cuotas fijas de capital más interés. Financiamos el 50 % del valor del proyecto. Valores sujetos al estudio del cliente.',CW),L,y);y+=12;
  doc.setFillColor(...NV);doc.roundedRect(L,y,CW,20,2.5,2.5,'F');font(8,'bold',GD);T('TU PLAN ELEGIDO',L+5,y+7);font(15,'bold',[255,255,255]);T(p.n+' cuotas de '+cop(p.c),L+5,y+15.5);font(8.5,'normal',[214,190,140]);T('desde la entrega · '+yrs(p.n),R-5,y+15.5,{align:'right'});y+=28;
  if(!isE()){font(9,'normal',[45,50,62]);T('¿Prefieres pagar de contado? Tienes 10 % de descuento: '+cop(val*.9)+'.',L,y);y+=6}

  /* 4. Cronograma y cómo contratar */
  newPage('Cronograma y cómo contratar');
  h2('Cronograma estimado de obra');
  const ph=isE()?[['Diseño, planos y licencia',0,3],['Cimentación y sótano',3,6],['Estructura por pisos',5,13],['Mampostería y redes',9,15],['Ascensor y zonas comunes',13,17],['Acabados',14,19],['Entrega',19,20]]
   :[['Diseño, planos y licencia',0,3],['Preliminares y cimentación',3,5],['Estructura'+(st.tipo==='c2'?' (2 pisos)':''),4,8],['Mampostería y redes',7,10],['Cubierta',9,11],['Acabados y domótica',10,14],...(solo()?[]:[['Piscina, jacuzzi y BBQ',11,14]]),['Entrega de llaves',14,16]];
  const months=isE()?20:16,gx=L+52,gw=CW-52,mw=gw/months;
  font(7,'bold',GR);for(let k=0;k<months;k++)T('M'+(k+1),gx+k*mw+mw/2,y,{align:'center'});y+=3;
  ph.forEach((r,i)=>{if(i%2===0){doc.setFillColor(...LT);doc.rect(L,y,CW,7,'F')}font(8.6,'normal',[40,44,56]);T(r[0],L+2,y+4.8);doc.setFillColor(...(i===ph.length-1?NV:GD));doc.roundedRect(gx+r[1]*mw,y+1.6,(r[2]-r[1])*mw,3.8,1,1,'F');y+=7});
  y+=3;font(8,'italic',GR);T(doc.splitTextToSize('Tiempos estimados. El cronograma definitivo se entrega con el diseño aprobado y la licencia. '+(isE()?'En edificios el tiempo depende del número de pisos.':'En el contrato el plazo de entrega es de '+OB+'.'),CW),L,y);y+=12;
  h2('Cómo contratar, paso a paso');
  [['Estudio del proyecto','Revisamos tu lote y la garantía. Nos envías el certificado de tradición (no mayor a 30 días).'],['Diseño a tu gusto','Ajustamos el diseño arquitectónico y te entregamos la propuesta final con planos.'],['Firma y garantía','Firmas el contrato, empiezas los pagos de tu aporte y se constituye la hipoteca.'],['Licencia y obra','Tramitamos la licencia y construimos. Te enviamos el avance de la obra.'],['Entrega','Recibes las llaves y empiezas a pagar tus cuotas fijas.']].forEach((s,i)=>{doc.setFillColor(...GD);doc.circle(L+4,y-1.3,3.6,'F');font(9,'bold',NV);T(String(i+1),L+4,y,{align:'center'});font(9.5,'bold',NV);T(s[0],L+11,y);font(8.8,'normal',[45,50,62]);const ls=doc.splitTextToSize(s[1],CW-11);T(ls,L+11,y+4.6);y+=6+ls.length*3.8});
  y+=2;h2('Garantías y seguridad');
  bul(['Hipoteca sobre el lote o sobre otra propiedad del cliente cuyo avalúo cubra el monto financiado.','Pólizas de buen manejo del anticipo y de cumplimiento, con aseguradoras reconocidas.','Contrato de obra con cronograma, especificaciones y entrega llave en mano.']);

  /* 5. Condiciones y aceptación */
  newPage('Condiciones y aceptación');
  h2('Condiciones de la cotización');
  bul(['Valores en pesos colombianos. No incluyen el valor del lote.',...(isE()?['Área total construida del edificio: '+area.toLocaleString('es-CO')+' m2, sumando todos los pisos.']:['Casa de '+area+' m2'+(solo()?', sin zonas húmedas.':' más '+m[3]+' m2 de zonas húmedas.')]),'Financiación del 50 % del valor, a 5 o 10 años, con tasa del 0,10 % mensual. Tu aporte del 50 % va en 3, 4 o 5 pagos mensuales. Sujeta a la constitución de la garantía.','Mientras se construye no se pagan cuotas ni intereses. Las cuotas inician con la entrega.','Cotización válida por 30 días, hasta el '+vence+'. La propuesta definitiva se confirma después del estudio del lote y del diseño.']);
  h2('Tu asesor');
  rows([['Ingeniero a cargo','Ing. Diego Parra'],['WhatsApp','+57 300 399 4556'],['Oficina','Av. Cra. 45 # 108A-50, piso 6, Edificio Bosch, Bogotá'],['Portafolio','infoconstrupiscinas-tech.github.io/casaoasis']]);
  y+=6;h2('Aceptación');
  para('Con la firma de este documento el cliente manifiesta su interés en iniciar el estudio de su proyecto. No constituye contrato de obra.',8.8);
  y+=20;doc.setDrawColor(...NV);doc.setLineWidth(.3);doc.line(L,y,L+70,y);doc.line(R-70,y,R,y);font(8.5,'bold',NV);T(st.nombre,L,y+5);T('Diseño Constructora Importaciones SAS',R-70,y+5);font(8,'normal',GR);T('El cliente',L,y+9.5);T('NIT 900.922.710-2',R-70,y+9.5);
  foot();
  const fn='Cotizacion '+num+' - '+(st.nombre||'cliente').replace(/[^\wÁÉÍÓÚáéíóúÑñ ]/g,'').trim()+'.pdf';
  return fin(doc,fn,num,area,val,fp);
}
function fin(doc,fn,num,area,val,fp,por){
  try{if(window.fbq&&st.fbLead!==num){st.fbLead=num;fbq('track','Lead',{content_name:'Cotizacion simulador',content_category:String(area||'')});}}catch(e){}
  if(window.WA_URL&&st.waCot!==num){try{const b64=doc.output('datauristring').split(',')[1];
   const res=[tipoLargo(),isE()?'Área: '+area+' m2':solo()?'Casa: '+model()[0]+' m2, SOLAMENTE LA CASA (sin zonas húmedas)':'Casa: '+model()[0]+' m2 + '+model()[3]+' m2 de zonas húmedas = '+(model()[0]+model()[3])+' m2 en total','Valor: '+cop(val),'Financiación: '+cop(plan(val,st.n).fin)+' a '+(plan(val,st.n).n/12)+' años','Lote: '+st.mun+', '+st.dep+' ('+(st.lote||'-')+')','¿Para cuándo construye?: '+(st.urgencia||'-')].join('\n');
   fetch(window.WA_URL,{method:'POST',keepalive:false,body:JSON.stringify({tel:st.tel,nombre:st.nombre,cot:num,file:fn,pdf:b64,portada:(por||'').split(',')[1]||'',resumen:res})}).then(r=>r.json()).then(j=>{if(j&&j.ok){st.waCot=num;save()}try{window.dispatchEvent(new CustomEvent('waenviado',{detail:{ok:!!(j&&j.ok)}}))}catch(e){}}).catch(()=>{try{window.dispatchEvent(new CustomEvent('waenviado',{detail:{ok:false}}))}catch(e){}});
  }catch(e){}}
  window._cot={doc,fn};try{window.dispatchEvent(new Event('cotlista'))}catch(e){}
  if(window._dlNow){try{doc.save(fn)}catch(e){}}
  return fn;
}

window.cotPDF=cotPDF;};
