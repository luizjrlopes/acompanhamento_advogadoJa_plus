const {call}=require('../utils/mockIntegration');
exports.oab=(input)=>call('oab/verify',input);
exports.academic=(input)=>call('academic/verify',input);
