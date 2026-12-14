
const SADIM_MIN=Date.UTC(1900,0,1), SADIM_MAX=Date.UTC(2100,0,1)-1;
function sadimBound(t){return Math.max(SADIM_MIN,Math.min(SADIM_MAX,t))}
// Hermite interpolation with five-point derivatives on unwrapped longitudes.
// Cache a bounded number of UTC days, never profiles or presentation data.
const sadimDay=(()=>{
 const days=new Map();
 return t=>{
  if(!Number.isFinite(t)||t<SADIM_MIN||t>SADIM_MAX)throw Error('Éphémérides hors couverture (1900–2099 UTC).');
  if(!natalTable)natalTable=new DataView(Uint8Array.from(atob(BIRTH_DATA),c=>c.charCodeAt(0)).buffer);
  const j=Math.floor((t-birthEpoch)/86400000);
  if(days.has(j))return days.get(j);
  const row=Array.from({length:10},(_,i)=>{
   const at=k=>natalTable.getUint32((k*10+i)*4,true)/100000;
   const b=at(j),near=k=>b+dailySigned(at(k)-b);
   const slope=k=>k<2||k+2>=natalTable.byteLength/40?(near(k+1)-near(k-1))/2:
    (8*(near(k+1)-near(k-1))-(near(k+2)-near(k-2)))/12;
   const d=near(j+1)-b,m=slope(j),n=slope(j+1);
   return [b,m,3*d-2*m-n,m+n-2*d];
  });
  if(days.size>=256)days.delete(days.keys().next().value);
  days.set(j,row);return row;
 };
})();
function sadimCoefficients(t,i){return sadimDay(t)[i]}
natalPositions=function(t){
 const f=(t-birthEpoch)/86400000,u=f-Math.floor(f);
 return sadimDay(t).map(([b,m,c,d])=>((b+u*(m+u*(c+u*d)))%360+360)%360);
};
function sadimVelocity(t,i){t=sadimBound(t);const f=(t-birthEpoch)/86400000,u=f-Math.floor(f),c=sadimCoefficients(t,i);return c[1]+2*c[2]*u+3*c[3]*u*u;}
function sadimRoot(f,a,b){let v=f(a),w=f(b);if(v===0)return a;if(w===0)return b;if(v*w>0)throw Error('Racine non encadrée');for(let k=0;k<60&&b-a>1;k++){let m=(a+b)/2,q=f(m);if(v*q<=0)b=m;else{a=m;v=q}}return (a+b)/2;}
function sadimCritical(a,b,i,j=null){const D=86400000,out=[];for(let day=Math.floor(a/D)*D;day<b;day+=D){const c=sadimCoefficients(sadimBound(day),i),d=j===null?[0,0,0,0]:sadimCoefficients(sadimBound(day),j),A=3*(c[3]-d[3]),B=2*(c[2]-d[2]),C=c[1]-d[1];let roots=[];if(Math.abs(A)<1e-14){if(Math.abs(B)>1e-14)roots=[-C/B]}else{const disc=B*B-4*A*C;if(disc>=0){const q=-.5*(B+(B>=0?1:-1)*Math.sqrt(disc));roots=q===0?[-B/(2*A)]:[q/A,C/q]}}for(const u of roots){const t=day+u*D;if(u>0&&u<1&&t>a&&t<b)out.push(t)}if(day>a)out.push(day)}return out.sort((a,b)=>a-b);}
function sadimSpan(t,i,j,k,natal){const err=u=>Math.abs(Math.abs(dailySigned(natalPositions(u)[i]-(natal?natal[j]:natalPositions(u)[j])))-A[k][1])-5;if(err(t)>1e-8)return [null,null];function edge(dir){let a=t;while(true){let b=sadimBound(a+dir*86400000);if(a===b)return null;let knots=sadimCritical(Math.min(a,b),Math.max(a,b),i,natal?null:j);const edges=[Math.min(a,b),...knots,Math.max(a,b)],delta=u=>dailySigned(natalPositions(u)[i]-(natal?natal[j]:natalPositions(u)[j]));for(let z=1;z<edges.length;z++){const l=edges[z-1],r=edges[z],v=delta(l),f=u=>v+dailySigned(delta(u)-v),w=f(r);for(const q of [-360,-180,0,180,360])if((v-q)*(w-q)<0)knots.push(sadimRoot(u=>f(u)-q,l,r));}knots.sort((u,v)=>dir*(u-v));knots.push(b);let prev=a;for(const q of knots){if(err(q)>0)return sadimRoot(err,Math.min(prev,q),Math.max(prev,q));prev=q}a=b;}}return [edge(-1),edge(1)]}
function sadimAge(p,t){if(t<profileUTC(p))return -1;const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:p.zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(t).map(x=>[x.type,x.value]));return +parts.year-+p.date.slice(0,4)-(parts.month+'-'+parts.day<p.date.slice(5)?1:0)}

