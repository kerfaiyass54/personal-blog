import 'dotenv/config';
import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

const port = Number(process.env.PORT ?? 8090);
let server;

async function shutdown(signal) {
  console.info(`Received ${signal}; shutting down notification service`);
  if (server) await new Promise(resolve => server.close(resolve));
  await disconnectDatabase();
  process.exit(0);
}

try {
  await connectDatabase(process.env.MONGODB_URI);
  server = createApp().listen(port, () => {
    console.info(`Notification service listening on port ${port}`);
  });
} catch (error) {
  console.error('Unable to start notification service', error);
  process.exit(1);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
