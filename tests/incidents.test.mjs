import test from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_INCIDENTS, advanceStatus, createIncident, filterIncidents, getSummary, isValidIncident } from '../incidents.js';

test('KPIs contabilizam cada status corretamente', () => {
  assert.deepEqual(getSummary(SAMPLE_INCIDENTS), { total: 5, open: 1, progress: 2, resolved: 2, critical: 1 });
});

test('Busca ignora maiúsculas, minúsculas e acentos', () => {
  assert.equal(filterIncidents(SAMPLE_INCIDENTS, { query: 'resolucao' }).length, 1);
  assert.equal(filterIncidents(SAMPLE_INCIDENTS, { query: 'VPN' }).length, 1);
  assert.equal(filterIncidents(SAMPLE_INCIDENTS, { query: 'inc-1041' }).length, 1);
});

test('Filtro de status funciona em conjunto com busca', () => {
  assert.equal(filterIncidents(SAMPLE_INCIDENTS, { status: 'Resolvido' }).length, 2);
  assert.equal(filterIncidents(SAMPLE_INCIDENTS, { status: 'Resolvido', query: 'vpn' }).length, 0);
});

test('Fluxo de atendimento não reabre itens resolvidos', () => {
  assert.equal(advanceStatus('Aberto'), 'Em andamento');
  assert.equal(advanceStatus('Em andamento'), 'Resolvido');
  assert.equal(advanceStatus('Resolvido'), 'Resolvido');
  assert.throws(() => advanceStatus('Inexistente'), /inválido/);
});

test('Criação de incidente exige título, serviço e prioridade válidos', () => {
  const item = createIncident({ id: 'INC-TEST', title: '  Rede indisponível  ', service: ' Rede ', priority: 'Alta', createdAt: '2026-11-19T10:00:00Z' });
  assert.equal(item.title, 'Rede indisponível');
  assert.equal(item.status, 'Aberto');
  assert.ok(isValidIncident(item));
  assert.throws(() => createIncident({ id: 'x', title: 'Erro', service: 'Rede', priority: 'Alta', createdAt: 'today' }), /Título/);
  assert.throws(() => createIncident({ id: 'x', title: 'Erro detalhado', service: 'Rede', priority: 'Urgente', createdAt: 'today' }), /Prioridade/);
});

test('Cenário sem incidentes retorna indicadores zerados', () => {
  assert.deepEqual(getSummary([]), { total: 0, open: 0, progress: 0, resolved: 0, critical: 0 });
});
