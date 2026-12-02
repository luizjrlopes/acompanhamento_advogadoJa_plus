(()=>{
  const c=window.AJ_ACCESS_CONFIG, key='aj-portal-demo-session-v02';
  let local=false;const value=()=>{try{return sessionStorage.getItem(key)==='1'||local}catch{return local}};
  function mode(path){const parts=path.split('/');let result='publico';for(let i=1;i<=parts.length;i++){const v=c.regras[parts.slice(0,i).join('/')]??c.padrao;if(v==='oculto')return v;if(v==='senha')result=v}return result}
  function can(path){return value()||mode(path)==='publico'}
  function visible(path){return value()||mode(path)!=='oculto'}
  function login(){const password=prompt('Senha de acesso interno (bloqueio visual demonstrativo):');if(password===null)return false;if(password!==c.senha){alert('Senha incorreta.');return false}local=true;try{sessionStorage.setItem(key,'1')}catch{}return true}
  function logout(){local=false;try{sessionStorage.removeItem(key)}catch{}}
  function mount(button,after){button.textContent=value()?'Sair do modo interno':'Acesso interno';button.onclick=()=>{if(value()){logout();after()}else if(login())after()}}
  window.AJAccess={mode,can,visible,internal:value,login,logout,mount};
})();
