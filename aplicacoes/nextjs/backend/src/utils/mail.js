const {send:sendMail}=require('../integrations/mail');
async function send(email,purpose,token){const link=new URL(purpose==='confirmation'?'/confirmar-email':'/redefinir-senha',process.env.FRONTEND_ORIGIN||'http://localhost:3000');link.searchParams.set('token',token);return sendMail({email,purpose,link:link.toString()});}
module.exports={send};
