(function(){
var BASE='https://cdn.jsdelivr.net/gh/marchielo95-coder/equipo-claude@main/avatares/';
var EQUIPO=[
 {n:'Claudio',r:'Tareas generales',img:'claudio.png',w:96,ph:'Redacta un correo a BETTER con el avance del reel'},
 {n:'Edit',r:'Video y After',img:'edit.png',w:72,ph:'Arma el After con la carpeta VIDEO BAT CORP, formato 16:9'},
 {n:'Ima',r:'Imágenes',img:'ima.png',w:120,ph:'Opcional: describe la imagen o déjalo vacío para abrir el panel',vacio:'Ima, abre tu panel.'},
 {n:'Tecno',r:'Tecnoimagen RRSS',img:'tecno.png',w:72,ph:'Carrusel de 6 láminas del Aplio i700, fondo blanco. Te paso los textos.'},
 {n:'Riply',r:'TikToks Ripley',img:'riply.png',w:72,ph:'TikTok con la carpeta RIPLEY SHORTS, mood juvenil y rápido. Música pop urbana sin voz.'},
 {n:'Tridi',r:'Modelos 3D',img:'tridi.png',w:104,liso:1,ph:'Un gancho de pared para audífonos que aguante 300 g. Te paso un boceto.'},
 {n:'Ilus',r:'Illustrator',img:'ilus.png',w:96,ph:'Cambia las fechas del afiche AFICHE_PROMO.ai, te paso los textos nuevos'},
 {n:'Rocky',r:'Johnny Rockets',img:'rocky.png',w:78,ph:'Post para Instagram de los shakes, fondo rojo con starburst. Te paso la foto y los textos.'}
];
var root=document.getElementById('eq');
var css='.eqc{background:var(--surface-2);border:.5px solid var(--border);border-radius:12px;padding:14px 12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}.eqc:hover{border-color:var(--border-strong)}.eqc.s{border:2px solid var(--border-accent);padding:12.5px 10.5px}.eqv{height:72px;display:flex;align-items:center}.eqv img{image-rendering:pixelated}.eqn{font-size:15px;font-weight:500;color:var(--text-primary)}.eqr{font-size:12px;color:var(--text-secondary)}';
var h='<style>'+css+'</style><h2 class="sr-only">Panel del equipo: elige una personalidad y envíale un pedido</h2><div style="padding:1rem 0"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:14px">';
for(var i=0;i<EQUIPO.length;i++){var p=EQUIPO[i];h+='<div class="eqc'+(i===0?' s':'')+'" data-i="'+i+'"><div class="eqv"><img alt="'+p.n+'" width="'+p.w+'"'+(p.liso?' style="image-rendering:auto"':'')+' src="'+BASE+p.img+'"></div><div class="eqn">'+p.n+'</div><div class="eqr">'+p.r+'</div></div>';}
h+='</div><textarea id="eqt" style="width:100%;box-sizing:border-box;min-height:70px;resize:vertical;font-size:14px;padding:8px 10px;border:.5px solid var(--border);border-radius:var(--radius);background:var(--surface-2);color:var(--text-primary)"></textarea><div id="eqe" style="font-size:13px;color:var(--text-danger);min-height:18px;margin-top:4px"></div><div style="display:flex;justify-content:space-between;margin-top:4px"><button id="eqnew"><i class="ti ti-plus" aria-hidden="true"></i> Nueva personalidad ↗</button><button id="eqgo"></button></div></div>';
root.innerHTML=h;
var cur=0,T=document.getElementById('eqt'),E=document.getElementById('eqe'),G=document.getElementById('eqgo');
function sel(i){cur=i;var c=root.querySelectorAll('.eqc');for(var k=0;k<c.length;k++)c[k].classList.toggle('s',k===i);T.placeholder=EQUIPO[i].ph;G.textContent='Enviar a '+EQUIPO[i].n+' ↗';E.textContent='';}
var cards=root.querySelectorAll('.eqc');for(var k=0;k<cards.length;k++)cards[k].onclick=function(){sel(+this.getAttribute('data-i'));};
function go(){var p=EQUIPO[cur],x=T.value.trim();if(!x){if(p.vacio){sendPrompt(p.vacio);return;}E.textContent='Escribe qué necesitas antes de enviar.';T.focus();return;}sendPrompt(p.n+', '+x);}
G.onclick=go;
document.getElementById('eqnew').onclick=function(){sendPrompt('Claudio, quiero crear una nueva personalidad para el equipo.');};
T.oninput=function(){E.textContent='';};
T.onkeydown=function(e){if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))go();};
sel(0);
})();
