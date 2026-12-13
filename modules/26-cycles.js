// Geocentric tropical longitudes. Keep the order fixed through apparent reversals.
const sadimCycles=(()=>{
 const mod=v=>(v%360+360)%360;
 const order=[1,2,3,0,4,5,6,7,8,9];
 // Tetrabiblos I, Terms according to Ptolemy. Pairs of ruler and length.
 const terms=[
 [5,6,3,8,2,7,4,5,6,4],[3,8,2,7,5,7,6,2,4,6],[2,7,5,6,3,7,6,6,4,4],
 [4,6,5,7,2,7,3,7,6,3],[5,6,2,7,6,6,3,6,4,5],[2,7,3,6,5,5,6,6,4,6],
 [6,6,3,5,2,5,5,8,4,6],[4,6,3,7,5,8,2,6,6,3],[5,8,3,6,2,5,6,6,4,5],
 [3,6,2,6,5,7,6,6,4,5],[6,6,2,6,3,8,5,5,4,5],[3,8,5,6,2,6,4,5,6,5]];
 function bound(lon){
  const row=terms[Math.floor(mod(lon)/30)];
  let d=mod(lon)%30;
  for(let k=0;k<10;k+=2){d-=row[k+1];if(d<0)return row[k]}
 }
 // All times in ms UTC. A cubic is monotone between its derivative's roots.
 // Solve for oriented longitudes on each such interval, including stations.
 const DAY=86400000;
 function crossings(i,j,from,to,targets,fixed=null){
  const lo=Math.max(from,SADIM_MIN),hi=Math.min(to,SADIM_MAX);
  if(hi<=lo)return [];
  const knots=[lo,...sadimCritical(lo,hi,i,fixed?null:j),hi],events=[];
  const diff=t=>{const v=natalPositions(t);return dailySigned(v[i]-(fixed||v)[j])};
  for(let n=1;n<knots.length;n++){
   const a=knots[n-1],b=knots[n],v=diff(a),d=dailySigned(diff(b)-v);
   for(const [angle,k] of targets){
    const distance=dailySigned(angle-v);
    if(distance<Math.min(0,d)-1e-10||distance>Math.max(0,d)+1e-10)continue;
    const t=Math.abs(distance)<1e-10?a:Math.abs(distance-d)<1e-10?b:sadimRoot(u=>dailySigned(diff(u)-angle),a,b);
    if(t<to&&(!events.some(e=>e.k===k&&Math.abs(e.time-t)<2)))events.push({k,time:t});
   }
  }
  return events.sort((a,b)=>a.time-b.time);
 }
 const targets=A.flatMap((a,k)=>k<2?[[a[1],k]]:[[a[1],k],[-a[1],k]]);
 function dayContacts(t,interval,fixed=null,h=null){
  const live=natalPositions(t),atTime=[],passes=[],present=new Set();
  for(let i=0;i<10;i++)for(let j=fixed?0:i+1;j<10;j++){
   const details=(v,k,time,exact)=>{
    const a=v[i],b=(fixed||v)[j],sep=Math.abs(dailySigned(a-b));
    const x={i,j,k,time,exact,sep,pos:v,za:Math.floor(a/30),zb:Math.floor(b/30),error:exact?0:Math.abs(sep-A[k][1])};
    if(fixed)Object.assign(x,{transit:true,transitHouse:h.house(a),natalHouse:h.house(b),asc:h.asc});
    const speeds=[];speeds[i]=sadimVelocity(time,i);speeds[j]=sadimVelocity(time,j);
    x.m=motion(x,v,speeds,fixed);
    x.applying=!exact&&x.m.state==='appliquant';
    return x;
   };
   for(const {k,time} of crossings(i,j,...interval,targets,fixed)){
    passes.push(details(natalPositions(time),k,time,true));
    present.add(i*100+j*10+k);
   }
   const sep=Math.abs(dailySigned(live[i]-(fixed||live)[j]));
   A.forEach((a,k)=>{
    if(!present.has(i*100+j*10+k)&&Math.abs(sep-a[1])<=5)atTime.push(details(live,k,t,false));
   });
  }
  return [...passes,...atTime];
 }
 // Locate neighbouring geocentric conjunctions without treating a retrograde
 // recrossing as an entire revolution. No extrapolation outside the table.
 function neighbours(t,m){
  const {a,b}=m;
  const value=d=>dailySigned((natalTable.getUint32(40*d+4*a,true)-natalTable.getUint32(40*d+4*b,true))/1e5);
  const first=(SADIM_MIN-birthEpoch)/DAY,last=Math.floor((SADIM_MAX-birthEpoch)/DAY);
  const origin=Math.floor((t-birthEpoch)/DAY);
  function find(dir){
   for(let d=origin;d>=first&&d<=last;d+=dir){
    const v=value(d),w=value(d+1);
    if(Math.abs(v-w)>180)continue;
    // The interval lies in the convex hull of its four Bézier controls.
    // Avoid a full solve if even the inner controls cannot reach zero.
    if(v*w>0){
     if(Math.min(Math.abs(v),Math.abs(w))>15)continue;
     const slope=k=>k<2||k+2>=natalTable.byteLength/40?dailySigned(value(k+1)-value(k-1))/2:
     (8*dailySigned(value(k+1)-value(k-1))-dailySigned(value(k+2)-value(k-2)))/12;
     if(v*(v+slope(d)/3)>0&&w*(w-slope(d+1)/3)>0)continue;
    }
    const start=birthEpoch+d*DAY;
    const hits=crossings(a,b,start,start+DAY,[[0,0]]);
    for(const e of dir<0?hits.reverse():hits){
     if((e.time-t)*dir<=1)continue;
     const speed=sadimVelocity(e.time,a)-sadimVelocity(e.time,b);
     return {time:e.time,speed};
    }
   }
   return null;
  }
  return {prev:find(-1),next:find(1)};
 }
 function meetingLine(m){
  if(!m.meetings)return '';
  const stamp=e=>{
   if(!e)return 'hors des éphémérides';
   const kind=m.bounded&&m.b===0?(e.speed<0?' inférieure':' supérieure'):'';
   return new Date(e.time).toISOString().slice(0,16).replace('T',' à ')+' UTC'+kind;
  };
  return 'Conjonction précédente · '+stamp(m.meetings.prev)+'\nConjonction suivante · '+stamp(m.meetings.next);
 }
 // Dorothean triplicity lords, day / night / participating.
 const triplicities=[[0,5,6],[3,1,4],[6,2,5],[3,4,1]];
 const faces=[4,0,3,2,1,6,5];
 function tradition(v,h){
  // Geometric horizon, without refraction. Between Descendant and Ascendant
  // in zodiacal order, the ecliptic lies above the local horizon.
  const arc=mod(v[0]-h.asc),day=arc>180;
  const horizon=Math.min(arc,Math.abs(arc-180),360-arc)<0.25;
  const points=v.map((lon,i)=>{
   const z=Math.floor(lon/30),house=h.house(lon),tri=triplicities[z%4];
   const main=horizon?null:tri[day?0:1],term=bound(lon),face=faces[Math.floor(lon/10)%7];
   const ruler=rulers[z],exalted=exalt.indexOf(z);
   return {z,house,ruler,exalted,tri,main,term,face,major:dignity(i,z).label,
    minor:[main===i?'triplicité':'',term===i?'terme':'',face===i?'face':''].filter(Boolean)};
  });
  return {day,horizon,points};
 }
 function motion(x,v,s,fixed=null){
  let a=x.i,b=x.j;
  if(!fixed&&order.indexOf(a)>order.indexOf(b))[a,b]=[b,a];
  const phase=mod(v[a]-(fixed||v)[b]),rate=s[a]-(fixed?0:s[b]);
  const target=A[x.k][1],offset=dailySigned(phase-(phase>180?-target:target));
  const state=Math.abs(offset)<1e-6?'exact':Math.abs(rate)<0.0001?'quasi stationnaire':offset*rate<0?'appliquant':'séparant';
  const bounded=!fixed&&[0,2,3].includes(a)&&[0,2,3].includes(b);
  const side=fixed?'écart orienté au natal':Math.abs(offset)<1e-6&&x.k<2?(x.k===0?'conjonction':'opposition'):bounded?(phase>180?'à l’ouest':'à l’est'):phase>180?'phase décroissante':'phase croissante';
  return {a,b,phase,rate,state,bounded,side,offset};
 }
 const fmt=(n,d=2)=>n.toFixed(d).replace('.',',');
 function label(m,names,fixed=false){
  const ref=names[m.a]+' − '+names[m.b]+(fixed?' (position natale fixe)':'');
  return ref+' · '+fmt(m.phase,3)+'° · '+m.side+' · '+fmt(m.rate,4)+'°/jour · aspect '+m.state;
 }
 function sense(x,m){
  if(m.a===2&&m.b===3)return m.phase>180?'Mercure est à l’ouest de Vénus. Une formule conciliante peut masquer un désaccord très concret sur le prix.':'Mercure est à l’est de Vénus. Une formule séduisante peut engager davantage que ce qui a été explicitement proposé.';

  return (m.rate<0?'Le rapprochement du Soleil et '+(m.a===2?'de Mercure':'de Vénus')+' correspond à une conjonction inférieure. ':'Le rapprochement du Soleil et '+(m.a===2?'de Mercure':'de Vénus')+' correspond à une conjonction supérieure. ')+(m.a===2?(m.rate<0?'Le désaccord peut porter sur une formulation que l’on croyait acquise.':'La circulation d’une idée l’expose à des lectures qui échappent à son auteur.'):(m.rate<0?'Ce que l’on croyait désirable se mesure au prix déjà consenti.':'Ce qui plaît en public peut prendre une valeur différente dans l’intimité.'));
 }
 function chart(t,v,h=null){
  const speed=v.map((_,i)=>sadimVelocity(t,i));
  const edges=computeAspects(v,5).map(x=>({...x,m:motion(x,v,speed)}));
  if(h)for(const x of edges)x.m.meetings=neighbours(t,x.m);
  const byPlanet=v.map((_,i)=>edges.filter(x=>x.i===i||x.j===i));
  return {edges,byPlanet,speed,traditional:h?tradition(v,h):null};
 }
 return {dayContacts,crossings,neighbours,meetingLine,tradition,bound,motion,chart,label,sense,fmt};
})();
