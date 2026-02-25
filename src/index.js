import { EventBus } from "./core/EventBus.js";
import { LibraryService } from "./core/LibraryService.js";

import { EntityFactory } from "./domain/factories/EntityFactory.js";

import { InMemoryBookRepository } from "./data/repositories/InMemoryBookRepository.js";
import { InMemoryMemberRepository } from "./data/repositories/InMemoryMemberRepository.js";
import { InMemoryLoanRepository } from "./data/repositories/InMemoryLoanRepository.js";

import { TitleSearchStrategy } from "./strategies/TitleSearchStrategy.js";
import { FlatFineStrategy } from "./strategies/FlatFineStrategy.js";
import { DefaultLoanPolicy } from "./strategies/DefaultLoanPolicy.js";

// 1) Create EventBus (Observer pattern)
const eventBus = new EventBus();

// 2) Subscribe to events (Observers)
eventBus.on("book.added", (e) => console.log("[EVENT] book.added:", e));
eventBus.on("member.registered", (e) => console.log("[EVENT] member.registered:", e));
eventBus.on("loan.issued", (e) => console.log("[EVENT] loan.issued:", e));
eventBus.on("loan.returned", (e) => console.log("[EVENT] loan.returned:", e));

// 3) Create repositories (in-memory data layer)
const bookRepo = new InMemoryBookRepository();
const memberRepo = new InMemoryMemberRepository();
const loanRepo = new InMemoryLoanRepository();

// 4) Create factory (Factory pattern)
const factory = new EntityFactory();

// 5) Create strategies (Strategy pattern)
const searchStrategy = new TitleSearchStrategy();
const fineStrategy = new FlatFineStrategy({ perDay: 2 });
const loanPolicy = new DefaultLoanPolicy({ dueDays: 14 });

// 6) Inject dependencies into service (Dependency Injection)
const service = new LibraryService({
  bookRepo,
  memberRepo,
  loanRepo,
  factory,
  searchStrategy,
  fineStrategy,
  loanPolicy,
  eventBus
});

// --- DEMO RUN ---
// Add a book with 2 copies
service.addBook({ isbn: "111", title: "OOP Basics", author: "A. Author", copies: 2 });

// Register a member
const member = service.registerMember({ name: "Sam", maxLoans: 2 });

// Search books
console.log("Search 'oop':", service.searchBooks("oop"));

// Issue a book
const loan = service.issueBook({ isbn: "111", memberId: member.memberId });
console.log("Issued loan:", loan);

// Return the book
const returned = service.returnBook({ copyId: loan.copyId, memberId: member.memberId });
console.log("Return result:", returned);