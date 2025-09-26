// Simple fake auth module (client-side)
function validate(email, pwd){ return email.includes('@') && pwd.length >= 6; }
document.getElementById('login').addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.getElementById('email').value;
  const pwd = document.getElementById('pwd').value;
  alert(validate(email,pwd) ? 'Logged in (mock)' : 'Invalid credentials');
});
