
// Profile portability and explicit collective-to-natal interpretation.
(()=>{
const q=id=>document.getElementById(id),fr=()=>document.documentElement.lang.startsWith('fr');
const form=q('profileForm'),row=document.createElement('div');row.className='profile-backup-actions';
const note=document.createElement('p');note.className='profile-backup-note';note.textContent='Exporte une copie de tes profils pour les retrouver sur un autre appareil.';
const exp=document.createElement('button'),imp=document.createElement('button'),file=document.createElement('input');exp.type=imp.type='button';exp.textContent='Exporter les profils';imp.textContent='Importer les profils';file.type='file';file.accept='.json,application/json';file.hidden=true;row.append(exp,imp,file);const backups=document.createElement('details'),summary=document.createElement('summary');
summary.textContent='Sauvegardes';
backups.append(summary,row,note);
form.append(backups);
q('profileDialog').addEventListener('close',()=>{
  backups.open=false;
  q('profileStatus').textContent='';
});
exp.onclick=()=>{const blob=new Blob([JSON.stringify({format:'sadim-profiles',version:1,profiles:savedProfiles,active:activeProfile},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='SADIM-profils.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
imp.onclick=()=>file.click();file.onchange=async()=>{try{const f=file.files[0];if(!f)return;const data=JSON.parse(await f.text());if(data.format!=='sadim-profiles'||data.version!==1||!Array.isArray(data.profiles)||data.profiles.length>500)throw Error('Format de sauvegarde invalide.');const incoming=data.profiles.map(p=>{if(!p||!['id','name','date','time','city','zone'].every(k=>typeof p[k]==='string'&&p[k].trim())||!Number.isFinite(p.lat)||!Number.isFinite(p.lon))throw Error('Profil incomplet.');const v={id:p.id,name:p.name,date:p.date,time:p.time,city:p.city,zone:p.zone,lat:p.lat,lon:p.lon};const ms=profileUTC(v);sadimHouses(ms,v.lat,v.lon);natalPositions(ms);return v});const merged=new Map(savedProfiles.map(p=>[p.id,p]));incoming.forEach(p=>merged.set(p.id,p));const next=[...merged.values()],active=next.some(p=>p.id===data.active)?data.active:activeProfile||next[0]?.id||'';localStorage.setItem('sadim-profiles-v1',JSON.stringify(next));localStorage.setItem('sadim-active-profile',active);savedProfiles=next;activeProfile=active;for(const id of ['profileList','transitProfileSelect']){q(id).replaceChildren(new Option('Choisir un profil',''),...next.map(p=>new Option(p.name+' · '+p.date,p.id)));q(id).value=active}q('profileList').dispatchEvent(new Event('change'));q('profileStatus').textContent=incoming.length+' profil(s) restauré(s).';}catch(e){q('profileStatus').textContent='Import impossible : '+e.message}finally{file.value=''}};
const roles=['la volonté et la visibilité','les besoins affectifs et les habitudes','la parole, les décisions et les apprentissages','les liens, les valeurs et les accords','l’action, les limites et les conflits','la croissance, les convictions et les possibilités','les responsabilités, les délais et la structure','l’autonomie et les ruptures de rythme','l’imagination, les idéaux et les frontières','les rapports de pouvoir et les transformations'];
const relation=['concentre ces enjeux dans une même situation','met ces enjeux face à face et invite à négocier leurs exigences','fait apparaître une friction qui demande un arbitrage','facilite leur coopération sans garantir un résultat','ouvre une possibilité à saisir par une démarche concrète','demande un ajustement entre des besoins difficilement compatibles'];

})();
