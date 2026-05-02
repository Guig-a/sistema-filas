import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';

import { ORDER_QUEUE_NAME } from '../../config/queue.config';
import { OrderQueueEvents } from './infrastructure/queue/order-queue.events';
import { OrderProcessor } from './infrastructure/queue/order.processor';
import { orderApplicationProviders } from './order.providers';

@Module({
  imports: [
    BullModule.registerQueue({
      name: ORDER_QUEUE_NAME,
    }),
  ],
  providers: [...orderApplicationProviders, OrderProcessor, OrderQueueEvents],
})
export class OrderWorkerModule {}
