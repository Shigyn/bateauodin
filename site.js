(function(){
var $=function(s){return document.querySelector(s)},T=function(s){return [].slice.call(document.querySelectorAll(s))};
var now=new Date();
T('[data-avant]').forEach(function(e){if(now>=new Date(e.dataset.avant+'T00:00:00'))e.hidden=true});
T('[data-apres]').forEach(function(e){if(now>=new Date(e.dataset.apres+'T00:00:00'))e.hidden=false});
var m=$('.menu');m.addEventListener('click',function(){m.setAttribute('aria-expanded',$('#nav').classList.toggle('o'))});
var r=$('.route');
if(r){var nef=$('.nef'),L=r.getTotalLength(),pos={},an=0,calme=matchMedia('(prefers-reduced-motion:reduce)').matches,cadre=$('.cadre');
  T('.port').forEach(function(g){var t=g.transform.baseVal[0].matrix,b=1e9;for(var i=0;i<=600;i++){var p=r.getPointAtLength(L*i/600),d=(p.x-t.e)*(p.x-t.e)+(p.y-t.f)*(p.y-t.f);if(d<b){b=d;pos[g.dataset.p]=L*i/600}}});
  var ou=pos.saintes,fin=0,vif=null,ici={x:0,y:0},mot=$('.ou-p'),repos=mot.textContent;
  var met=function(p){ici={x:p.x,y:p.y};nef.setAttribute('transform','translate('+p.x+' '+p.y+')');return p};
  var place=function(l){return met(r.getPointAtLength(l))};
  var suit=function(p,doux){var w=cadre.scrollWidth;if(w>cadre.clientWidth)cadre.scrollTo({left:p.x/1000*w-cadre.clientWidth/2,behavior:doux?'smooth':'auto'})};
  var der='saintes',va=function(k){der=k;var a=ou,b=pos[k],t0=0,d=calme?1:Math.min(2600,500+Math.abs(b-a)*4);cancelAnimationFrame(an);clearTimeout(fin);
    T('[data-d]').forEach(function(e){e.hidden=e.dataset.d!==k});T('.ports button').forEach(function(e){e.setAttribute('aria-pressed',e.dataset.p===k)});T('.port').forEach(function(e){e.classList.toggle('la',e.dataset.p===k)});
    if(vif)return;suit(r.getPointAtLength(b),!calme);
    var pas=function(t){t0=t0||t;var u=Math.min(1,(t-t0)/d),e=u<.5?2*u*u:1-Math.pow(2-2*u,2)/2;ou=a+(b-a)*e;place(ou);if(u<1)an=requestAnimationFrame(pas)};an=requestAnimationFrame(pas);fin=setTimeout(function(){cancelAnimationFrame(an);place(ou=b)},d+120)};
  T('.ports button,.port').forEach(function(e){e.addEventListener('click',function(){va(e.dataset.p)})});
  $('.port[data-p=saintes]').classList.add('la');suit(place(ou));
  // position en direct : plus de 30 minutes sans nouvelle, ou partage coupé = retour à l'animation
  var lire=function(){try{var q=JSON.parse(localStorage.getItem('odin-position'));return q&&isFinite(q.lat)&&isFinite(q.lon)&&Date.now()-q.t<18e5?q:null}catch(e){return null}};
  var direct=function(){var q=lire(),K=Math.cos(43.4*Math.PI/180),S=1000/(1.61*K),p=q&&{x:(q.lon-3.17)*K*S,y:(43.62-q.lat)*S},ok=p&&p.x>0&&p.x<1000&&p.y>0&&p.y<372;
    mot.textContent=ok?'En direct : position envoyée par l’équipage à '+new Date(q.t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}).replace(':','\u00a0h\u00a0')+'.':q?'En ce moment, l’Odin navigue plus loin que cette carte.':repos;
    nef.classList.toggle('vif',!!ok);
    if(!ok){if(vif){vif=null;cancelAnimationFrame(an);clearTimeout(fin);suit(place(ou=pos[der]));T('.port').forEach(function(e){e.classList.toggle('la',e.dataset.p===der)})}return}
    if(vif&&vif.x===p.x&&vif.y===p.y)return;
    if(!vif)T('.port').forEach(function(e){e.classList.remove('la')});
    vif=p;cancelAnimationFrame(an);clearTimeout(fin);suit(p,!calme);
    var a=ici,t0=0,d=calme?1:1000,pas=function(t){t0=t0||t;var u=Math.min(1,(t-t0)/d);met({x:a.x+(p.x-a.x)*u,y:a.y+(p.y-a.y)*u});if(u<1)an=requestAnimationFrame(pas)};an=requestAnimationFrame(pas);fin=setTimeout(function(){cancelAnimationFrame(an);met(p)},d+120)};
  direct();setInterval(direct,15000);addEventListener('storage',direct);addEventListener('odin',direct)}
var pb=$('#p-b');
if(pb){var pe=$('#p-e'),pt=$('#p-t'),suivi=null,essai=0,veille=null,gene=0;
  var dit=function(lat,lon){try{localStorage.setItem('odin-position',JSON.stringify({lat:lat,lon:lon,t:Date.now()}))}catch(e){}dispatchEvent(new Event('odin'))};
  var coupe=function(m){gene++;if(suivi!==null)navigator.geolocation.clearWatch(suivi);suivi=null;clearInterval(essai);essai=0;if(veille)veille.release();veille=null;try{localStorage.removeItem('odin-position')}catch(e){}dispatchEvent(new Event('odin'));pb.setAttribute('aria-pressed','false');pb.textContent='Partager ma position';pt.textContent='Voir un trajet d’exemple';pe.textContent=m||'Partage coupé.'};
  pb.addEventListener('click',function(){if(suivi!==null)return coupe();coupe();if(!navigator.geolocation){pe.textContent='Ce téléphone ne donne pas sa position.';return}
    var g=gene;pb.setAttribute('aria-pressed','true');pb.textContent='Couper le partage';pe.textContent='Recherche de la position…';
    suivi=navigator.geolocation.watchPosition(function(p){if(g!==gene)return;pe.textContent='Partage allumé, précision '+Math.round(p.coords.accuracy)+' m.';dit(p.coords.latitude,p.coords.longitude)},function(e){if(g!==gene)return;if(e.code===1)coupe('La localisation est refusée. Autorisez-la dans les réglages du téléphone, puis réessayez.');else pe.textContent='Pas de signal GPS pour le moment, on continue à chercher.'},{enableHighAccuracy:true,maximumAge:10000,timeout:30000});
    if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){if(g===gene)veille=w;else w.release()}).catch(function(){})});
  pt.addEventListener('click',function(){if(essai)return coupe();coupe();var R=[[3.7,43.39],[3.735,43.375],[3.82,43.385],[3.92,43.42],[4.03,43.47],[4.11,43.505]],n=0,pas=function(){var i=Math.min(R.length-2,Math.floor(n/6)),u=Math.min(1,n/6-i);dit(R[i][1]+(R[i+1][1]-R[i][1])*u,R[i][0]+(R[i+1][0]-R[i][0])*u);if(n<30)n++};
    pt.textContent='Arrêter l’exemple';pe.textContent='Trajet d’exemple entre Sète et Port Camargue.';pas();essai=setInterval(pas,1100)});
  addEventListener('pagehide',function(){if(essai)coupe()});coupe()}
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
