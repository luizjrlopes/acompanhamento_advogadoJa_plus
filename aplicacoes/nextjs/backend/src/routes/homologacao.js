const router = require('express').Router();
const crypto = require('node:crypto');
const controller = require('../controller/homologacao');

router.use((req, res, next) => {
  if (process.env.NODE_ENV === 'production' || process.env.APP_ENV !== 'homologation') return res.sendStatus(404);
  if (req.headers.origin) return res.sendStatus(403);
  const expected = process.env.BACKEND_ADMIN_KEY || '';
  const received = req.get('x-backend-admin-key') || '';
  if (expected.length < 32 || Buffer.byteLength(expected) !== Buffer.byteLength(received) ||
      !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(received))) return res.sendStatus(403);
  res.set('Cache-Control', 'no-store');
  next();
});

router.get('/operations', controller.list);
router.get('/operations/:id', controller.detail);
router.post('/operations/:id/decision', controller.decide);
module.exports = router;
