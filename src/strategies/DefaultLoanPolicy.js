import { LoanPolicyStrategy } from "./LoanPolicyStrategy.js";

export class DefaultLoanPolicy extends LoanPolicyStrategy {
  canBorrow(member, active) {
    return active < member.maxLoans;
  }
}