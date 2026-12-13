const { test } = require('node:test');
const assert = require('node:assert/strict');
const { health } = require('../src/health.cjs');
const { normalizeHealth } = require('../../../nextjs/backend/src/integrations/mockHealth.cjs');
test('contrato diagnóstico não contém dados privados', () => assert.deepEqual(health(), {status:'ok',service:'mock-central',mode:'technical-proof'}));
test('backend aceita resposta da prova', () => assert.deepEqual(normalizeHealth(health()), {status:'ok',service:'mock-central',mode:'technical-proof'}));
test('backend rejeita resposta incompatível', () => assert.throws(() => normalizeHealth({status:'ok',mode:'production'})));
