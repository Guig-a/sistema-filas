import { OrderStatus } from '../order-status';
import { Money } from '../value-objects/money';

export type OrderProps = {
  id?: string;
  customerName: string;
  product: string;
  quantity: number;
  total: Money;
  status?: OrderStatus;
  createdAt?: Date;
  updatedAt?: Date;
};

export class Order {
  private constructor(private readonly props: Required<OrderProps>) {}

  static create(props: Omit<OrderProps, 'status'>): Order {
    const now = new Date();

    return new Order({
      ...props,
      id: props.id ?? '',
      status: OrderStatus.PENDING,
      createdAt: props.createdAt ?? now,
      updatedAt: props.updatedAt ?? now,
    });
  }

  static restore(props: Required<OrderProps>): Order {
    return new Order(props);
  }

  markAsProcessing(): void {
    this.props.status = OrderStatus.PROCESSING;
    this.touch();
  }

  markAsDone(): void {
    this.props.status = OrderStatus.DONE;
    this.touch();
  }

  markAsFailed(): void {
    this.props.status = OrderStatus.FAILED;
    this.touch();
  }

  get id(): string {
    return this.props.id;
  }

  get customerName(): string {
    return this.props.customerName;
  }

  get product(): string {
    return this.props.product;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get total(): Money {
    return this.props.total;
  }

  get status(): OrderStatus {
    return this.props.status;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }
}
