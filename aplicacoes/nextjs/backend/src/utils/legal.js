const {User,LegalDocument,UserConsent}=require('../model/usuarios');
const {need}=require('./http');
const profiles=['Cliente','Advogado'];
const kinds=['terms','privacy'];
const empty=()=>({terms:{version:'',text:''},privacy:{version:'',text:''}});
const approved=require('../config/legal-content.json');
function configured(profile,kind){return approved[profile][kind];}
async function seedConfigured(){
  for(const profile of profiles)for(const kind of kinds){
    const {version,text}=configured(profile,kind);
    if(!version&&!text)continue;
    need(version&&text,'Documento legal incompleto: '+profile+' '+kind,503);
    const filter={profile,kind,version};
    const existing=await LegalDocument.findOne(filter);
    need(!existing||existing.text===text,'Versão de documento legal alterada sem nova versão',503);
    if(!existing)await LegalDocument.updateOne(filter,{$setOnInsert:{...filter,text,publishedAt:new Date()}},{upsert:true});
  }
}
async function documents(profile){
  need(profiles.includes(profile),'Perfil inválido',400);
  const result=empty();
  const rows=await Promise.all(kinds.map(kind=>LegalDocument.findOne({profile,kind,version:configured(profile,kind).version}).lean()));
  rows.forEach((row,index)=>{if(row)result[kinds[index]]={version:row.version,text:row.text};});
  return result;
}
async function accepted(user,profile,docs){
  const current=docs||await documents(profile);
  if(!current.terms.version||!current.privacy.version)return false;
  const matches=c=>c?.terms?.version===current.terms.version&&c?.privacy?.version===current.privacy.version;
  const record=await UserConsent.findOne({user,profile});
  if(record)return matches(record);
  const legacy=await User.findById(user).select('+consents');
  const old=legacy?.consents?.[profile];
  if(!matches(old))return false;
  await UserConsent.updateOne({user,profile},{$setOnInsert:{user,profile,terms:old.terms,privacy:old.privacy}},{upsert:true});
  return true;
}
async function accept(user,profile,terms,privacy){
  const docs=await documents(profile);
  need(docs.terms.version&&docs.privacy.version,'Documentos não publicados',503);
  need(terms===docs.terms.version&&privacy===docs.privacy.version,'Aceites obrigatórios ou desatualizados');
  if(await accepted(user,profile,docs))return true;
  const at=new Date();
  await UserConsent.findOneAndUpdate({user,profile},{$set:{terms:{version:terms,at},privacy:{version:privacy,at}}},{upsert:true,new:true,runValidators:true});
  return true;
}
module.exports={documents,accepted,accept,seedConfigured};
