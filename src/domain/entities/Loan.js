export class Loan {
  constructor({ loanId, isbn, memberId, copyId, issueDate, dueDate }) {
    this.loanId = loanId;
    this.isbn = isbn;
    this.memberId = memberId;
    this.copyId = copyId;
    this.issueDate = issueDate;
    this.dueDate = dueDate;
    this.returnDate = null;
  }

  isActive() {
    return this.returnDate === null;
  }

  markReturned(date) {
    this.returnDate = date;
  }
}