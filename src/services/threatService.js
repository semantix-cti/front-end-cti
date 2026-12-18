import { MOCK_THREAT_BATCH } from '../mocks/threatMocks';
// Quando ligar o backend, basta descomentar a linha abaixo:
// import { apiClient } from './apiService';

export async function getLatestThreatBatch() {
  // Simula uma pequena latência de rede (200ms) para testar estados de loading
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_THREAT_BATCH;

  // Futuro com FastAPI:
  // const { data } = await apiClient.get('/threat-alerts/latest');
  // return data;
}