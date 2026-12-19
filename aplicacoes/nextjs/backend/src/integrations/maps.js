const {call}=require('../utils/mockIntegration');
exports.geocode=(address)=>call('google/geocode',{address});
exports.distance=(origin,destination)=>call('google/distance',{origin,destination});
