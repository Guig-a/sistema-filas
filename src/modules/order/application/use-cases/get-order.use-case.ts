import { Inject, Injectable } from '@nestjs/common';

import { Order } from '../../domain/entities/order.entity';
import { OrderNotFoundError } from '../../domain/errors/order-not-found.error';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../ports/order-repository.port';

@Injectable()
export class GetOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepository,
  ) {}

  async execute(orderId: string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new OrderNotFoundError(orderId);
    }

    return order;
  }
}
