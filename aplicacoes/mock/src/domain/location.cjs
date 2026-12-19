module.exports=function location({route,method,b,u,tx,need}){
 if(route==='location'&&method==='PATCH')return tx(()=>{need(Number.isFinite(b.lat)&&Math.abs(b.lat)<=90&&Number.isFinite(b.lon)&&Math.abs(b.lon)<=180,'Localização inválida');u.lat=b.lat;u.lon=b.lon;u.locationSimulated=b.simulated===true;return{data:{}};});
 return undefined;
};
