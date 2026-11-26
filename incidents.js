export const STATUS = ['Aberto', 'Em andamento', 'Resolvido'];
export const PRIORITY = ['Crítica', 'Alta', 'Média', 'Baixa'];

export const SAMPLE_INCIDENTS = [
  { id: 'INC-1042', title: 'Indisponibilidade intermitente da VPN', service: 'Conectividade', priority: 'Crítica', status: 'Em andamento', createdAt: '2026-11-19T14:30:00' },
  { id: 'INC-1041', title: 'Alerta de armazenamento do servidor', service: 'Servidores', priority: 'Alta', status: 'Aberto', createdAt: '2026-11-19T11:45:00' },
  { id: 'INC-1040', title: 'Falha na resolução DNS interna', service: 'DNS', priority: 'Média', status: 'Resolvido', createdAt: '2026-11-18T16:10:00' },
  { id: 'INC-1039', title: 'Perda de pacotes no enlace da filial', service: 'Redes', priority: 'Alta', status: 'Em andamento', createdAt: '2026-11-18T09:20:00' },
  { id: 'INC-1038', title: 'Atualização do agente de monitoramento', service: 'Observabilidade', priority: 'Baixa', status: 'Resolvido', createdAt: '2026-11-17T15:00:00' }
];

const fold = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filterIncidents(incidents, { query = '', status = 'Todos' } = {}) {
  const needle = fold(query).trim();
  return incidents.filter((incident) => {
    const matchesStatus = status === 'Todos' || incident.status === status;
    const fields = [incident.id, incident.title, incident.service, incident.priority, incident.status];
    return matchesStatus && fields.some((field) => fold(field).includes(needle));
  });
}

export function getSummary(incidents) {
  return {
    total: incidents.length,
    open: incidents.filter((i) => i.status === 'Aberto').length,
    progress: incidents.filter((i) => i.status === 'Em andamento').length,
    resolved: incidents.filter((i) => i.status === 'Resolvido').length,
    critical: incidents.filter((i) => i.priority === 'Crítica' && i.status !== 'Resolvido').length
  };
}

export function advanceStatus(current) {
  const index = STATUS.indexOf(current);
  if (index < 0) throw new Error('Status inválido');
  return STATUS[Math.min(index + 1, STATUS.length - 1)];
}

export function createIncident({ id, title, service, priority, createdAt }) {
  const cleanTitle = String(title ?? '').trim();
  const cleanService = String(service ?? '').trim();
  if (cleanTitle.length < 5 || cleanTitle.length > 100) throw new Error('Título deve ter entre 5 e 100 caracteres.');
  if (cleanService.length < 2 || cleanService.length > 50) throw new Error('Serviço deve ter entre 2 e 50 caracteres.');
  if (!PRIORITY.includes(priority)) throw new Error('Prioridade inválida.');
  if (!id || !createdAt) throw new Error('ID e data são obrigatórios.');
  return { id: String(id), title: cleanTitle, service: cleanService, priority, status: 'Aberto', createdAt: String(createdAt) };
}

export function isValidIncident(value) {
  return value && typeof value === 'object' && typeof value.id === 'string' &&
    typeof value.title === 'string' && typeof value.service === 'string' &&
    PRIORITY.includes(value.priority) && STATUS.includes(value.status) &&
    typeof value.createdAt === 'string';
}
