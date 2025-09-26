// Base app file
function mount(text) {
  const el = document.getElementById('app');
  el.innerText = text;
}
mount('Base app running');
// Demo API calls
async function demoApi(){
  const api = await import('./api.js');
  const h = api.handle('/api/health'); console.log('health',h);
  const u = api.handle('/api/users'); console.log('users',u);
}
demoApi();
