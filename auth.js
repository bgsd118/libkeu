import { Toast } from './components.js';
export async function me(){
  const r = await fetch('api/login.php'); const j = await r.json(); return j;
}
export async function login(){
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const r = await fetch('api/login.php', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username,password})});
  const j=await r.json(); if(!j.ok){ Toast.show(j.error||'Login gagal','error'); return; }
  location.href='index.html';
}
export async function logout(){ await fetch('api/login.php', {method:'DELETE'}); location.href='login.html'; }

(async function initHeader(){
  const u = await me();
  if(!u.ok){ if(!location.pathname.endsWith('/login.html')) location.href='login.html'; return; }
  document.getElementById('currentUser')?.replaceChildren(document.createTextNode(u.user.display_name||u.user.username));
  document.getElementById('currentRole')?.replaceChildren(document.createTextNode(u.user.role));
  document.querySelectorAll('[data-role="manager"]').forEach(el=>{
    if(u.user.role==='Viewer') el.style.display='none';
  });
  if(document.getElementById('logoutBtn')) document.getElementById('logoutBtn').addEventListener('click', ()=>logout());
})(); 
