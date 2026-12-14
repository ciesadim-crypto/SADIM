({cases,index})=>{
 const old=getActiveProfile,active=sadimReadingActive,selected=sadimSelectedTime;
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const seen=new Intl.Segmenter('fr',{granularity:'sentence'});
 let lines;
 function audit(node){
  for(const h of node.querySelectorAll('h1,h2,h3,h4,h5,summary')){
   assert(![...P,...Z].some(z=>h.textContent.includes(z[1]))&&!dailyGlyph.some(g=>h.textContent.includes(g)),h.textContent);
  }
  const text=[];
  for(const p of node.querySelectorAll('p:not(.cycle-chain)')){
   if(p.closest('.reading-tech'))continue;
   const value=p.textContent.trim();
   assert(!/undefined|NaN|\[object|(?:^|\s)(?:de le |de les |que Uranus|de Uranus|à le |à les |de (?:ouvrir|orienter|élargir|agir|interrompre|accepter)|[Ss]on conjonction)|Le mouvement passe entre|les chevilles et les cuisses/.test(value.replace(/de le (?:quitter|modifier|réinventer)/g,'').replace(/de les (?:faire|voir|tenir|rendre|mettre|offrir)/g,'')),value);
   for(const {segment} of seen.segment(value)){
    const key=segment.toLocaleLowerCase('fr').trim().replace(/[.!?]+$/,'');
    assert(!lines.has(key),'Doublon '+segment);
    lines.add(key);
   }
   text.push(value);
  }
  return text;
 }
 try{
  assert(sadimSignReadings.length===10&&sadimSignReadings.every(a=>a.length===12),'signs');
  assert(new Set(Object.values(sadimCollectiveScenes)).size===45,'scènes collectives');
  for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)assert(sadimCollectiveScenes[''+i+j]?.length>60,'duo '+i+j);
  for(let n=0;n<360;n++)assert(Number.isInteger(sadimCycles.bound(n)),'terme '+n);
  for(const boundary of [SADIM_MIN,SADIM_MAX]){
   assert(natalPositions(boundary).every(Number.isFinite),'boundary');
   for(let i=0;i<10;i++)assert(Number.isFinite(sadimVelocity(boundary,i)),'boundary velocity');
  }
  return cases.map((q,n)=>{
   getActiveProfile=()=>q;lines=new Set();
   const t=profileUTC(q),v=natalPositions(t),h=sadimHouses(t,q.lat,q.lon),net=sadimCycles.chart(t,v,h);
   const edges=net.edges.map(({i,j,k,m})=>({i,j,k,a:m.a,b:m.b,state:m.state,phase:m.phase,times:[m.meetings.prev?.time,m.meetings.next?.time]}));
   const natal=sadimModeReading('natal'),intro=audit(natal);
   assert(new Set(SADIM_PHILOSOPHY.map(q=>q[1])).size>=45,'corpus');
   const quotes=new Set(Array.from(natal.querySelectorAll('blockquote'),e=>e.textContent));
   assert(quotes.size===edges.length,'citation');
   const cards=natal.querySelectorAll('.daily-essay');
   assert(cards.length===edges.length,'card count');
   for(const e of cards){
    assert(e.querySelectorAll('svg .sadim-ink').length===3,'SVG');
    assert(e.querySelectorAll(':scope > p').length>=3,'short reading');
    assert(e.querySelector('.reading-tech')?.textContent.includes('Triplicité'),'tradition');
   }
   const u=Date.UTC(2026,0,1+(index+n)*5,12);
   sadimSelectedTime=u;sadimReadingActive=true;
   const today=dailySkyArticle(),all=audit(today);
   assert(!quotes.has(today.querySelector('blockquote')?.textContent),'citation du jour');
   const lead=today.querySelector('.jour-lecture'),astro=today.querySelector('details.jour-astro');
   assert(lead?.querySelector('h2')&&lead.querySelectorAll(':scope > p').length>=2,'lecture du jour absente');
   assert(!/maison [0-9]|\b(?:orbe|profection|maîtrise|élongation|transit|conjonction|trigone|quinconce|sextile|rétrograde)s?\b|degré exact|[0-9]°/i.test(lead.textContent),'jargon '+lead.textContent);
   assert(astro&&!astro.open&&astro.querySelector('.sadim-aspect-mast')&&astro.querySelector('.reading-tech'),'détails');
   assert(!lead.querySelector('.sadim-aspect-mast')&&lead.querySelector('.sadim-moon-disc'),'lune');

   const exact=[false,true].flatMap(fixed=>sadimCycles.dayContacts(u,consultationDay(u),fixed?v:null,h)
    .filter(x=>x.exact).map(x=>[x.i,x.j,x.k,x.time,fixed]));
   audit(sadimModeReading('sky'));
   const transits=sadimModeReading('transits');
   audit(transits);
   const personal=sadimCycles.dayContacts(u,consultationDay(u),v,h);
   const transitCards=transits.querySelectorAll('.daily-essay');
   const lunar=personal.filter(x=>x.i===1).length;
   assert(transitCards.length===Math.min(lunar,6)+Math.min(personal.length-lunar,12),'transits manquants');
   for(const card of transitCards){
    assert(card.querySelector('.sadim-aspect-mast')&&card.querySelectorAll(':scope > p').length>=2,'transit incomplet '+q.date+' '+card.textContent.slice(0,260));
    assert([...card.querySelectorAll(':scope > small')].some(a=>/^(Passage[s]? exact|Aucun passage exact)/.test(a.textContent))||card.textContent.includes('hors couverture'),'date hors de la fiche '+card.textContent.slice(0,120));
   }
   return {brief:Array.from(lead.querySelectorAll(':scope > p'),p=>p.textContent).join('\n'),t,v,houses:v.map(p=>h.house(p)),asc:h.asc,speed:net.speed,edges,exact,intro:intro.join('\n'),daily:today.querySelectorAll('.daily-essay').length,today:all};
  });
 }finally{getActiveProfile=old;sadimReadingActive=active;sadimSelectedTime=selected}
}
