import { ScreeningController } from './controllers/ScreeningController';

export function startApiServer() {
  const controller = new ScreeningController();
  console.log('[API Server] Serviço de triagem clínica inicializado.');
  return { controller };
}

if (typeof require !== 'undefined' && require.main === module) {
  startApiServer();
}

