import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';

import { ORDER_QUEUE_NAME } from '../../../../config/queue.config';
import { MarkOrderFailedUseCase } from '../../application/use-cases/mark-order-failed.use-case';
import { ProcessOrderUseCase } from '../../application/use-cases/process-order.use-case';
import { ProcessOrderJob } from './bullmq-order.queue';

@Processor(ORDER_QUEUE_NAME)
export class OrderProcessor extends WorkerHost {
  private readonly logger = new Logger(OrderProcessor.name);

  constructor(
    private readonly processOrderUseCase: ProcessOrderUseCase,
    private readonly markOrderFailedUseCase: MarkOrderFailedUseCase,
  ) {
    super();
  }

  async process(job: Job<ProcessOrderJob>): Promise<void> {
    const { orderId } = job.data;

    try {
      this.logger.log(`Processing order ${orderId} (job ${job.id})`);
      await this.processOrderUseCase.execute(orderId);
    } catch (error) {
      if (this.isLastAttempt(job)) {
        await this.markOrderFailedUseCase.execute(orderId);
      }

      throw error;
    }
  }

  private isLastAttempt(job: Job<ProcessOrderJob>): boolean {
    const maxAttempts = typeof job.opts.attempts === 'number' ? job.opts.attempts : 1;
    const currentAttempt = job.attemptsMade + 1;

    return currentAttempt >= maxAttempts;
  }
}
