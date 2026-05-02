import { describe, expect, it } from 'vitest';

import { OrderStatus } from '../order-status';
import { Money } from '../value-objects/money';
import { Order } from './order.entity';

describe('Order', () => {
  it('creates a pending order', () => {
    const order = Order.create({
      customerName: 'Guilherme',
      product: 'Keyboard',
      quantity: 2,
      total: Money.create(459.9),
    });

    expect(order.status).toBe(OrderStatus.PENDING);
    expect(order.total.toString()).toBe('459.90');
  });

  it('moves through processing and done states', () => {
    const order = Order.create({
      customerName: 'Guilherme',
      product: 'Keyboard',
      quantity: 2,
      total: Money.create(459.9),
    });

    order.markAsProcessing();
    expect(order.status).toBe(OrderStatus.PROCESSING);

    order.markAsDone();
    expect(order.status).toBe(OrderStatus.DONE);
  });
});