const sadimModeReading=(()=>{
const old=dailySkyArticle, oldPersonal=personalOverview, R=dailyRulers, N=['Soleil','Lune','Mercure','Vénus','Mars','Jupiter','Saturne','Uranus','Neptune','Pluton'], H=['identité et autonomie','ressources et rémunération','parole et apprentissages','foyer et filiation','création et désir','travail et habitudes','alliances et engagements','dettes et ressources communes','savoirs et convictions','responsabilités publiques','solidarités et projets','retrait et repos'], F=['la reconnaissance','la sécurité affective','la transmission des savoirs','la réciprocité','la capacité d’agir','la transmission et la croissance','les limites et les institutions','l’autonomie','les idéaux','les rapports de pouvoir'], S=['initiative','continuité','circulation','protection','expression','discernement','négociation','intensité','élargissement','structuration','redistribution','perméabilité'];
const uniq=a=>[...new Set(a)], join=a=>a.join(' ; '), sep=(a,b)=>Math.abs(dailySigned(a-b)), ang=h=>[1,4,7,10].includes(h), add=(p,t,v,c)=>{let e=document.createElement(t);e.textContent=v;if(c)e.className=c;p.append(e);return e};
function ctx(t){let p=getActiveProfile(),v=natalPositions(t),n=p?natalPositions(profileUTC(p)):null,h=p?sadimHouses(profileUTC(p),p.lat,p.lon):null;let lord=-1;if(p){let age=sadimAge(p,t);if(age>=0)lord=R[(h.z+age)%12];}return {t,p,v,n,h,lord,r:h?R[h.z]:-1,ruled:i=>h?Array.from({length:12},(_,j)=>j+1).filter(j=>R[(h.z+j-1)%12]===i):[]}}
function chain(i,v){let a=[];while(!a.includes(i)){a.push(i);i=R[Math.floor(v[i]/30)]}return {a,end:i}}
function chainText(i,v){let c=chain(i,v);return c.a.map(j=>N[j]).join(' → ')+(c.end===c.a.at(-1)?' (domicile)':' → '+N[c.end]+' (boucle)')}
function score(x,c,type){let d=rankAspect(x,5),s=[24,22,21,15,11,3][x.k]+(5-x.error)*6+(x.exact?22:0)+(x.applying?5:0)+d.da.weight+d.db.weight+(d.link?8:0);if(type==='personal')s+=(x.j===c.r?20:0)+(x.j===c.lord?18:0)+(x.i===c.lord?8:0)+(x.j<2?12:0)+(ang(x.natalHouse)?8:0)+(ang(x.transitHouse)?5:0)+(x.i>=5?8:0);return s}
function collective(t,c){
 return sadimCycles.dayContacts(t,consultationDay(t)).sort((a,b)=>score(b,c,'sky')-score(a,c,'sky'));
}
function personal(t,c){
 if(!c.p)return [];
 return sadimCycles.dayContacts(t,consultationDay(t),c.n,c.h).sort((a,b)=>score(b,c,'personal')-score(a,c,'personal'));
}
const topics=['la place que l’on occupe','les besoins de sécurité et de repos','la circulation de la parole','les liens affectifs et les ressources','la manière de prendre des initiatives','les possibilités d’apprentissage et de transmission','les obligations et les limites','la liberté de changer les règles','les aspirations et les incertitudes','la distribution du pouvoir'];

function phaseName(p){return ['Nouvelle Lune','Premier croissant','Premier quartier','Gibbeuse croissante','Pleine Lune','Gibbeuse décroissante','Dernier quartier','Dernier croissant'][Math.floor((p+22.5)%360/45)]}
function moonDisc(p){const wrap=document.createElement('div');wrap.className='sadim-moon-disc';const canvas=document.createElement('canvas');const zoom=Math.max(1,Math.min(2,Math.ceil((window.devicePixelRatio||1)/2))),size=160*zoom;canvas.width=canvas.height=size;canvas.setAttribute('aria-hidden','true');wrap.append(canvas);const g=canvas.getContext('2d'),im=g.createImageData(size,size),angle=p*Math.PI/180;for(let j=0;j<size;j++)for(let i=0;i<size;i++){let x=((i+.5)/zoom-80)/58,y=((j+.5)/zoom-80)/58,r=Math.hypot(x,y),k=(j*size+i)*4;if(r>1.35)continue;let halo=.12*Math.exp(-Math.pow(r/.83,2));let z=Math.sqrt(Math.max(0,1-r*r)),light=x*Math.sin(angle)-z*Math.cos(angle),edge=Math.max(0,Math.min(1,(1-r)*12)),lit=Math.max(0,Math.min(1,(light+.025)/.12));let mist=.82+.18*Math.sin(5*x+3*y+Math.sin(y*6));im.data[k]=183;im.data[k+1]=210;im.data[k+2]=249;im.data[k+3]=Math.round(255*Math.min(1,halo+edge*(.025+.72*lit*mist)));}g.putImageData(im,0,0);
 g.save();g.scale(zoom,zoom);g.beginPath();g.arc(80,80,58,0,2*Math.PI);
 g.strokeStyle='rgba(201,223,255,0.65)';g.lineWidth=1.6;g.shadowColor='rgba(174,210,255,0.92)';g.shadowBlur=6*zoom;g.stroke();g.restore();return wrap}
// Exact passages inside one continuous orb window. A station may interrupt
// the approach, so neither a countdown nor a single exact hit is assumed.
function passageWindow(x,c,type){
 if(x.window)return x.window;
 const fixed=type==='personal'?c.n:null;
 const [a,b]=sadimSpan(x.time??c.t,x.i,x.j,x.k,fixed);
 const angle=A[x.k][1],targets=x.k<2?[[angle,x.k]]:[[angle,x.k],[-angle,x.k]];
 const hits=a===null||b===null?[]:sadimCycles.crossings(x.i,x.j,a,b,targets,fixed);
 return x.window={a,b,hits};
}
function passageDates(x,c,type){
 const {a,b,hits}=passageWindow(x,c,type);
 if(a===null||b===null)return '';
 const dates=hits.map(e=>new Intl.DateTimeFormat('fr-FR',{timeZone:consultationZone(),day:'numeric',month:'long',year:'numeric'}).format(e.time)+' à '+clock(e.time));
 if(!dates.length)return 'Aucun passage exact dans cette fenêtre de cinq degrés';
 return (hits.length===1?'Passage exact':'Passages exacts')+' · '+dates.join(' / ');
}
function priorityWindow(x,c){
 if(x.i===1)return '';
 const {a,b,hits}=passageWindow(x,c,'personal');
 if(a===null||b===null)return '';
 const date=t=>new Intl.DateTimeFormat('fr-FR',{timeZone:consultationZone(),day:'numeric',month:'long',year:'numeric'}).format(t);
 const span='Du '+date(a)+' au '+date(b)+', '+subj(x.i)+' reste dans les cinq degrés d’orbe retenus pour cet aspect.';
 if(!hits.length)return span+' Le mouvement apparent change de sens avant que le contact ne soit exact.';
 if(hits.length===1)return span+' Le contact '+(hits[0].time<c.t?'a été':'sera')+' exact le '+date(hits[0].time)+' à '+clock(hits[0].time)+' ('+consultationZone()+').';
 const pass=hits.find(e=>e.time>=c.t);
 return span+' Les changements de direction produisent '+hits.length+' passages exacts dans cet intervalle. '+(pass?'Le prochain a lieu le '+date(pass.time)+' à '+clock(pass.time)+'.':'Le dernier a eu lieu le '+date(hits.at(-1).time)+'.');
}
function slowSpan(x,c,type){const {a,b}=passageWindow(x,c,type),fmt=u=>new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'short',year:'numeric',timeZone:consultationZone()}).format(u);const box=document.createElement('div');box.className='sadim-transit-span sadim-timegraph';if(a===null||b===null){add(box,'small','Période active · orbe 5° : '+(a===null?'début hors couverture':fmt(a))+' — '+(b===null?'fin hors couverture':fmt(b)));return box}const duration=(b-a)/86400000;if(!Number.isFinite(duration)||duration<3)return null;const error=u=>{let v=natalPositions(u);return Math.abs(sep(v[x.i],type==='personal'?c.n[x.j]:v[x.j])-A[x.k][1])};// Smooth visual envelope: round the cusp at exactitude without changing transit dates.
const value=u=>Math.max(0,1-error(u)/5);
const times=Array.from({length:257},(_,i)=>a+(b-a)*i/256);
const retro=u=>sadimVelocity(u,x.i)<0||(type!=='personal'&&sadimVelocity(u,x.j)<0);
const moving=type==='personal'?[x.i]:[x.i,x.j];
const critical=sadimCritical(a,b,x.i,type==='personal'?null:x.j);
const knots=[...times,...critical];
const boundaries=[a,...critical,b];
const delta=u=>{const v=natalPositions(u);return dailySigned(v[x.i]-(type==='personal'?c.n[x.j]:v[x.j]));};
for(let i=1;i<boundaries.length;i++){const l=boundaries[i-1],r=boundaries[i],base=delta(l),unwrapped=u=>base+dailySigned(delta(u)-base),end=unwrapped(r);for(const target of [A[x.k][1],-A[x.k][1],0,180,-180])for(const shift of [-360,0,360]){const q=target+shift;if((base-q)*(end-q)<0)knots.push(sadimRoot(u=>unwrapped(u)-q,l,r));}}
for(const planet of moving)knots.push(...sadimCritical(a,b,planet));
if(c.t>a&&c.t<b)knots.push(c.t);knots.sort((u,v)=>u-v);const points=knots.filter((u,i)=>!i||u-knots[i-1]>1).map(u=>[8+304*(u-a)/(b-a),43-32*value(u)]);
const slopes=points.slice(1).map((p,i)=>(p[1]-points[i][1])/(p[0]-points[i][0]));
const tangent=points.map((p,i)=>{if(i===0||i===points.length-1)return 0;const d=slopes[i-1],e=slopes[i];if(d*e<=0)return 0;const h=points[i][0]-points[i-1][0],k=points[i+1][0]-points[i][0],w=2*k+h,z=k+2*h;return (w+z)/(w/d+z/e);});
const n=v=>v.toFixed(7);let retroPath="";let path=`M${n(points[0][0])} ${n(points[0][1])}`;
for(let i=0;i<points.length-1;i++){const [px,py]=points[i],[qx,qy]=points[i+1],h=(qx-px)/3;const segment=` C${n(px+h)} ${n(py+h*tangent[i])} ${n(qx-h)} ${n(qy-h*tangent[i+1])} ${n(qx)} ${n(qy)}`;path+=segment;if(retro(a+(b-a)*((px+qx)/2-8)/304))retroPath+=` M${n(px)} ${n(py)}`+segment;}
const f=Math.max(0,Math.min(1,(c.t-a)/(b-a))),pos=8+304*f,active=c.t>=a&&c.t<=b;
const y=43-32*value(Math.max(a,Math.min(b,c.t)));
box.innerHTML=`<svg viewBox="0 0 320 55" role="img" aria-label="Évolution de la proximité de l’aspect exact, orbe de cinq degrés${active?', point lumineux : date consultée':''}"><path d="M8 43 H312" stroke="currentColor" opacity=".12" fill="none" vector-effect="non-scaling-stroke"/><path d="${path}" stroke="currentColor" stroke-width="1" opacity=".72" fill="none" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>${retroPath?`<path d="${retroPath}" class="sadim-retro-halo" fill="none" stroke="#aa8dcc" stroke-width="4" opacity=".24" stroke-linecap="round"/><path d="${retroPath}" fill="none" stroke="#9b77bd" stroke-width="1.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`:""}${active?`<g class="sadim-time-star" transform="translate(${n(pos)} ${n(y)})"><circle r="10" fill="#9dbce5" opacity=".32" style="filter:blur(4px)"/><circle r="5.5" fill="#b9dbff" opacity=".65" style="filter:blur(2px)"/><circle r="2.15" fill="#dcecff" stroke="#91a9c9" stroke-width=".45"/><circle r=".8" fill="#fff"/></g>`:''}</svg>`;const svg=box.querySelector('svg');const ns='http://www.w3.org/2000/svg';const tracer=document.createElementNS(ns,'g');tracer.setAttribute('class','sadim-time-tracer');tracer.setAttribute('aria-hidden','true');tracer.innerHTML='<ellipse cx="-1.6" rx="4.5" ry="1.5" fill="#a9c8ef" opacity=".42" style="filter:blur(1.3px)"/><circle r="5" fill="#a9c8ef" opacity=".58" style="filter:blur(2px)"/><circle r="1.05" fill="#f5fbff"/>';svg.insertBefore(tracer,svg.querySelector(".sadim-time-star"));const end=active?f:1;let start=null;const motion=matchMedia('(prefers-reduced-motion: reduce)');function drift(now){if(!box.isConnected)return;if(motion.matches){tracer.style.display='none';return;}if(start===null)start=now;const phase=((now-start)%3300)/3300;const u0=Math.min(1,Math.max(0,(phase-.08)/.55));const progress=(u0+.045*Math.sin(4*Math.PI*u0))*end;const px=8+304*progress;let lo=0,hi=points.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(points[m][0]<=px)lo=m;else hi=m;}const [ax,ay]=points[lo],[bx,by]=points[hi],h=bx-ax,u=Math.max(0,Math.min(1,(px-ax)/h)),v=1-u;const py=v*v*v*ay+3*v*v*u*(ay+h*tangent[lo]/3)+3*v*u*u*(by-h*tangent[hi]/3)+u*u*u*by;tracer.setAttribute('transform',`translate(${px} ${py+1.1*Math.sin(phase*12*Math.PI)*Math.sin(Math.PI*u0)})`);tracer.style.opacity=String(Math.max(0,Math.min(1,(phase-.08)/.06,(.69-phase)/.09)));requestAnimationFrame(drift);}requestAnimationFrame(drift);let labels=add(box,'div','','sadim-time-labels');add(labels,'span',fmt(a));add(labels,'span',Math.round(duration)+' jours');add(labels,'span',fmt(b));add(box,'small',active?'Orbe 5° · date consultée':'Orbe 5° · '+(c.t<a?'à venir':'terminé'));return box}



const natalPractice=[['Coordination et différenciation','Assis ou debout, ouvrir doucement les deux mains ensemble, puis l’une après l’autre. Observer ce qui change lorsque les gestes cessent de coïncider.'],['Alternance et écoute','Déplacer doucement le poids d’un appui à l’autre, assis ou debout avec un soutien si nécessaire. Marquer une pause au centre avant chaque changement.'],['Effort et relâchement','Presser doucement les paumes l’une contre l’autre quelques secondes, puis relâcher. Garder une respiration naturelle et une pression confortable.'],['Continuité et variation','Dessiner de petits cercles avec les mains, puis modifier lentement leur rythme. Observer la différence entre une habitude et un choix.'],['Coordination et initiative','Alterner une ouverture des mains et un mouvement doux des avant-bras, puis les associer à un rythme confortable.'],['Ajustement et disponibilité','Modifier progressivement la position des mains et des avant-bras, avec des pauses pour trouver une amplitude confortable.']];
const natalCriticalQuotes=SADIM_PHILOSOPHY; const quoteUsage=new WeakMap();
function natalCriticalQuote(b,x,c){let used=quoteUsage.get(c);if(!used){used=new Set();quoteUsage.set(c,used)}const seed=JSON.stringify([c.n,x.i,x.j,x.k,x.za,x.zb]);const hash=i=>{let h=i+1;for(const ch of seed)h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};const ranked=natalCriticalQuotes.map((q,i)=>({q,i,score:3*q[4].filter(p=>p===x.i||p===x.j).length+2*Number(q[5].includes(x.k))})).sort((a,b)=>Number(used.has(a.i))-Number(used.has(b.i))||b.score-a.score||hash(a.i)-hash(b.i));const item=ranked.find(e=>!used.has(e.i));if(!item)return;
const {q,i}=item;used.add(i);const fig=add(b,'figure','','natal-critical-quote');add(fig,'blockquote','« '+q[1]+' »');add(fig,'figcaption',q[0]);const a=add(fig,'a',q[2]);a.href=q[3];a.target='_blank';a.rel='noopener noreferrer';}
// Chaque duo a son propre point de départ. Les retours concernent les transits.
const duos={
'00':'Un an après une décision importante, que reste-t-il du désir qui la portait ? Le retour solaire propose de choisir ce qui mérite une nouvelle année de ton attention.',
'01':'Il arrive qu’on se sente chez soi au moment précis où l’on ose se montrer. À d’autres moments, tenir sa place en public coûte quelques heures de solitude au retour.',
'02':'Une pensée change en passant de la conversation privée à la parole signée. Quel mot garderais-tu si tu savais qu’on allait te citer ?',
'03':'Le regard de quelqu’un peut révéler une beauté dont tu ne soupçonnais pas la présence. Il peut aussi devenir un miroir que tu consultes avant chaque choix.',
'04':'Prendre une initiative rend visible un désir jusque-là discret. La manière dont tu occupes le terrain dit déjà quelle place tu laisses aux autres.',
'05':'Il y a des enthousiasmes contagieux. Tu racontes ce que tu viens de découvrir et, en le racontant, tu donnes envie à quelqu’un d’aller voir par lui-même. La générosité se joue aussi dans la liberté que tu lui laisses de tirer une autre conclusion.',
'06':'Quand tu prends la responsabilité d’un projet, les autres finissent parfois par oublier que tu pourrais avoir besoin de relais. La reconnaissance se mesure aussi à la facilité avec laquelle tu peux passer la main.',
'07':'Le rôle dans lequel on t’apprécie peut devenir trop étroit. Un écart, même discret, suffit parfois à faire apparaître une liberté que tu croyais devoir négocier.',
'08':'Le personnage que les autres imaginent en toi a parfois une vie plus intense que la tienne. La création peut lui donner une scène et te rendre le droit de disparaître une fois le rideau tombé.',
'09':'Qui décide de ce qui sera retenu de ton histoire ? Reprendre la parole sur un épisode longtemps raconté par les autres peut déplacer les rapports de force.',
'11':'Le retour de la Lune offre un point de comparaison avec le mois précédent. Qu’est-ce qui t’apaise encore et qu’est-ce qui a cessé de te faire du bien ?',
'12':'Un souvenir revient souvent avec une intonation précise. Pour dire ce qui t’a touché, tu peux partir des mots entendus et du silence qui les a suivis.',
'13':'Certaines marques de tendresse tiennent dans un détail que personne d’autre ne remarque. On laisse une assiette au chaud, on baisse la voix, on sait quand rentrer. À force de devancer les besoins de l’autre, il devient pourtant facile de perdre de vue les siens.',
'14':'Le corps proteste quelquefois avant que la colère trouve ses mots. Une mâchoire qui se serre ou un geste qui s’accélère peuvent signaler le moment où tu aurais voulu dire assez.',
'15':'À une table où chacun trouve une place, le sentiment de famille déborde les liens de parenté. Il reste à voir qui fait les courses, accueille les invités et range après leur départ.',
'16':'Avoir appris à tenir bon peut rendre la demande de soutien étrangement difficile. Qui saurait reconnaître ta fatigue avant que tu sois obligé de tout arrêter ?',
'17':'Même dans un lieu familier, on peut avoir besoin de pouvoir partir sans se justifier. La liberté d’ouvrir la porte change parfois le plaisir de rester.',
'18':'Une atmosphère te touche avant même que tu puisses en situer la source. En quittant une pièce, observe ce qui se dissipe et ce qui continue de t’habiter.',
'19':'Une réaction très vive à un geste banal peut ouvrir sur une histoire bien plus ancienne. Tu peux choisir ce que tu veux en transmettre et ce que tu préfères garder pour toi.',
'22':'Reprendre un brouillon ou relire un ancien message permet de mesurer ce qui a changé dans ta manière de formuler une demande.',
'23':'La façon de prononcer un prénom, de traduire un mot ou de prolonger une conversation peut déjà être une déclaration. Que reste-t-il à dire une fois le charme installé ?',
'24':'La réplique vient vite. Sa précision peut couper court à un abus ou fermer une discussion qui commençait à peine à devenir intéressante.',
'25':'Un détail suffit parfois à faire vaciller toute une théorie. Le plaisir de transmettre grandit quand une question du public t’oblige à reprendre le raisonnement depuis le début.',
'26':'Chercher le mot exact prend du temps. Le soin que tu mets à vérifier une phrase peut servir sa justesse ou repousser indéfiniment le moment de la prononcer.',
'27':'Une association inattendue entre deux idées éloignées peut ouvrir une issue. Pour la partager, retrouve le petit détour que ton esprit a parcouru si vite.',
'28':'Il y a ce qui a été dit, ce que la voix a laissé entendre et ce que ton imagination a ajouté. L’écart nourrit la poésie et mérite parfois une clarification entre proches.',
'29':'La question la plus révélatrice est souvent celle que tout le monde a appris à contourner. Avant de la poser, regarde qui s’expose en y répondant.',
'33':'Retrouver un plaisir ancien permet de sentir si le goût est encore vivant ou si tu aimes surtout le souvenir qui lui est attaché.',
'34':'Le désir devient lisible dans la distance qu’on choisit de franchir. Un pas vers quelqu’un laisse-t-il encore à cette personne la place de venir à ta rencontre ?',
'35':'Offrir davantage peut être une joie en soi. Un cadeau change pourtant de sens quand son ampleur rend la réciprocité impossible.',
'36':'Un rendez-vous auquel on se tient pendant des années peut devenir une forme d’amour. À quel moment la fidélité au rituel demande-t-elle de le réinventer ?',
'37':'Une rencontre peut déplacer d’un coup tes critères de beauté ou ta conception du couple. La surprise passée, quelle liberté aimerais-tu inscrire dans les habitudes du lien ?',
'38':'Une personne peut devenir la dépositaire de tout un imaginaire amoureux. Les petits détails par lesquels elle déjoue tes attentes ouvrent la rencontre avec sa singularité.',
'39':'Ce que tu tiens à préserver à tout prix finit parfois par peser sur tes choix. Dans un lien intense, qui peut encore changer les termes de l’accord ?',
'44':'Le retour de Mars invite à reprendre la mesure de ton effort. Une ancienne bataille mérite-t-elle encore ta force ?',
'45':'Une conviction prend une autre portée dès que tu lui consacres du temps, des moyens et des alliés. La première action révèle souvent le coût réel de l’ambition.',
'46':'Il faut parfois retenir un geste pour qu’il gagne en précision. Pense à la différence entre une contrainte choisie pour apprendre et un obstacle imposé pour te ralentir.',
'47':'Une brusque envie de rompre le rythme peut trahir des mois d’impatience. Quel changement de méthode rendrait de nouveau le mouvement possible ?',
'48':'Il est facile de donner toutes ses forces à une cause dont les contours restent flous. Qui peut dire précisément à quoi sert l’effort fourni ?',
'49':'Quand chaque geste devient une épreuve de force, la possibilité de se retirer prend une valeur politique. Qui peut arrêter la partie et à quel prix ?',
'55':'Une ambition ancienne revient à portée de regard. Ce que tu as appris depuis sa naissance change peut-être la définition même de la réussite.',
'56':'Une promesse engage du temps que quelqu’un devra trouver. Un calendrier et un budget disent parfois mieux que les déclarations qui profitera de l’ouverture annoncée.',
'57':'Une porte s’ouvre à la faveur d’une règle contestée. Un privilège individuel peut alors devenir un précédent dont d’autres pourront se saisir.',
'58':'Une vision commune donne envie de croire à un avenir partagé. Les récits enthousiastes gagnent à être confrontés à la parole de celles et ceux qui en restent à la marge.',
'59':'Une idée acquiert du pouvoir quand elle entre dans une institution. Qui gagne alors le droit d’interpréter la règle et d’accorder les exceptions ?',
'66':'Certaines responsabilités ont été choisies, d’autres ont été héritées. Le retour de Saturne rend particulièrement sensible le temps que chacune réclame encore.',
'67':'Une règle protège parfois la liberté conquise hier tout en empêchant celle qui se cherche aujourd’hui. Son histoire aide à décider de ce qu’il faut garder.',
'68':'Donner une forme durable à un rêve oblige à choisir ce qui restera ouvert. Un cadre trop précis risque d’en exclure les personnes qui auraient pu le transformer.',
'69':'Une institution montre ses véritables priorités quand ses ressources diminuent. Observe ce qu’elle protège en premier et sur qui elle reporte le coût de sa survie.',
'77':'Revenir sur une ancienne rupture permet de reconnaître les libertés qui ont réellement résisté au temps.',
'78':'Un imaginaire collectif peut changer avant que les institutions s’en aperçoivent. Les mots nouveaux, les images et les fêtes en sont parfois les premiers indices.',
'79':'Une rupture spectaculaire attire le regard. Le déplacement durable du pouvoir se lit plus tard, dans les décisions que de nouvelles personnes ont enfin la possibilité de prendre.',
'88':'Une image fondatrice revient sous une autre forme. Quelles voix manquaient au récit initial ?',
'89':'Les récits qu’une époque préfère oublier continuent de circuler dans les rêves, les œuvres et les silences familiaux. Leur retour change ce qu’il devient possible de nommer.',
'99':'Relire une longue histoire de pouvoir demande de suivre ce qui se transmet malgré les changements de visage.'
};
const scenes=['la première impression que tu donnes','la valeur que tu accordes à ton travail','une conversation avec un proche','la vie derrière la porte de chez toi','le plaisir de créer ou de séduire','la répartition des tâches au quotidien','un accord avec un partenaire','une dette ou une dépense partagée','une conviction mise à l’épreuve du voyage','la place que tu occupes en public','un projet porté à plusieurs','le temps que tu gardes à l’abri des regards'];
const planet=i=>['Le Soleil','La Lune'][i]||N[i];
const pair=x=>[Math.min(x.i,x.j),Math.max(x.i,x.j)].join('');
const stakes=[
'la liberté de paraître sans devoir justifier son allure',
'la part du revenu dont on dispose sans rendre de comptes',
'la parole qui fait autorité parmi les proches',
'le droit de rester dans un logement ou de le quitter',
'le temps et les moyens nécessaires pour jouer, aimer ou créer',
'la répartition des tâches pénibles et des temps de repos',
'la possibilité de renégocier les termes d’un contrat',
'la responsabilité de celles et ceux qui se portent garants',
'la légitimité accordée à certains savoirs et refusée à d’autres',
'la distance entre le titre que l’on porte et le pouvoir de décider',
'la manière dont un collectif distribue ses ressources',
'les conditions dans lesquelles on peut se retirer ou se retrouver isolé'];
// Articles et contractions françaises. Le nom brut reste réservé aux intitulés.
const subj=i=>['le Soleil','la Lune'][i]||N[i];
const gen=i=>['du Soleil','de la Lune','de Mercure','de Vénus','de Mars','de Jupiter','de Saturne','d’Uranus','de Neptune','de Pluton'][i];
const article=['la conjonction','l’opposition','le carré','le trigone','le sextile','le quinconce'];
const indefinite=['une conjonction','une opposition','un carré','un trigone','un sextile','un quinconce'];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const titleOf=x=>N[x.i]+' '+A[x.k][0].toLowerCase()+' '+N[x.j];
const fullAspect=x=>article[x.k]+' entre '+subj(x.i)+' et '+subj(x.j);
const purposes=['faire reconnaître sa contribution','préserver un lieu où se reposer','faire entendre sa version des faits','choisir ce qui mérite du temps ou de l’argent','s’opposer à une décision','donner accès à un savoir','faire respecter une limite','modifier les règles du jeu','donner forme à un imaginaire commun','reprendre le contrôle des ressources'];
const thirdIssue=[
 'qui peut signer un travail collectif','qui prend le relais lorsque la fatigue s’installe','qui peut contester la version officielle','qui fixe la valeur d’un échange','qui a les moyens de refuser','qui a le droit de transmettre ce savoir','qui fixe les délais et qui en subit le coût','qui peut rompre un accord sans perdre ses ressources','quelles promesses restent impossibles à vérifier','qui conserve le pouvoir de décider dans l’ombre'
];
const signMethod=(i,z)=>planet(i)+' en '+Z[z][0]+' '+sadimSignReadings[i][z]+'.';
const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('fr',{granularity:'sentence'}):null;
// One register per reading. Never modify a quote, a calculation or stored data.
function prose(root,c,text,cls){
 if(!text)return;
 const segments=segmenter?Array.from(segmenter.segment(text),a=>a.segment):text.split(/(?<=[.!?])\s+/);
 const lines=[];
 for(const s of segments){
  const line=s.trim().replace(/\s+/g,' '),key=line.toLocaleLowerCase('fr').replace(/[.!?]+$/,'');
  if(!key||c.sentences.has(key))continue;
  c.sentences.add(key);lines.push(line);
 }
 if(lines.length)return add(root,'p',lines.join(' '),cls);
}
function relativeMotion(x){
 const m=x.m;
 return m.state==='exact'?'atteint son degré exact':m.state==='appliquant'?'se précise':m.state==='séparant'?'perd en exactitude':'varie très peu';
}
function geometry(x){
 const a=purposes[x.i],b=purposes[x.j];
 if(x.i===x.j)return [
  'Le retour remet en jeu la possibilité de '+a+'. Les conditions ont changé depuis le début du cycle.',
  'À l’opposition, la possibilité de '+a+' se mesure aux exigences de la partie adverse.',
  'Le carré met à l’épreuve les moyens choisis pour '+a+'.',
  'Au trigone, il devient plus facile de '+a+', y compris par des voies déjà empruntées.',
  'Le sextile offre une seconde voie pour '+a+'.',
  'Le quinconce révèle le coût des adaptations nécessaires pour '+a+'.'
 ][x.k];
 return [
  'Un même geste peut servir à '+a+' et à '+b+'. La difficulté apparaît si l’une de ces fins devient la condition de l’autre.',
  'Dans une négociation, les rôles peuvent se répartir entre deux personnes. L’une cherche à '+a+', l’autre à '+b+'. Que se passe-t-il si aucune ne peut changer de place ?',
  'Comment '+a+' quand il faut en même temps '+b+' ? Le conflit devient tangible dès que les deux exigences sollicitent le même temps ou le même budget.',
  'La facilité avec laquelle on peut '+a+' pour ensuite '+b+' tient parfois à des appuis si familiers qu’ils passent inaperçus.',
  'Les moyens engagés pour '+a+' peuvent aussi servir à '+b+'. Encore faut-il pouvoir négocier les conditions de cette coopération.',
  'Les moyens employés pour '+a+' peuvent alourdir le travail nécessaire pour '+b+'. Sur qui retombe le supplément de travail ?'
 ][x.k];
}
function phaseReading(x){
 const m=x.m;
 if(m.bounded)return sadimCycles.sense(x,m);
 if(x.k<2&&m.state==='exact')return x.k===0?'Les deux longitudes coïncident. Le nouveau point de départ réunit deux rythmes qui vont de nouveau diverger.':'Les deux astres se font face à 180°. Ce qui a été engagé à la conjonction se mesure à ses effets sur l’autre partie.';
 const a=purposes[m.a],b=purposes[m.b];
 const direct=m.phase<180;
 const first=[
 'Au début du cycle, une même décision engage à la fois la possibilité de '+a+' et celle de '+b+'.',
 'À l’approche du demi-tour zodiacal, deux exigences se font face. Qui peut '+a+' sans empêcher l’autre de '+b+' ?',
 'Au premier carré, la volonté de '+a+' rencontre les conditions matérielles qu’il faudrait réunir pour '+b+'. C’est la viabilité du projet qui se joue ici.',
 'Au premier trigone, les moyens acquis pour '+a+' permettent aussi de '+b+'. Le soutien peut se transformer en habitude.',
 'Le premier sextile ouvre une possibilité d’alliance entre deux objectifs, '+a+' et '+b+'. Les conditions du partage restent à écrire.',
 'En deçà de l’opposition, les efforts consentis pour '+a+' laissent encore ouverte la question des moyens de '+b+'.'
 ];
 const last=[
 'Dans les derniers degrés du tour zodiacal, que reste-t-il de la marge acquise pour '+a+' si les conditions changent pour '+b+' ?',
 'Au-delà de l’opposition, le coût de l’accord devient lisible. Que faut-il céder pour '+a+' sans renoncer à '+b+' ?',
 'Au dernier carré, une règle qui permettait de '+b+' peut désormais empêcher de '+a+'. La difficulté est de la modifier sans perdre ce qu’elle protégeait.',
 'Le trigone de retour donne une seconde utilité aux moyens acquis pour '+b+'. Ils peuvent désormais servir à '+a+'.',
 'Le sextile de retour pose la question de la transmission. Les moyens mobilisés pour '+b+' peuvent-ils encore servir à '+a+' quand les partenaires changent ?',
 'Au-delà de l’opposition, le compromis qui permet de '+a+' réclame parfois un travail supplémentaire pour '+b+'. Qui prend ce travail en charge ?'
 ];
 return (direct?first:last)[x.k];
}
function aspectBySign(x){
 const gap=Math.min(Math.abs(x.za-x.zb),12-Math.abs(x.za-x.zb));
 if(gap*30===A[x.k][1])return '';
 const link=['occupent le même signe','sont dans des signes voisins','sont en sextile par signe','sont en carré par signe','sont en trigone par signe','occupent deux signes qui ne se voient pas selon les aspects classiques','sont en opposition par signe'][gap];
 return 'Le calcul en degrés donne '+indefinite[x.k]+(x.i===7?', alors qu’':', alors que ')+subj(x.i)+' et '+subj(x.j)+' '+link+'. La proximité de la limite du signe explique ce décalage.';
}
function connected(x,net,ruler,used){
 const related=[...new Set([...net.byPlanet[x.i],...net.byPlanet[x.j]])].filter(y=>pair(y)!==pair(x));
 const external=y=>[y.i,y.j].find(i=>i!==x.i&&i!==x.j);
 const score=y=>y.rank+(related.some(z=>z!==y&&external(y)===external(z))?42:0)+
  ([R[x.za],R[x.zb],ruler].includes(external(y))?16:0)+(y.k===5?-8:0)-
  (used?.has(pair(y))?36:0);
 return related.sort((a,b)=>score(b)-score(a)||a.error-b.error);
}
function patternOf(edges){
 const type=edges.map(y=>y.k).sort().join('');
 const apex=k=>edges.filter(e=>e.k===k).flatMap(e=>[e.i,e.j]).find((n,i,a)=>a.indexOf(n)!==i);
 switch(type){
  case '000':return 'Les trois conjonctions forment un foyer commun. Attribuer le geste à une seule planète effacerait les deux autres mobiles.';
  case '122':return planet(apex(2))+' occupe le sommet du carré en T. C’est par cette planète que les deux pôles de l’opposition se disputent les moyens d’agir.';
  case '333':return 'Dans ce grand trigone, le soutien circule dans les trois sens. Un groupe qui se suffit à lui-même peut aussi devenir difficile à rejoindre.';
  case '455':return 'Les deux quinconces convergent vers '+subj(apex(5))+'. Dans cette figure appelée Yod, le coût des ajustements se concentre au sommet.';
  case '134':return 'Le trigone et le sextile offrent à l’opposition une issue par la négociation avec un tiers.';
  case '344':return planet(apex(4))+' relie les deux bouts du trigone par deux sextiles. C’est le point où une facilité peut devenir un projet commun.';
  default:return '';
 }
}
function synthesis(x,c,p){
 const net=c.net,home=i=>c.h.house(c.n[i]),m=x.m;
 const linked=connected(x,net,c.r,c.pivots);
 const y=linked[0];
 p(phaseReading(x));
 if(!m.bounded&&m.rate<0)p('Dans le cycle '+N[m.a]+'–'+N[m.b]+', l’angle diminue actuellement. Un même degré peut donc être franchi plusieurs fois avant que la figure se défasse.');

 p(aspectBySign(x));
 if(y){
  c.pivots.add(pair(y));
  const pivot=[y.i,y.j].find(i=>i===x.i||i===x.j),third=y.i===pivot?y.j:y.i;
  const other=linked.find(z=>z!==y&&(z.i===third||z.j===third));
  const pattern=other?patternOf([x,y,other]):'';
  const a=fullAspect(x),b=fullAspect(y);
  let movement=cap(a)+' '+relativeMotion(x)+' tandis que '+b+' '+relativeMotion(y)+'.';
  if(m.state===y.m.state){
   const first=x.i===pivot?x.j:x.i;
   const direction=m.state==='appliquant'?'se rapprochent de leur degré exact':m.state==='séparant'?'s’éloignent de leur degré exact':m.state==='exact'?'sont exacts au même instant':'varient à peine';
   movement=planet(pivot)+' participe à deux aspects qui '+direction+', '+indefinite[x.k]+' avec '+subj(first)+' et '+indefinite[y.k]+' avec '+subj(third)+'.';
  }
  const issue='en maison '+home(third)+', '+subj(third);
  const action=[
   'met en rapport '+topics[pivot]+' et '+topics[third],
   'fait entendre une objection qui porte sur '+topics[third],
   'oppose une contrainte supplémentaire à la possibilité de '+purposes[pivot],
   'met à disposition des appuis dans un domaine précis, '+scenes[home(third)-1],
   'ouvre une piste de coopération qui concerne '+axis[home(third)-1],
   'déplace le problème vers un autre terrain, '+scenes[home(third)-1]
  ][y.k];
  const impact=cap(issue)+' '+action+'. Reste à savoir '+thirdIssue[third]+'.';
  const role=third===c.r?' '+planet(third)+' gouverne aussi l’Ascendant, ce qui engage directement la manière de prendre position.':'';
  const closure=other?' '+cap(fullAspect(other))+' ferme la figure.':'';
  p(movement+' '+impact+role+closure+(pattern?' '+pattern:''));
 }else p('Dans l’orbe retenu, aucun autre aspect ne prolonge '+fullAspect(x)+'. Les maîtres des signes permettent de suivre indirectement ses liens avec le reste du thème.');
 const closest=[...linked].sort((a,b)=>a.error-b.error)[0];
 if(closest&&closest!==y&&closest.error<1){
  p('Un autre lien mérite attention à moins d’un degré d’orbe. '+cap(fullAspect(closest))+' '+relativeMotion(closest)+' et met en jeu '+topics[closest.i]+' et '+topics[closest.j]+'.');
 }
 const facts=net.traditional.points;
 for(const i of [x.i,x.j]){
  const {z,major,ruler,minor,house}=facts[i],what=planet(i)+' en '+Z[z][0];
  const own=minor.length?' À ce degré, '+subj(i)+' possède aussi une dignité de '+minor.join(' et de ')+'.':'';
  let why='';
  if(i===2&&z===5)why='En Vierge, Mercure réunit domicile et exaltation. La précision du langage peut y devenir une forme d’autorité, notamment en maison '+house+'.';
  else if(i===2&&z===11)why='En Poissons, Mercure est à la fois en exil et en chute. Jupiter, en maison '+home(5)+', indique à quelles convictions la parole emprunte son autorité.';
  else if(major.includes('Domicile'))why=what+' est en domicile. En maison '+house+', '+subj(i)+' dispose de ses propres moyens pour '+purposes[i]+'.';
  else if(major.includes('Exaltation'))why=what+' est en exaltation. La place accordée à cette fonction en maison '+house+' peut dépasser le pouvoir de décision dont elle dispose.';
  else if(/Exil|Chute/.test(major))why=what+' est en '+(major.includes('Exil')?'exil':'chute')+'. Pour '+purposes[i]+', il faut compter avec les ressources '+gen(ruler)+' en maison '+home(ruler)+'.';
  if(!why&&minor.length)why=what+' dispose ici d’une dignité de '+minor.join(' et de ')+'. Elle donne un appui local à la possibilité de '+purposes[i]+'.';
  else if(why)why+=own;
  if(why)p(why);
  if(facts[i].main===(i===x.i?x.j:x.i)){
   const j=i===x.i?x.j:x.i;
   const element=['de feu','de terre','d’air','d’eau'][z%4];
   p('Dans ce thème '+(net.traditional.day?'diurne':'nocturne')+', '+subj(j)+' en maison '+home(j)+' gouverne la triplicité '+element+' dont relève '+subj(i)+' en '+Z[z][0]+'.');
  }
 }
 return linked;
}
const natalName=i=>['ton Soleil natal','ta Lune natale','ton Mercure natal','ta Vénus natale','ton Mars natal','ton Jupiter natal','ton Saturne natal','ton Uranus natal','ton Neptune natal','ton Pluton natal'][i];
const questionsByHouse=[
 'Qui a le dernier mot sur la manière dont tu te présentes ?',
 'Après les frais et les heures de préparation, quelle part de la somme annoncée te revient ?',
 'Quelle version des faits circule, et qui a eu la possibilité de la corriger ?',
 'Qui peut disposer du lieu et qui en assure l’entretien ?',
 'Que resterait-il possible de créer sans devoir en justifier la rentabilité ?',
 'Si le délai raccourcit, quelle tâche peut réellement disparaître et qui absorbe le reste ?',
 'Quel recours reste à la personne qui a le plus à perdre en refusant cet accord ?',
 'Si l’engagement est interrompu, qui conserve les droits et qui hérite des frais ?',
 'Qui peut faire reconnaître son expérience comme un savoir, même sans titre officiel ?',
 'Les moyens de décision suivent-ils la responsabilité qu’on te demande de prendre ?',
 'Quelle voix manquerait au vote si le lieu ou l’heure de la réunion changeait ?',
 'De quelles conditions matérielles dépend la possibilité de rester indisponible ?'
];
const axis=[
 'la marge que tu as pour décider en ton nom','le revenu dont tu peux réellement disposer','ce qui se dit dans ton entourage immédiat','les conditions dans lesquelles tu habites un lieu','le temps que tu peux consacrer au désir ou à la création','le partage des tâches et des horaires','les engagements pris à deux','la part de risque que chacun assume','les savoirs et les convictions que tu transmets','le pouvoir attaché à ta fonction publique ou professionnelle','les solidarités sur lesquelles tu peux compter','le travail qui se poursuit à l’abri des regards'
];
const clock=t=>consultationTime(t).replace(':',' h ');
function timing(x,natal){
 const which=natal?article[x.k]+' entre '+subj(x.i)+' en transit et '+natalName(x.j):fullAspect(x);
 if(x.exact)return 'À '+clock(x.time)+', '+which+' atteint son degré exact.';
 const speed=Math.abs(x.m.rate);
 const gap=sadimCycles.fmt(x.error,2)+'°';
 if(speed<.0001)return cap(which)+' varie à peine, à '+gap+' de l’exactitude.';
 return cap(which)+' '+(x.m.state==='appliquant'?'se resserre':'se défait')+' avec un orbe de '+gap+'.';
}
function daySynthesis(root,c,sky,per,phase,today){
 const say=t=>prose(root,c,t,'day-synthesis');
 const moonHouse=c.h?.house(c.v[1]),moonSign=Math.floor(c.v[1]/30);
 const slow=per.find(x=>x.i>=5),main=slow||per.find(x=>x.i!==1)||per[0];
 const moon=per.filter(x=>x.i===1);
 const lunar=moon.find(x=>x.j===main?.j)||moon.find(x=>c.net.byPlanet[x.j].some(y=>[y.i,y.j].includes(main?.j)))||moon[0];
 const first=sky.filter(x=>x.exact).sort((a,b)=>a.time-b.time)[0]||sky[0];
 if(today&&main){
  const i=main.i,j=main.j,h=main.natalHouse,w=main.transitHouse;
  const importance=j===c.lord?' Le transit touche directement le maître de ton année de profection.':j===c.r?' Il touche le maître de ton Ascendant.':ang(h)?' La planète natale occupe une maison angulaire.':'';
  const start=slow?'Le mouvement de fond vient '+gen(i):'Le transit le plus marqué est celui '+gen(i);
  say(start+' en '+Z[main.za][0]+', en maison '+w+'. '+cap(article[main.k])+' avec '+natalName(j)+' met en jeu '+axis[h-1]+'.'+importance);
  say(priorityWindow(main,c));
  const ruled=c.ruled(j).filter(a=>a!==w&&a!==h);
  const downstream=ruled.length?' Comme '+subj(j)+' gouverne aussi la maison '+ruled[0]+', les conséquences peuvent se lire ailleurs, dans '+scenes[ruled[0]-1]+'.':'';
  const logic=[
   'Les deux enjeux se trouvent concentrés dans le même choix.',
   'Le partage des rôles devient décisif. L’accord peut sembler équilibré sur le papier et laisser tout le risque à une seule partie.',
   'La contradiction tient aux moyens disponibles. Satisfaire une exigence risque de se faire aux dépens de l’autre.',
   'Le trigone donne un avantage à ce qui est déjà en place. Les personnes qui disposent des meilleurs relais sont aussi les premières à en bénéficier.',
   'Une coopération devient envisageable si les deux parties peuvent en négocier les modalités.',
   'Le point le moins visible est le coût des ajustements consentis pour maintenir la situation.'
  ][main.k];
  say(judgement[i]+' '+logic+downstream+' '+questionsByHouse[h-1]);
  if(lunar&&main!==lunar){
   const echo=lunar.j===j?'Les deux transits touchent la même position natale. Le passage bref de la Lune peut rendre sensible en quelques heures ce qui se négocie sur une durée plus longue.':
    c.net.byPlanet[j].find(y=>[y.i,y.j].includes(lunar.j));
   const link=typeof echo==='string'?echo:echo?'Les deux transits sollicitent les deux extrémités '+['de la conjonction','de l’opposition','du carré','du trigone','du sextile','du quinconce'][echo.k]+' entre '+subj(echo.i)+' et '+subj(echo.j)+' dans ton thème.':'Ce passage concerne plus directement '+axis[lunar.natalHouse-1]+'.';
   say((lunar.exact?'À '+clock(lunar.time):'Sur un temps plus court')+', la Lune forme '+indefinite[lunar.k]+' avec '+natalName(lunar.j)+'. '+link);
  }
 }else if(first){
  const focus=sky.find(x=>x!==first&&[x.i,x.j].some(i=>i===first.i||i===first.j));
  if(today)say(timing(first,false)+' '+(focus?'Ce passage mérite d’être rapproché '+['de la conjonction','de l’opposition','du carré','du trigone','du sextile','du quinconce'][focus.k]+' entre '+subj(focus.i)+' et '+subj(focus.j)+'.':''));
 }
 if(!today){
  const diff=(phase+360)%90;
  const next=['le premier quartier','la pleine lune','le dernier quartier','la nouvelle lune'][Math.floor(phase/90)];
  say('Il reste '+sadimCycles.fmt(90-diff,1)+'° de longitude relative avant '+next+'. La Lune se trouve à '+sadimCycles.fmt(c.v[1]%30)+'° en '+Z[moonSign][0]+'.');
  return;
 }
 const m=R[moonSign],z=Math.floor(c.v[m]/30);
 const anchor=m===1?'La Lune est dans son domicile en Cancer.':planet(m)+', qui gouverne le signe de la Lune, se trouve en '+Z[z][0]+'.';
 const lunation=phase<180?'La Lune parcourt la moitié croissante de son cycle.':'La Lune parcourt la moitié décroissante de son cycle.';
 say(lunation+' '+anchor+(today&&moonHouse?' Le passage de la Lune en maison '+moonHouse+' met l’accent sur '+axis[moonHouse-1]+'.':' En '+Z[moonSign][0]+', la Lune '+sadimSignReadings[1][moonSign]+'.'));
}
const dayKeys=[
 'la place que tu peux revendiquer','les conditions de ton repos','ce que tu es libre de dire ou de signer','la valeur que tu attribues à un lien','ta marge de manœuvre dans un conflit','les perspectives qui te sont réellement ouvertes','les obligations dont tu dois répondre','ta liberté de changer de méthode','la confiance que tu places dans une promesse','la part de pouvoir que tu acceptes de déléguer'
];
const movingKeys=[
 'ce que la situation rend public','le besoin de sécurité qui se manifeste dans l’immédiat','ce qui vient d’être dit ou écrit','la contrepartie offerte','la pression pour agir','la possibilité de prendre plus de place','le poids des engagements antérieurs','la remise en cause des règles','la part d’incertitude d’une promesse','la concentration des moyens de décision'
];
const judgement=[
 'L’enjeu est de savoir si le bénéfice de la décision revient à la personne qui en portera la responsabilité.',
 'Le délai pour répondre importe ici autant que la réponse. Un choix pris sous la pression de la fatigue n’engage pas les mêmes ressources.',
 'La formulation compte. Une réserve dite oralement peut disparaître dès qu’une autre personne rédige le compte rendu.',
 'Le prix proposé et la valeur du lien peuvent se confondre. Ce qui a été offert une fois peut devenir une prestation attendue.',
 'L’urgence avantage souvent la personne qui dispose déjà des moyens d’agir. Il reste à établir qui décide du moment de passer à l’acte.',
 'Une ouverture peut prendre la forme d’une proposition flatteuse. Pour en apprécier la portée, il faut savoir de quel temps et de quels moyens tu disposerais vraiment.',
 'La durée est décisive. Un effort soutenable une semaine ne l’est pas nécessairement pendant toute la durée d’un accord.',
 'La possibilité de renégocier les règles après le premier essai change la portée de l’engagement initial.',
 'Ce qui demeure implicite dans un accord laisse à chacun la possibilité d’y entendre une promesse différente.',
 'Le rapport de force se mesure au sort réservé aux ressources communes quand une partie décide de se retirer.'
];
function transitReading(x,c){
 const a=movingKeys[x.i],b=dayKeys[x.j];
 const lead=[
  'Dans cette conjonction, '+a+' touche directement '+b+'.',
  'L’opposition place face à face '+a+' et '+b+'. La répartition des rôles peut faire passer une divergence d’intérêts pour une incompatibilité personnelle.',
  'Ce carré signale un point de friction entre '+a+' et '+b+'.',
  'Le trigone crée une continuité entre '+a+' et '+b+'. Ce qui fonctionne déjà peut ainsi se consolider sans être rediscuté.',
  'Le sextile ouvre une négociation entre '+a+' et '+b+'. La manière de formuler la première proposition compte ici autant que la réponse.',
  'Le quinconce introduit un décalage entre '+a+' et '+b+'. Quelqu’un doit en absorber le coût pratique.'
 ][x.k];
 const direct=c.ruled(x.j).filter(h=>h!==x.natalHouse&&h!==x.transitHouse);
 const tie=direct.length?' La maîtrise de la maison '+direct[0]+' par '+subj(x.j)+' étend cet enjeu à un autre domaine, '+axis[direct[0]-1]+'.':'';
 const who=x.i===x.j?'Dans ce dialogue entre deux positions '+gen(x.i)+', '+movingKeys[x.i]+' remet en jeu '+dayKeys[x.j]+'.':lead;
 return who+tie;
}
function annual(c){
 const h=sadimAge(c.p,c.t)%12+1,z=(c.h.z+h-1)%12,r=c.lord;
 const stage=c.h.house(c.n[r]);
 return 'Depuis ton dernier anniversaire, la profection met au premier plan la maison '+h+' en '+Z[z][0]+'. Son maître, '+subj(r)+', occupe la maison '+stage+' à la naissance. '+(h===stage?'Le maître de l’année revient donc sur son propre terrain, '+axis[h-1]+'.':'Cette année, '+axis[h-1]+' entre en relation avec '+axis[stage-1]+'.');
}
function cycleAppendix(c,el,l,today){
 const {pos,retro,ingresses,stations,eclipses,mutual,chains}=sadimCycleData(c.t);
 const box=add(el,'section','','cycle-note');
 add(box,'h2','Cycles et changements de rythme');
 function entry(root,title,meta,body){
  const item=add(root,'section','','daily-essay');add(item,'h3',title);add(item,'small',meta);
  if(!today)prose(item,c,body);
  return item;
 }
 for(const [time,kind,typ] of eclipses){
  const v=natalPositions(time),solar=kind==='solar',i=solar?0:1;
  const e=entry(l,'Éclipse '+(solar?'solaire ':'lunaire ')+typ,consultationTime(time)+' · '+Z[Math.floor(v[0]/30)][0]+' / '+Z[Math.floor(v[1]/30)][0],solar?'La conjonction des luminaires se produit près de l’axe des nœuds lunaires.':'La pleine lune a lieu au voisinage des nœuds lunaires.');
  const g=add(e,'div','','daily-symbols');sadimCalligraphicGlyphs(g,{i:0,k:solar?0:1,j:1});e.prepend(g);
  if(c.n&&today)prose(e,c,'Le degré de cette éclipse se situe dans ta maison '+c.h.house(v[i])+'.');
 }
 for(const e of stations){
  const v=natalPositions(e.t)[e.i];
  entry(box,planet(e.i)+(e.direct?' reprend sa marche directe':' devient rétrograde'),consultationTime(e.t)+' · '+Z[Math.floor(v/30)][0],
    'À cette station, la vitesse apparente '+gen(e.i)+' change de signe à '+sadimCycles.fmt(v%30)+'° en '+Z[Math.floor(v/30)][0]+'. Les aspects proches de ce degré peuvent avoir plusieurs passages exacts.');
 }
 for(const e of ingresses){
  const r=R[e.from],s=R[e.to];
  entry(box,planet(e.i)+' entre en '+Z[e.to][0],consultationTime(e.t)+' · '+Z[e.from][0]+' – '+Z[e.to][0],
   (r===s?planet(r)+' conserve la maîtrise des deux signes.':'En quittant le signe précédent, '+subj(e.i)+' passe de la maîtrise '+gen(r)+' à celle '+gen(s)+'.')+' La nouvelle position concerne '+cultural[e.i]+'.');
 }
 if(retro.length){
  const d=add(box,'details','','cycle-disclosure');add(d,'summary','Rétrogradations en cours');
  for(const i of retro){
   add(d,'h3',N[i]+' en '+Z[Math.floor(pos[i]/30)][0]);
   add(d,'small',sadimCycles.fmt(pos[i]%30,3)+'° · '+sadimCycles.fmt(sadimVelocity(c.t,i),4)+'°/jour');
   if(!today)prose(d,c,'La longitude '+gen(i)+' décroît. En '+Z[Math.floor(pos[i]/30)][0]+', cette rétrogradation concerne notamment '+cultural[i]+'.');
  }
 }
 const d=add(box,'details','','cycle-disclosure');add(d,'summary','Dispositeurs et réceptions mutuelles');
 add(d,'small','Ordre des maîtrises traditionnelles · retour au même nom en fin de chaîne');
 for(const path of chains)add(d,'p',path.map(i=>N[i]).join(' → '),'cycle-chain');
 for(const [i,j] of mutual){
  add(d,'h3',N[i]+' et '+N[j]);
  if(!today)prose(d,c,planet(i)+' occupe un domicile '+gen(j)+' et réciproquement. Cette réception met en rapport '+topics[i]+' et '+topics[j]+'.');
 }
 if(!mutual.length)add(d,'small','Aucune réception mutuelle par domicile');
}

// A daily reading follows the day's decisions. SKY treats the collective cycle.
// TRANSITS follows the natal chain and the timing of its actual passages.
const cultural=[
 'la reconnaissance publique du travail','la distribution du temps de repos et du soin','les canaux de diffusion de l’information','la fixation du prix des biens et des services','les moyens matériels de la contestation','les institutions qui légitiment et transmettent le savoir','les règles qui distribuent les responsabilités','les ruptures dans l’organisation collective','les récits autour desquels se construit une adhésion','le contrôle de ressources dont plusieurs groupes dépendent'
];
const byHouse=[
 'La possibilité de prendre la parole en son nom dépend quelquefois d’un statut attribué par d’autres.',
 'Un montant annoncé ne dit rien du revenu qui reste une fois retranchés les frais engagés.',
 'Une discussion informelle peut infléchir une décision bien avant qu’elle ne soit consignée par écrit.',
 'Les conditions de logement déterminent parfois qui peut accepter de se déplacer et qui doit rester sur place.',
 'Le droit de recommencer sans résultat immédiat suppose du temps, un lieu et des moyens.',
 'La souplesse accordée à une personne peut signifier une permanence supplémentaire pour une autre.',
 'La clause la plus révélatrice d’un contrat est parfois celle qui règle la sortie de l’une des parties.',
 'Partager une dépense et se porter garant engagent deux degrés très différents de responsabilité.',
 'Celui qui définit les critères de compétence décide en partie qui pourra enseigner.',
 'Il est possible de répondre publiquement d’une décision que l’on n’avait pas les moyens de modifier.',
 'Le soutien d’un réseau se mesure aussi à sa capacité à accueillir une voix dissidente.',
 'Une absence peut être interprétée comme un retrait volontaire quand elle tient à une exclusion.'
];
const dated=t=>new Intl.DateTimeFormat('fr-FR',{timeZone:consultationZone(),day:'numeric',month:'long',year:'numeric'}).format(t);
function cyclePosition(x){
 const m=x.m;
 if(m.bounded){
  if(m.a===2&&m.b===3)return 'La distance entre Mercure et Vénus varie avec leurs élongations respectives au Soleil. Elle ne décrit pas un tour complet du zodiaque.';
  return 'Au voisinage de cette conjonction '+(m.rate<0?'inférieure':'supérieure')+', la longitude '+gen(m.a)+' '+(m.rate<0?'recule':'avance')+' par rapport à celle du Soleil.';
 }
 if(m.state==='exact'&&x.k<2)return x.k===0?'Les deux astres occupent la même longitude écliptique.':'Les deux longitudes sont distantes d’un demi-tour.';
 return 'L’angle '+N[m.a]+'–'+N[m.b]+' se situe dans la moitié '+(m.phase<180?'croissante':'décroissante')+' du cycle et '+(Math.abs(m.rate)<.0001?'varie à peine':m.rate<0?'diminue momentanément':'augmente actuellement')+'.';
}
function collectiveReading(x,c,long,say){
 const m=x.m,v=x.pos;
 m.meetings=sadimCycles.neighbours(x.time,m);
 const prev=m.meetings.prev,next=m.meetings.next;
 const a=cultural[x.i],b=cultural[x.j];
 const link=[
  'Il devient difficile de dissocier '+a+' et '+b+'.',
  'Le partage des rôles fait apparaître une opposition entre '+a+' et '+b+'.',
  'La tension entre '+a+' et '+b+' peut se lire dans les arbitrages de moyens.',
  'Une même infrastructure peut soutenir à la fois '+a+' et '+b+'. Qui en contrôle l’accès ?',
  'Un rapprochement devient possible entre deux champs qui ont chacun leur logique, '+a+' et '+b+'.',
  'Une mesure qui concerne '+a+' peut avoir un effet imprévu sur '+b+'.'
 ][x.k];
 if(long){
  const hist=prev?'La précédente conjonction en longitude '+gen(m.a)+' et '+gen(m.b)+' date du '+dated(prev.time)+'.':'La conjonction précédente de ce couple sort de la période couverte par les éphémérides.';
  const after=next?'La prochaine rencontre en longitude se situe le '+dated(next.time)+'.':'La prochaine conjonction n’est pas datable dans les limites de la table.';
  say(hist+' '+cyclePosition(x)+' '+after);
  say(link);
  const l=R[x.za],r=R[x.zb];
  const rulers=l===r?planet(l)+' est le dispositeur commun des deux astres et se trouve en '+Z[Math.floor(v[l]/30)][0]+'.':
   'Les deux chaînes de maîtrise partent '+gen(l)+' en '+Z[Math.floor(v[l]/30)][0]+' et '+gen(r)+' en '+Z[Math.floor(v[r]/30)][0]+'.';
  say(rulers);
 }else{
  say(timing(x,false)+' En '+Z[x.za][0]+', '+subj(x.i)+' '+sadimSignReadings[x.i][x.za]+'. En '+Z[x.zb][0]+', '+subj(x.j)+' '+sadimSignReadings[x.j][x.zb]+'.');
  const moment=m.phase<180;
  const issue=purposes[m.a],other=purposes[m.b];
  const emphasis=[
   'La conjonction réunit dans un même geste deux intentions, '+issue+' et '+other+'.',
   'À l’opposition, qui peut encore '+issue+' si l’autre partie se réserve le droit de '+other+' ?',
   moment?'Le carré croissant met à l’épreuve les moyens réunis pour '+issue+'.':'Le carré décroissant invite à examiner ce qu’il a fallu sacrifier pour '+other+'.',
   moment?'Au trigone croissant, le travail déjà accompli pour '+issue+' peut faciliter la suite.':'Au trigone décroissant, les appuis acquis pour '+other+' peuvent se transmettre à d’autres.',
   moment?'Le sextile croissant favorise une première alliance pour '+issue+'.':'Au sextile décroissant, une expérience commune peut servir de point d’appui pour '+other+'.',
   'Le quinconce fait ressortir un coût indirect. Que faut-il réorganiser pour '+issue+' ?'
  ][x.k];
  say(sadimCollectiveScenes[pair(x)]+' '+emphasis);
 }
 const y=connected(x,sadimCycles.chart(x.time,v),-1,c.pivots)[0];
 if(y){
  c.pivots.add(pair(y));
  const third=[y.i,y.j].find(i=>i!==x.i&&i!==x.j),shared=third===y.i?y.j:y.i;
  if(long)say('Le second cycle à suivre est celui '+gen(shared)+' et '+gen(third)+'. '+cap(fullAspect(y))+' '+relativeMotion(y)+', à '+sadimCycles.fmt(y.error)+'° de l’exactitude. En arrière-plan se dessine une autre question, '+cultural[third]+'.');
  else say(planet(shared)+' forme aussi '+indefinite[y.k]+' avec '+subj(third)+' en '+Z[Math.floor(v[third]/30)][0]+'. Ce second aspect '+relativeMotion(y)+' et pose la question de savoir '+thirdIssue[third]+'.');
 }
}
// Confronter l'initiative du transit aux conditions de la maison natale.
// Une même maison peut recevoir plusieurs transits le même jour.
const circumstances=[
 'la possibilité de se présenter sous son propre nom',
 'la liberté de disposer de ses revenus une fois les frais déduits',
 'la liberté de répondre sans passer par un intermédiaire',
 'le droit de choisir qui entre chez soi',
 'le temps libre que réclame une envie encore sans forme',
 'la possibilité de choisir son rythme de travail',
 'la capacité de renégocier un accord à deux',
 'la possibilité de répartir les frais en cas de rupture',
 'la possibilité de faire reconnaître un savoir acquis ailleurs',
 'le droit de modifier une décision dont on répond publiquement',
 'la liberté de contester une décision de groupe',
 'la possibilité de se retirer sans perdre ses appuis'
];
function transitStudy(b,x,c,say){
 const i=x.i,j=x.j,from=x.transitHouse,to=x.natalHouse;
 const fixed=c.net.byPlanet[j].find(a=>a.i===i||a.j===i)||c.net.byPlanet[j][0];
 const ruler=R[x.zb],house=c.h.house(c.n[ruler]);
 const sign=Z[x.za][0];
 say('Depuis la maison '+from+' en '+sign+', '+subj(i)+' forme '+indefinite[x.k]+' avec '+natalName(j)+' en '+Z[x.zb][0]+', en maison '+to+'. '+geometry(x));
 const stake=circumstances[to-1];
 const act=[
  'signer une décision au nom des autres','prendre le relais auprès d’un proche',
  'rédiger les termes d’un accord','fixer le prix d’un travail',
  'interrompre une tâche devenue trop lourde','accepter une invitation à transmettre son expérience',
  'tenir un engagement de longue durée','changer une règle sans attendre la prochaine échéance',
  'tenir une promesse dont les termes restent flous','reprendre la main sur un budget partagé'
 ][i];
 const angle=[
  'la question de la reconnaissance','le besoin de repos','le poids des mots choisis',
  'la valeur du lien','la marge de refus','le champ des possibles','la durée de l’engagement',
  'la liberté de changer d’avis','la part de confiance accordée sans garantie','le contrôle des ressources'
 ][j];
 const frame=[
  'Quand il faut '+act+', '+angle+' devient indissociable d’un enjeu de la maison '+to+', '+stake+'.',
  'Pour '+act+', les deux parties mesurent-elles de la même façon '+angle+' ? Leur désaccord peut porter sur '+stake+'.',
  'Dès qu’il faut '+act+', il devient difficile de séparer deux questions qui réclament des arbitrages différents, '+angle+' et '+stake+'.',
  'Un accord tacite sur '+angle+' peut suffire pour '+act+'. Cet accord préserve-t-il aussi '+stake+' ?',
  'Pour '+act+', un accord sur un premier point, '+angle+', peut en débloquer un second, '+stake+'.',
  'S’il faut '+act+', qui prend en charge les ajustements que réclame '+angle+' ? Le coût peut se mesurer à ce qui se perd en chemin, par exemple '+stake+'.'
 ][x.k];
 say(byHouse[to-1]);
 say(frame);
 if(fixed){
  const k=fixed.i===j?fixed.j:fixed.i;
  const compare=fixed.k===x.k?
   (k===i?'Les mêmes astres reprennent aujourd’hui le même angle, mais seule la position natale '+gen(j)+' reste fixe.':planet(i)+' reprend ainsi, en transit, l’angle que formait '+subj(k)+' à la naissance.') :
   ['La conjonction actuelle concentre la décision sur un seul point, là où le lien natal engageait aussi la possibilité de ',
    'Avec l’opposition actuelle, une autre partie peut désormais revendiquer le droit de ',
    'Le carré actuel met à l’épreuve les moyens dont tu disposes pour ',
    'Le trigone actuel facilite le recours à des appuis déjà mobilisés pour ',
    'Le sextile actuel ouvre une piste de coopération pour ',
    'Le quinconce actuel rend plus sensible le travail supplémentaire nécessaire pour '][x.k]+purposes[k]+'.';
  say(cap(natalName(j))+' est déjà en relation avec '+subj(k)+' par '+indefinite[fixed.k]+' à '+sadimCycles.fmt(fixed.error)+'° d’orbe. '+compare+' La maison '+c.h.house(c.n[k])+' intervient également à travers '+axis[c.h.house(c.n[k])-1]+'.');
 }
 const role=R[x.za],z=Math.floor(x.pos[role]/30);
 const now=role===i?planet(i)+' transite dans son propre domicile.':'En '+sign+', '+subj(i)+' dépend '+gen(role)+', actuellement en '+Z[z][0]+'.';
 const then=planet(ruler)+' gouverne le signe natal '+gen(j)+'. La maison '+house+' renseigne sur les moyens en jeu, notamment '+axis[house-1]+'.';
 say(now+' '+then);
 const action=passageDates(x,c,'personal');
 if(action)add(b,'small',action+' · '+consultationZone(),'sadim-natal-orb');
 const current=computeAspects(x.pos,5).find(a=>a.i===i||a.j===i);
 if(current){
  const m=sadimCycles.motion(current,x.pos,x.pos.map((_,k)=>sadimVelocity(x.time,k)));
  const y={...current,m};
  say('Pendant ce passage, '+fullAspect(y)+' '+relativeMotion(y)+' dans le ciel. '+(m.bounded?'Cette proximité au Soleil modifie la lecture du rapport entre '+cultural[y.i]+' et '+cultural[y.j]+'.':'Sur le plan collectif, ce rapprochement met en rapport '+cultural[y.i]+' et '+cultural[y.j]+'.'));
 }
}

function movingReading(b,x,c,type,long){
 const natal=type==='personal',say=t=>prose(b,c,t);
 const m=x.m,instant=x.time??c.t,live=x.pos;
 if(natal&&long){transitStudy(b,x,c,say);return}
 const t=timing(x,natal);
 if(natal){
  const h=x.transitHouse,n=x.natalHouse,i=x.i,j=x.j;
  const locus=h===n?'Les deux positions se rencontrent en maison '+h+', autour d’un même enjeu, '+axis[h-1]+'.':'Le passage '+gen(i)+' en maison '+h+' relie '+axis[h-1]+' à un enjeu de la maison '+n+', '+axis[n-1]+'.';
  say(t+' '+locus);
  say(transitReading(x,c));
  if(x.i===c.lord||x.j===c.lord)say(judgement[i]);
  const hits=c.net.byPlanet[j],y=hits.find(a=>a.i===i||a.j===i)||hits.find(z=>!c.pivots.has(pair(z)))||hits[0];
  if(y)c.pivots.add(pair(y));
  const r=R[x.zb],hr=c.h.house(c.n[r]);
  if(y){
   const k=y.i===j?y.j:y.i;
   const echo=i===k?'Le transit reprend une relation déjà inscrite dans le thème. ':'';
   const relation=['associe son action à celle','se trouve à l’opposé','reçoit un carré','reçoit un trigone','reçoit un sextile','forme un quinconce avec la position'][y.k];
   const reading=['les deux fonctions se mobilisent ensemble','les deux positions ne disposent pas des mêmes moyens de négociation','une décision prise d’un côté oblige à revoir les moyens de l’autre','les habitudes acquises peuvent aussi perpétuer un rapport inégal','une entente suppose une initiative de part ou d’autre','une adaptation est demandée sans que son coût soit toujours reconnu'][y.k];
   say(echo+'À la naissance, '+subj(j)+' '+relation+' '+gen(k)+' en maison '+c.h.house(c.n[k])+'. Dans cette configuration, '+reading+'. '+questionsByHouse[c.h.house(c.n[k])-1]);
  }
  const role=r===i?planet(i)+', qui effectue ce transit,':planet(r);
  say(j===r?cap(natalName(j))+' est en domicile.':role+' gouverne le signe '+gen(j)+' dans ton thème. La maison '+hr+', où se trouve '+subj(r)+' à la naissance, renseigne sur '+axis[hr-1]+'.');
  const moving=computeAspects(live,5).find(z=>z.i===i||z.j===i);
  if(moving){
   const co=sadimCycles.motion(moving,live,live.map((_,k)=>sadimVelocity(instant,k)));
   say('Au même moment dans le ciel, '+fullAspect(moving)+' '+relativeMotion({m:co})+'.');
  }
 }else collectiveReading(x,c,long,say);
}
function natalRich(b,x,c){
 const ha=c.h.house(c.n[x.i]),hb=c.h.house(c.n[x.j]),scene=h=>scenes[h-1];
 const key=pair(x),p=t=>prose(b,c,t);
 p(duos[key]);
 const signature=key+'-'+x.k+'-'+x.za+'-'+x.zb+'-'+ha+'-'+hb;
 const special={
 '24-0-9-9-6-6':'En Capricorne, la conjonction de Mercure et de Mars donne à la parole le poids d’un outil. En maison 6, une consigne précise peut épargner à toute une équipe des heures d’effort. Mais quand tu vois déjà comment faire, combien de temps laisses-tu à quelqu’un pour inventer une autre méthode ?',
 '46-4-9-11-6-8':'Mars en Capricorne sait découper une tâche en gestes réalisables. Saturne en Poissons interroge la limite d’une responsabilité dont personne n’a fixé le terme. Le sextile entre les maisons 6 et 8 se joue, par exemple, quand il faut traduire une promesse d’entraide en heures disponibles, en argent ou en jours de repos.',
 '79-4-9-8-6-5':'Uranus en Capricorne et Pluton en Sagittaire marquent une époque entière. Ce qui singularise ici leur sextile, ce sont les maisons 6 et 5. Changer la répartition du travail, les horaires ou la façon de répéter peut transformer en profondeur ce qu’un groupe se permet de créer. Qui retrouve le goût du jeu quand les règles de production changent ?',
 '38-0-9-9-6-6':'En maison 6, la conjonction de Vénus et de Neptune en Capricorne rapproche le rêve amoureux du travail nécessaire pour lui donner corps. On peut aimer préparer la chambre, réparer une veste, soigner le détail d’un repas. Quand ces gestes deviennent attendus, comment faire reconnaître le temps qu’ils prennent sans perdre le plaisir de les offrir ?',
 '39-4-9-8-6-5':'Entre Vénus en Capricorne en maison 6 et Pluton en Sagittaire en maison 5, le sextile rapproche le soin quotidien et la part plus impérieuse du désir. Il arrive qu’un travail minutieux, repris jour après jour, donne enfin une forme partageable à une obsession créatrice. À qui appartient l’œuvre quand plusieurs personnes ont rendu ce travail possible ?',
 '78-0-9-9-6-6':'La conjonction d’Uranus et de Neptune en Capricorne appartient à une génération. La maison 6 lui donne ici un lieu d’expression très proche, celui du travail ordinaire. Pour juger de la liberté promise par une organisation, regarde sa façon de traiter les imprévus, la fatigue et les temps de pause.',

 '13-4-7-9-4-6':'Avec la Lune en Scorpion en maison 4, une part de l’intimité peut tenir à ce qu’on s’autorise à taire. Vénus en Capricorne, en maison 6, donne du poids aux preuves discrètes et répétées. Le sextile prend vie lorsqu’un arrangement très concret, comme se relayer pour prendre soin d’un proche, permet enfin de baisser la garde chez soi.',
 '17-4-7-9-4-6':'La Lune en Scorpion en maison 4 peut tenir farouchement à la protection de la vie privée. Uranus en Capricorne en maison 6 cherche la faille dans un emploi du temps apparemment immuable. Le sextile ouvre une brèche lorsque des collègues obtiennent ensemble le droit de choisir leurs horaires.',
 '18-4-7-9-4-6':'Entre la maison 4 et la maison 6, la frontière entre l’atmosphère du foyer et celle du travail peut être poreuse. La Lune en Scorpion retient une impression, Neptune en Capricorne lui cherche une forme. Le sextile peut trouver son expression dans un rituel de passage, comme marcher un moment en silence avant de rentrer.',
 '05-0-8-8-5-5':'En Sagittaire, le Soleil et Jupiter partagent la maison 5. Le plaisir de jouer peut devenir une manière de penser à voix haute. Dans une improvisation, par exemple, une intuition assez légère pour être essayée se change en conviction au contact du public. La conjonction rend plus délicat le moment où il faudrait abandonner une idée qui a séduit tout le monde.',
 '37-0-9-9-6-6':'Avec cette conjonction en Capricorne en maison 6, la liberté amoureuse se négocie jusque dans les horaires et les gestes répétés. Un accord très précis sur le temps de chacun peut donner au désir une part d’imprévu que la disponibilité permanente lui enlève.'
 };
 const l=R[x.za],r=R[x.zb],home=i=>c.h.house(c.n[i]);
 const close={
 '13':'Dans ce relais, un détail compte. La personne qui tient le calendrier des visites, prévoit les repas et trouve un remplacement reste de garde même les jours où elle ne vient pas. Du bassin aux genoux, le poids change d’appui bien avant de quitter le corps.',
 '17':'Une astreinte payée à l’un peut supposer la disponibilité gratuite d’un autre au foyer. Le temps de travail se mesure aussi à cette seconde horloge. Au premier appel, les genoux se déplient déjà, le bassin quitte la chaise avant même que la réponse soit donnée.',
 '18':'Le trajet du retour a sa durée propre. Quand il faut enchaîner deux services, l’un payé et l’autre domestique, cette durée disparaît des comptes. Le bassin garde la cadence du premier trajet alors que les genoux amorcent déjà le suivant.',
 '05':'Jupiter en domicile accueille le Soleil en Sagittaire. La liberté de prendre toute la place repose parfois sur une convention tacite du groupe. Les cuisses donnent l’impulsion du saut. Qui dispose encore de l’espace nécessaire pour prendre son élan après le premier passage ?',
 '24':'Mars est exalté en Capricorne. Sa force d’exécution donne du tranchant à Mercure. Une instruction lancée sur une seule expiration peut régler la cadence de dix autres corps. Les genoux plient au signal, bien avant que la voix qui commande ait repris son souffle.',
 '46':'Saturne gouverne ici le signe de Mars. Le créancier peut donc peser sur la cadence du travail jusque dans le choix des horaires. Des genoux aux pieds, la différence entre tenir debout et piétiner tient parfois au droit de prendre une pause.',
 '79':'Dans le passage des genoux aux cuisses, la flexion prépare le bond. Si quelques personnes assurent tous les préparatifs, la liberté d’improviser revient toujours aux mêmes.',
 '38':'La fatigue de rester à genoux pour finir un ourlet donne une mesure du travail que l’enchantement du vêtement achevé efface. Dans les métiers du soin comme dans la vie intime, la vocation sert parfois à justifier la gratuité.',
 '39':'Le générique peut laisser hors champ des journées entières de préparation. Entre les genoux qui amortissent et les cuisses qui propulsent, le saut rend surtout visible l’instant de l’envol.',
 '78':'Un horaire dit flexible peut laisser à l’employeur seul le choix de le modifier. Dans la suspension d’un geste, les genoux restent fléchis. L’attente aussi mobilise de la force.',
 '37':'Deux personnes peuvent convenir de se retrouver à la sortie du travail. Celle qui ignore à quelle heure elle sera libérée risque de passer pour la moins engagée. Les genoux déjà tournés vers la porte, elle attend encore qu’on la relève.'
 };
 const fresh=t=>c.sentences.has(t.trim().toLocaleLowerCase('fr').replace(/[.!?]+$/,''))?'':t;
 const situations=[
 'À l’entrée d’un lieu, certaines personnes passent sans ralentir quand d’autres doivent expliquer leur présence.',
 'Une heure facturée peut en cacher deux autres, consacrées au trajet et à la préparation.',
 'Dans une famille, la personne qui traduit une lettre décide parfois de ce qui sera transmis aux autres.',
 'Le nom qui figure sur le bail ne dit pas toujours qui fait vivre la maison.',
 'Pour qu’une personne dispose d’un soir libre, une autre assure parfois la garde des enfants.',
 'Une pause inscrite au règlement reste théorique si personne ne peut prendre le relais.',
 'Le droit de rompre un accord pèse différemment selon les moyens dont chacun dispose pour partir.',
 'Une signature suffit pour se porter garant. La dette peut survivre des années à la relation.',
 'Un diplôme reconnu de ce côté de la frontière peut perdre toute valeur de l’autre côté.',
 'La personne qui présente un résultat en public reçoit souvent le crédit du travail de toute une équipe.',
 'Fixer une réunion en pleine journée sélectionne déjà les voix qui participeront au vote.',
 'La même porte fermée peut protéger un moment de solitude ou tenir quelqu’un à l’écart des décisions.'
 ];
 if(special[signature]){
  p(special[signature]);p(close[key]);
 }else{
  p(signMethod(x.i,x.za)+' '+signMethod(x.j,x.zb));
  const thread=ha===hb?'En maison '+ha+', cette rencontre concerne '+scene(ha)+'.':'De la maison '+ha+' à la maison '+hb+', le lien se fait entre '+scene(ha)+' et '+scene(hb)+'.';
  p(thread+' '+(fresh(situations[hb-1])||fresh(situations[ha-1])||''));
 }
 const left=home(l),right=home(r);
 const subject=z=>['du Bélier','du Taureau','des Gémeaux','du Cancer','du Lion','de la Vierge','de la Balance','du Scorpion','du Sagittaire','du Capricorne','du Verseau','des Poissons'][z];
 const route=(i,z,h)=>planet(i)+(i===1?', maîtresse ':', maître ')+subject(z)+', occupe la maison '+h+'.';
 const chain=l===r?planet(l)+' gouverne '+(x.za===x.zb?'ce signe':'ces deux signes')+' depuis la maison '+left+', où la question porte sur '+axis[left-1]+'.':route(l,x.za,left)+' '+route(r,x.zb,right);
 const link=left===right?'Leurs ressources convergent vers une même question, '+stakes[left-1]+'.':'Comment concilier '+stakes[left-1]+' et '+stakes[right-1]+' ?';
 if(l!==r&&l===x.j&&r===x.i)p(chain+' Chacune des deux planètes occupe le domicile de l’autre. Cette réception mutuelle rend leurs moyens d’action interdépendants, même lorsque leurs intérêts divergent.');
 else if(key==='13'&&l===4&&r===6&&left===6&&right===8)p('Mars, maître du Scorpion, rejoint Vénus en maison 6. Saturne, maître du Capricorne, se trouve en maison 8. Derrière la question de savoir qui prend soin de qui, une autre se dessine. Qui fournit le temps, qui engage ses ressources et qui se sent ensuite en dette ?');
 else {
  const reading=fresh(chain)+' '+(l===r?'':fresh(link));
  if(reading.trim())p(reading.trim());
 }
 const near=synthesis(x,c,p);
 const tech=add(b,'details','','reading-tech');add(tech,'summary','Cycles, maîtrises, dignités et aspects liés');
 add(tech,'p',sadimCycles.label(x.m,N));
 add(tech,'p',sadimCycles.meetingLine(x.m)).style.whiteSpace='pre-line';
 const {day,horizon,points}=c.net.traditional;
 add(tech,'small',horizon?'Soleil proche de l’horizon. Le choix du maître de triplicité dépend de la précision de l’heure.':day?'Thème diurne · Soleil au-dessus de l’horizon':'Thème nocturne · Soleil sous l’horizon');

 const fmt=sadimCycles.fmt;
 if(x.link)add(tech,'p',x.link+' · domiciles et exaltations');

 for(const [i,z] of [[x.i,x.za],[x.j,x.zb]]){
  const ruler=R[z],hs=c.ruled(i),d=dignity(i,z).label;
  let line=N[i]+' à '+fmt(c.n[i]%30,4)+'° en '+Z[z][0]+' · maison '+home(i)+' · '+(ang(home(i))?'angulaire':[2,5,8,11].includes(home(i))?'succédente':'cadente');
  if(/domicile|exaltation|exil|chute/i.test(d))line+=' · '+d.toLowerCase();
  line+='\nVitesse · '+fmt(c.net.speed[i],4)+'°/jour'+(c.net.speed[i]<0?' · rétrograde':'');
  const point=points[i],trip=point.tri;
  line+='\nTriplicité · '+Z[z][3]+' · '+(horizon?N[trip[0]]+' de jour, '+N[trip[1]]+' de nuit':N[point.main])+' · participation '+gen(trip[2]);
  line+='\nTerme de Ptolémée · '+N[point.term]+' · face · '+N[point.face];
  line+='\nDisposition · '+chainText(i,c.n);


  if(i!==ruler)line+='\nMaître du signe · '+N[ruler]+' en maison '+home(ruler);
  if(hs.length)line+='\nMaisons gouvernées · '+hs.join(' et ');
  add(tech,'p',line).style.whiteSpace='pre-line';
 }
 for(const y of near)add(tech,'p',titleOf(y)+' · orbe '+fmt(y.error,3)+'°\n'+sadimCycles.label(y.m,N)).style.whiteSpace='pre-line';
 if(c.net.edges[0]===x)add(tech,'small','Longitudes géocentriques tropicales, maisons en signes entiers. L’ordre des planètes reste fixe pendant les rétrogradations. L’orbe peut diminuer sans atteindre zéro. Plusieurs conjonctions proches peuvent appartenir au même cycle. Triplicités selon Dorothée, termes selon Ptolémée et faces dans l’ordre chaldéen. Le quinconce et la lecture des phases suivent des conventions modernes.');
 const ex=add(b,'details','','natal-exercise');add(ex,'summary','SOMA · '+natalPractice[x.k][0]);const gestures=['orienter le regard','laisser le poids se déposer','dire un mot à mi-voix','ouvrir la paume','marquer une impulsion du pied','élargir un geste du bras','suspendre un geste','changer de direction','laisser un son se prolonger','resserrer puis desserrer la main'];
 const a=gestures[x.i],d=gestures[x.j];
 const score=[
  'Dans un même temps, '+a+' et '+d+'. Reprendre séparément les deux gestes pour distinguer leur départ.',
  'Sur deux temps opposés, '+a+', puis '+d+'. Laisser une pause entre les deux avant d’inverser l’ordre.',
  'Commencer par '+a+'. Au milieu du geste, tenter de '+d+' sans accélérer. Laisser apparaître l’interruption.',
  'Sans rupture de rythme, '+a+', puis '+d+'. Reprendre le trajet en sens inverse.',
  'À deux ou en alternance, '+a+'. Laisser ce signal inviter à '+d+', en gardant le choix du moment.',
  'Essayer de '+a+', puis de '+d+'. Modifier seulement l’amplitude du premier geste et comparer les deux essais.'
 ][x.k];
 prose(ex,c,score.replace(/\bde (orienter|ouvrir|élargir)/g,'d’$1'));
}
function card(root,x,c,type,long){let b=add(root,'section','','daily-essay');const head=type==='natal'?add(b,'div','','natal-opening'):b;

let m=add(head,'div','','sadim-aspect-mast');const glyphs=add(m,'div','','daily-symbols');glyphs.setAttribute('aria-hidden','true');sadimCalligraphicGlyphs(glyphs,x);add(m,'h3',N[x.i]+' '+A[x.k][0]+' '+N[x.j]+(type==='personal'?(x.j===1||x.j===3?' natale':' natal'):''));
 if(type==='personal')add(head,'small','Transit · '+N[x.i]+' en '+Z[x.za][0]+' / '+N[x.j]+' en '+Z[x.zb][0]+' à la naissance','sadim-natal-orb');
 if(type==='natal'){
  add(head,'small',Z[x.za][0]+' · '+Z[x.zb][0]+' · '+x.error.toFixed(2).replace('.',',')+'° d’orbe','sadim-natal-orb');
  natalCriticalQuote(head,x,c);natalRich(b,x,c);return;
 }
 movingReading(b,x,c,type,long);
 const live=x.pos,passage=x.m;
 if(type!=='natal'&&(type==='personal'?x.i!==1:x.i!==1&&x.j!==1)){let span=slowSpan(x,c,type);if(span)b.append(span);}let tech=add(b,'details','','reading-tech');add(tech,'summary','Repères astrologiques');add(tech,'p',sadimCycles.label(passage,N,type==='personal'));
 const dates=passageDates(x,c,type);
 if(dates&&!(type==='personal'&&long))add(tech,'small',dates+' · '+consultationZone());
 if(type==='sky')add(tech,'p',sadimCycles.meetingLine(passage)).style.whiteSpace='pre-line';add(tech,'p',N[x.i]+' en '+Z[x.za][0]+' · '+N[x.j]+' en '+Z[x.zb][0]+' · '+(x.exact?consultationTime(x.time):'orbe de '+x.error.toFixed(2).replace('.',',')+'°')+(type!=='natal'&&!x.exact?(' · '+passage.state):''));if(type==='personal'){add(tech,'p','Maison traversée · '+x.transitHouse+' · maison natale · '+x.natalHouse);let hs=uniq([...c.ruled(x.i),...c.ruled(x.j)]).filter(h=>h!==x.transitHouse&&h!==x.natalHouse);if(hs.length)add(tech,'p','Autres maisons gouvernées · '+hs.join(', '));if(x.j===c.lord||x.i===c.lord)add(tech,'small','Maître de l’année · '+N[c.lord]);}{let v=live;add(tech,'small','Dispositions · '+chainText(x.i,v)+' / '+chainText(x.j,type==='personal'?c.n:v));if(type==='personal'){let related=c.net.byPlanet[x.j].slice().sort((a,b)=>a.error-b.error);for(const y of related)add(tech,'small',titleOf(y)+' · '+sadimCycles.label(y.m,N));}let d=rankAspect(x,5);add(tech,'small',N[x.i]+' : '+d.da.label+' · '+N[x.j]+' : '+d.db.label+(type!=='personal'&&d.link?' · '+d.link:''));}}
// Keep the complete, inspectable chart in the same article. The short
// reading and its explanation use exactly the same contacts and profile.
function introduceDay(article,c,sky,per,phase){
 const story=sadimJour.read(c,sky,per,phase);
 const reading=document.createElement('section');
 reading.className='jour-lecture';
 const lunar=add(reading,'div','','sadim-lunar jour-lune');
 lunar.append(article.querySelector('.sadim-moon-disc'));
 add(lunar,'small',phaseName(phase),'jour-phase');
 add(reading,'h2',story.title);
 prose(reading,c,story.scene);
 prose(reading,c,story.reply);
 if(story.background){
  add(reading,'h3','Sur la durée');
  prose(reading,c,story.background);
 }
 reading.append(article.querySelector('.sadim-lunar-maxim'));
 const more=document.createElement('details');
 more.className='jour-astro';
 add(more,'summary','Voir les détails astrologiques');
 const x=story.pick;
 if(x){
  const anchor=story.personal?planet(x.i)+' en transit forme '+indefinite[x.k]+' avec '+natalName(x.j)+' en maison '+x.natalHouse:cap(fullAspect(x));
  add(more,'small','Point de départ de la lecture · '+anchor,'jour-source');
 }
 more.append(...article.childNodes);
 article.append(reading,more);
}
function build(t,mode){let c=ctx(t);c.sentences=new Set();c.pivots=new Set();const el=document.createElement('article');el.className='daily-editorial sadim-delineation sadim-mode-'+mode;let today=mode==='today',long=!today;add(el,'h2',today?'L’essentiel du ciel':mode==='sky'?'Ciel collectif':mode==='transits'?'Ciel personnel':'Thème de naissance');if(mode!=='natal'){if(c.n&&mode!=='sky')c.net=sadimCycles.chart(profileUTC(c.p),c.n);let sky=collective(t,c), per=mode==='sky'?[]:personal(t,c);if(today||mode==='sky'){let phase=((c.v[1]-c.v[0]+360)%360),ix=Math.floor((phase+22.5)%360/45),ph=['Nouvelle Lune','Premier croissant','Premier quartier','Gibbeuse croissante','Pleine Lune','Gibbeuse décroissante','Dernier quartier','Dernier croissant'];let l=add(el,'section','','sadim-lunar');add(l,'h3','Phase lunaire');l.prepend(moonDisc(phase));add(l,'h4',ph[ix]+' · Lune en '+Z[Math.floor(c.v[1]/30)][0], 'lunar-phase-name');
if(today){const corpus=[["Sans lutte, il n’y a pas de progrès.", "Frederick Douglass", "West India Emancipation, 1857", "https://libraryweb.org/~digitized/books/Two_Speeches_by_Frederick_Douglass.pdf", [1, 2, 3], [0, 4, 7, 9]], ["Le pouvoir ne concède rien sans revendication.", "Frederick Douglass", "West India Emancipation, 1857", "https://home.nps.gov/frdo/learn/historyculture/thoughts-for-all-time.htm", [2, 4, 6], [0, 6, 7, 9]], ["La liberté est toujours la liberté de ceux qui pensent autrement.", "Rosa Luxemburg", "La Révolution russe, 1918", "https://www.rosalux.de/stiftung/rosa-luxemburg-1/on-the-russian-revolution", [0, 1, 4, 5], [2, 6, 8, 10]], ["Ne dites pas de mensonges.", "Amílcar Cabral", "Directive aux militants, 1965", "https://www.marxists.org/history/erol/periodicals/pamoja-venceremos/v03n03-feb-23-mar-09-1973-PV.pdf", [4, 6, 7], [2, 5, 7, 11]], ["Ne revendiquez pas de victoires faciles.", "Amílcar Cabral", "Directive aux militants, 1965", "https://www.marxists.org/history/erol/periodicals/pamoja-venceremos/v03n03-feb-23-mar-09-1973-PV.pdf", [3, 5, 6, 7], [1, 5, 9, 11]], ["Les gens luttent pour vivre mieux et en paix.", "Amílcar Cabral", "Directive aux militants, 1965 (extrait traduit)", "https://www.marxists.org/history/erol/periodicals/pamoja-venceremos/v03n03-feb-23-mar-09-1973-PV.pdf", [0, 1, 5], [1, 3, 6, 10, 11]], ["Chaque génération doit découvrir sa mission.", "Frantz Fanon", "Les Damnés de la terre, 1961 (extrait abrégé)", "https://api.pageplace.de/preview/DT0400.9781000887587_A46195223/preview-9781000887587_A46195223.pdf", [0, 1, 5, 7], [4, 8, 10]]];const z=Math.floor(c.v[1]/30),day=Math.floor(t/86400000);const ranked=corpus.map((q,i)=>({q,i,score:4*Number(q[4].includes(ix))+3*Number(q[5].includes(z))})).sort((a,b)=>b.score-a.score||((a.i+day%corpus.length+corpus.length)%corpus.length)-((b.i+day%corpus.length+corpus.length)%corpus.length));const q=ranked.find(e=>!natalCriticalQuotes.some(a=>a[1]===e.q[0])).q;const f=add(l,'figure','','sadim-lunar-maxim');add(f,'blockquote',q[2].includes('abrégé')?q[0]:'« '+q[0]+' »');const cap=add(f,'figcaption','');add(cap,'span',q[1]);const a=add(cap,'a',q[2].includes('traduit')?q[2]:q[2]+' · traduction française');a.href=q[3];a.target='_blank';a.rel='noopener noreferrer';}
add(l,'small','Élongation · '+phase.toFixed(1).replace('.',',')+'° · Fraction éclairée ≈ '+Math.round((1-Math.cos(phase*Math.PI/180))*50)+' %','sadim-lunar-data');
daySynthesis(l,c,sky,per,phase,today);
if(today)add(el,'h2','Ciel collectif');let lunarSky=sky.filter(x=>x.i===1||x.j===1);if(lunarSky.length){add(l,'h4','Aspects lunaires','sadim-lunar-subhead');lunarSky.forEach(x=>card(l,x,c,'sky',long));}sky.filter(x=>x.i!==1&&x.j!==1).slice(0,long?9:5).sort((a,b)=>{if(!today)return 0;const speed=x=>Math.abs(x.m.rate);return speed(b)-speed(a)}).forEach(x=>card(el,x,c,'sky',long));cycleAppendix(c,el,l,today);}if(mode!=='sky'){if(today)add(el,'h2','Ciel personnel');if(!c.p)add(el,'p','Sélectionner un profil pour consulter les transits personnels.','sadim-info-note');else{if(c.lord>=0){let d=add(el,'details','','sadim-profection');add(d,'summary','Profection annuelle · '+N[c.lord]);prose(d,c,today?annual(c):'La maison '+(sadimAge(c.p,c.t)%12+1)+' est activée par profection. Les contacts qui impliquent '+subj(c.lord)+' reçoivent une priorité supplémentaire dans le classement.');}let lunar=el.querySelector('.sadim-lunar');if(!lunar&&per.some(x=>x.i===1)){lunar=add(el,'section','','sadim-lunar');add(lunar,'h3','Phase lunaire');let ph=(c.v[1]-c.v[0]+360)%360;lunar.prepend(moonDisc(ph));add(lunar,'h4',phaseName(ph)+' · Lune en '+Z[Math.floor(c.v[1]/30)][0],'lunar-phase-name');}if(lunar&&per.some(x=>x.i===1)){add(lunar,'h4','Transits lunaires personnels','sadim-lunar-subhead');per.filter(x=>x.i===1).slice(0,long?6:3).forEach(x=>card(lunar,x,c,'personal',long));}per.filter(x=>x.i!==1).slice(0,long?12:6).forEach(x=>card(el,x,c,'personal',long));if(!per.length)add(el,'p','Aucun contact majeur dans l’orbe retenu.','sadim-info-note');}}
if(today)introduceDay(el,c,sky,per,(c.v[1]-c.v[0]+360)%360);
}else if(c.p){c.net=sadimCycles.chart(profileUTC(c.p),c.n,c.h);c.net.edges.sort((a,b)=>b.rank-a.rank||a.error-b.error).forEach(x=>card(el,x,c,'natal',true));}else add(el,'p','Enregistrer un profil pour lire les maisons et les maîtrises du thème de naissance.','sadim-info-note');return el}
dailySkyArticle=function(){return document.documentElement.lang==='fr'?build(sadimReadingTime(),sadimReadingActive?'today':'sky'):old()};personalOverview=function(a){return document.documentElement.lang==='fr'?build(Date.now(),'transits'):oldPersonal(a)};return (mode,a)=>document.documentElement.lang==='fr'?build(sadimReadingTime(),mode):mode==='natal'?document.createElement('div'):mode==='transits'&&getActiveProfile()?oldPersonal(a.length?a:profileTransits(Date.now())):old();
})();
