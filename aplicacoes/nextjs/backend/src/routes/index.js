const router=require('express').Router();
const {authenticate}=require('../middlewares/authenticate');
router.use(require('./usuarios'));
router.use(authenticate);
router.use(require('./conta'));
router.use(require('./comercial'));
module.exports=router;
