const router=require('express').Router();const u=require('../controller/usuarios');
router.post('/social/complete',u.socialComplete);router.post('/social/link',u.socialLink);router.post('/social/:provider',u.social);router.get('/legal',u.legal);router.get('/session',u.session);for(const k of ['login','register','resend','recover','reset','confirm'])router.post('/'+k,u[k]);module.exports=router;
