const {call}=require('../utils/mockIntegration');
exports.send=(input)=>call('mail',input);
exports.support=(input)=>call('support',input);
exports.officeInvite=(input)=>call('office/invite',input);
