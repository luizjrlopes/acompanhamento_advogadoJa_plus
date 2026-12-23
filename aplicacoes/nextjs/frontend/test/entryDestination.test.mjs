import test from 'node:test';
import assert from 'node:assert/strict';
import {entryDestination} from '../src/app/lib/entryDestination.ts';

const authenticated = (roles, studentAccess = false) => ({
  status: 'authenticated', user: {id: 'test', name: 'Teste', roles, studentAccess}
});

test('aguarda a sessão e diferencia entrada de boas-vindas', () => {
  for (const status of ['loading', 'unavailable']) {
    assert.equal(entryDestination({status, user: null}, true), null);
  }
  const anonymous = {status: 'anonymous', user: null};
  assert.equal(entryDestination(anonymous, true), '/boas-vindas');
  assert.equal(entryDestination(anonymous, false), null);
  assert.equal(entryDestination({status: 'unconfirmed', user: null}, true), '/entrar');
  assert.equal(entryDestination({status: 'registration_pending', user: null}, true), '/cadastro/tipo-conta');
});

test('sessão ativa retorna à Home do primeiro perfil cadastrado', () => {
  assert.equal(entryDestination(authenticated(['Cliente', 'Advogado'], true), true), '/cliente');
  assert.equal(entryDestination(authenticated(['Advogado', 'Cliente'], true), false), '/advogado');
  assert.equal(entryDestination(authenticated(['Cliente']), true), '/cliente');
  assert.equal(entryDestination(authenticated(['Advogado']), true), '/advogado');
  assert.equal(entryDestination(authenticated([]), true), null);
});
