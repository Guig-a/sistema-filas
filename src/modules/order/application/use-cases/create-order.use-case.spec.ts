import { describe, expect, it } from 'vitest';

import { Order } from '../../domain/entities/order.entity';
import { OrderRepository } from '../ports/order-repository.port';
import { OrderQueue } from '../ports/order-queue.port';
import { CreateOrderUseCase } from './create-order.use-case';

describe('CreateOrderUseCase', () => {
  it('creates a pending order and enqueues its processing', async () => {
    const enqueuedOrderIds: string[] = [];
    const repository: OrderRepository = {
      create: async (order) =>
        Order.restore({
          id: 'order-1',
          customerName: order.customerName,
          product: order.product,
          quantity: order.quantity,
          total: order.total,
          status: order.status,
          createdAt: order.createdAt,
          updatedAt: order.updatedAt,
        }),
      findById: async () => null,
      updateStatus: async () => {
        throw new Error('Not implemented in this test.');
      },
    };
    const queue: OrderQueue = {
      enqueueProcessOrder: async (orderId) => {
        enqueuedOrderIds.push(orderId);
      },
    };

    const useCase = new CreateOrderUseCase(repository, queue);

    const order = await useCase.execute({
      customerName: 'Guilherme',
      product: 'Keyboard',
      quantity: 2,
      total: 459.9,
    });

    expect(order.id).toBe('order-1');
    expect(enqueuedOrderIds).toEqual(['order-1']);
  });
});
