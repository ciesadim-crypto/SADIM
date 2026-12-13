function sadimCalligraphicGlyphs(el,x){const ns='http://www.w3.org/2000/svg',paths=["M16 3.5a12.5 12.5 0 1 0 0 25a12.5 12.5 0 1 0 0-25 M16 15.35a.65 .65 0 1 0 0 1.3a.65 .65 0 1 0 0-1.3", "M21.8 2.8C1.8 2.3 1 29 19.8 29.2Q25 29 28 25C12 26.4 8.6 10.4 21.8 2.8Z", "M9 2Q16 11.5 23 2M16 6.75a8 8 0 1 0 .01 0M16 22.75V31M11 26.5H21", "M16 2a9.6 9.6 0 1 0 .01 0M16 21.2V31M10.5 26H21.5", "M12.6 9a10.4 10.4 0 1 0 .01 0M20 12L30 2M21 2H30V11", "M5 11C1 3 16 1 15 11C14 17 9 20 4 22H28M22 3V30", "M10.5 2V23M4.5 7H17M10.5 18C14 10 27 10 23 20C21 25 17 29 24 30", "M5 3V20M27 3V20M5 11H27M16 5V21M16 21a5 5 0 1 0 .01 0", "M4.5 5Q4 20 16 20Q28 20 27.5 5M16 2V30M9.5 25H22.5M2 8L4.5 4L7 8M13.5 5L16 1L18.5 5M25 8L27.5 4L30 8", "M16 2a5.6 5.6 0 1 0 .01 0M5 10Q6 20 16 20Q26 20 27 10M16 20V31M10 26H22"],aspects={'☌':'M8 18a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M22 12L30 3','☍':'M8 3a5 5 0 1 0 0 10a5 5 0 1 0 0-10 M24 19a5 5 0 1 0 0 10a5 5 0 1 0 0-10 M12 12L20 20','□':'M5 5H27V27H5Z','△':'M16 3L29 27H3Z','⚹':'M16 2V30 M4 9L28 23 M4 23L28 9','⚻':'M3 6H29 M4 27L16 6L28 27'};const a=aspects[dailyGlyph[x.k]]||Object.values(aspects)[x.k];if(!a||!paths[x.i]||!paths[x.j])return;el.textContent='';[paths[x.i],a,paths[x.j]].forEach(d=>{const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','-2 -2 36 36');svg.setAttribute('aria-hidden','true');const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.08');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');svg.append(p);p.setAttribute('class','sadim-ink');el.append(svg)});el.classList.add('sadim-calligraphic');}
// Draw decorative SVGs before normalizing visible titles.
(()=>{
 const selector='.sadim-aspect-mast,.aspectname,.soma-aspectname,.reading-card>h3,.visual-motif>h3,.daily-essay>h3,.personal-transit>h4';
 function decorate(title){
  if(title.matches('.sadim-aspect-mast')){
    const g=title.querySelector('.daily-symbols');
    if(g&&!g.classList.contains('sadim-calligraphic')) draw(g,g.textContent);
    return;
  }
  if(title.closest('.light-title'))return;
  const source=title.matches('.aspectname,.soma-aspectname')?title.previousElementSibling:title.previousElementSibling?.matches('.daily-symbols')?title.previousElementSibling:title;
  if(!source)return;
  const g=document.createElement('div');
  if(!draw(g,source.textContent))return;
  const wrap=document.createElement('div');wrap.className='light-title';
  title.before(wrap);wrap.append(g,title);
  if(source!==title){
    if(source.matches('h2')){
      const names=Array.from(source.textContent).filter(c=>P.some(p=>p[1]===c)).map(c=>P.find(p=>p[1]===c)[0]);
      source.classList.add('light-legend');
      source.textContent=names.join(' · ')+'  '+(source.textContent.match(/\d+°/)?.[0]||'')+(source.textContent.includes('NATAL')?' · SKY / NATAL':'');
    }else source.hidden=true;
  }
 }
 function draw(g,s){
  const list=Array.from(s).map(ch=>P.findIndex(p=>p[1]===ch)).filter(n=>n>=0);
  if(list.length!==2)return false;
  const degree=s.match(/(\d+)°/);
  const k=degree?A.findIndex(a=>a[1]===Number(degree[1])):dailyGlyph.findIndex(a=>s.includes(a));
  if(k<0)return false;
  g.classList.add('daily-symbols');g.setAttribute('aria-hidden','true');
  sadimCalligraphicGlyphs(g,{i:list[0],j:list[1],k});
  return true;
 }
 function clean(h){
  const marks=[...P,...Z].map(a=>a[1]).concat(dailyGlyph);
  const walk=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);
  for(let node;node=walk.nextNode();){
   const raw=node.data;
   if(!marks.some(g=>raw.includes(g)))continue;
   let text=raw;
   if(h.matches('.planet-title,.soma-pole-title,.soma-sign,.actioncard>small')&&raw.replace(/[☀-⛿♈-♓]/gu,'').trim()){
    for(const g of marks)text=text.replaceAll(g,'');
   }
   for(const [name,g] of [...P,...Z]){
    if(text.includes(g))text=text.replaceAll(g,text.includes(name)?'':name);
   }
   dailyGlyph.forEach((g,k)=>{text=text.replaceAll(g,text.includes(A[k][0])?'':A[k][0])});
   const label=text.replace(/[\uFE0E\uFE0F]/g,'').replace(/ {2,}/g,' ');if(node.data!==label)node.data=label;
  }
 }
 const heads='h1,h2,h3,h4,h5,h6,summary,.planet-title,.soma-pole-title,.soma-sign,.actioncard>small,.fragment-head strong,.soma-step-head strong,.aspectname,.soma-aspectname,[role="heading"]';
 function scan(root){
  if(root.nodeType===3){const h=root.parentElement?.closest(heads);if(h)clean(h);return}
  if(root.nodeType!==1||root.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
  if(root.matches(selector))decorate(root);
  root.querySelectorAll(selector).forEach(decorate);
  if(root.matches(heads))clean(root);
  root.querySelectorAll(heads).forEach(clean);
 }
 const observe=()=>{
  scan(document.body);
  new MutationObserver(records=>{
   for(const record of records){if(record.type==='characterData')scan(record.target);else for(const node of record.addedNodes)scan(node);}
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
 };
 document.addEventListener('DOMContentLoaded',observe,{once:true});
})();
