import { Book } from "../entities/Book.js";
import { Member } from "../entities/Member.js";
import { Loan } from "../entities/Loan.js";
import { makeId } from "../../utils/id.js";

export class EntityFactory {
  createBook(data) {
    return new Book(data);
  }

  createMember({ name, maxLoans }) {
    return new Member({ memberId: makeId("M-"), name, maxLoans });
  }

  createLoan(data) {
    return new Loan({ loanId: makeId("L-"), ...data });
  }
}