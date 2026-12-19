const {Office}=require('./shared');const {officeView}=require('./extendedShared');
exports.office = async (req, res) => {
  const o = await Office.findOne({ "members.user": req.user.id }).select('+pendingContact');
  res.json(o?officeView(o):null);
};
