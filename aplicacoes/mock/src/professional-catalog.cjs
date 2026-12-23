// Participantes fictícios do protótipo e de SP, RJ e MG para a busca nacional.
// A consulta de profissionais continua lendo todos os usuários elegíveis da base.
const catalog = [
  {slug:'ana',name:'Ana Souza',title:'Dra.',oab:'SP 123456',areas:['Criminal','Cível'],online:true,lat:-10.934913,lon:-37.064819},
  {slug:'rafael',name:'Rafael Costa',title:'Dr.',oab:'SP 445566',areas:['Criminal','Trabalhista'],online:true,lat:-10.948267,lon:-37.078420},
  {slug:'beatriz',name:'Beatriz Lima',title:'Dra.',oab:'SP 778899',areas:['Família','Cível'],online:false,lat:-10.940000,lon:-37.050765},
  {slug:'marcos',name:'Marcos Vieira',title:'Dr.',oab:'SP 223344',areas:['Trabalhista','Empresarial'],online:true,lat:-10.912020,lon:-37.098498},
  {slug:'taina',name:'Tainá Freitas',title:'Dra.',oab:'SP 334455',areas:['Criminal','Consumidor'],online:false,lat:-10.986765,lon:-37.070000},
  {slug:'bruno',name:'Bruno Nunes',title:'Dr.',oab:'SP 118822',areas:['Bancário','Tributário'],online:true,lat:-10.890281,lon:-37.046387},
  {slug:'paula',name:'Paula Almeida',title:'Dra.',oab:'SP 554433',areas:['Direito Intelectual','Empresarial'],online:true,lat:-10.940000,lon:-37.134118},
  {slug:'diego',name:'Diego Gomes',title:'Dr.',oab:'SP 762211',areas:['Trânsito','Cível'],online:false,lat:-10.989601,lon:-37.019480},
  {slug:'caio',name:'Caio Santos',title:'Dr.',oab:'SP 667788',areas:['Trabalhista','Previdenciário'],online:true,lat:-10.930000,lon:-36.960000},
  {slug:'helena',name:'Helena Martins',title:'Dra.',oab:'SP 990144',areas:['Imobiliário','Cível'],online:true,lat:-10.920000,lon:-36.900000},
  {slug:'camila',name:'Camila Rocha',title:'Dra.',oab:'SP 345678',areas:['Cível','Consumidor'],online:true,lat:-23.5477,lon:-46.6376,city:'São Paulo',uf:'SP'},
  {slug:'andre',name:'André Barbosa',title:'Dr.',oab:'SP 456789',areas:['Trabalhista','Empresarial'],online:false,lat:-22.9060,lon:-47.0610,city:'Campinas',uf:'SP'},
  {slug:'juliana',name:'Juliana Azevedo',title:'Dra.',oab:'RJ 234567',areas:['Família','Cível'],online:true,lat:-22.9111,lon:-43.2057,city:'Rio de Janeiro',uf:'RJ'},
  {slug:'felipe',name:'Felipe Duarte',title:'Dr.',oab:'RJ 345678',areas:['Criminal','Trânsito'],online:false,lat:-22.8828,lon:-43.1039,city:'Niterói',uf:'RJ'},
  {slug:'larissa',name:'Larissa Mendes',title:'Dra.',oab:'MG 123987',areas:['Previdenciário','Família'],online:true,lat:-19.9208,lon:-43.9378,city:'Belo Horizonte',uf:'MG'},
  {slug:'gustavo',name:'Gustavo Ribeiro',title:'Dr.',oab:'MG 456123',areas:['Tributário','Empresarial'],online:true,lat:-18.9186,lon:-48.2772,city:'Uberlândia',uf:'MG'},
];

function addMissingProfessionals(db,makeUser,password,uid){
  let changed=false;
  for(const item of catalog){
    const existing=db.users.find(user=>user.email===`${item.slug}@example.test`);
    if(existing){
      // Só atualiza os dois registros locais originais ainda intactos.
      const originalOab={caio:'SE 667788',helena:'SE 990144'}[item.slug];
      if(originalOab&&existing.oab===originalOab&&existing.locationSimulated===true){
        existing.oab=item.oab;
        existing.professionalTitle=item.title;
        if(item.slug==='helena'&&existing.lat===-10.92&&existing.lon===-36.90&&existing.availability.online===false)existing.availability.online=true;
        changed=true;
      }
      continue;
    }
    const user=makeUser(item.name,`${item.slug}@example.test`,'Advogado',password);
    Object.assign(user,{professionalTitle:item.title,oab:item.oab,areas:item.areas,city:item.city,uf:item.uf,oabValidated:true,
      availability:{online:item.online,priority:true,consultation:true},lat:item.lat,lon:item.lon,locationSimulated:true});
    db.users.push(user);
    db.subscriptions.push({id:uid(),user:user.id,plan:'advogado-essencial',status:'ativo',until:new Date(Date.now()+90*86400000).toISOString()});
    changed=true;
  }
  return changed;
}

module.exports={catalog,addMissingProfessionals};
