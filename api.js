// Very tiny mock REST API handler (no server)
export function handle(path, method='GET'){
  if(path==='/api/health') return {status:200, body:{ok:true}};
  if(path==='/api/users' && method==='GET') return {status:200, body:[{id:1,name:'Ada'}]};
  return {status:404, body:{error:'not found'}};
}
