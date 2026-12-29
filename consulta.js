(()=>{
const $=s=>document.querySelector(s), section=$('#diagnostico'), area=$('#dx-steps');
const options=[
 ['Registrar boletas y gastos','Lectura de documentos','Extrae fecha, comercio y monto de cada boleta. Envía a revisión los campos dudosos antes de exportar.',2,'Wastos'],
 ['Preparar pedidos y despachos','Preparación de envíos','Agrupa etiquetas por pedido y genera una hoja lista para imprimir. Revisa los duplicados antes del despacho.',3,'Etiquetas ML'],
 ['Responder solicitudes de precio','Cotizaciones desde un catálogo','Reúne productos, cantidades y datos de contacto en una sola solicitud. Deja el precio final sujeto a revisión.',1,'MedInsumos'],
 ['Coordinar equipos y entregas','Seguimiento de operaciones','Asigna un responsable y un plazo a cada tarea. Destaca retrasos y deja un historial para el cambio de turno.',4,'Cargok'],
 ['Actualizar mi carta o tienda','Catálogo web o tienda Shopify','Centraliza fotos, precios y disponibilidad para actualizar lo que ofreces sin volver a enviar archivos.',0,'PARDO Café']
];
const questions=['¿Qué tarea te gustaría simplificar?','¿Dónde manejas esa información?','¿Con qué frecuencia haces esta tarea?'];
const choices=[options.map(o=>o[0]),['WhatsApp o correo','Excel o Google Sheets','Otro sistema','Papel o archivos sueltos'],['Varias veces al día','Cada semana','De vez en cuando']];
const channels=['Empieza con un buzón o formulario que ordene los mensajes entrantes.','Usa tu planilla actual como punto de partida y valida los campos obligatorios.','Comprueba primero qué datos permite exportar o conectar tu sistema.','Pasa una pequeña muestra a un formulario digital con campos comunes.'];
const timing=['Prueba el flujo con un equipo durante un día y compara tiempos.','Agrupa el trabajo en una revisión semanal con un resumen automático.','Empieza con una plantilla reutilizable antes de invertir en una integración.'];
const a=[];let opener;
function button(label,fn,cls='dx-option'){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;return b}
function draw(focus=false){
 const n=a.length;area.replaceChildren();section.querySelectorAll('i').forEach((v,i)=>v.classList.toggle('on',i<=n));
 const tag=document.createElement('span');tag.className='dx-label';tag.textContent=n===3?'TU PUNTO DE PARTIDA':'PASO 0'+(n+1)+' / 03';
 const title=document.createElement('h3');title.tabIndex=-1;title.textContent=questions[n]||options[a[0]][1];area.append(tag,title);
 if(n<3)choices[n].forEach((x,i)=>area.append(button(x,()=>{a.push(i);draw(true)})));
 else{
  const o=options[a[0]],p=document.createElement('p');p.textContent=[o[2],channels[a[1]],timing[a[2]]].join(' ');
  area.append(p,button('Ver ejemplo · '+o[4]+' ↗',()=>document.querySelectorAll('.tour-cover')[o[3]].click()),button('Consultar sobre esta idea',e=>openChat(e.currentTarget),'dx-primary'));
 }
 if(n)area.append(button('← Volver',()=>{a.pop();draw(true)},'dx-back'));
 if(n===3)area.append(button('Reiniciar',()=>{a.length=0;draw(true)},'dx-back'));
 if(focus){title.focus({preventScroll:true});if(area.getBoundingClientRect().bottom>innerHeight||area.getBoundingClientRect().top<100)area.scrollIntoView({block:'start'})}
}
draw();
const dialog=document.createElement('dialog');dialog.id='dx-chat';dialog.setAttribute('aria-labelledby','chat-title');
dialog.innerHTML='<header><div><span class="dx-label">BRUPEK ASESORES</span><h2 id="chat-title">Cuéntame tu proyecto</h2></div><button type="button" aria-label="Cerrar consulta">×</button></header><div id="dx-log" role="log"></div><div id="dx-input"></div>';
document.body.append(dialog);
const log=$('#dx-log'),input=$('#dx-input'),address='brupekassores@gmail.com';
const prompts=['¿Qué necesitas resolver o mejorar?','¿Qué plazo tienes en mente?','¿Cómo te llamas?','¿A qué correo te puede responder Rodolfo?'];
const answers=[];let diagnosis='';
function bubble(text,mine=false){const p=document.createElement('p');p.className=mine?'dx-mine':'dx-bot';p.textContent=text;log.append(p)}
function openChat(el){
 opener=el;answers.length=0;diagnosis=a.length===3?a.map((x,i)=>choices[i][x]).join(' · '):'';
 if(el.closest('#skills'))diagnosis='WebForge · Sitio web administrable';
 dialog.showModal();renderChat();
}
function renderChat(previous=''){
 const n=answers.length;input.replaceChildren();log.replaceChildren();
 bubble('Soy el asistente automático de Brupek. Te haré cuatro preguntas para preparar tu consulta.');
 if(diagnosis)bubble('Tema de consulta: '+diagnosis);
 for(let i=0;i<n;i++){bubble(prompts[i]);bubble(answers[i],true)}
 const next=v=>{answers.push(v);renderChat()};
 if(n<4){
  bubble(prompts[n]);
  if(n===1){['Lo antes posible','Este mes','En 1 a 3 meses','Estoy explorando opciones'].forEach(x=>input.append(button(x,()=>next(x))))}
  else{
   const form=document.createElement('form'),field=document.createElement(n?'input':'textarea');
   field.required=true;field.maxLength=[900,0,80,180][n];field.minLength=n===0?8:2;
   field.setAttribute('aria-label',prompts[n]);field.placeholder=['Ej. Quiero ordenar las cotizaciones que llegan por correo.','','Tu nombre','nombre@empresa.cl'][n];
   if(n===3){field.type='email';field.autocomplete='email';field.pattern='.+@.+[.].+'}
   if(n===2)field.autocomplete='name';
   field.value=previous;field.oninput=()=>field.setCustomValidity('');
   const send=button('Continuar →',null,'dx-primary');send.type='submit';form.append(field,send);
   form.onsubmit=e=>{e.preventDefault();if(field.value.trim().length<field.minLength){field.setCustomValidity('Agrega un poco más de detalle.');field.reportValidity();return}next(field.value.trim())};input.append(form);
  }
 }else{
  bubble('Revisa tus respuestas. Se abrirá tu aplicación de correo con el mensaje listo para enviar. Si no se abre, escribe a brupekassores@gmail.com.');
  const form=document.createElement('form');form.method='POST';form.target='_blank';form.rel='noopener';form.action='https://formsubmit.co/'+address;
  const payload={Nombre:answers[2],email:answers[3],Consulta:answers[0],Plazo:answers[1],Diagnostico:diagnosis||'Sin diagnóstico',_subject:'Nueva consulta web | Brupek Asesores',_autoresponse:'Gracias por contactar a Brupek Asesores. Recibimos tu consulta. Rodolfo revisará los antecedentes y responderá al correo indicado.',_next:'https://rodolfolguin.github.io/portafolio/?consulta=recibida#contacto'};
  Object.entries(payload).forEach(([key,val])=>{const h=document.createElement('input');h.type='hidden';h.name=key;h.value=val;form.append(h)});
  const consent=document.createElement('label');consent.innerHTML='<input type="checkbox" required> Acepto enviar mis respuestas a Brupek Asesores mediante FormSubmit para que me contacten. Puede solicitarse un CAPTCHA.';
  const send=button('Enviar consulta ↗',null,'dx-primary');send.type='submit';
  form.append(consent,send);
  const mail=document.createElement('a');mail.className='dx-primary';mail.href='mailto:'+address+'?subject=Consulta%20web&body='+encodeURIComponent(answers[0]+'\nPlazo: '+answers[1]+'\n'+diagnosis+'\n'+answers[2]+' · '+answers[3]);mail.textContent='Enviar desde mi correo ↗';input.append(mail);const alt=document.createElement('details');alt.innerHTML='<summary>Envío web · activación pendiente</summary><p>La entrega por FormSubmit aún no está verificada. Para asegurar el envío, usa tu correo.</p>';alt.append(form);input.append(alt)
 }
 if(n)input.append(button('← Volver',()=>renderChat(answers.pop()),'dx-back'));
 const hint=document.createElement('small');hint.textContent='Evita datos sensibles. Si cierras el chat, se borrará el borrador.';input.append(hint);
 input.querySelector('textarea,input:not([type=hidden]),button')?.focus({preventScroll:true});log.scrollTop=log.scrollHeight;
}

function clearChat(){log.replaceChildren();input.replaceChildren();answers.length=0;diagnosis='';opener?.focus({preventScroll:true})};
dialog.addEventListener('cancel',clearChat);dialog.addEventListener('close',()=>{if(!dialog.open)clearChat()});
dialog.querySelector('header button').onclick=()=>{dialog.close();clearChat()};
document.querySelectorAll('[data-chat]').forEach(b=>b.onclick=e=>{e.preventDefault();openChat(b)});
if(new URLSearchParams(location.search).get('consulta')==='recibida'){
 const p=document.createElement('p');p.className='dx-label';p.textContent='Gracias por enviar tu consulta. Revisa tu correo y la carpeta de spam.';$('#contacto').prepend(p);
}
})();
