import { Inject, Injectable } from '@nestjs/common';

import { Order } from '../../domain/entities/order.entity';
import { OrderStatus } from '../../domain/order-status';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../ports/order-repository.port';

@Injectable()
export class MarkOrderFailedUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepository,
  ) {}

  async execute(orderId: string): Promise<Order> {
    return this.orderRepository.updateStatus(orderId, OrderStatus.FAILED);
  }
}
