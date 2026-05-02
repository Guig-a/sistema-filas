import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';

import { OrderNotFoundError } from '../../domain/errors/order-not-found.error';
import { CreateOrderUseCase } from '../../application/use-cases/create-order.use-case';
import { GetOrderUseCase } from '../../application/use-cases/get-order.use-case';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderPresenter, OrderResponse } from './order.presenter';

@Controller('orders')
export class OrderController {
  constructor(
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly getOrderUseCase: GetOrderUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() body: CreateOrderDto): Promise<OrderResponse> {
    const order = await this.createOrderUseCase.execute(body);

    return OrderPresenter.toHttp(order);
  }

  @Get(':id')
  async findById(@Param('id') orderId: string): Promise<OrderResponse> {
    try {
      const order = await this.getOrderUseCase.execute(orderId);

      return OrderPresenter.toHttp(order);
    } catch (error) {
      if (error instanceof OrderNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
