import type { Book, Summary } from "./types.js";

export function summarize(books: Book[]): Summary {
  const available = books.filter((b) => b.available).length;
  const lowestStockItem = books.reduce<Book | null>(
    (lowest, b) => (lowest === null || b.stock < lowest.stock ? b : lowest),
    null,
  );
  return {
    total: books.length,
    available,
    unavailable: books.length - available,
    lowestStockItem,
  };
}

export function findLowStock(books: Book[], umbral = 5): Book[] {
  return books.filter((b) => b.stock <= umbral);
}
