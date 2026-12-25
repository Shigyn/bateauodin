(function(){
var $=function(s){return document.querySelector(s)},T=function(s){return [].slice.call(document.querySelectorAll(s))};
var now=new Date();
T('[data-avant]').forEach(function(e){if(now>=new Date(e.dataset.avant+'T00:00:00'))e.hidden=true});
T('[data-apres]').forEach(function(e){if(now>=new Date(e.dataset.apres+'T00:00:00'))e.hidden=false});
var m=$('.menu');m.addEventListener('click',function(){m.setAttribute('aria-expanded',$('#nav').classList.toggle('o'))});
var r=$('.route');
if(r){var nef=$('.nef'),L=r.getTotalLength(),pos={},an=0,calme=matchMedia('(prefers-reduced-motion:reduce)').matches,cadre=$('.cadre');
  T('.port').forEach(function(g){var t=g.transform.baseVal[0].matrix,b=1e9;for(var i=0;i<=600;i++){var p=r.getPointAtLength(L*i/600),d=(p.x-t.e)*(p.x-t.e)+(p.y-t.f)*(p.y-t.f);if(d<b){b=d;pos[g.dataset.p]=L*i/600}}});
  var ou=pos.saintes,fin=0;
  var place=function(l){var p=r.getPointAtLength(l);nef.setAttribute('transform','translate('+p.x+' '+p.y+')');return p};
  var suit=function(p,doux){var w=cadre.scrollWidth;if(w>cadre.clientWidth)cadre.scrollTo({left:p.x/1000*w-cadre.clientWidth/2,behavior:doux?'smooth':'auto'})};
  var va=function(k){var a=ou,b=pos[k],t0=0,d=calme?1:Math.min(2600,500+Math.abs(b-a)*4);cancelAnimationFrame(an);clearTimeout(fin);
    T('[data-d]').forEach(function(e){e.hidden=e.dataset.d!==k});T('.ports button').forEach(function(e){e.setAttribute('aria-pressed',e.dataset.p===k)});T('.port').forEach(function(e){e.classList.toggle('la',e.dataset.p===k)});
    suit(r.getPointAtLength(b),!calme);
    var pas=function(t){t0=t0||t;var u=Math.min(1,(t-t0)/d),e=u<.5?2*u*u:1-Math.pow(2-2*u,2)/2;ou=a+(b-a)*e;place(ou);if(u<1)an=requestAnimationFrame(pas)};an=requestAnimationFrame(pas);fin=setTimeout(function(){cancelAnimationFrame(an);place(ou=b)},d+120)};
  T('.ports button,.port').forEach(function(e){e.addEventListener('click',function(){va(e.dataset.p)})});
  $('.port[data-p=saintes]').classList.add('la');suit(place(ou))}
var f=$('#form');
if(f){var q=new URLSearchParams(location.search).get('f'),i=q&&T('[name=f]').filter(function(x){return x.value===q&&!x.closest('[hidden]')})[0];if(i)i.checked=true;
  f.d.min=now.toISOString().slice(0,10);
  var etait=false,vu=false,choix='',B={nuit:[4,10],croisiere:[6,10],groupe10:[1,10],groupe:[1,9999],privatisation:[1,35],privatisation45:[1,45]};f.n.addEventListener('input',function(){vu=true});
  var maj=function(){var c=$('[name=f]:checked'),v=c.value,p=+c.dataset.prix,rv=/acces|prestige|vip/.test(v),fixe=/groupe10|privatisation/.test(v),cr=v==='croisiere',b=B[v]||[1,45],n=+f.n.value||0;
    f.n.min=b[0];f.n.max=b[1];$('#duree').hidden=!cr;
    if(v!==choix){n=!vu?(fixe?b[1]:Math.max(b[0],2)):Math.min(b[1],Math.max(b[0],n||1));f.n.value=n;choix=v}
    var ok=n>=b[0]&&n<=b[1]&&n%1===0,j=+f.j.value,tot=(fixe?p:p*n*(cr?j:1)).toLocaleString('fr-FR')+' €';
    $('#b-f').textContent=c.nextElementSibling.textContent;$('#b-n').textContent=n+(n>1?' personnes':' personne')+(cr?', '+j+' jours':'');$('#b-t').textContent=!ok?'':p?tot:'Sur devis';
    $('#b-a').textContent=!ok?'Choisissez entre '+b[0]+' et '+b[1]+' personnes':!p?'L’équipage vous envoie un devis':v==='visite'?'À régler sur place':fixe?'Acompte à payer en ligne : 200 €':cr||v==='nuit'?'Acompte à payer en ligne pour bloquer la date':'À payer en ligne : '+tot;
    if(rv)f.d.value='2026-12-31';else if(etait)f.d.value='';etait=rv;$('#b-d').textContent=f.d.value?new Date(f.d.value+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):'Date à choisir'};
  f.addEventListener('input',maj);maj();f.addEventListener('submit',function(e){e.preventDefault();$('#merci').hidden=false})}
})();
