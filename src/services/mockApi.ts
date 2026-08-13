import { cacheService } from './cacheService';

export const delay = (ms?: number): Promise<void> => {
  const settings = cacheService.getSettings();
  const waitMs = ms !== undefined ? ms : settings.simulationDelayMs;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (settings.forceErrorMode && Math.random() < 0.2) {
        reject(new Error('Simulated network connection timeout (500 Internal Error)'));
      } else {
        resolve();
      }
    }, waitMs);
  });
};
