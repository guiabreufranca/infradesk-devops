import { SAMPLE_INCIDENTS, advanceStatus, createIncident, filterIncidents, getSummary, isValidIncident } from './incidents.js';

const KEY = 'infradesk-devops-incidents-v1';
const byId = (id) => document.getElementById(id);

function loadIncidents() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return SAMPLE_INCIDENTS.map((value) => ({ ...value }));
    const data = JSON.parse(raw);
    return Array.isArray(data) && data.every(isValidIncident) ? data : SAMPLE_INCIDENTS.map((value) => ({ ...value }));
  } catch {
    return SAMPLE_INCIDENTS.map((value) => ({ ...value }));
  }
}

let incidents = loadIncidents();
function save() { try { localStorage.setItem(KEY, JSON.stringify(incidents)); } catch { /* navegador sem armazenamento disponível */ } }
function makeNode(tag, className, label) { const node = document.createElement(tag); if (className) node.className = className; if (label !== undefined) node.textContent = label; return node; }

function drawRow(incident) {
  const tr = document.createElement('tr');
  const titleTd = document.createElement('td');
  titleTd.append(makeNode('span', 'incident-id', incident.id), makeNode('strong', 'incident-name', incident.title), makeNode('span', 'incident-service', incident.service));
  const priorityTd = document.createElement('td');
  const priorityClasses = { 'Crítica': 'critical', 'Alta': 'high', 'Média': 'medium', 'Baixa': 'low' };
  priorityTd.append(makeNode('span', `priority-tag ${priorityClasses[incident.priority]}`, `● ${incident.priority}`));
  const statusTd = document.createElement('td');
  const statusClasses = { 'Aberto': 'open', 'Em andamento': 'progress', 'Resolvido': 'resolved' };
  statusTd.append(makeNode('span', `status-tag ${statusClasses[incident.status]}`, incident.status));
  const actionTd = document.createElement('td');
  if (incident.status !== 'Resolvido') {
    const button = makeNode('button', 'advance-button', incident.status === 'Aberto' ? 'Iniciar →' : 'Resolver ✓');
    button.type = 'button'; button.dataset.incidentId = incident.id;
    button.setAttribute('aria-label', `${button.textContent} ${incident.id}`);
    actionTd.append(button);
  } else {
    actionTd.append(makeNode('span', 'done-label', 'Concluído'));
  }
  tr.append(titleTd, priorityTd, statusTd, actionTd);
  return tr;
}

function render() {
  const summary = getSummary(incidents);
  byId('stat-total').textContent = summary.total;
  byId('stat-open').textContent = summary.open;
  byId('stat-progress').textContent = summary.progress;
  byId('stat-resolved').textContent = summary.resolved;
  byId('critical-note').textContent = `${summary.critical} ${summary.critical === 1 ? 'incidente crítico pendente' : 'incidentes críticos pendentes'}`;
  for (const [key, count] of [['open', summary.open], ['progress', summary.progress], ['resolved', summary.resolved]]) {
    byId(`bar-${key}-count`).textContent = count;
    byId(`bar-${key}`).style.width = summary.total ? `${Math.round(count / summary.total * 100)}%` : '0%';
  }
  const found = filterIncidents(incidents, { query: byId('search').value, status: byId('status-filter').value });
  const tbody = byId('incident-list');
  tbody.replaceChildren(...found.map(drawRow));
  byId('empty-state').hidden = found.length > 0;
  byId('incident-count').textContent = `${found.length} ${found.length === 1 ? 'registro' : 'registros'}`;
}

byId('search').addEventListener('input', render);
byId('status-filter').addEventListener('change', render);
byId('incident-list').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-incident-id]');
  if (!button) return;
  incidents = incidents.map((incident) => incident.id === button.dataset.incidentId ? { ...incident, status: advanceStatus(incident.status) } : incident);
  save(); render();
});
byId('reset-data').addEventListener('click', () => {
  if (!window.confirm('Restaurar os incidentes de exemplo? Os dados que você criou serão substituídos.')) return;
  incidents = SAMPLE_INCIDENTS.map((value) => ({ ...value }));
  byId('search').value = ''; byId('status-filter').value = 'Todos';
  save(); render();
});
const dialog = byId('incident-dialog');
byId('new-incident').addEventListener('click', () => { byId('form-error').hidden = true; dialog.showModal(); });
byId('close-dialog').addEventListener('click', () => dialog.close());
byId('cancel-dialog').addEventListener('click', () => dialog.close());
byId('incident-form').addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    const data = new FormData(event.currentTarget);
    const record = createIncident({
      id: `INC-${(globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 10)).slice(0, 8).toUpperCase()}`,
      title: data.get('title'), service: data.get('service'), priority: data.get('priority'), createdAt: new Date().toISOString()
    });
    incidents = [record, ...incidents]; save();
    event.currentTarget.reset(); dialog.close();
    byId('search').value = ''; byId('status-filter').value = 'Todos';
    render();
  } catch (error) { byId('form-error').textContent = error.message; byId('form-error').hidden = false; }
});
render();
