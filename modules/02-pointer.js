
// Delegated pointer tracking also works for newly generated controls.
document.addEventListener('pointermove',event=>{if(event.pointerType==='touch'||document.body.classList.contains('projection'))return;const el=event.target.closest?.('button,#available label');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--px',`${event.clientX-r.left}px`);el.style.setProperty('--py',`${event.clientY-r.top}px`);},{passive:true});
document.addEventListener('pointerdown',event=>{const el=event.target.closest?.('button,#available label');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--px',`${event.clientX-r.left}px`);el.style.setProperty('--py',`${event.clientY-r.top}px`);},{passive:true});
