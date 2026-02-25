export class LoanPolicyStrategy {
  canBorrow() {
    return true;
  }

  dueDays() {
    return 14;
  }
}