import { Order } from '../../domain/entities/order.entity';
import { OrderStatus } from '../../domain/order-status';

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');

export interface OrderRepository {
  create(order: Order): Promise<Order>;
  findById(orderId: string): Promise<Order | null>;
  updateStatus(orderId: string, status: OrderStatus): Promise<Order>;
}
