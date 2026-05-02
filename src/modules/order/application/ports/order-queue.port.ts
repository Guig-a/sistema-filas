export const ORDER_QUEUE = Symbol('ORDER_QUEUE');

export interface OrderQueue {
  enqueueProcessOrder(orderId: string): Promise<void>;
}
