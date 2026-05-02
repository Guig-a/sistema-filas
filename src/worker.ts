import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import 'reflect-metadata';

import { WorkerModule } from './worker.module';

async function bootstrap(): Promise<void> {
  const logger = new Logger('OrderWorker');
  const app = await NestFactory.createApplicationContext(WorkerModule);

  logger.log('Worker is running and waiting for order jobs.');

  process.on('SIGINT', async () => {
    await app.close();
    process.exit(0);
  });
}

void bootstrap();
