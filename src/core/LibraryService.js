import { DomainError } from "./errors.js";
import { todayISO, addDaysISO } from "../utils/date.js";

export class LibraryService {
  constructor({ bookRepo, memberRepo, loanRepo, factory, searchStrategy, fineStrategy, loanPolicy, eventBus }) {
    this.bookRepo = bookRepo;
    this.memberRepo = memberRepo;
    this.loanRepo = loanRepo;
    this.factory = factory;
    this.searchStrategy = searchStrategy;
    this.fineStrategy = fineStrategy;
    this.loanPolicy = loanPolicy;
    this.eventBus = eventBus;
  }

  addBook({ isbn, title, author, copies }) {
    this.bookRepo.addBook(this.factory.createBook({ isbn, title, author }));
    for (let i = 0; i < copies; i++) this.bookRepo.addCopy({ isbn });
  }

  registerMember({ name, maxLoans }) {
    const member = this.factory.createMember({ name, maxLoans });
    this.memberRepo.addMember(member);
    return member;
  }

  searchBooks(query) {
    return this.searchStrategy.search(this.bookRepo, query);
  }

  issueBook({ isbn, memberId }) {
    const member = this.memberRepo.getMemberById(memberId);
    if (!member) throw new DomainError("Member not found");

    const active = this.loanRepo.countActiveLoansByMemberId(memberId);
    if (!this.loanPolicy.canBorrow(member, active)) {
      throw new DomainError("Loan limit reached");
    }

    const copy = this.bookRepo.findAvailableCopyByIsbn(isbn);
    if (!copy) throw new DomainError("No copies available");

    const loan = this.factory.createLoan({
      isbn,
      memberId,
      copyId: copy.copyId,
      issueDate: todayISO(),
      dueDate: addDaysISO(this.loanPolicy.dueDays())
    });

    this.loanRepo.addLoan(loan);
    this.bookRepo.setCopyStatus(copy.copyId, "Issued");
    this.eventBus.emit("loan.issued", loan);
    return loan;
  }

  returnBook({ copyId, memberId }) {
    const loan = this.loanRepo.findActiveLoanByCopyId(copyId);
    if (!loan || loan.memberId !== memberId) {
      throw new DomainError("Loan not found");
    }

    loan.markReturned(todayISO());
    this.bookRepo.setCopyStatus(copyId, "Available");

    const fine = this.fineStrategy.calculateFine(loan, loan.returnDate);
    this.eventBus.emit("loan.returned", { loan, fine });
    return { loan, fine };
  }
}