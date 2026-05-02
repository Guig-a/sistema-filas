import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { redisConnection } from './config/queue.config';
import { DatabaseModule } from './database/database.module';
import { OrderWorkerModule } from './modules/order/order-worker.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BullModule.forRoot({
      connection: redisConnection(),
    }),
    DatabaseModule,
    OrderWorkerModule,
  ],
})
export class WorkerModule {}
