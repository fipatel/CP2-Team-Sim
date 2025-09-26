// Base app file
function mount(text) {
  const el = document.getElementById('app');
  el.innerText = text;
}
mount('Base app running');
// Mock import (simulate with dynamic load)
async function loadUsers(){
  const module = await import('./db.js');
  const users = module.getUsers();
  const list = document.createElement('ul');
  users.forEach(u => { const li=document.createElement('li'); li.innerText=u.name; list.appendChild(li); });
  document.body.appendChild(list);
}
loadUsers();
