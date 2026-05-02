import { Inject, Injectable } from '@nestjs/common';

import { Order } from '../../domain/entities/order.entity';
import { OrderNotFoundError } from '../../domain/errors/order-not-found.error';
import { OrderStatus } from '../../domain/order-status';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../ports/order-repository.port';

@Injectable()
export class ProcessOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepository,
  ) {}

  async execute(orderId: string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new OrderNotFoundError(orderId);
    }

    await this.orderRepository.updateStatus(order.id, OrderStatus.PROCESSING);
    await this.simulateExternalProcessing();

    if (Math.random() < 0.4) {
      throw new Error('Simulated processing failure.');
    }

    return this.orderRepository.updateStatus(order.id, OrderStatus.DONE);
  }

  private async simulateExternalProcessing(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }
}
