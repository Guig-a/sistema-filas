import Decimal from 'decimal.js';

export class Money {
  private constructor(private readonly value: Decimal) {}

  static create(value: number | string | Decimal): Money {
    const decimal = new Decimal(value);

    if (decimal.isNegative()) {
      throw new Error('Money cannot be negative.');
    }

    return new Money(decimal.toDecimalPlaces(2));
  }

  toDecimal(): Decimal {
    return this.value;
  }

  toString(): string {
    return this.value.toFixed(2);
  }
}
