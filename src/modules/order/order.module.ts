import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';

import { ORDER_QUEUE_NAME } from '../../config/queue.config';
import { orderApplicationProviders } from './order.providers';
import { OrderController } from './presentation/http/order.controller';

@Module({
  imports: [
    BullModule.registerQueue({
      name: ORDER_QUEUE_NAME,
    }),
  ],
  controllers: [OrderController],
  providers: [...orderApplicationProviders],
})
export class OrderModule {}
