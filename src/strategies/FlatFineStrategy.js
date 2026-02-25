import { FineStrategy } from "./FineStrategy.js";

export class FlatFineStrategy extends FineStrategy {
  constructor({ perDay }) {
    super();
    this.perDay = perDay;
  }

  calculateFine(loan, returned) {
    if (returned <= loan.dueDate) return 0;
    return this.perDay;
  }
}