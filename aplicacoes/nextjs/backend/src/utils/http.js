const fail=(status,message)=>{throw Object.assign(new Error(message),{status});};
const need=(ok,message,status=400)=>{if(!ok)fail(status,message);};
const unavailable=()=>fail(503,'Integração externa ainda não configurada.');
const channels=['WhatsApp','Ligação','E-mail'];
const validChannels=v=>Array.isArray(v)&&v.length>0&&new Set(v).size===v.length&&v.every(x=>channels.includes(x));
const text=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
module.exports={fail,need,unavailable,validChannels,text};
