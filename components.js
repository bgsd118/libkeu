export const Toast = { 
  show(msg,type='info'){ 
    const d=document.createElement('div'); d.className='toast'; d.textContent=msg; 
    if(type==='error') d.style.background='#dc2626'; if(type==='success') d.style.background='#16a34a';
    document.body.appendChild(d); setTimeout(()=>d.remove(), 2200); 
  } 
};
export const Spinner = {
  on(){ let s=document.getElementById('spinner'); if(!s){ s=document.createElement('div'); s.id='spinner'; s.className='spinner'; s.innerHTML='<div class="card">Loading...</div>'; document.body.appendChild(s);} s.classList.add('show'); },
  off(){ document.getElementById('spinner')?.classList.remove('show'); }
};
