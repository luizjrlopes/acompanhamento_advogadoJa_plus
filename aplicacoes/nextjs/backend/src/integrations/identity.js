const {call}=require('../utils/mockIntegration');
exports.social=(provider,scenario)=>call('social/'+provider,{scenario});
