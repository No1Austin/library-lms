import { SearchStrategy } from "./SearchStrategy.js";

export class TitleSearchStrategy extends SearchStrategy {
  search(bookRepo, query) {
    return [...bookRepo.books.values()].filter(b =>
      b.title.toLowerCase().includes(query.toLowerCase())
    );
  }
}