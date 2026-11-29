const config = require('./config/config');
const logger = require('./config/logger');
const app = require('./app');
const prisma = require('../prisma/client');

let server;
let isShuttingDown = false;

async function startServer() {
  try {
    await prisma.$connect();

    logger.info('Connected to Database');

    server = app.listen(config.port, () => {
      logger.info(`Listening to port ${config.port}`);
    });
  } catch (error) {
    logger.error(`Failed to start server: ${error.stack || error.message}`);

    try {
      await prisma.$disconnect();
    } catch (disconnectError) {
      logger.error(`Failed to disconnect Prisma: ${disconnectError.stack || disconnectError.message}`);
    }

    process.exitCode = 1;
  }
}

const exitHandler = async (exitCode = 1) => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });

      logger.info('Server closed');
      server = undefined;
    }

    await prisma.$disconnect();
    logger.info('Prisma disconnected');
  } catch (error) {
    logger.error(`Shutdown error: ${error.stack || error.message}`);
    process.exitCode = 1;
    return;
  }

  process.exitCode = exitCode;
};

const unexpectedErrorHandler = async (error) => {
  logger.error(error);
  await exitHandler(1);
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.once('SIGTERM', () => {
  void exitHandler(0);
});

process.once('SIGINT', () => {
  void exitHandler(0);
});

startServer();
