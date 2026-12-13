function sadimCalligraphicGlyphs(el,x){const ns='http://www.w3.org/2000/svg',paths=["M16 3a13 13 0 1 0 0 26a13 13 0 1 0 0-26 M16 15.65v.7","M22 3C4 0 0 24 17 29Q24 30 28 23C12 26 9 9 22 3Z","M8 2Q16 13 24 2 M16 8a8 8 0 1 0 0 16a8 8 0 1 0 0-16 M16 24v8 M11 28h10","M16 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M16 22v10 M10 27h12","M12 10a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M19 13L30 2 M21 2h9v9","M4 9Q14 0 14 12Q14 20 4 23H28 M22 2v30","M10 2V25 M4 7H16 M10 19C10 10 25 11 21 21C19 26 16 29 22 30","M5 4v18 M27 4v18 M5 12h22 M16 12v10 M16 22a5 5 0 1 0 0 10a5 5 0 1 0 0-10","M4 3Q2 20 16 20Q30 20 28 3 M16 2v30 M9 26h14","M16 2a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M5 14Q16 30 27 14 M16 22v10 M10 27h12"],aspects={'☌':'M8 18a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M22 12L30 3','☍':'M8 3a5 5 0 1 0 0 10a5 5 0 1 0 0-10 M24 19a5 5 0 1 0 0 10a5 5 0 1 0 0-10 M12 12L20 20','□':'M5 5H27V27H5Z','△':'M16 3L29 27H3Z','⚹':'M16 2V30 M4 9L28 23 M4 23L28 9','⚻':'M3 6H29 M4 27L16 6L28 27'};const a=aspects[dailyGlyph[x.k]]||Object.values(aspects)[x.k];if(!a||!paths[x.i]||!paths[x.j])return;el.textContent='';[paths[x.i],a,paths[x.j]].forEach(d=>{const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','-2 -2 36 36');svg.setAttribute('aria-hidden','true');const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.08');p.setAttribute('stroke-linecap','butt');p.setAttribute('stroke-linejoin','bevel');svg.append(p);p.setAttribute('class','sadim-ink');el.append(svg)});el.classList.add('sadim-calligraphic');}
// Keep the source labels intact for translation, exports and assistive technology.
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
 function scan(root){
  if(root.nodeType!==1||root.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
  if(root.matches(selector))decorate(root);
  root.querySelectorAll(selector).forEach(decorate);
 }
 const observe=()=>{
  scan(document.body);
  new MutationObserver(records=>{
   for(const record of records)for(const node of record.addedNodes)scan(node);
  }).observe(document.body,{childList:true,subtree:true});
 };
 document.addEventListener('DOMContentLoaded',observe,{once:true});
})();
