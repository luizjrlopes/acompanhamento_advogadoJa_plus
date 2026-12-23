const {User,Subscription,need}=require('./shared');
const professionalView = (p, distanceKm) => ({
  id: p.id,
  name: p.name,
  displayName: p.professionalTitle ? `${p.professionalTitle} ${p.name}` : p.name,
  oab: p.oabUf ? `${p.oabUf} ${p.oab}` : p.oab,
  city: p.availability.city || undefined,
  uf: p.availability.uf || undefined,
  areas: p.areas,
  online: p.availability.online,
  distanceKm,
  mapPoint: Number.isFinite(p.location?.lat)&&Number.isFinite(p.location?.lon)?{lat:Math.round(p.location.lat*100000)/100000,lon:Math.round(p.location.lon*100000)/100000,simulated:p.location.simulated===true}:null,
  types: [
    p.availability.priority ? "Contato prioritário" : null,
    p.availability.consultation ? "Consultoria" : null,
  ].filter(Boolean),
});
exports.professionals = async (req, res) => {
  const filter = { roles: "Advogado", oabValidated: true,deletionRequestedAt:{$exists:false} };
  if (req.params.id) filter._id = req.params.id;
  const ids = await Subscription.distinct("user", {
    status: "ativo",
    until: { $gt: new Date() },
    plan: { $ne: "estudante" },
  });
  const owners=await Subscription.distinct('user',{status:'ativo',until:{$gt:new Date()},plan:{$in:['sociedade','sociedade-plus']}});
  const offices=await require('../../model/comercial').Office.find({members:{$elemMatch:{user:{$in:owners},role:'Proprietário'}},closedAt:null}).select('members');
  const eligibleIds=[...ids,...offices.flatMap(o=>o.members.map(m=>m.user))];
  filter._id = req.params.id
    ? { $eq: req.params.id, $in: eligibleIds }
    : { $in: eligibleIds, $ne: req.user.id };
  const rad = Number(req.query.radius || 10);
  need(Number.isInteger(rad) && rad >= 0 && rad <= 4178, "Raio inválido");
  const areas = String(req.query.areas || "")
    .split(",")
    .filter(Boolean);
  if (areas.length) filter.areas = { $in: areas };
  if (req.query.online === "true") filter["availability.online"] = true;
  const rows = await User.find(filter).select('name professionalTitle oab oabUf areas availability location');
  const center = req.user.location;
  const distance = (p) => {
    if (
      ![center?.lat, center?.lon, p.location?.lat, p.location?.lon].every(
        Number.isFinite,
      )
    )
      return null;
    const r = Math.PI / 180;
    const a =
      Math.sin(((p.location.lat - center.lat) * r) / 2) ** 2 +
      Math.cos(center.lat * r) *
        Math.cos(p.location.lat * r) *
        Math.sin(((p.location.lon - center.lon) * r) / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
  };
  const items = rows.map((p) => professionalView(p, distance(p)));
  if (req.params.id) {
    need(items[0], "Profissional não encontrado", 404);
    return res.json(items[0]);
  }
  res.json(
    items.filter(
      (p) =>
        p.distanceKm !== null &&
        p.distanceKm <= rad &&
        (!req.query.type ||
          req.query.type === "Todos" ||
          p.types.includes(req.query.type)),
    ),
  );
};
