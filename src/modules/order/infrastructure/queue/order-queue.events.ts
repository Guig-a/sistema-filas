import {
  OnQueueEvent,
  QueueEventsHost,
  QueueEventsListener,
} from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';

import { ORDER_QUEUE_NAME } from '../../../../config/queue.config';

@QueueEventsListener(ORDER_QUEUE_NAME)
export class OrderQueueEvents extends QueueEventsHost {
  private readonly logger = new Logger(OrderQueueEvents.name);

  @OnQueueEvent('completed')
  onCompleted(event: { jobId: string }): void {
    this.logger.log(`Order job ${event.jobId} completed.`);
  }

  @OnQueueEvent('failed')
  onFailed(event: { jobId: string; failedReason: string }): void {
    this.logger.warn(`Order job ${event.jobId} failed: ${event.failedReason}`);
  }
}
