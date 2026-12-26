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
if(matchMedia('(prefers-reduced-motion:reduce)').matches)T('.boucle').forEach(function(v){v.autoplay=false;v.pause();v.controls=true});
var ev=$('#ev');
if(ev){var L2=JSON.parse(ev.textContent),E={},g=$('#c-g'),deb=new Date(2027,4,1),mo=0,sel='2027-05-01';L2.forEach(function(e){E[e[0]]=e});
  var el=function(t,x,c){var n=document.createElement(t);n.textContent=x;if(c)n.className=c;return n},iso=function(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)};
  var fiche=function(){var b=$('#c-d'),e=E[sel],d=new Date(sel+'T12:00');b.textContent='';b.appendChild(el('p',d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).replace(' 1 ',' 1er '),'d'));
    var a=el('a','','btn cl');
    if(!e){b.appendChild(el('h2','Le bateau est libre'));b.appendChild(el('p','Rien n’est prévu ce jour-là. Demandez-le pour une privatisation, une nuit à bord ou une croisière.'));a.textContent='Demander cette date';a.href='reserver.html?f=privatisation&d='+sel;a.style.marginTop='22px';b.appendChild(a);return}
    b.appendChild(el('h2',e[1]));if(e[2])b.appendChild(el('p',e[2]+(e[3]?', '+e[3].charAt(0).toLowerCase()+e[3].slice(1):'')));
    if(e[4]){b.appendChild(el('p',(e[4]>1?'Encore '+e[4]+' places':'Dernière place'),'n'));a.textContent='Réserver';a.href='reserver.html?f='+e[5]+'&d='+sel;b.appendChild(a)}
    else b.appendChild(el('p',e[5]?'Complet. Choisissez une autre date.':'Le bateau est déjà pris, choisissez une autre date.'))};
  var mois=function(){var m=new Date(deb.getFullYear(),deb.getMonth()+mo,1),k=(m.getDay()+6)%7,nb=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();g.textContent='';$('#c-t').textContent=m.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});$('#c-m').disabled=mo===0;$('#c-p').disabled=mo===2;
    for(var i=1;i<=nb;i++)(function(i){var s=iso(new Date(m.getFullYear(),m.getMonth(),i)),e=E[s],b=el('button',i);b.type='button';if(i===1)b.style.gridColumnStart=k+1;if(e){b.className=e[4]?'pl':'pr';b.appendChild(el('small',e[4]?e[4]+' pl.':e[5]?'complet':'pris'))}
      b.setAttribute('aria-label',i+' '+m.toLocaleDateString('fr-FR',{month:'long'})+(e?', '+e[1]+', '+(e[4]?e[4]+' places':'complet'):', libre'));b.setAttribute('aria-pressed',s===sel);b.addEventListener('click',function(){sel=s;T('#c-g button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});fiche()});g.appendChild(b)})(i)};
  $('#c-m').addEventListener('click',function(){mo--;mois()});$('#c-p').addEventListener('click',function(){mo++;mois()});mois();fiche()}
var tf=$('#t-f');
if(tf)tf.addEventListener('submit',function(e){e.preventDefault();var z=$('#t-m'),v=tf.m.value.trim();if(!v)return;var p=document.createElement('p'),q=document.createElement('p');p.className='moi';p.textContent=v;q.className='lui';q.textContent='Ceci est un aperçu : sur le vrai site, votre message arrive dans l’espace de l’équipage et la réponse s’affiche ici.';z.appendChild(p);z.appendChild(q);tf.reset()});
var f=$('#form');
if(f){var q=new URLSearchParams(location.search).get('f'),i=q&&T('[name=f]').filter(function(x){return x.value===q&&!x.closest('[hidden]')})[0];if(i)i.checked=true;
  f.d.min=now.toISOString().slice(0,10);var qd=new URLSearchParams(location.search).get('d');if(/^\d{4}-\d\d-\d\d$/.test(qd||''))f.d.value=qd;
  var etait=false,vu=false,choix='',B={nuit:[4,10],croisiere:[6,10],groupe10:[1,10],groupe:[1,9999],privatisation:[1,35],privatisation45:[1,45]};f.n.addEventListener('input',function(){vu=true});
  var maj=function(){var c=$('[name=f]:checked'),v=c.value,p=+c.dataset.prix,rv=/acces|prestige|vip/.test(v),fixe=/groupe10|privatisation/.test(v),cr=v==='croisiere',b=B[v]||[1,45],n=+f.n.value||0;
    f.n.min=b[0];f.n.max=b[1];$('#duree').hidden=!cr;
    if(v!==choix){n=!vu?(fixe?b[1]:Math.max(b[0],2)):Math.min(b[1],Math.max(b[0],n||1));f.n.value=n;choix=v}
    var ok=n>=b[0]&&n<=b[1]&&n%1===0,j=+f.j.value,tot=(fixe?p:p*n*(cr?j:1)).toLocaleString('fr-FR')+' €';
    $('#b-f').textContent=c.nextElementSibling.textContent;$('#b-n').textContent=n+(n>1?' personnes':' personne')+(cr?', '+j+' jours':'');$('#b-t').textContent=!ok?'':p?tot:'Sur devis';
    $('#b-a').textContent=!ok?'Choisissez entre '+b[0]+' et '+b[1]+' personnes':!p?'L’équipage vous envoie un devis':v==='visite'?'À régler sur place':v==='sortie'?'Acompte à payer en ligne : '+(20*n)+' €, le reste à bord':fixe||cr||v==='nuit'?'Acompte à payer en ligne : '+Math.max(200,(fixe?p:p*n*(cr?j:1))>2000?Math.round((p*n*(cr?j:1))/10):0).toLocaleString('fr-FR')+' €':'À payer en ligne : '+tot;
    if(rv)f.d.value='2026-12-31';else if(etait)f.d.value='';etait=rv;$('#b-d').textContent=f.d.value?new Date(f.d.value+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):'Date à choisir'};
  f.addEventListener('input',maj);maj();f.addEventListener('submit',function(e){e.preventDefault();$('#merci').hidden=false})}
})();
