export const ORDER_QUEUE_NAME = 'orders';
export const PROCESS_ORDER_JOB = 'process-order';

export const redisConnection = () => ({
  host: process.env.REDIS_HOST ?? 'localhost',
  port: Number(process.env.REDIS_PORT ?? 6379),
});
