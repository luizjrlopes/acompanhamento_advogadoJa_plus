const {bcrypt,crypto,User,readSession,issue,options,need,reg,jwt,digest,destination,sendLink}=require('./shared');const identity=require('../../integrations/identity');
// A simulação só pode emitir sessão em ambiente explicitamente autorizado.
function socialAllowed(){need(process.env.NODE_ENV!=='production'&&process.env.ALLOW_SOCIAL_SIMULATION==='true','Autenticação simulada indisponível',503);}
const socialKey=(provider,subject)=>provider+':'+subject;
const socialEmail=v=>typeof v==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())?v.trim().toLowerCase():null;
exports.social=async(req,res)=>{
  socialAllowed();
  const provider=req.params.provider;
  need(['google','apple'].includes(provider),'Provedor inválido');
  const claim=await identity.social(provider,req.body?.scenario||'success');
  if(claim.kind==='cancelled')return res.json({kind:'cancelled'});
  need(claim.kind==='identity'&&claim.provider===provider&&claim.simulated===true&&typeof claim.subject==='string'&&claim.subject.startsWith('mock:'+provider+':')&&claim.subject.length<=200,'Identidade simulada inválida',503);
  const key=socialKey(provider,claim.subject);
  const address=socialEmail(claim.email);
  const verified=claim.emailVerified===true&&!!address;
  const linked=await User.findOne({externalIds:key}).select('+confirmation');
  if(linked){
    if(linked.registrationComplete===false){await issue(linked,res);return res.json({kind:'registration_required',email:linked.email.endsWith('@pending.invalid')?'':linked.email});}
    if(!linked.confirmed){try{await sendLink(linked,'confirmation');}catch{}return res.json({kind:'unconfirmed',email:linked.email});}
    await issue(linked,res);return res.json({kind:'authenticated',destination:destination(linked)});
  }
  if(address){
    const sameEmail=await User.findOne({email:address});
    if(sameEmail){
      const nonce=crypto.randomBytes(32).toString('hex');await User.updateOne({_id:sameEmail.id},{$set:{socialLinkChallenge:{hash:digest(nonce),key,expiresAt:new Date(Date.now()+300000)}}});
      const proof=jwt.sign({purpose:'social-link',key,email:address,nonce},process.env.JWT_SECRET,{algorithm:'HS256',expiresIn:'5m',issuer:'advogadoja-backend',audience:'advogadoja-social-link'});
      res.cookie('aj_social_link',proof,{...options(),maxAge:300000});
      return res.json({kind:'link_required',email:address});
    }
  }
  const pendingEmail=address||'pending-'+crypto.randomUUID()+'@pending.invalid';
  const user=await User.create({name:typeof claim.name==='string'&&claim.name.trim()?claim.name.trim():'Cadastro em andamento',email:pendingEmail,cpf:'pending:'+crypto.randomUUID(),roles:[],externalIds:[key],registrationComplete:false,confirmed:verified,socialVerifiedEmail:verified?address:undefined});
  await issue(user,res);
  res.status(201).json({kind:'registration_required',email:address||''});
};
exports.socialComplete=async(req,res)=>{
  socialAllowed();
  const session=await readSession(req);
  need(session?.user?.registrationComplete===false&&session.user.externalIds?.length,'Cadastro social não iniciado',401);
  const d=reg.validate(req.body,{social:true});
  const user=await User.findById(session.user.id).select('+socialVerifiedEmail +confirmation');
  need(user?.registrationComplete===false,'Cadastro já concluído',409);
  need(!await User.exists({_id:{$ne:user.id},$or:[{email:d.email},{cpf:d.cpf}]}),'Conta ou CPF já cadastrado',409);
  const confirmed=user.socialVerifiedEmail===d.email;
  const patch={...d,registrationComplete:true,confirmed};
  delete patch.consents;
  if(req.body.password)patch.passwordHash=await bcrypt.hash(req.body.password,12);
  const updated=await User.findOneAndUpdate({_id:user.id,registrationComplete:false},{$set:patch,$unset:{socialVerifiedEmail:1}},{new:true});
  need(updated,'Cadastro concorrente',409);
  let confirmationQueued=true;
  if(!confirmed){try{await sendLink(updated,'confirmation');}catch{confirmationQueued=false;}}
  res.json({confirmationQueued,emailVerified:confirmed});
};
exports.socialLink=async(req,res)=>{
  socialAllowed();
  const s=await readSession(req);
  need(s?.user?.confirmed&&s.user.registrationComplete!==false,'Entre na conta verificada antes de vincular',401);
  const raw=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('aj_social_link='))?.slice(15);
  let proof;try{proof=jwt.verify(raw||'',process.env.JWT_SECRET,{algorithms:['HS256'],issuer:'advogadoja-backend',audience:'advogadoja-social-link'});}catch{need(false,'Vínculo expirado',401);}
  need(proof.purpose==='social-link'&&proof.email===s.user.email&&typeof proof.key==='string','Identidades não correspondem',403);
  need(!await User.exists({externalIds:proof.key,_id:{$ne:s.user.id}}),'Identidade já vinculada',409);
  need(typeof proof.nonce==='string'&&/^[a-f0-9]{64}$/.test(proof.nonce),'Vínculo inválido',401);
  const linked=await User.findOneAndUpdate({_id:s.user.id,email:proof.email,'socialLinkChallenge.hash':digest(proof.nonce),'socialLinkChallenge.key':proof.key,'socialLinkChallenge.expiresAt':{$gt:new Date()}},{$addToSet:{externalIds:proof.key},$unset:{socialLinkChallenge:1}},{new:true});
  need(linked,'Vínculo expirado ou já utilizado',401);
  res.clearCookie('aj_social_link',options());
  res.json({kind:'linked'});
};
