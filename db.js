// Fake database module for demo
const DB = { users: [{id:1, name:'Ada'}, {id:2, name:'Linus'}] };
export function getUsers(){ return DB.users; }
export function addUser(name){ DB.users.push({id:Date.now(), name}); return DB.users.at(-1); }
