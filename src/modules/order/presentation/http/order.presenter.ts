import { Order } from '../../domain/entities/order.entity';

export type OrderResponse = {
  id: string;
  customerName: string;
  product: string;
  quantity: number;
  total: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export class OrderPresenter {
  static toHttp(order: Order): OrderResponse {
    return {
      id: order.id,
      customerName: order.customerName,
      product: order.product,
      quantity: order.quantity,
      total: order.total.toString(),
      status: order.status,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
    };
  }
}
