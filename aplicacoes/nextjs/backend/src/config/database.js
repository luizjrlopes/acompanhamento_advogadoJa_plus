const mongoose = require('mongoose');
module.exports = async function connect() {
  if (!process.env.MONGODB_URI) throw new Error('Defina MONGODB_URI');
  await mongoose.connect(process.env.MONGODB_URI, {serverSelectionTimeoutMS: 5000, dbName: 'advogadoja'});
};
