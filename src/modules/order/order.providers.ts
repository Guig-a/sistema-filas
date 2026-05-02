import { Provider } from '@nestjs/common';

import { ORDER_QUEUE } from './application/ports/order-queue.port';
import { ORDER_REPOSITORY } from './application/ports/order-repository.port';
import { CreateOrderUseCase } from './application/use-cases/create-order.use-case';
import { GetOrderUseCase } from './application/use-cases/get-order.use-case';
import { MarkOrderFailedUseCase } from './application/use-cases/mark-order-failed.use-case';
import { ProcessOrderUseCase } from './application/use-cases/process-order.use-case';
import { PrismaOrderRepository } from './infrastructure/persistence/prisma-order.repository';
import { BullMqOrderQueue } from './infrastructure/queue/bullmq-order.queue';

export const orderApplicationProviders: Provider[] = [
  CreateOrderUseCase,
  GetOrderUseCase,
  MarkOrderFailedUseCase,
  ProcessOrderUseCase,
  {
    provide: ORDER_REPOSITORY,
    useClass: PrismaOrderRepository,
  },
  {
    provide: ORDER_QUEUE,
    useClass: BullMqOrderQueue,
  },
];
