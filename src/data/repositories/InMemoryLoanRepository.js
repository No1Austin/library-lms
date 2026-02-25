export class InMemoryLoanRepository {
  constructor() {
    this.loans = new Map();
  }

  addLoan(loan) {
    this.loans.set(loan.loanId, loan);
  }

  countActiveLoansByMemberId(memberId) {
    return [...this.loans.values()].filter(l => l.memberId === memberId && l.isActive()).length;
  }

  findActiveLoanByCopyId(copyId) {
    return [...this.loans.values()].find(l => l.copyId === copyId && l.isActive());
  }
}