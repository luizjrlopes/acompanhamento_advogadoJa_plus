const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {createDomain}=require('../src/domain.cjs');

function distance(a,b){
 const rad=Math.PI/180;
 const dLat=(b.lat-a.lat)*rad,dLon=(b.lon-a.lon)*rad;
 const value=Math.sin(dLat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dLon/2)**2;
 return 6371*2*Math.asin(Math.sqrt(value));
}

test('raio seleciona os mesmos advogados para lista e pontos do mapa',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aj-radius-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const domain=createDomain(path.join(dir,'base.json'),'Teste123!');
 const token=domain.dispatch('POST','/v1/login',{email:'pedro@example.test',password:'Teste123!'}).cookie;
 const list=radius=>domain.dispatch('GET',`/v1/professionals?radius=${radius}`,{},token).data;
 const at5=list(5),at10=list(10),at20=list(20);
 assert.deepEqual([at5.length,at10.length,at20.length],[1,1,3]);
 assert.deepEqual(at10.map(p=>p.id),at20.filter(p=>p.distanceKm<=10).map(p=>p.id));
 const center={lat:-10.94,lon:-37.07};
 for(const professional of at20){
  assert.ok(professional.mapPoint?.simulated);
  assert.ok(Math.abs(distance(center,professional.mapPoint)-professional.distanceKm)<0.002);
 }
 assert.ok(at20.some(p=>p.distanceKm>10&&p.distanceKm<20));
});
