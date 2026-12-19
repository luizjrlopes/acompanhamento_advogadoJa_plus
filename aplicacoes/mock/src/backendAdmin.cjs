const router = require('express').Router();

async function relay(req, res, next) {
  try {
    if (process.env.NODE_ENV === 'production' || process.env.APP_ENV !== 'homologation') return res.sendStatus(404);
    const base = process.env.BACKEND_ADMIN_URL;
    const key = process.env.BACKEND_ADMIN_KEY;
    if (!base || !key || key.length < 32) return res.status(503).json({ message: 'Administração do Backend não configurada' });
    const origin = new URL(base);
    if (origin.username || origin.password || (process.env.MOCK_MODE === 'remote' && origin.protocol !== 'https:'))
      return res.status(503).json({ message: 'URL administrativa inválida' });
    const id = req.params.id;
    if (id && !/^[a-f0-9]{24}$/i.test(id)) return res.status(400).json({ message: 'Operação inválida' });
    const suffix = id ? `/operations/${id}${req.method === 'POST' ? '/decision' : ''}` : '/operations';
    const url = new URL('/internal/homologacao' + suffix, base);
    const response = await fetch(url, {
      method: req.method,
      headers: { 'x-backend-admin-key': key, ...(req.method === 'POST' ? { 'content-type': 'application/json' } : {}) },
      body: req.method === 'POST' ? JSON.stringify(req.body || {}) : undefined,
      signal: AbortSignal.timeout(10000),
    });
    const data = response.headers.get('content-type')?.includes('application/json') ? await response.json() : { message: 'Backend administrativo recusou a chamada' };
    return res.status(response.status).json(data);
  } catch (error) { next(Object.assign(new Error('Backend administrativo indisponível'), { status: 503, cause: error })); }
}

router.get('/operations', relay);
router.get('/operations/:id', relay);
router.post('/operations/:id/decision', relay);
module.exports = router;
