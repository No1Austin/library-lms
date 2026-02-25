export class InMemoryBookRepository {
  constructor() {
    this.books = new Map();
    this.copies = new Map();
  }

  addBook(book) {
    this.books.set(book.isbn, book);
  }

  addCopy({ isbn }) {
    const copyId = "C-" + Math.random();
    this.copies.set(copyId, { copyId, isbn, status: "Available" });
  }

  findAvailableCopyByIsbn(isbn) {
    return [...this.copies.values()].find(c => c.isbn === isbn && c.status === "Available");
  }

  setCopyStatus(copyId, status) {
    this.copies.get(copyId).status = status;
  }
}