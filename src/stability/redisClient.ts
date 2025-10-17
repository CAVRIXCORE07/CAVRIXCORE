import Redis from 'ioredis';
import pino from 'pino';
const logger = pino();
export function createRedisClient(url?: string) {
  if (!url) {
    logger.info('No REDIS_URL provided, skipping Redis init.');
    return null;
  }
  const client = new Redis(url);
  client.on('error', (e) => logger.warn('Redis error: ' + String(e)));
  client.on('connect', () => logger.info('Redis connected'));
  return client;
}

