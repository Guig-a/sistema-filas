import { Inject, Injectable } from '@nestjs/common';

import { Order } from '../../domain/entities/order.entity';
import { Money } from '../../domain/value-objects/money';
import { ORDER_QUEUE, OrderQueue } from '../ports/order-queue.port';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../ports/order-repository.port';

export type CreateOrderInput = {
  customerName: string;
  product: string;
  quantity: number;
  total: number;
};

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepository,
    @Inject(ORDER_QUEUE)
    private readonly orderQueue: OrderQueue,
  ) {}

  async execute(input: CreateOrderInput): Promise<Order> {
    const order = Order.create({
      customerName: input.customerName,
      product: input.product,
      quantity: input.quantity,
      total: Money.create(input.total),
    });

    const createdOrder = await this.orderRepository.create(order);
    await this.orderQueue.enqueueProcessOrder(createdOrder.id);

    return createdOrder;
  }
}
