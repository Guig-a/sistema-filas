import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';

import { ORDER_QUEUE_NAME, PROCESS_ORDER_JOB } from '../../../../config/queue.config';
import { OrderQueue } from '../../application/ports/order-queue.port';

export type ProcessOrderJob = {
  orderId: string;
};

@Injectable()
export class BullMqOrderQueue implements OrderQueue {
  constructor(
    @InjectQueue(ORDER_QUEUE_NAME)
    private readonly queue: Queue<ProcessOrderJob>,
  ) {}

  async enqueueProcessOrder(orderId: string): Promise<void> {
    await this.queue.add(
      PROCESS_ORDER_JOB,
      { orderId },
      {
        attempts: 3,
        backoff: { type: 'exponential', delay: 2000 },
        removeOnComplete: true,
        removeOnFail: false,
      },
    );
  }
}
