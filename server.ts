// server.ts - Next.js Standalone + Socket.IO
import { setupSocket } from '@/lib/socket';
import { createServer } from 'http';
import { Server } from 'socket.io';
import next from 'next';

// --- Stability Patch Start ---
// Environment validation and logging (added by stability patch)
import dotenv from 'dotenv';
import dotenvSafe from 'dotenv-safe';
import pino from 'pino';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import * as Sentry from '@sentry/node';
import Redis from 'ioredis';
import pRetry from 'p-retry';


try {
  dotenv.config();
  // Use dotenv-safe only in production to avoid failing local dev without .env
  if (process.env.NODE_ENV === 'production') {
    dotenvSafe.config();
  }
} catch (e) {
  // ignore dotenv errors in dev
}

const logger = pino({ level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug') });

// Sentry initialization (set SENTRY_DSN in env for production errors telemetry)
if (process.env.SENTRY_DSN) {
  try {
    Sentry.init({ dsn: process.env.SENTRY_DSN });
    logger.info('Sentry initialized');
  } catch (e) {
    logger.warn('Sentry init failed: ' + String(e));
  }
}


if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') {
  logger.warn('JWT_SECRET not set in production environment!');
}
// --- Stability Patch End ---

const dev = process.env.NODE_ENV !== 'production';
const currentPort = Number(process.env.PORT || 3000);
const hostname = process.env.HOST || '0.0.0.0';

// Custom server with Socket.IO integration
async function createCustomServer() {
  try {
    // Create Next.js app
    const nextApp = next({ 
      dev,
      dir: process.cwd(),
      // In production, use the current directory where .next is located
      conf: dev ? undefined : { distDir: './.next' }
    });

    await nextApp.prepare();
    const handle = nextApp.getRequestHandler();

    // Create HTTP server that will handle both Next.js and Socket.IO
    const server = createServer((req, res) => {
      // Skip socket.io requests from Next.js handler
      if (req.url?.startsWith('/api/socketio')) {
        return;
      }
      handle(req, res);
    });

    // Setup Socket.IO
    const io = new Server(server, {
      path: '/api/socketio',
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });

    setupSocket(io);

    // Start the server
    server.

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    // check basic services
    const redisOk = !!globalThis.redisClient?._connected || false;
    res.json({ status: 'ok', redis: redisOk });
  } catch (err) {
    res.status(500).json({ status: 'error', error: String(err) });
  }
});

// Graceful shutdown
const shutdown = async () => {
  try {
    logger.info('Shutting down gracefully...');
    if (globalThis.redisClient) {
      await globalThis.redisClient.quit();
    }
    process.exit(0);
  } catch (e) {
    logger.error('Error during shutdown', e);
    process.exit(1);
  }
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

listen(currentPort, hostname, () => {
      logger.info(`> Ready on http://${hostname}:${currentPort}`);
      logger.info(`> Socket.IO server running at ws://${hostname}:${currentPort}/api/socketio`);
    });

  } catch (err) {
    logger.error('Server startup error:', err);
    process.exit(1);
  }
}

// Start the server
createCustomServer();
