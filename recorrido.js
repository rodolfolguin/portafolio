(()=>{
 const projects=[
 ['pardo','PARDO Café','Carta digital','¿Qué hay para pedir?','La portada presenta la cafetería y ofrece acceso directo a la carta. El cliente puede consultarla desde el celular antes de elegir.','Una carta por categorías','El visitante puede saltar a cafés, bebidas frías o acompañamientos y comparar fotos, descripciones y precios de muestra.','Ver carta','https://rodolfolguin.github.io/pardo-cafe-web/carta/'],
 ['med','MedInsumos','Catálogo médico','Del catálogo a la cotización','Un equipo de compras necesita comparar opciones antes de pedir precios. La portada reúne equipos e insumos por especialidad.','Buscar entre 100 productos','El catálogo permite filtrar los equipos y reunir los de interés en un maletín para solicitar una cotización conjunta.','Explorar catálogo','https://rodolfolguin.github.io/medinsumos/productos/'],
 ['wastos','Wastos','Control de gastos','¿Dónde quedó esa boleta?','Los comprobantes llegan por distintos canales. Wastos los reúne para que puedas revisar tus gastos sin transcribir cada compra.','Del comprobante al registro','Puedes enviar la boleta por WhatsApp, reenviarla por correo o subirla desde el celular. El reconocimiento de texto extrae los datos para revisarlos.','Visitar Wastos','https://wastos.cl/'],
 ['ml','Etiquetas ML 4×1','Impresión de envíos','Cuatro envíos en una hoja','Imprimir cada etiqueta por separado deja papel sin usar. La herramienta procesa los PDF en el navegador para aprovechar mejor cada hoja.','Preparar la impresión','Esta prueba usa etiquetas ficticias. La vista previa permite comprobar la distribución antes de imprimir, sin compartir documentos de clientes.','Probar herramienta','https://rodolfolguin.github.io/etiquetas-ml/'],
 ['cargok','Cargok','Logística · En desarrollo','¿En qué etapa va la carga?','Un contenedor pasa por varios equipos. Cargok organiza el recorrido desde el arribo al puerto hasta la devolución del contenedor vacío.','Seguir cada etapa','La demostración muestra cómo se conectan la asignación del transporte, el tránsito, la recepción del cliente y el cierre del viaje.','Ver demostración pública','https://cargok.vercel.app/']
 ];
 const el=id=>document.getElementById('tour'+(id?'-'+id:''));
 const dialog=el(),tabs=[...dialog.querySelectorAll('.tour-tabs button')];
 let index=0,step=0;
 function zoom(on){
  dialog.classList.toggle('zoomed',on);
  const shot=dialog.querySelector('.tour-shot');
  (on?dialog.querySelector('header div'):shot).append(el('zoom'));shot.scrollTo(0,0);el('zoom').setAttribute('aria-pressed',String(on));
  el('zoom').textContent=on?'−':'⛶';
  el('zoom').setAttribute('aria-label',on?'Reducir captura':'Ampliar captura');
  if(dialog.open)el('zoom').focus({preventScroll:true});
 }
 function show(i,n=0){
  index=(i+projects.length)%projects.length;step=n;
  const [file,name,category,h1,s1,h2,s2,label,url]=projects[index];
  if(dialog.classList.contains('zoomed'))zoom(false);
  for(const [id,text] of Object.entries({name,index:category,title:n?h2:h1,text:n?s2:s1,count:(index+1)+' / '+projects.length,link:label+' ↗'}))el(id).textContent=text;
  el('link').href=url;el('pic').src='capturas/'+file+(n?'2':'')+'.webp';
  el('pic').alt=name+' · '+(n?h2:'Portada');
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
  dialog.scrollTop=0;
 }
 document.querySelectorAll('.tour-cover').forEach(b=>b.onclick=()=>{show(Number(b.dataset.project));dialog.showModal();el('close').focus({preventScroll:true})});
 tabs.forEach((b,j)=>b.onclick=()=>show(index,j));
 el('next').onclick=()=>show(index+1);el('prev').onclick=()=>show(index-1);
 el('close').onclick=()=>dialog.close();
 el('pic').onclick=el('zoom').onclick=()=>zoom(!dialog.classList.contains('zoomed'));
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('keydown',e=>{if(dialog.classList.contains('zoomed'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index,1-step)}});
})();
