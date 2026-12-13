
function getActiveProfile(){return savedProfiles.find(p=>p.id===activeProfile)||null}
function syncActiveProfile(regenerate=false){
 const p=getActiveProfile(),q=profileQ;
 for(const prefix of ['birth','soma'])for(const [suffix,key] of [['Date','date'],['Time','time'],['City','city'],['Zone','zone']]){const el=q(prefix+suffix);if(!el)continue;const v=p?.[key]||'';if(suffix==='Zone'&&v&&![...el.options].some(o=>o.value===v))el.add(new Option(v,v));el.value=v;el.disabled=!!p;}
 window.somaNatal=p?{...p,vals:natalPositions(profileUTC(p))}:null;
 if(regenerate&&p){q('somaToggle').click();if(q('somaTransits').getAttribute('aria-pressed')==='true')q('somaGenerate').click();else q('somaTransits').click();}
}
(()=>{const q=profileQ;if(!getActiveProfile()&&savedProfiles.length){activeProfile=savedProfiles[0].id;try{localStorage.setItem('sadim-active-profile',activeProfile)}catch(_){};for(const id of ['profileList','transitProfileSelect'])q(id).value=activeProfile;}
 for(const id of ['somaSky','somaBirth','somaTransits'])q(id).addEventListener('click',()=>{syncActiveProfile(false);if(id==='somaSky'||getActiveProfile())q('somaGenerate').click();});
 q('natal').addEventListener('click',()=>{if(getActiveProfile()){syncActiveProfile(false);q('birthCalc').click();}});
 q('somaToggle').addEventListener('click',()=>{if(getActiveProfile()&&q('somaTransits').getAttribute('aria-pressed')!=='true')q('somaTransits').click();});
 if(getActiveProfile())syncActiveProfile(true);
})();
