// Base app file
function mount(text) {
  const el = document.getElementById('app');
  el.innerText = text;
}
mount('Base app running');
// Link to login page
function showLoginLink(){
  const a = document.createElement('a');
  a.href = 'auth.html';
  a.innerText = 'Go to Login';
  document.body.appendChild(a);
}
showLoginLink();
