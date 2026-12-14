const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const {User,Session} = require('../src/model/usuarios');
const {readSession,role} = require('../src/middlewares/authenticate');

test('sessão exige conta confirmada e registro válido', async t => {
 const previous = process.env.JWT_SECRET;
 process.env.JWT_SECRET = 'test-secret-used-only-in-test-123456789';
 const originalSession = Session.findOne, originalUser = User.findById;
 t.after(() => { Session.findOne = originalSession; User.findById = originalUser; if(previous === undefined) delete process.env.JWT_SECRET; else process.env.JWT_SECRET = previous; });
 const token = jwt.sign({},process.env.JWT_SECRET,{algorithm:'HS256',subject:'user',jwtid:'session',expiresIn:'1h',issuer:'advogadoja-backend',audience:'advogadoja-web'});
 const req = {headers:{cookie:'aj_backend_session='+token}};
 Session.findOne = async () => ({user:'user'});
 User.findById = async () => ({confirmed:false});
 assert.equal(await readSession(req),null);
 User.findById = async () => ({confirmed:true,id:'user'});
 assert.equal((await readSession(req)).user.id,'user');
 Session.findOne = async () => null;
 assert.equal(await readSession(req),null);
});

test('middleware bloqueia perfil não autorizado', () => {
 let called = false;
 assert.throws(() => role('Advogado')({user:{roles:['Cliente']}},{},() => {called = true;}),{status:403});
 assert.equal(called,false);
 role('Cliente')({user:{roles:['Cliente']}},{},() => {called = true;});
 assert.equal(called,true);
});
