const {User,Subscription,need,active}=require('./shared');
exports.availability = (req, res) => res.json(req.user.availability);
exports.saveAvailability = async (req, res) => {
  need(
    req.user.oabValidated && (await active(req.user)),
    "Validação OAB e plano ativo obrigatórios",
    403,
  );
  const patch = {};
  const input=req.body||{};
  const states='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
  for (const [k,v] of Object.entries(input)) {
    if(['online','priority','consultation'].includes(k)){need(typeof v==='boolean','Disponibilidade inválida');patch['availability.'+k]=v;}
    else if(k==='modality'){need(['Online','Presencial','Híbrido'].includes(v),'Modalidade inválida');patch['availability.modality']=v;}
    else if(k==='radiusKm'){need(Number.isInteger(v)&&v>0,'Raio inválido');patch['availability.radiusKm']=v;}
    else if(k==='city'){need(typeof v==='string'&&v.trim().length<=120,'Cidade inválida');patch['availability.city']=v.trim();}
    else if(k==='uf'){need(typeof v==='string'&&(!v||states.includes(v)),'UF inválida');patch['availability.uf']=v;}
    else need(false,'Disponibilidade inválida');
  }
  const modality=input.modality||req.user.availability.modality;
  const radius=input.radiusKm??req.user.availability.radiusKm,city=input.city??req.user.availability.city,uf=input.uf??req.user.availability.uf;
  if(modality==='Presencial'||modality==='Híbrido')need(Number.isInteger(radius)&&radius>0&&city&&uf,'Atendimento presencial incompleto');
  if (Object.keys(patch).length)
    await User.updateOne({ _id: req.user.id }, { $set: patch });
  res.json({});
};
exports.subscriptions = async (req, res) =>
  res.json(
    (await Subscription.find({ user: req.user.id })).map((s) => ({
      id: s.id,
      plan: s.plan,
      status:
        s.status === "ativo" && (!s.until || s.until <= new Date()) ? "vencido" : s.status,
      until: s.until,
      renew: s.renew,
      method:s.method,amountCents:s.amountCents,currency:s.currency,startedAt:s.startedAt,
    })),
  );
