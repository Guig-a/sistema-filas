import { Injectable } from '@nestjs/common';
import {
  Order as PrismaOrder,
  OrderStatus as PrismaOrderStatus,
} from '@prisma/client';

import { PrismaService } from '../../../../database/prisma.service';
import { Order } from '../../domain/entities/order.entity';
import { OrderStatus } from '../../domain/order-status';
import { Money } from '../../domain/value-objects/money';
import { OrderRepository } from '../../application/ports/order-repository.port';

@Injectable()
export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(order: Order): Promise<Order> {
    const createdOrder = await this.prisma.order.create({
      data: {
        customerName: order.customerName,
        product: order.product,
        quantity: order.quantity,
        total: order.total.toString(),
        status: order.status as PrismaOrderStatus,
      },
    });

    return this.toDomain(createdOrder);
  }

  async findById(orderId: string): Promise<Order | null> {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    return order ? this.toDomain(order) : null;
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<Order> {
    const order = await this.prisma.order.update({
      where: { id: orderId },
      data: { status: status as PrismaOrderStatus },
    });

    return this.toDomain(order);
  }

  private toDomain(order: PrismaOrder): Order {
    return Order.restore({
      id: order.id,
      customerName: order.customerName,
      product: order.product,
      quantity: order.quantity,
      total: Money.create(order.total),
      status: order.status as OrderStatus,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    });
  }
}
